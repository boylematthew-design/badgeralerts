import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { createServicePage } from "./actions";

// Admin list of service pages (/services/[slug]). The admin layout already checks the user is an
// admin before this renders; the service role key is only used on the server.
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const inputClass =
  "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white";

export default async function AdminServicesPage() {
  const [{ data: pages }, { data: guides }] = await Promise.all([
    supabaseAdmin
      .from("service_pages")
      .select("id, slug, service_name, published, updated_at, guide_id")
      .order("created_at", { ascending: true }),
    supabaseAdmin
      .from("guides")
      .select("id, title")
      .eq("site", "badgeralerts")
      .order("title", { ascending: true }),
  ]);
  const guideTitle = new Map((guides ?? []).map((g) => [g.id, g.title]));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Service pages</h1>
        <p className="text-sm text-slate-500 mt-1">
          Each page lives at /services/&lt;slug&gt;. Edit every word, the services list, pricing &amp; meta tags.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        {(pages ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">No service pages yet.</p>}
        {(pages ?? []).map((p) => (
          <div key={p.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-900">{p.service_name}</span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    p.published ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {p.published ? "Published" : "Draft"}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-mono truncate">/services/{p.slug}</p>
              {p.guide_id && (
                <p className="text-xs text-slate-400 mt-0.5">Guide: {guideTitle.get(p.guide_id) ?? "unknown"}</p>
              )}
            </div>
            <div className="flex gap-2 flex-shrink-0">
              {p.published && (
                <a
                  href={`/services/${p.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-slate-500 hover:text-slate-700 px-3 py-2"
                >
                  View
                </a>
              )}
              <Link
                href={`/admin/services/${p.id}`}
                className="text-sm font-bold bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl transition"
              >
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>

      <form action={createServicePage} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-4 shadow-sm">
        <h2 className="text-lg font-extrabold text-slate-900">New service page</h2>
        <p className="text-xs text-slate-500 -mt-2">
          Starts as a draft with the standard prices filled in. You&apos;ll write the rest on the next screen.
        </p>
        <div>
          <label htmlFor="new_service_name" className="block text-sm font-bold text-slate-700 mb-2">
            Service name <span className="text-slate-400 font-normal">(as it reads mid-sentence, e.g. &ldquo;technical SEO&rdquo;)</span>
          </label>
          <input id="new_service_name" name="service_name" required maxLength={80} className={inputClass} />
        </div>
        <div>
          <label htmlFor="new_slug" className="block text-sm font-bold text-slate-700 mb-2">
            URL slug <span className="text-slate-400 font-normal">(optional, made from the name if blank)</span>
          </label>
          <input id="new_slug" name="slug" maxLength={80} className={`${inputClass} font-mono`} placeholder="technical-seo" />
        </div>
        <div>
          <label htmlFor="new_guide" className="block text-sm font-bold text-slate-700 mb-2">
            Linked guide <span className="text-slate-400 font-normal">(the guide will link to this page once it&apos;s published)</span>
          </label>
          <select id="new_guide" name="guide_id" defaultValue="" className={inputClass}>
            <option value="">No guide</option>
            {(guides ?? []).map((g) => (
              <option key={g.id} value={g.id}>{g.title}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-sm transition">
          Create draft
        </button>
      </form>
    </div>
  );
}
