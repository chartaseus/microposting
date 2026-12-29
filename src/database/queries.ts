import type { Micro, Record } from "../../types";
import { db } from "./db";

const TABLE = "micros";

// returns false if a post already exists within the last ~2 seconds.
// intentional: swallows double-click submits, the first post is already saved.
// (the window is 2s, not 1s, so a double click straddling a second boundary is still caught)
function addPost({
  id,
  raw_text,
  rendered_text,
  tags,
}: {
  id: number;
  raw_text: string;
  rendered_text: string;
  tags: string | null;
}): boolean {
  const result = db
    .query(`INSERT INTO ${TABLE} (id, raw_text, rendered_text, tags)
          SELECT :id, :raw_text, :rendered_text, :tags
          WHERE NOT EXISTS (SELECT 1 FROM ${TABLE} WHERE id >= :id - 1)
          RETURNING id;`)
    .get({ id, raw_text, rendered_text, tags });

  return !!result;
}

function getTags() {
  const result = db
    .query(`SELECT DISTINCT tag_item.value AS tag
        FROM ${TABLE}, json_each(${TABLE}.tags) AS tag_item
        WHERE tags IS NOT NULL
        ORDER BY tag;`)
    .all() as { tag: string }[];

  return result.map((row) => row.tag as string);
}

/** get all undeleted microposts */
function getPublicPosts(): Micro[] {
  const rows = db
    .query(
      `SELECT *
      FROM ${TABLE}
      WHERE is_deleted = FALSE
      ORDER BY id DESC
      LIMIT 100;`,
    )
    .all() as Record[];

  return rows.map(toMicro);
}

/** get all micros including deleted ones */
function getAllPosts(): Micro[] {
  const rows = db
    .query(`SELECT * FROM ${TABLE} ORDER BY id DESC;`)
    .all() as Record[];

  return rows.map(toMicro);
}

async function getPostById(id: number): Promise<Micro | undefined> {
  const result = (await db
    .query(`SELECT * FROM ${TABLE} WHERE id = ?;`)
    .get(id)) as Record;

  return result ? toMicro(result) : undefined;
}

function editPost({
  id,
  raw_text,
  rendered_text,
  tags,
  modified,
  is_deleted,
}: {
  id: number;
  raw_text: string;
  rendered_text: string;
  tags: string | null;
  modified: number;
  is_deleted: 0 | 1;
}): boolean {
  const result = db
    .query(`UPDATE ${TABLE}
            SET raw_text = :raw_text,
              rendered_text = :rendered_text,
              tags = :tags,
              modified = :modified,
              is_deleted = :is_deleted
            WHERE id = :id
            RETURNING id;`)
    .values({ id, raw_text, rendered_text, tags, modified, is_deleted });

  return result.length > 0;
}

function softDeletePost(id: number): boolean {
  const result = db
    .query(`UPDATE ${TABLE}
            SET is_deleted = TRUE
            WHERE id = ?
            RETURNING is_deleted;`)
    .values(id);

  return !!result[0]?.[0];
}

function toMicro(row: Record): Micro {
  return {
    id: Number(row.id),
    raw_text: String(row.raw_text),
    rendered_text: String(row.rendered_text ?? ""),
    tags: row.tags == null ? [] : JSON.parse(String(row.tags)),
    modified: row.modified == null ? null : Number(row.modified),
    is_deleted: row.is_deleted ? 1 : 0,
  };
}

export {
  addPost,
  editPost,
  getAllPosts,
  getPostById,
  getPublicPosts,
  getTags,
  softDeletePost,
};
