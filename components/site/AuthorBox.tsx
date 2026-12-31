import Image from "next/image";
import Link from "next/link";

// Who wrote the page & how to talk to them. Closes guides, service pages & case studies.
// /book redirects to the booking tool (see next.config.ts).
export default function AuthorBox() {
  return (
    <aside className="author-box" aria-label="About the author">
      <Image src="/matthew-boyle.png" alt="Matthew Boyle" width={96} height={96} />
      <div>
        <p className="author-name">
          <Link href="/author/matthew-boyle">Matthew Boyle</Link>
        </p>
        <p className="soft">Digital marketing consultant, 20 years&apos; experience</p>
        <p>I&apos;m available for a one-off consultation or ongoing support, & you&apos;ll always work with me directly.</p>
        <a href="/book" target="_blank" rel="noopener noreferrer" className="site-btn">
          Book a free call
        </a>
      </div>
    </aside>
  );
}
