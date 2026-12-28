import { type Context, Hono } from "hono";
import { addPost, getPublicPosts, getTags } from "../database/queries";
import { requireAuth } from "../middleware/sessions";
import { readPostForm } from "../utils";
import { Form } from "../views/Form";
import { Microposting } from "../views/Microposting";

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

async function frontPage(c: Context) {
  const micros = getPublicPosts();
  const wantsJson = c.req.query("json") === "1";

  if (wantsJson) {
    return c.json(micros);
  } else {
    return c.render(<Microposting micros={micros} />, {
      showHeader: false,
      showFooter: false,
      stylesheet: "/microposting.css",
    });
  }
}

const micro = new Hono();

micro.get("/", frontPage);
micro.get("/post", requireAuth, postPage);
micro.post("/post", requireAuth, post);

export { micro };
