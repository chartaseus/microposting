import { defineMiddleware } from "hono/handler";
import { CookieStore, type SessionOptions } from "hono-sessions";

const loadAuth = defineMiddleware(async (c, next) => {
  const session = c.get("session");
  const isAuthenticated = session.get("authenticated") === true;
  if (isAuthenticated) {
    session.touch();
  }
  await next();
});

const requireAuth = defineMiddleware(async (c, next) => {
  if (!c.get("session").get("authenticated")) return c.redirect("/login");
  await next();
});

const store = new CookieStore();
const sessionOptions: SessionOptions = {
  store,
  encryptionKey: process.env.ENCRYPTION_KEY,
  expireAfterSeconds: 7 * 24 * 60 * 60, // Expire session after 7 * 24 hrs of inactivity
  autoExtendExpiration: false,
  cookieOptions: {
    sameSite: "Lax", // Recommended for basic CSRF protection in modern browsers
    path: "/", // Required for this library to work properly
    httpOnly: true, // Recommended to avoid XSS attacks
    secure: true, // must be transported over HTTPS. default: false
    maxAge: 7 * 24 * 60 * 60, // expires per session if not set
  },
};

export { loadAuth, requireAuth, sessionOptions };
