import Link from "next/link";
import Bars from "./Bars";

// Homepage section heading: bars, title & an optional "see all" link on the right.
export default function SectionHead({ title, id, link }: { title: string; id: string; link?: { href: string; label: string } }) {
  return (
    <div className="section-head">
      <h2 id={id}>
        <Bars />
        {title}
      </h2>
      {link && <Link href={link.href}>{link.label}</Link>}
    </div>
  );
}
