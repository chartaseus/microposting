import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";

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

app.get("/", (c) => c.text("Hono!"));

export default app;
