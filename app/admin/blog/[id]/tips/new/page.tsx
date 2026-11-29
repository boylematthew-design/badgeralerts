import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import SubmitButton from "./SubmitButton";
import TipNewsFields from "../TipNewsFields";
import { parseTipNews } from "@/lib/tip-news";
import TipStatsFields from "../TipStatsFields";
import TipToolsFields from "../TipToolsFields";
import TipContentField from "../TipContentField";
import { normalizeTipContent } from "@/lib/tip-content";
import { parseTipStats } from "@/lib/tip-stats";
import { parseTipTools } from "@/lib/tip-tools";
import { parseTipImages } from "@/lib/tip-image";
import TipCaseStudyFields from "../TipCaseStudyFields";
import { caseStudyOptions, parseTipCaseStudies } from "@/lib/case-studies";
import TipLinksFields from "../TipLinksFields";
import { parseTipLinks, saveTipLinks } from "@/lib/tip-links";
import TipImagesField from "../TipImagesField";
import { queueGuideChanged } from "@/lib/indexnow";
import { chooseAnchor } from "@/lib/anchors-server";
import AnchorField from "@/app/admin/blog/AnchorField";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export default async function NewTipPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [{ data: guide }, { data: sections }] = await Promise.all([
    supabaseAdmin.from("guides").select("id, title").eq("id", id).single(),
    supabaseAdmin.from("tip_sections").select("id, title").eq("guide_id", id).order("sort_order", { ascending: true }),
  ]);
  if (!guide) redirect("/admin/blog");

  async function createTip(formData: FormData) {
    "use server";

    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { cookies: { getAll: () => cookieStore.getAll() } }
    );

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase.from("users").select("is_admin").eq("id", user.id).single();
    if (!profile?.is_admin) redirect("/dashboard");

    const title = (formData.get("title") as string)?.trim();
    const content = normalizeTipContent((formData.get("content") as string) ?? "");
    const published = formData.get("published") === "on";
    const sectionId = (formData.get("section_id") as string) || null;

    if (!title) return;

    const news = parseTipNews(formData);
    if (!news) return;

    const stats = parseTipStats(formData);
    if (!stats) return;

    const tools = parseTipTools(formData);
    if (!tools) return;

    const images = parseTipImages(formData);
    if (!images) return;

    const links = parseTipLinks(formData);
    if (!links) return;

    const caseStudies = parseTipCaseStudies(formData);
    if (!caseStudies) return;

    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: maxTip } = await admin
      .from("tips")
      .select("sort_order")
      .eq("guide_id", id)
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();

    const nextOrder = (maxTip?.sort_order ?? 0) + 1;

    const anchor = await chooseAnchor(admin, { guideId: id, title, requested: formData.get("anchor") });

    const { data: newTip } = await admin.from("tips").insert({
      guide_id: id,
      title,
      anchor,
      content: content || null,
      images,
      sort_order: nextOrder,
      section_id: sectionId,
      published,
      ...news,
      stats,
      tools,
      case_studies: caseStudies.ids,
      case_study_notes: caseStudies.notes,
    }).select("id").single();

    if (newTip) await saveTipLinks(admin, newTip.id, links);


    const { revalidatePath } = await import("next/cache");
    revalidatePath(`/admin/blog/${id}`);
    revalidatePath("/blog", "layout");
    queueGuideChanged(id);

    redirect(`/admin/blog/${id}`);
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href={`/admin/blog/${id}`} className="text-sm text-slate-400 hover:text-slate-600 transition">
          ← Back to {guide.title}
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-900 mt-3">Add a tip</h1>
        <p className="text-slate-500 text-sm mt-1">This will be added to the end of &ldquo;{guide.title}&rdquo;.</p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 mb-6 text-sm">
        <p className="font-bold text-slate-700 mb-2">Formatting (Markdown)</p>
        <div className="space-y-1 text-slate-500">
          <p><code className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-emerald-600 font-mono">**bold**</code> for bold text</p>
          <p><code className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-emerald-600 font-mono">## Heading</code> for a subheading</p>
          <p><code className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-emerald-600 font-mono">- item</code> for a bullet list</p>
          <p><code className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-emerald-600 font-mono">[text](https://...)</code> for a link</p>
        </div>
      </div>

      <form action={createTip} encType="multipart/form-data" className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Tip title</label>
          <input
            name="title"
            required
            placeholder="e.g. Add your business hours to your Google Business Profile"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <AnchorField />

        {sections && sections.length > 0 && (
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Section <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <select
              name="section_id"
              defaultValue=""
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            >
              <option value="">Unsectioned</option>
              {sections.map((s) => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
            <p className="text-xs text-slate-400 mt-1.5">Group this tip under a section heading on the public page.</p>
          </div>
        )}

        <TipContentField />

        <TipNewsFields />

        <TipStatsFields />

        <TipToolsFields />

        <TipLinksFields />

        <TipCaseStudyFields options={caseStudyOptions()} />

        <TipImagesField />

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="published"
            id="published"
            defaultChecked
            className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
          />
          <label htmlFor="published" className="text-sm font-bold text-slate-700">
            Publish immediately
          </label>
        </div>

        <SubmitButton />
      </form>
    </div>
  );
}
