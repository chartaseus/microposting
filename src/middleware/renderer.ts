import { jsxRenderer } from "hono/jsx-renderer";
import { Layout } from "../views/Layout";

// Wraps anything passed to `c.render(...)` in the shared <Layout>.
export const renderer = jsxRenderer(Layout);
