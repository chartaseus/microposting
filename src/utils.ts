import type { Context } from "hono";
import { Marked } from "marked";
import type { PostForm } from "../types";

const md = new Marked({ breaks: true });

/**
 * Parses and validates the post create/edit form.
 *
 * Trims `raw_text`, renders it from Markdown, and merges the selected tags
 * with `newTag` using {@link stringifyTags}.
 *
 * @param c - The Hono request context containing the form body.
 * @returns The parsed form data, or `null` if `raw_text` is missing, isn’t a
 * string, or is empty after trimming. `tags` is a JSON array string or `null`,
 * and `undoDelete` is `undefined` if not submitted as a string.
 *
 * @example
 * const form = await readPostForm(c);
 * if (!form) return c.text("Post text is required", 400);
 */
async function readPostForm(c: Context): Promise<PostForm | null> {
  const body = await c.req.parseBody({ all: true });

  const raw_text =
    typeof body.raw_text === "string" ? body.raw_text.trim() : "";
  if (!raw_text) return null;

  const newTag = typeof body.newTag === "string" ? body.newTag.trim() : "";
  const tags = body.tags as string | string[] | undefined;

  return {
    raw_text,
    rendered_text: await md.parse(raw_text),
    tags: stringifyTags(tags, newTag),
    undoDelete:
      typeof body.undoDelete === "string" ? body.undoDelete : undefined,
  };
}

/**
 * Merges existing tags with a new tag and serializes the result to a JSON string.
 *
 * All tags are trimmed and lowercased. Empty values and duplicates are removed,
 * and the order of first appearance is preserved.
 *
 * @param tags - The existing tags: an array, a
 * single tag, or `undefined` if there are none. A string is treated as one tag;
 * it isn’t parsed as JSON or split by commas.
 * @param newTag - The tag to add. Pass an empty string to only
 * normalize the existing tags.
 * @returns A JSON array of unique tags, or `null` if no
 * non-empty tags remain.
 *
 * @example
 * stringifyTags(["JavaScript", " node "], "javascript");
 * // => '["javascript","node"]'
 *
 * @example
 * stringifyTags(undefined, "   ");
 * // => null
 */
function stringifyTags(tags: string[] | string | undefined, newTag: string) {
  const unique = [
    ...new Set(
      [tags ?? [], newTag]
        .flat()
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean),
    ),
  ];
  return unique.length ? JSON.stringify(unique) : null;
}

export { readPostForm };
