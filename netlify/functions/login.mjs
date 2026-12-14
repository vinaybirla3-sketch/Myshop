import {
  AdminSetupError,
  adminUsername,
  createSession,
  jsonResponse,
  readJson,
  sameOriginRequest,
  safeEqual,
  setSessionCookie,
  siteStore,
  verifyAdminPassword,
} from "./shared.mjs";

export default async function login(request) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405, { Allow: "POST" });
  }
  if (!sameOriginRequest(request)) {
    return jsonResponse({ error: "Request origin was rejected." }, 403);
  }

  try {
    const body = await readJson(request, 16 * 1024);
    if (!body) return jsonResponse({ error: "Invalid JSON request body." }, 400);

    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const expectedUsername = adminUsername();
    const store = siteStore();
    const validPassword = await verifyAdminPassword(store, password);

    if (!safeEqual(username, expectedUsername) || !validPassword) {
      return jsonResponse({ error: "Invalid username or password." }, 401);
    }

    const token = await createSession(store, expectedUsername);
    return jsonResponse(
      { authenticated: true, username: expectedUsername },
      200,
      { "Set-Cookie": setSessionCookie(request, token) }
    );
  } catch (error) {
    if (error instanceof AdminSetupError) {
      return jsonResponse({ error: error.message }, 503);
    }
    console.error("Admin login failed:", error?.message || "unknown error");
    return jsonResponse({ error: "Photo service is temporarily unavailable." }, 500);
  }
}

export const config = {
  path: "/api/login",
  method: "POST",
  rateLimit: {
    action: "rate_limit",
    aggregateBy: "ip",
    windowSize: 60,
    windowLimit: 10,
  },
};
