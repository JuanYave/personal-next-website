import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      {...props}
      className="mt-12 border-t border-border pt-8 text-2xl font-bold text-primary"
    />
  ),
  h3: (props) => (
    <h3 {...props} className="mt-8 text-xl font-semibold text-primary" />
  ),
  p: (props) => (
    <p {...props} className="mt-4 text-base leading-7 text-secondary" />
  ),
  ul: (props) => <ul {...props} className="mt-4 space-y-3 pl-5 text-secondary" />,
  ol: (props) => <ol {...props} className="mt-4 space-y-3 pl-5 text-secondary" />,
  li: (props) => <li {...props} className="leading-7" />,
  strong: (props) => <strong {...props} className="font-semibold text-primary" />,
  a: (props) => (
    <a
      {...props}
      className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover"
    />
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="mt-6 rounded-2xl border-l-4 border-accent bg-[color:var(--accent-soft)] px-5 py-4 text-secondary"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="rounded bg-[color:var(--accent-soft)] px-1.5 py-0.5 font-mono text-sm text-primary"
    />
  ),
  pre: (props) => (
    <pre
      {...props}
      className="mt-6 overflow-x-auto rounded-2xl border border-border bg-[#171717] p-4 text-sm text-white"
    />
  ),
  hr: () => <hr className="my-10 border-border" />,
};
