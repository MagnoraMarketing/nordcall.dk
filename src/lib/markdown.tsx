import Link from "next/link";
import type { ReactNode } from "react";

// Renders the small markdown subset used by blog articles. Content is authored in this repo (trusted),
// and is turned into React elements – never injected as raw HTML.

function inline(text: string, keyBase: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) parts.push(<strong key={`${keyBase}-b${index}`}>{match[1]}</strong>);
    else {
      const href = match[3];
      parts.push(href.startsWith("/")
        ? <Link key={`${keyBase}-l${index}`} href={href}>{match[2]}</Link>
        : <a key={`${keyBase}-l${index}`} href={href} target="_blank" rel="noopener">{match[2]}</a>);
    }
    last = pattern.lastIndex;
    index += 1;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function slugifyHeading(text: string) {
  return text.toLowerCase().replace(/[æ]/g, "ae").replace(/[ø]/g, "oe").replace(/[å]/g, "aa")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function headings(body: string) {
  return body.split("\n").filter((line) => line.startsWith("## ")).map((line) => {
    const text = line.slice(3).trim();
    return { id: slugifyHeading(text), text };
  });
}

export function Markdown({ body }: { body: string }) {
  const blocks = body.trim().split(/\n\s*\n/);
  return (
    <div className="prose-nc">
      {blocks.map((block, i) => {
        const key = `blk-${i}`;
        const lines = block.split("\n");
        if (block.startsWith("## ")) {
          const [first, ...rest] = lines;
          const text = first.slice(3).trim();
          return (
            <div key={key}>
              <h2 id={slugifyHeading(text)} className="scroll-mt-28">{text}</h2>
              {rest.length > 0 && <p>{inline(rest.join(" "), key)}</p>}
            </div>
          );
        }
        if (block.startsWith("### ")) {
          const [first, ...rest] = lines;
          return <div key={key}><h3>{first.slice(4)}</h3>{rest.length > 0 && <p>{inline(rest.join(" "), key)}</p>}</div>;
        }
        if (block.startsWith("> ")) return <blockquote key={key}>{inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), key)}</blockquote>;
        if (lines.every((l) => l.startsWith("- "))) {
          return <ul key={key}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2), `${key}-${j}`)}</li>)}</ul>;
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return <ol key={key}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\.\s/, ""), `${key}-${j}`)}</li>)}</ol>;
        }
        return <p key={key}>{inline(lines.join(" "), key)}</p>;
      })}
    </div>
  );
}
