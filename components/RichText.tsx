import Link from "next/link";
import { Fragment, type ReactNode } from "react";

// Text edited in the admin (service pages): a blank line starts a new paragraph and [link text](/page)
// makes a link. Nothing else is interpreted, and React escapes the text, so no HTML can get onto the
// page. Links must be a page on this site ("/...") or an https:// address; anything else stays as
// plain text. `replacements` swaps placeholders such as {guide} in a link's address.

const LINK_RE = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

function safeHref(href: string): string | null {
  if (/^\/(?!\/)/.test(href) || /^#[\w-]+$/.test(href)) return href;
  if (/^https:\/\/[^\s]+$/i.test(href)) return href;
  return null;
}

function renderLine(text: string, linkClass: string, replacements: Record<string, string>): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_RE)) {
    const [whole, label, rawHref] = match;
    const href = safeHref(rawHref.replace(/\{(\w+)\}/g, (m, key) => replacements[key] ?? m));
    out.push(text.slice(last, match.index));
    if (!href) {
      out.push(label);
    } else if (href.startsWith("https://")) {
      out.push(
        <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      );
    } else {
      out.push(
        <Link key={match.index} href={href} className={linkClass}>
          {label}
        </Link>
      );
    }
    last = match.index + whole.length;
  }
  out.push(text.slice(last));
  return out;
}

export default function RichText({
  text,
  className = "",
  linkClass = "text-accent-dark underline underline-offset-2 hover:opacity-80",
  replacements = {},
}: {
  text: string | null | undefined;
  className?: string;
  linkClass?: string;
  replacements?: Record<string, string>;
}) {
  if (!text?.trim()) return null;
  const paragraphs = text.trim().split(/\n\s*\n/);
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i} className={className}>
          {p.split("\n").map((line, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              {renderLine(line, linkClass, replacements)}
            </Fragment>
          ))}
        </p>
      ))}
    </>
  );
}
