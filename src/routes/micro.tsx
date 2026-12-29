import { type Context, Hono } from "hono";
import {
  addPost,
  getAllPosts,
  getPostById,
  getPublicPosts,
  getTags,
} from "../database/queries";
import { requireAuth } from "../middleware/sessions";
import { readPostForm } from "../utils";
import { Form } from "../views/Form";
import { Manage } from "../views/Manage";
import { Microposting } from "../views/Microposting";
import { Article } from "../views/Article";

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

async function microPage(c: Context) {
  const id = Number(c.req.param("id"));
  const micro = await getPostById(id);
  if (!micro || micro.is_deleted) return c.notFound();

  return c.render(<Article micro={micro} />, {
    title: "μ",
    stylesheet: "/microposting.css",
  });
}

async function managePage(c: Context) {
  return c.render(<Manage micros={getAllPosts()} />, { title: "Manage" });
}

const ID = "/:id{[0-9]+}";

const micro = new Hono();

micro.get("/", frontPage);
micro.get(ID, microPage);

micro.get("/post", requireAuth, postPage);
micro.post("/post", requireAuth, post);
micro.get("/manage", requireAuth, managePage);

export { micro };
