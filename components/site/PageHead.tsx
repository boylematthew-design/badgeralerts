import type { ReactNode } from "react";
import Link from "next/link";

// The top of an inner page: an optional trail of links back up the site, the H1, an introduction &
// anything extra (e.g. dates). The thick rule underneath separates it from the page.
export default function PageHead({
  title,
  intro,
  crumbs = [],
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <div className="page-head">
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            {crumbs.map((crumb) => (
              <li key={crumb.href}>
                <Link href={crumb.href}>{crumb.label}</Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <h1>{title}</h1>
      {intro && <div className="page-intro">{typeof intro === "string" ? <p>{intro}</p> : intro}</div>}
      {children}
    </div>
  );
}
