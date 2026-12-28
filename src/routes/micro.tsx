import { type Context, Hono } from "hono";
import { addPost, getTags } from "../database/queries";
import { requireAuth } from "../middleware/sessions";
import { readPostForm } from "../utils";
import { Form } from "../views/Form";

async function postPage(c: Context) {
  return c.render(<Form tags={getTags()} action="/post" />, {
    title: "Post",
  });
}

async function post(c: Context) {
  const form = await readPostForm(c);
  if (!form) return c.text("No posting empty micropost, I'm afraid", 400);

  addPost({
    id: Math.floor(Date.now() / 1000),
    raw_text: form.raw_text,
    rendered_text: form.rendered_text,
    tags: form.tags,
  });

  return c.redirect("/");
}

const micro = new Hono();

micro.get("/post", requireAuth, postPage);
micro.post("/post", requireAuth, post);

export { micro };
