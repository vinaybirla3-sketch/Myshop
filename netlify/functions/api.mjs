import {
  AdminSetupError,
  MAX_IMAGE_BYTES,
  cleanText,
  clearSession,
  clearSessionCookie,
  currentSession,
  detectImage,
  jsonResponse,
  readJson,
  requireAdmin,
  sameOriginRequest,
  saveAdminPassword,
  siteStore,
  verifyAdminPassword,
} from "./shared.mjs";
import { randomUUID } from "node:crypto";

const MAX_JSON_BYTES = Math.floor(5.7 * 1024 * 1024);
const PHOTO_CATEGORIES = new Set(["Shop & Counter", "Product Pack", "Field & Crop Result"]);

export default async function api(request) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;

  if (method === "GET" && path === "/api/health") {
    return jsonResponse({ ok: true });
  }

  try {
    const store = siteStore();

    if (method === "GET" && path === "/api/session") {
      const session = await currentSession(request, store);
      return jsonResponse({
        authenticated: Boolean(session),
        username: session?.username || null,
      });
    }

    if (method === "POST" && path === "/api/logout") {
      if (!sameOriginRequest(request)) return jsonResponse({ error: "Request origin was rejected." }, 403);
      await clearSession(request, store);
      return jsonResponse(
        { authenticated: false },
        200,
        { "Set-Cookie": clearSessionCookie(request) }
      );
    }

    if (method === "GET" && path === "/api/photos") {
      const { blobs } = await store.list({ prefix: "photos/" });
      const records = await Promise.all(
        blobs.map((blob) => store.get(blob.key, { type: "json", consistency: "strong" }))
      );
      const photos = records
        .filter(Boolean)
        .map(({ imageKey, contentType, ...photo }) => photo)
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      return jsonResponse({ photos });
    }

    const imageMatch = path.match(/^\/api\/photos\/([A-Za-z0-9_-]+)\/image$/);
    if (method === "GET" && imageMatch) {
      const photo = await store.get("photos/" + imageMatch[1] + ".json", {
        type: "json",
        consistency: "strong",
      });
      if (!photo || typeof photo.imageKey !== "string" || !photo.imageKey.startsWith("images/")) {
        return jsonResponse({ error: "Photo not found." }, 404);
      }

      const bytes = await store.get(photo.imageKey, { type: "arrayBuffer", consistency: "strong" });
      if (!bytes) return jsonResponse({ error: "Photo not found." }, 404);
      return new Response(bytes, {
        status: 200,
        headers: {
          "Content-Type": photo.contentType || "application/octet-stream",
          "Content-Length": String(bytes.byteLength),
          "Cache-Control": "public, max-age=60",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    if (method === "POST" && path === "/api/change-password") {
      const auth = await requireAdmin(request, store);
      if (auth.response) return auth.response;

      const body = await readJson(request, 16 * 1024);
      if (!body) return jsonResponse({ error: "Invalid JSON request body." }, 400);
      const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
      const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
      if (newPassword.length < 12 || newPassword.length > 1024) {
        return jsonResponse({ error: "New password must be at least 12 characters." }, 400);
      }

      if (!(await verifyAdminPassword(store, currentPassword))) {
        return jsonResponse({ error: "Current password is incorrect." }, 401);
      }

      await saveAdminPassword(store, newPassword);
      return jsonResponse({ ok: true, message: "Password updated successfully." });
    }

    if (method === "POST" && path === "/api/photos") {
      const auth = await requireAdmin(request, store);
      if (auth.response) return auth.response;

      const body = await readJson(request, MAX_JSON_BYTES);
      if (!body) return jsonResponse({ error: "Upload request is too large or invalid." }, 400);

      const title = cleanText(body.title, 120);
      const categoryValue = cleanText(body.category, 60);
      const category = PHOTO_CATEGORIES.has(categoryValue) ? categoryValue : "Shop & Counter";
      const productId = cleanText(body.productId, 80);
      const caption = cleanText(body.caption, 300);
      const imageData = typeof body.imageData === "string" ? body.imageData : "";
      const imageMatch = imageData.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/);

      if (!title) return jsonResponse({ error: "Photo title is required." }, 400);
      if (!imageMatch || imageMatch[2].length % 4 !== 0) {
        return jsonResponse({ error: "Only PNG, JPG, or WEBP image files are allowed." }, 400);
      }

      const bytes = Buffer.from(imageMatch[2], "base64");
      if (!bytes.length || bytes.length > MAX_IMAGE_BYTES || bytes.toString("base64") !== imageMatch[2]) {
        return jsonResponse({ error: "Image must be no larger than 4 MB." }, 400);
      }

      const image = detectImage(bytes);
      if (!image || image.contentType !== imageMatch[1]) {
        return jsonResponse({ error: "The selected image file could not be verified." }, 400);
      }

      const id = "photo_" + Date.now().toString(36) + "_" + randomUUID().replace(/-/g, "");
      const imageKey = "images/" + id + "." + image.ext;
      const photo = {
        id,
        title,
        category,
        productId,
        caption,
        url: "/api/photos/" + id + "/image",
        createdAt: new Date().toISOString(),
        uploadedBy: auth.session.username,
        imageKey,
        contentType: image.contentType,
      };
      const arrayBuffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);

      try {
        await store.set(imageKey, arrayBuffer, { metadata: { contentType: image.contentType } });
        await store.setJSON("photos/" + id + ".json", photo, { onlyIfNew: true });
      } catch (error) {
        await store.delete(imageKey).catch(() => {});
        throw error;
      }

      const publicPhoto = { ...photo };
      delete publicPhoto.imageKey;
      delete publicPhoto.contentType;
      return jsonResponse({ photo: publicPhoto }, 201);
    }

    const deleteMatch = path.match(/^\/api\/photos\/([A-Za-z0-9_-]+)$/);
    if (method === "DELETE" && deleteMatch) {
      const auth = await requireAdmin(request, store);
      if (auth.response) return auth.response;

      const key = "photos/" + deleteMatch[1] + ".json";
      const photo = await store.get(key, { type: "json", consistency: "strong" });
      if (!photo) return jsonResponse({ error: "Photo not found." }, 404);

      await store.delete(key);
      if (typeof photo.imageKey === "string" && photo.imageKey.startsWith("images/")) {
        await store.delete(photo.imageKey);
      }
      return jsonResponse({ deleted: deleteMatch[1] });
    }

    if (method === "GET" || method === "POST" || method === "DELETE") {
      return jsonResponse({ error: "Endpoint not found." }, 404);
    }
    return jsonResponse({ error: "Method not allowed." }, 405, { Allow: "GET, POST, DELETE" });
  } catch (error) {
    if (error instanceof AdminSetupError) {
      return jsonResponse({ error: error.message }, 503);
    }
    console.error("Admin photo API failed:", error?.message || "unknown error");
    return jsonResponse({ error: "Photo service is temporarily unavailable." }, 500);
  }
}

export const config = {
  path: "/api/*",
  excludedPath: ["/api/login"],
  method: ["GET", "POST", "DELETE"],
  rateLimit: {
    action: "rate_limit",
    aggregateBy: "ip",
    windowSize: 60,
    windowLimit: 180,
  },
};
