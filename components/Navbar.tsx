import Link from "next/link";
import Bars from "@/components/site/Bars";
import NavCloser from "@/components/site/NavCloser";
import { siteClass } from "@/components/site/fonts";
import { getSiteNav } from "@/lib/site-nav";
import { TOOLS } from "@/lib/tools";

// /book redirects to the booking tool (see next.config.ts), so it opens in a new tab.
function BookLink({ className }: { className?: string }) {
  return (
    <a href="/book" target="_blank" rel="noopener noreferrer" className={className}>
      Book a call
    </a>
  );
}

const mobileLinks = [
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Guides" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/tools", label: "Tools" },
  { href: "/consulting", label: "Consulting" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Public site header. Every menu link is in the page's HTML whether or not the menu is open, so
// Google & AI crawlers can follow them. Menu names & groups live in lib/site-groups.ts.
export default async function Navbar() {
  const { guideGroups, serviceGroups, guideCount } = await getSiteNav();
  const perColumn = Math.ceil(TOOLS.length / 4);
  const toolColumns = [0, 1, 2, 3].map((i) => TOOLS.slice(i * perColumn, (i + 1) * perColumn));

  return (
    <header className={`${siteClass} site-header`}>
      <NavCloser />
      <div className="wrap">
        <Link href="/" className="site-logo">
          <Bars />
          Compounding Wins
        </Link>

        <nav className="site-nav" aria-label="Main">
          <details name="site-nav">
            <summary>Services</summary>
            <div className="site-drop">
              <div className="wrap">
                {serviceGroups.map((group) => (
                  <div key={group.heading}>
                    <strong>{group.heading}</strong>
                    {group.items.map((item) => (
                      <Link key={item.slug} href={item.href}>{item.name}</Link>
                    ))}
                  </div>
                ))}
                <Link href="/services" className="drop-all">All services & prices</Link>
                <Link href="/consulting" className="drop-all">One-to-one consulting</Link>
              </div>
            </div>
          </details>
          <details name="site-nav">
            <summary>Guides</summary>
            <div className="site-drop">
              <div className="wrap">
                {guideGroups.map((group) => (
                  <div key={group.heading}>
                    <strong>{group.heading}</strong>
                    {group.items.filter((item) => item.inMenu !== false).map((item) => (
                      <Link key={item.slug} href={item.href}>{item.name}</Link>
                    ))}
                  </div>
                ))}
                <Link href="/blog" className="drop-all">All {guideCount} guides</Link>
              </div>
            </div>
          </details>
          <details name="site-nav">
            <summary>Tools</summary>
            <div className="site-drop">
              <div className="wrap">
                {toolColumns.map((tools, i) => (
                  <div key={i}>
                    {tools.map((tool) => (
                      <Link key={tool.slug} href={`/tools/${tool.slug}`}>{tool.shortName}</Link>
                    ))}
                  </div>
                ))}
                <Link href="/tools" className="drop-all">All tools</Link>
              </div>
            </div>
          </details>
          <Link href="/case-studies">Case studies</Link>
          <Link href="/about">About</Link>
          <BookLink className="site-btn" />
        </nav>

        <details className="site-burger">
          <summary>Menu</summary>
          <nav className="site-drop" aria-label="Main">
            <div className="wrap">
              {mobileLinks.map((link) => (
                <Link key={link.href} href={link.href}>{link.label}</Link>
              ))}
              <BookLink />
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
