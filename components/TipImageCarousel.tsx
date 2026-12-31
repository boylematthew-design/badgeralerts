"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// A row of images to swipe through. Swiping is the browser's own scrolling, & every image & caption
// is in the page from the start, so Google & AI tools can read all of them. The JavaScript here only
// runs the Previous & Next buttons, which are left out when everything already fits.
export default function TipImageCarousel({ label, children }: { label: string; children: ReactNode }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ fits: false, start: true, end: false });

  function measure() {
    const row = rowRef.current;
    if (!row) return;
    const furthest = row.scrollWidth - row.clientWidth;
    setState({ fits: furthest < 2, start: row.scrollLeft < 2, end: row.scrollLeft > furthest - 2 });
  }

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  // Moves to the next image that starts beyond the left edge, or back to the one before it.
  function move(direction: 1 | -1) {
    const row = rowRef.current;
    if (!row) return;
    const starts = [...row.children].map((el) => (el as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft);
    const target =
      direction === 1 ? starts.find((x) => x > row.scrollLeft + 2) : starts.findLast((x) => x < row.scrollLeft - 2);
    if (target === undefined) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: target, behavior: still ? "auto" : "smooth" });
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={rowRef} onScroll={measure} tabIndex={0} aria-label="Images. Swipe or use the arrow keys to see more." role="group" className="image-row">
        {children}
      </div>
      {!state.fits && (
        <div className="image-row-buttons">
          <button type="button" onClick={() => move(-1)} disabled={state.start} className="plain-btn">Previous image</button>
          <button type="button" onClick={() => move(1)} disabled={state.end} className="plain-btn">Next image</button>
        </div>
      )}
    </div>
  );
}
