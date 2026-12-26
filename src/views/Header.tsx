export const Header = ({ title }: { title?: string }) => (
  <header id="top">
    <title>{title ? `Microposting | ${title}` : "Microposting"}</title>
    <h1>
      <a href="/">Microposting</a>
      {title && ` / ${title}`}
    </h1>
  </header>
);
