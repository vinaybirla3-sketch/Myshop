import { getStore } from "@netlify/blobs";
import {
  createHash,
  pbkdf2 as pbkdf2Callback,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const pbkdf2 = promisify(pbkdf2Callback);
const STORE_NAME = "maa-bhagwati-photo-manager";
const PASSWORD_KEY = "admin/password.json";
const COOKIE_NAME = "mb_admin_session";
const PBKDF2_ITERATIONS = 210000;
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

export class AdminSetupError extends Error {}

export function siteStore() {
  return getStore({ name: STORE_NAME, consistency: "strong" });
}

export function jsonResponse(payload, status = 200, extraHeaders = {}) {
  const headers = new Headers(extraHeaders);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(payload), { status, headers });
}

export async function readJson(request, maxBytes) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > maxBytes) return null;

  const raw = await request.text();
  if (Buffer.byteLength(raw, "utf8") > maxBytes) return null;

  try {
    const value = JSON.parse(raw);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

export function sameOriginRequest(request) {
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(request.url).origin;
}

export function adminUsername() {
  return (process.env.ADMIN_USERNAME || "admin").trim().slice(0, 80) || "admin";
}

export function safeEqual(left, right) {
  const a = Buffer.from(String(left), "utf8");
  const b = Buffer.from(String(right), "utf8");
  const size = Math.max(a.length, b.length, 1);
  const paddedA = Buffer.alloc(size);
  const paddedB = Buffer.alloc(size);
  a.copy(paddedA);
  b.copy(paddedB);
  return timingSafeEqual(paddedA, paddedB) && a.length === b.length;
}

export function sessionKey(token) {
  const digest = createHash("sha256").update(token).digest("hex");
  return "sessions/" + digest;
}

export async function createSession(store, username) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_TTL_MS;
  await store.setJSON(sessionKey(token), { username, expiresAt }, { onlyIfNew: true });
  return token;
}

function readCookie(request) {
  const cookieHeader = request.headers.get("cookie") || "";
  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() === COOKIE_NAME) {
      return part.slice(separator + 1).trim();
    }
  }
  return "";
}

export async function currentSession(request, store) {
  const token = readCookie(request);
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return null;

  const key = sessionKey(token);
  const record = await store.get(key, { type: "json", consistency: "strong" });
  if (!record || typeof record.username !== "string") return null;
  if (!Number.isFinite(record.expiresAt) || record.expiresAt <= Date.now()) {
    await store.delete(key);
    return null;
  }
  return { username: record.username, key };
}

export async function clearSession(request, store) {
  const token = readCookie(request);
  if (/^[A-Za-z0-9_-]{40,60}$/.test(token)) {
    await store.delete(sessionKey(token));
  }
}

export function setSessionCookie(request, token) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return COOKIE_NAME + "=" + token +
    "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" + String(SESSION_TTL_MS / 1000) + secure;
}

export function clearSessionCookie(request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return COOKIE_NAME + "=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0" + secure;
}

async function readPasswordRecord(store) {
  return store.get(PASSWORD_KEY, { type: "json", consistency: "strong" });
}

async function verifyPasswordRecord(password, record) {
  if (
    !record ||
    typeof record.salt !== "string" ||
    !/^[0-9a-f]{32}$/i.test(record.salt) ||
    typeof record.hash !== "string" ||
    !/^[0-9a-f]{64}$/i.test(record.hash) ||
    !Number.isInteger(record.iterations) ||
    record.iterations < 100000 ||
    record.iterations > 500000
  ) {
    return false;
  }

  const hash = await pbkdf2(password, Buffer.from(record.salt, "hex"), record.iterations, 32, "sha256");
  return safeEqual(hash.toString("hex"), record.hash);
}

export async function verifyAdminPassword(store, password) {
  const saved = await readPasswordRecord(store);
  if (saved) return verifyPasswordRecord(password, saved);

  const initialPassword = process.env.ADMIN_PASSWORD || "";
  if (initialPassword.length < 12) {
    throw new AdminSetupError("Admin access is not configured. Set ADMIN_PASSWORD in Netlify environment variables.");
  }
  return safeEqual(password, initialPassword);
}

export async function saveAdminPassword(store, password) {
  const salt = randomBytes(16);
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS, 32, "sha256");
  await store.setJSON(PASSWORD_KEY, {
    salt: salt.toString("hex"),
    hash: hash.toString("hex"),
    iterations: PBKDF2_ITERATIONS,
    updatedAt: new Date().toISOString(),
  });
}

export function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
}

export function detectImage(bytes) {
  if (
    bytes.length >= 8 &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  ) {
    return { ext: "png", contentType: "image/png" };
  }
  if (bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) {
    return { ext: "jpg", contentType: "image/jpeg" };
  }
  if (bytes.length >= 12 && bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP") {
    return { ext: "webp", contentType: "image/webp" };
  }
  return null;
}

export async function requireAdmin(request, store) {
  if (!sameOriginRequest(request)) return { response: jsonResponse({ error: "Request origin was rejected." }, 403) };
  const session = await currentSession(request, store);
  if (!session) return { response: jsonResponse({ error: "Admin login required." }, 401) };
  return { session };
}
