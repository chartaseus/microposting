import type { Context } from "hono";

function onNotFound(c: Context) {
  c.status(404);
  return c.render(
    <main>
      <p>You’ve strayed too far.</p>
      <p>
        <a href="/">← go home</a>
      </p>
    </main>,
    { title: "Not found" },
  );
}

function onError(err: Error, c: Context) {
  console.error(err);
  return c.html(
    `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Error</title>
<link rel="stylesheet" href="/styles.css">
<p>Whoa wat iz diz?
<p><a href="/">(← go home for now?)</a>`,
    500,
  );
}

export { onError, onNotFound };
