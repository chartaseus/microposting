import { serveStatic } from "@hono/bun";
import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import { trimTrailingSlash } from "hono/trailing-slash";
import { sessionMiddleware } from "hono-sessions";
import { renderer } from "./middleware/renderer.ts";
import { loadAuth, sessionOptions } from "./middleware/sessions.ts";
import { auth } from "./routes/auth.tsx";
import { onError, onNotFound } from "./routes/errors.tsx";
import { micro } from "./routes/micro.tsx";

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

app.use("/:filename{.+\\.css}", serveStatic({ root: "./src/public/" }));
app.get("/:filename{.+\\.css}", serveStatic({}));

app.use("*", sessionMiddleware(sessionOptions));
app.use("*", loadAuth);
app.use("*", renderer);
app.use(trimTrailingSlash());

app.route("/", auth);
app.route("/", micro);

app.notFound(onNotFound);
app.onError(onError);

export default app;
