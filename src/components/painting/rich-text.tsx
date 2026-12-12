import type { ReactNode } from "react";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

// Renders plain copy with inline [anchor text](/path/) links as crawlable <a> tags.
// Keeping copy as strings (config / data files) while still allowing contextual
// internal links.
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(
      <a
        key={`${i}-${m[2]}`}
        href={m[2]}
        className="font-semibold text-accent-text underline underline-offset-4 transition-colors hover:text-primary"
      >
        {m[1]}
      </a>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
