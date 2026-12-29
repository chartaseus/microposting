import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import type { Micro } from "../../types";
import { formatDate } from "../utils";

export const Article = ({
  micro,
  class: className,
  children,
}: {
  micro: Micro;
  class?: string;
  children?: Child;
}) => {
  const date = formatDate(micro.id);

  return (
    <article id={micro.id.toString()} class={className}>
      {raw(micro.rendered_text)}
      <div class="micro-footer">
        <div class="metadata">
          <small>{micro.tags.map((tag) => "#" + tag).join(", ")}</small>
          <small>
            {micro.is_deleted ? date : <a href={`/${micro.id}`}>{date}</a>}
          </small>
        </div>
        {children}
      </div>
    </article>
  );
};
