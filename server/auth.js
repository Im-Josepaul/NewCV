import crypto from "node:crypto";

/**
 * Protects /api/admin/* endpoints using ADMIN_API_KEY from environment.
 * Accepts either:
 *   - Authorization: Bearer <ADMIN_API_KEY>
 *   - X-Admin-Token: <ADMIN_API_KEY>
 * Fails closed (503) if ADMIN_API_KEY is not configured.
 */
export function requireAdminAuth(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY;

  if (!configuredKey) {
    return res.status(503).json({
      error: "Admin API is disabled: ADMIN_API_KEY is not configured on the server.",
    });
  }

  const authHeader = req.get("authorization") ?? "";
  const bearerToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  const headerToken = (req.get("x-admin-token") ?? "").trim();
  const providedToken = bearerToken || headerToken;

  if (!providedToken) {
    return res.status(401).json({ error: "Missing admin authentication token." });
  }

  const expectedBuf = Buffer.from(configuredKey, "utf8");
  const providedBuf = Buffer.from(providedToken, "utf8");

  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return res.status(401).json({ error: "Invalid admin authentication token." });
  }

  return next();
}
