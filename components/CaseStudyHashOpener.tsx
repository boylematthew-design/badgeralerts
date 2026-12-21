"use client";

import { useEffect } from "react";

// Case studies used to be accordions on the services pages, opened by links like
// /services/local-seo#case-study-gallows-pole. They now have their own pages, so this sends anyone
// arriving with one of those old links to /case-studies/gallows-pole. Only ids made of lowercase
// letters, numbers & hyphens are followed, and only to a path on this site. Renders nothing.
export default function CaseStudyHashOpener() {
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const match = /^case-study-([a-z0-9-]{1,60})$/.exec(hash);
    if (match) window.location.replace(`/case-studies/${match[1]}`);
  }, []);

  return null;
}
