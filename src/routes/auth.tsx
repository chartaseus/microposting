import bcrypt from "bcryptjs";
import { type Context, Hono } from "hono";
import { Login } from "../views/Login.tsx";

function loginPage(c: Context) {
  const session = c.get("session");
  if (session.get("authenticated")) return c.redirect("/");

  return c.render(
    <Login error={session.get("error") as string | undefined} />,
    { showFooter: false, title: "Log in" },
  );
}

async function login(c: Context) {
  const session = c.get("session");
  const { password } = await c.req.parseBody();

  if (typeof password !== "string" || !(await passwordMatches(password))) {
    session.flash("error", "Invalid password");
    return c.redirect("/login");
  }

  session.set("authenticated", true);
  return c.redirect("/");
}

function logout(c: Context) {
  c.get("session").deleteSession();
  return c.redirect("/");
}

async function passwordMatches(input: string): Promise<boolean> {
  const hash = process.env.PASSWORD_HASH;
  if (!hash) {
    console.error("PASSWORD_HASH is not set");
    return false;
  }
  try {
    return await bcrypt.compare(input, hash);
  } catch (e) {
    console.error("bcrypt compare failed (malformed PASSWORD_HASH?)", e);
    return false;
  }
}

const auth = new Hono();

auth.get("/login", loginPage);
auth.post("/login", login);
auth.post("/logout", logout);

export { auth };
