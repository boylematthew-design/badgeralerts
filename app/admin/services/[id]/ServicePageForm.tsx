"use client";

import { useActionState, useState, type ReactNode } from "react";
import { updateServicePage, type SaveState } from "../actions";
import {
  LIMITS,
  META_DESCRIPTION_IDEAL,
  META_TITLE_IDEAL,
  SERVICE_GRAPHICS,
  type PricingFeature,
  type ServiceItem,
  type ServicePage,
} from "@/lib/service-pages";

// Edits every part of a service page. The services and pricing lists are sent as JSON in hidden
// fields and fully re-checked on the server (cleanServicePage in lib/service-pages.ts).

const inputClass =
  "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white";
const labelClass = "block text-sm font-bold text-slate-700 mb-2";
const hintClass = "text-slate-400 font-normal";
const smallButton = "text-xs font-bold text-slate-500 hover:text-slate-800 disabled:opacity-30";

const RICH_TEXT_HINT = "A blank line starts a new paragraph. Links: [link text](/contact).";

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-sm">
      <legend className="sr-only">{title}</legend>
      <div>
        <h2 className="text-lg font-extrabold text-slate-900">{title}</h2>
        {hint && <p className="text-xs text-slate-500 mt-1">{hint}</p>}
      </div>
      {children}
    </fieldset>
  );
}

function Field({
  name,
  label,
  hint,
  defaultValue,
  max,
  rows,
  required,
  mono,
}: {
  name: string;
  label: string;
  hint?: string;
  defaultValue: string | null;
  max: number;
  rows?: number;
  required?: boolean;
  mono?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label} {hint && <span className={hintClass}>({hint})</span>}
      </label>
      {rows ? (
        <textarea id={name} name={name} rows={rows} maxLength={max} defaultValue={defaultValue ?? ""} required={required} className={inputClass} />
      ) : (
        <input id={name} name={name} maxLength={max} defaultValue={defaultValue ?? ""} required={required} className={`${inputClass} ${mono ? "font-mono" : ""}`} />
      )}
    </div>
  );
}

function CountedField({
  name,
  label,
  hint,
  initial,
  max,
  ideal,
  rows,
  placeholder,
}: {
  name: string;
  label: string;
  hint: string;
  initial: string | null;
  max: number;
  ideal: number;
  rows?: number;
  placeholder?: string;
}) {
  const [value, setValue] = useState(initial ?? "");
  const length = value.trim().length;
  const props = {
    id: name,
    name,
    value,
    maxLength: max,
    placeholder,
    className: inputClass,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(e.target.value),
  };
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label} <span className={hintClass}>({hint})</span>
      </label>
      {rows ? <textarea rows={rows} {...props} /> : <input {...props} />}
      <p className={`text-xs mt-1.5 ${length > ideal ? "text-amber-700" : "text-slate-400"}`}>
        {length} / {ideal} characters{length > ideal ? ". Google will probably cut this off." : ""}
      </p>
    </div>
  );
}

