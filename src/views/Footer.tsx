import type { Child } from "hono/jsx";
import { Actions } from "./Actions.tsx";

export const Footer = ({ children }: { children?: Child }) => (
  <footer id="footer">
    {children}
    <Actions />
  </footer>
);
