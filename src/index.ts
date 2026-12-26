import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import { sessionMiddleware } from "hono-sessions";
import { loadAuth, sessionOptions } from "./middleware/sessions.ts";

const app = new Hono();

app.use(
  "*",
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      imgSrc: ["data:", "https:"],
      mediaSrc: ["https:"],
      frameSrc: ["https:"],
      baseUri: ["'none'"],
      formAction: ["'self'"],
    },
    xFrameOptions: false,
  }),
);
app.use("*", sessionMiddleware(sessionOptions));
app.use("*", loadAuth);

app.get("/", (c) => c.text("Hono!"));

export default app;
