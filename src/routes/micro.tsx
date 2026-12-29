import { type Context, Hono } from "hono";
import {
  addPost,
  editPost,
  getAllPosts,
  getPostById,
  getPublicPosts,
  getTags,
  softDeletePost,
} from "../database/queries";
import { requireAuth } from "../middleware/sessions";
import { readPostForm } from "../utils";
import { Article } from "../views/Article";
import { Form } from "../views/Form";
import { Manage } from "../views/Manage";
import { Microposting } from "../views/Microposting";

async function postPage(c: Context) {
  return c.render(<Form tags={getTags()} action="/post" />, {
    title: "Post",
  });
}

async function post(c: Context) {
  const form = await readPostForm(c);
  if (!form) return c.text("No posting empty micro, I'm afraid", 400);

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

async function editPage(c: Context) {
  const id = parseInt(c.req.param("id") ?? "", 10);
  const micro = await getPostById(id);
  if (!micro) return c.notFound();
  const tags = getTags();
  return c.render(<Form micro={micro} tags={tags} action={`/${id}/edit`} />, {
    title: "Edit",
  });
}

async function edit(c: Context) {
  const id = Number(c.req.param("id"));
  const form = await readPostForm(c);
  if (!form) return c.text("No posting empty micro, I'm afraid", 400);

  // the form only shows "Undo delete?" radio on deleted posts.
  // "1" = yes, restore it; "0" = no, keep it deleted. absent = a live post
  const is_deleted = form.undoDelete === "0" ? 1 : 0;

  const updated = editPost({
    id,
    raw_text: form.raw_text,
    rendered_text: form.rendered_text,
    tags: form.tags,
    modified: Math.floor(Date.now() / 1000),
    is_deleted,
  });
  if (!updated) return c.notFound();

  return c.redirect(`/manage#${id}`);
}

async function softDelete(c: Context) {
  const id = Number(c.req.param("id"));
  if (!(softDeletePost(id))) return c.notFound();
  return c.redirect(`/manage#${id}`);
}

const ID = "/:id{[0-9]+}";

const micro = new Hono();

micro.get("/", frontPage);
micro.get(ID, microPage);

micro.get("/post", requireAuth, postPage);
micro.post("/post", requireAuth, post);
micro.get("/manage", requireAuth, managePage);
micro.get(`${ID}/edit`, requireAuth, editPage);
micro.post(`${ID}/edit`, requireAuth, edit);
micro.post(`${ID}/delete`, requireAuth, softDelete);

export { micro };
