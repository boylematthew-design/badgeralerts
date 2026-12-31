"use client";

import { useState } from "react";
import Link from "next/link";

export interface GuideGroup {
  heading: string;
  guides: { href: string; name: string; title: string; tips: number }[];
}

// Every guide, grouped by topic, with a box to narrow the list down. The whole list is in the
// page's HTML from the start. The filter matches a guide's short name, full title or topic.
export default function GuideFinder({ groups }: { groups: GuideGroup[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = groups
    .map((group) => ({
      ...group,
      guides: group.guides.filter((guide) => {
        const text = `${guide.name} ${guide.title} ${group.heading}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.guides.length > 0);

  return (
    <>
      <div className="fields finder">
        <label>
          Find a guide
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try maps, Amazon or penalty" />
        </label>
      </div>
      <p role="status" className="finder-status">
        {shown.length === 0 ? "No guide matches that. Try a broader word." : ""}
      </p>
      <div className="cols cols-services index-groups">
        {shown.map((group) => (
          <section key={group.heading}>
            <h2>{group.heading}</h2>
            <ul className="rows">
              {group.guides.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href}>{guide.name}</Link>
                  <span>{guide.tips} tip{guide.tips === 1 ? "" : "s"}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
