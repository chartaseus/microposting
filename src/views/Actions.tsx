import { useRequestContext } from "hono/jsx-renderer";

export const Actions= () => {
  const c = useRequestContext();
  const authenticated = c.get("session").get("authenticated");
  const link = (path: string) => (c.req.path === path ? "#" : path);

  return (
    <nav class="actions">
      {authenticated
        ? (
          <>
            <a href={link("/post")}>Post</a>
            <a href={link("/manage")}>Manage</a>
            <form method="post" action="/logout">
              <button type="submit">Log out</button>
            </form>
          </>
        )
        : <a href="/login">Log in</a>}
    </nav>
  );
};