function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function ServicePageForm({
  page,
  guides,
}: {
  page: ServicePage;
  guides: { id: string; title: string }[];
}) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(updateServicePage, {});
  const [services, setServices] = useState<ServiceItem[]>(page.services ?? []);
  const [features, setFeatures] = useState<PricingFeature[]>(page.pricing_features ?? []);

  const setService = (i: number, patch: Partial<ServiceItem>) =>
    setServices((list) => list.map((s, k) => (k === i ? { ...s, ...patch } : s)));
  const setFeature = (i: number, patch: Partial<PricingFeature>) =>
    setFeatures((list) => list.map((f, k) => (k === i ? { ...f, ...patch } : f)));

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="id" value={page.id} />
      <input type="hidden" name="services" value={JSON.stringify(services)} />
      <input type="hidden" name="pricing_features" value={JSON.stringify(features)} />

      <Section title="Page settings">
        <Field name="service_name" label="Service name" hint="as it reads mid-sentence, e.g. “Google Maps marketing”" defaultValue={page.service_name} max={LIMITS.serviceName} required />
        <div>
          <Field name="slug" label="URL slug" hint="lowercase, hyphens only" defaultValue={page.slug} max={LIMITS.slug} required mono />
          <p className="text-xs text-slate-400 mt-1.5">Changing this changes the page address. Old links won&apos;t redirect, so avoid changing it once live.</p>
        </div>
        <div>
          <label htmlFor="guide_id" className={labelClass}>
            Linked guide <span className={hintClass}>(the guide links to this page, & {"{guide}"} in the header intro links to the guide)</span>
          </label>
          <select id="guide_id" name="guide_id" defaultValue={page.guide_id ?? ""} className={inputClass}>
            <option value="">No guide</option>
            {guides.map((g) => (
              <option key={g.id} value={g.id}>{g.title}</option>
            ))}
          </select>
        </div>
        <Field name="summary" label="Summary" hint="shown on the /services list" defaultValue={page.summary} max={LIMITS.summary} rows={2} />
        <div className="flex items-center gap-3">
          <input type="checkbox" name="published" id="published" defaultChecked={page.published} className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500" />
          <label htmlFor="published" className="text-sm font-bold text-slate-700">Published</label>
        </div>
      </Section>

      <Section title="Search engine meta tags" hint="Left blank, the title falls back to the page title & the description to the summary.">
        <CountedField name="meta_title" label="Meta title" hint="the blue link in Google & the browser tab" initial={page.meta_title} max={LIMITS.metaTitle} ideal={META_TITLE_IDEAL} placeholder={`${page.hero_title} | Compounding Wins`} />
        <CountedField name="meta_description" label="Meta description" hint="the snippet under the link in Google" initial={page.meta_description} max={LIMITS.metaDescription} ideal={META_DESCRIPTION_IDEAL} rows={3} placeholder={page.summary ?? ""} />
      </Section>

      <Section title="Header" hint={RICH_TEXT_HINT + " {guide} is the linked guide's address, e.g. [my free guide]({guide})."}>
        <Field name="hero_title" label="Page title (H1)" defaultValue={page.hero_title} max={LIMITS.heroTitle} required />
        <Field name="hero_intro" label="Header intro" hint="the context paragraph in the dark header" defaultValue={page.hero_intro} max={LIMITS.longText} rows={7} />
      </Section>

      <Section title="Intro text" hint={RICH_TEXT_HINT}>
        <Field name="intro_text" label="Intro text" hint="above the services list" defaultValue={page.intro_text} max={LIMITS.longText} rows={5} />
      </Section>

      <Section title="Services" hint="Each service gets a quick link at the top of the list.">
        <Field name="services_heading" label="Heading" defaultValue={page.services_heading} max={LIMITS.heading} />
        <Field name="services_intro" label="Intro" defaultValue={page.services_intro} max={LIMITS.mediumText} rows={2} />

        {services.map((s, i) => (
          <div key={i} className="border border-emerald-200 bg-emerald-50/40 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-sm font-bold text-slate-700">Service {i + 1}</span>
              <div className="flex items-center gap-3">
                <button type="button" className={smallButton} disabled={i === 0} onClick={() => setServices((l) => move(l, i, i - 1))}>↑ Up</button>
                <button type="button" className={smallButton} disabled={i === services.length - 1} onClick={() => setServices((l) => move(l, i, i + 1))}>↓ Down</button>
                <button type="button" className="text-xs font-bold text-red-500 hover:text-red-600" onClick={() => setServices((l) => l.filter((_, k) => k !== i))}>Remove</button>
              </div>
            </div>
            <input aria-label={`Service ${i + 1} title`} placeholder="Title, e.g. Monthly Google Business Profile reporting" required maxLength={LIMITS.serviceTitle} value={s.title} onChange={(e) => setService(i, { title: e.target.value })} className={inputClass} />
            <textarea aria-label={`Service ${i + 1} description`} placeholder="Short description" rows={2} maxLength={LIMITS.serviceSummary} value={s.summary} onChange={(e) => setService(i, { summary: e.target.value })} className={inputClass} />
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1" htmlFor={`bullets-${i}`}>Bullets <span className={hintClass}>(one per line)</span></label>
              <textarea
                id={`bullets-${i}`}
                rows={4}
                value={s.bullets.join("\n")}
                onChange={(e) => setService(i, { bullets: e.target.value.split("\n") })}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1" htmlFor={`graphic-${i}`}>Graphic (not shown in the current design)</label>
                <select id={`graphic-${i}`} value={s.graphic} onChange={(e) => setService(i, { graphic: e.target.value })} className={inputClass}>
                  <option value="">No graphic</option>
                  {SERVICE_GRAPHICS.map((g) => (
                    <option key={g.value} value={g.value}>{g.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1" htmlFor={`anchor-${i}`}>#link <span className={hintClass}>(blank: made from the title)</span></label>
                <input id={`anchor-${i}`} maxLength={LIMITS.anchor} value={s.anchor} onChange={(e) => setService(i, { anchor: e.target.value })} className={`${inputClass} font-mono`} />
              </div>
            </div>
          </div>
        ))}
        {services.length < LIMITS.services && (
          <button
            type="button"
            onClick={() => setServices((l) => [...l, { anchor: "", title: "", summary: "", bullets: [], graphic: "" }])}
            className="text-sm font-bold text-emerald-600 hover:text-emerald-700"
          >
            + Add service
          </button>
        )}
      </Section>

      <Section title="Good to know note" hint={"A green callout under the services. Leave both blank to hide it. " + RICH_TEXT_HINT}>
        <Field name="note_title" label="Heading" defaultValue={page.note_title} max={LIMITS.heading} />
        <Field name="note_text" label="Text" defaultValue={page.note_text} max={LIMITS.mediumText} rows={3} />
      </Section>

      <Section title="Pricing" hint={RICH_TEXT_HINT}>
        <Field name="pricing_heading" label="Heading" defaultValue={page.pricing_heading} max={LIMITS.heading} />
        <Field name="pricing_intro" label="Intro" defaultValue={page.pricing_intro} max={LIMITS.mediumText} rows={4} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field name="audit_price" label="One-off audit price" defaultValue={page.audit_price} max={LIMITS.price} />
          <Field name="monthly_price" label="Monthly price" hint="per month" defaultValue={page.monthly_price} max={LIMITS.price} />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-bold text-slate-700">What&apos;s included</p>
          {features.map((f, i) => (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 sm:items-center border border-slate-200 rounded-xl p-3">
              <input aria-label={`Pricing row ${i + 1}`} maxLength={LIMITS.featureLabel} value={f.label} onChange={(e) => setFeature(i, { label: e.target.value })} className={inputClass} />
              <div className="flex items-center gap-4 flex-wrap">
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                  <input type="checkbox" checked={f.audit} onChange={(e) => setFeature(i, { audit: e.target.checked })} /> Audit
                </label>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                  <input type="checkbox" checked={f.monthly} onChange={(e) => setFeature(i, { monthly: e.target.checked })} /> Monthly
                </label>
                <button type="button" className={smallButton} disabled={i === 0} onClick={() => setFeatures((l) => move(l, i, i - 1))} aria-label="Move up">↑</button>
                <button type="button" className={smallButton} disabled={i === features.length - 1} onClick={() => setFeatures((l) => move(l, i, i + 1))} aria-label="Move down">↓</button>
                <button type="button" className="text-xs font-bold text-red-500 hover:text-red-600" onClick={() => setFeatures((l) => l.filter((_, k) => k !== i))}>Remove</button>
              </div>
            </div>
          ))}
          {features.length < LIMITS.features && (
            <button type="button" onClick={() => setFeatures((l) => [...l, { label: "", audit: true, monthly: true }])} className="text-sm font-bold text-emerald-600 hover:text-emerald-700">
              + Add row
            </button>
          )}
        </div>
      </Section>

      <div className="sticky bottom-4 bg-white/95 border border-slate-200 rounded-2xl p-3 flex items-center gap-4 shadow-sm">
        <button
          type="submit"
          disabled={pending}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl text-sm transition disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save page"}
        </button>
        <p role="status" className={`text-sm ${state.error ? "text-red-600" : "text-emerald-700"}`}>
          {state.error ?? (state.saved && !pending ? "Saved." : "")}
        </p>
      </div>
    </form>
  );
}
