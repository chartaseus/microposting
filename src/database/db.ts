import { Database } from "bun:sqlite";

const DB_PATH = "./data/microposting.sqlite";

export const db = new Database(DB_PATH, { create: true, strict: true });

db.run(`
  CREATE TABLE IF NOT EXISTS "micros" (
    "id"            INTEGER PRIMARY KEY,
    "raw_text"      TEXT    NOT NULL,
    "rendered_text" TEXT,
    "tags"          TEXT,
    "modified"      INTEGER,
    "is_deleted"    BOOLEAN DEFAULT(FALSE)
    );
`);
