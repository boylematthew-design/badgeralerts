"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import LinkedInIcon from "./LinkedInIcon";

const LINKEDIN_URL = "https://www.linkedin.com/in/mattboyle3/";

// /book redirects to the booking tool (see next.config.ts). Outlined so it sits
// beside the solid "Work with me" button without competing with it.
const BOOK_URL = "/book";
const bookClass =
  "border border-accent text-accent-dark rounded-[8px] font-semibold text-[14px] px-5 py-2.5 hover:bg-accent-light transition-colors active:translate-y-px";

const navLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/tools", label: "Tools" },
  { href: "/consulting", label: "Consulting" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-paper/[0.92] backdrop-blur-[12px]">
      <div className="flex items-center justify-between px-7 lg:px-12 h-[68px]">
        <Link href="/" aria-label="Compounding Wins home" className="flex items-center" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[14px] text-mid px-2 xl:px-3 py-2 hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop right actions */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Matthew Boyle's LinkedIn profile"
            className="hidden xl:flex w-9 h-9 rounded-full border border-border items-center justify-center text-mid hover:text-ink hover:border-border-strong transition-colors"
          >
            <LinkedInIcon />
          </a>
          {/* Below lg the header is too tight for all this, so the menu button takes over; LinkedIn waits until xl */}
          <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className={`whitespace-nowrap ${bookClass}`}>
            Book a call
          </a>
          <Link
            href="/contact"
            className="btn-light whitespace-nowrap text-[14px] px-5 py-2.5 active:translate-y-px"
          >
            Work with me
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="lg:hidden w-9 h-9 flex items-center justify-center text-ink flex-shrink-0"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-paper px-7 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[14px] text-mid px-2 py-2.5 hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={`mt-2 text-center ${bookClass}`}
          >
            Book a call
          </a>
          <div className="flex items-center gap-3 mt-2 pt-3 border-t border-border">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Matthew Boyle's LinkedIn profile"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-mid flex-shrink-0"
            >
              <LinkedInIcon />
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex-1 text-center btn-light text-[14px] px-5 py-2.5"
            >
              Work with me
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
