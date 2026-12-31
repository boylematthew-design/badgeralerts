import Link from "next/link";
import { siteClass } from "@/components/site/fonts";
import { siteFooterLinks } from "@/lib/footer-links";

// Public site footer. Links live in lib/footer-links.ts.
export default function Footer() {
  return (
    <footer className={`${siteClass} site-footer`}>
      <div className="wrap">
        {siteFooterLinks.map((section) => (
          <div key={section.heading}>
            <h2>{section.heading}</h2>
            <ul>
              {section.links.map((link) => (
                <li key={link.label}>
                  {/* Plain links for other sites: <Link> would fetch them (& /book, which redirects
                      to Google) in the background as soon as the footer came into view. */}
                  {link.external ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  ) : (
                    <Link href={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
