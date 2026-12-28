import { raw } from "hono/html";
import type { Micro } from "../../types.ts";
import { formatDate } from "../utils.ts";
import { Footer } from "./Footer.tsx";

export const Microposting = ({ micros }: { micros: Micro[] }) => (
  <>
    {/* this <title> line is hoisted into the <head> of the page.
        (yes you can modify the title) */}
    <title>Microposting</title>

    {/* this is the start of the <body> part of your microposts public page.
         customize/restructure it to your heart's content. */}

    <header>
      <h1>microposting</h1>
      <p>
        <i>for posters who like posting</i>
      </p>
      <nav>
        <a href="#footer">About</a> •{" "}
        <a href="https://chartaseus.github.io/micros">↖ Fatiya’s micros</a>
      </nav>
    </header>

    <main>
      {micros?.map((micro) => {
        return (
          <article id={micro.id.toString()}>
            {raw(micro.rendered_text)}
            <div class="metadata">
              <small>{micro.tags.map((tag) => "#" + tag).join(", ")}</small>
              <small>
                {<a href={`/${micro.id}`}>{formatDate(micro.id, "short")}</a>}
              </small>
            </div>
          </article>
        );
      })}
      {micros?.length === 100 && (
        <p>Only the most recent 100 micros are shown.</p>
      )}
    </main>

    {/* this is a JSX component. has the id "footer" if you want to style or link to it.
         you can use vanilla HTML <footer>, but you will lose the login-aware navigation links. */}
    <Footer>
      <p>
        This is a single-user self-hosted microposting app.{" "}
        <a href="https://github.com/chartaseus/microposting">Fork this repo</a>{" "}
        to create your own microposting page.
      </p>
    </Footer>

    {/* </body> */}
  </>
);
