import {
  verifyPasswordHash,
  safeEqual,
  signSessionToken,
  setSessionCookie,
  clearSessionCookie,
  parseCookies,
  verifySessionToken,
} from "./_auth.js";
import { readAdminStore, isPersistentStorageConfigured } from "./_store.js";

export default async function handler(req, res) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const defaultEmail = process.env.ADMIN_EMAIL || "ayeshakhalil880@gmail.com";

  if (req.method === "GET") {
    if (!adminPassword) {
      return res.status(200).json({
        ok: true,
        authenticated: false,
        configured: false,
        persistentStorage: isPersistentStorageConfigured(),
      });
    }
    const cookies = parseCookies(req);
    const session = verifySessionToken(cookies.mxk_admin_session);
    return res.status(200).json({
      ok: true,
      configured: true,
      authenticated: Boolean(session),
      email: session?.email || null,
      persistentStorage: isPersistentStorageConfigured(),
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { action, email, password } = req.body || {};

  if (action === "logout") {
    clearSessionCookie(res);
    return res.status(200).json({ ok: true, authenticated: false });
  }

  if (action === "login") {
    if (!adminPassword) {
      return res.status(503).json({
        ok: false,
        status: "not_configured",
        error: "ADMIN_PASSWORD is not configured in Vercel environment variables.",
      });
    }

    const store = await readAdminStore();
    const expectedEmail = (store.settings.adminEmail || defaultEmail).trim().toLowerCase();
    const suppliedEmail = String(email || "").trim().toLowerCase();
    const suppliedPassword = String(password || "");

    const emailOk = safeEqual(suppliedEmail, expectedEmail);
    const passwordOk = store.settings.passwordHash
      ? verifyPasswordHash(suppliedPassword, store.settings.passwordHash)
      : safeEqual(suppliedPassword, adminPassword);

    if (!emailOk || !passwordOk) {
      return res.status(401).json({ ok: false, error: "Invalid admin email or password." });
    }

    const token = signSessionToken(expectedEmail);
    setSessionCookie(res, token);
    return res.status(200).json({
      ok: true,
      authenticated: true,
      email: expectedEmail,
      persistentStorage: isPersistentStorageConfigured(),
    });
  }

  return res.status(400).json({ ok: false, error: "Invalid auth action." });
}
