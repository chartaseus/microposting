declare module "hono" {
  interface ContextRenderer {
    // biome-ignore lint/style: Hono already declares ContextRenderer as an interface
    (
      content: string | Promise<string>,
      props?: {
        showHeader?: boolean;
        showFooter?: boolean;
        title?: string;
        stylesheet?: string;
      },
    ): Response | Promise<Response>;
  }
}

interface PostForm {
  raw_text: string;
  rendered_text: string;
  tags: string | null; // JSON string as stored in db
  undoDelete?: string; // only present on edit form of a deleted post
}

interface Micro {
  id: number;
  raw_text: string;
  rendered_text: string;
  tags: string[];
  modified: number | null;
  is_deleted: 0 | 1;
}

interface Record {
  id: number;
  raw_text: string;
  rendered_text: string;
  tags?: string;
  modified?: number;
  is_deleted: 0 | 1;
}

export type { Micro, PostForm, Record };
