"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const MENUS = ".site-header details";

// The header menus are plain <details>, so they open without JavaScript. This closes them on
// Escape, on a click elsewhere & after moving to another page.
export default function NavCloser() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>(MENUS).forEach((d) => (d.open = false));
  }, [pathname]);

  useEffect(() => {
    const menus = () => document.querySelectorAll<HTMLDetailsElement>(`${MENUS}[open]`);
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      menus().forEach((d) => {
        // Also close when a link inside is followed, in case it points at the current page.
        if (!d.contains(target) || target.closest("a")) d.open = false;
      });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      menus().forEach((d) => {
        d.open = false;
        d.querySelector("summary")?.focus();
      });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
