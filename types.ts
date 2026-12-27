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
