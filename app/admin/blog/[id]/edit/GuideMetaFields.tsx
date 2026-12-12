"use client";

import { useState } from "react";
import {
  META_TITLE_MAX,
  META_DESCRIPTION_MAX,
  META_TITLE_IDEAL as TITLE_IDEAL,
  META_DESCRIPTION_IDEAL as DESCRIPTION_IDEAL,
} from "@/lib/guide-meta";

// Meta title & meta description fields for a guide, with live character counts and a preview of
// how the result could look in Google. Left blank, the page falls back to the guide's title and
// description, so the placeholders show exactly what would be used.

const inputClass =
  "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500";

export default function GuideMetaFields({
  metaTitle,
  metaDescription,
  fallbackTitle,
  fallbackDescription,
  url,
}: {
  metaTitle: string;
  metaDescription: string;
  fallbackTitle: string;
  fallbackDescription: string;
  url: string;
}) {
  const [title, setTitle] = useState(metaTitle);
  const [description, setDescription] = useState(metaDescription);

  const shownTitle = title.trim() || fallbackTitle;
  const shownDescription = description.trim() || fallbackDescription;

  return (
    <fieldset className="border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5">
      <legend className="px-2 text-sm font-bold text-slate-700">Search engine meta tags</legend>

      <div>
        <label htmlFor="meta_title" className="block text-sm font-bold text-slate-700 mb-2">
          Meta title <span className="text-slate-400 font-normal">(the blue link in Google &amp; the browser tab)</span>
        </label>
        <input
          id="meta_title"
          name="meta_title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={META_TITLE_MAX}
          placeholder={fallbackTitle}
          className={inputClass}
        />
        <Counter length={title.trim().length} ideal={TITLE_IDEAL} />
      </div>

      <div>
        <label htmlFor="meta_description" className="block text-sm font-bold text-slate-700 mb-2">
          Meta description <span className="text-slate-400 font-normal">(the snippet under the link in Google)</span>
        </label>
        <textarea
          id="meta_description"
          name="meta_description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={META_DESCRIPTION_MAX}
          placeholder={fallbackDescription || "No description yet"}
          className={`${inputClass} resize-none`}
        />
        <Counter length={description.trim().length} ideal={DESCRIPTION_IDEAL} />
      </div>

      <p className="text-xs text-slate-400">
        Leave a field blank to use the guide title or description above. Editing these doesn&apos;t change the
        guide&apos;s &ldquo;Last updated&rdquo; date.
      </p>

      <div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Google preview</p>
        <div className="rounded-xl border border-slate-200 bg-white p-4 break-words">
          <p className="text-xs text-slate-500 truncate">{url}</p>
          <p className="text-lg leading-snug text-blue-800 mt-1">{truncate(shownTitle, TITLE_IDEAL)}</p>
          <p className="text-sm text-slate-600 mt-1">{truncate(shownDescription, DESCRIPTION_IDEAL)}</p>
        </div>
        <p className="text-xs text-slate-400 mt-1.5">
          A rough guide: Google cuts by pixel width, not characters, and sometimes rewrites snippets.
        </p>
      </div>
    </fieldset>
  );
}

function Counter({ length, ideal }: { length: number; ideal: number }) {
  const over = length > ideal;
  return (
    <p className={`text-xs mt-1.5 ${over ? "text-amber-700" : "text-slate-400"}`}>
      {length} / {ideal} characters{over ? ". Google will probably cut this off." : ""}
    </p>
  );
}

function truncate(text: string, max: number) {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}
