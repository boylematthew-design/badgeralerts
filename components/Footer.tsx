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
                  <Link href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
