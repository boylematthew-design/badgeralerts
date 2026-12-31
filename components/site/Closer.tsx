import type { ReactNode } from "react";
import Link from "next/link";

// The last section of a page: one question or offer, a line of text & one button.
export default function Closer({ title, body, href, label }: { title: ReactNode; body: ReactNode; href: string; label: string }) {
  return (
    <section className="band band-tint">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="closer-text">{body}</p>
        <Link href={href} className="site-btn">{label}</Link>
      </div>
    </section>
  );
}
