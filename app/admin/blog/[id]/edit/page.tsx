import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import SubmitButton from "./SubmitButton";
import { SITES, DEFAULT_SITE } from "@/lib/sites";
import { fetchParentOptions, validateParent, ParentGuideSelect } from "../../guide-parent";
import { guideUrls, queueGuideChanged } from "@/lib/indexnow";
import { META_TITLE_MAX, META_DESCRIPTION_MAX } from "@/lib/guide-meta";
import { BASE_URL } from "@/lib/business-schema";
import GuideMetaFields from "./GuideMetaFields";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export default async function EditGuidePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [{ data: guide }, parentOptions, { count: childCount }] = await Promise.all([
    supabaseAdmin.from("guides").select("*").eq("id", id).single(),
    fetchParentOptions(supabaseAdmin, id),
    supabaseAdmin.from("guides").select("id", { count: "exact", head: true }).eq("parent_id", id),
  ]);
  if (!guide) redirect("/admin/blog");

  // The guide's public address, for the Google preview.
  const { data: parent } = guide.parent_id
    ? await supabaseAdmin.from("guides").select("slug").eq("id", guide.parent_id).single()
    : { data: null };
  const publicUrl = `${BASE_URL}/blog/${parent ? `${parent.slug}/` : ""}${guide.slug}`;

  async function updateGuide(formData: FormData) {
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
    const topicName = (formData.get("topic_name") as string)?.trim();
    const description = (formData.get("description") as string)?.trim();
    const published = formData.get("published") === "on";
    const site = (formData.get("site") as string) || DEFAULT_SITE;

    const slug = (formData.get("slug") as string)
      ?.trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!title || !slug || !topicName) return;

    // Optional meta tags. Blank means "use the guide title / description" (stored as null).
    const metaTitle = ((formData.get("meta_title") as string) ?? "").trim();
    const metaDescription = ((formData.get("meta_description") as string) ?? "").trim();
    if (metaTitle.length > META_TITLE_MAX || metaDescription.length > META_DESCRIPTION_MAX) return;
    if (!SITES.some((s) => s.value === site)) return;

    // Optional "Published date" (YYYY-MM-DD). Blank leaves it to the database, which records the
    // moment the guide first goes live. A typed date must be real and not in the future.
    const publishedDate = ((formData.get("published_date") as string) ?? "").trim();
    if (publishedDate && !isValidPastDate(publishedDate)) return;

    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const parentId = await validateParent(admin, { formData, site, guideId: id });
    if (parentId === undefined) return;

    const { data: existing } = await admin.from("guides").select("slug, previous_slugs, published_at").eq("id", id).single();

    // Its address before this save, so IndexNow also hears about an old address after a rename,
    // or a page that has just been unpublished.
    const urlsBefore = await guideUrls(id);

    // Remember the old slug so its address keeps redirecting to this guide.
    const previousSlugs = [...new Set([...(existing?.previous_slugs ?? []), existing?.slug])].filter(
      (s): s is string => !!s && s !== slug
    );

    await admin
      .from("guides")
      .update({
        title,
        slug,
        parent_id: parentId,
        previous_slugs: previousSlugs,
        topic_name: topicName,
        description: description || null,
        meta_title: metaTitle || null,
        meta_description: metaDescription || null,
        published,
        site,
        // Only when the day was actually changed, so the exact time recorded at publish is kept.
        ...(publishedDate && publishedDate !== londonDay(existing?.published_at)
          ? { published_at: `${publishedDate}T12:00:00Z` }
          : {}),
      })
      .eq("id", id);

    const { revalidatePath } = await import("next/cache");
    revalidatePath("/admin/blog");
    revalidatePath("/blog", "layout");
    queueGuideChanged(id, [...urlsBefore, "/blog"]);

    redirect(`/admin/blog/${id}`);
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href={`/admin/blog/${id}`} className="text-sm text-slate-400 hover:text-slate-600 transition">
          ← Back to guide
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-900 mt-3">Edit guide</h1>
      </div>

      <form action={updateGuide} className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Guide title</label>
          <input
            name="title"
            required
            defaultValue={guide.title}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Site</label>
          <select
            name="site"
            defaultValue={guide.site ?? DEFAULT_SITE}
            required
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          >
            {SITES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <p className="text-xs text-slate-400 mt-1.5">
            Which site this guide belongs to. Slugs only need to be unique within a site.
          </p>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            URL slug <span className="text-slate-400 font-normal">(lowercase, hyphens only)</span>
          </label>
          <input
            name="slug"
            required
            defaultValue={guide.slug}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
          />
          <p className="text-xs text-slate-400 mt-1.5">
            Changing this will change the page address. The old address redirects here automatically.
          </p>
        </div>

        <ParentGuideSelect
          options={parentOptions}
          defaultValue={guide.parent_id}
          disabledReason={childCount ? "This guide has child guides under it, so it has to stay top-level. Move its children first to put it under another guide." : undefined}
        />

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Topic name <span className="text-slate-400 font-normal">(used in the signup CTA)</span>
          </label>
          <input
            name="topic_name"
            required
            defaultValue={guide.topic_name}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Description <span className="text-slate-400 font-normal">(shown on the blog index page)</span>
          </label>
          <textarea
            name="description"
            rows={3}
            defaultValue={guide.description || ""}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />
        </div>

        <GuideMetaFields
          metaTitle={guide.meta_title ?? ""}
          metaDescription={guide.meta_description ?? ""}
          fallbackTitle={guide.title}
          fallbackDescription={guide.description ?? ""}
          url={publicUrl}
        />

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="published"
            id="published"
            defaultChecked={guide.published}
            className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
          />
          <label htmlFor="published" className="text-sm font-bold text-slate-700">
            Published
          </label>
        </div>

        <div>
          <label htmlFor="published_date" className="block text-sm font-bold text-slate-700 mb-2">
            Published date{" "}
            <span className="text-slate-400 font-normal">
              (shown on the guide; set automatically when you first publish, change it only to correct it)
            </span>
          </label>
          <input
            type="date"
            name="published_date"
            id="published_date"
            defaultValue={londonDay(guide.published_at)}
            max={londonDay(new Date().toISOString())}
            className="w-full sm:w-auto border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <SubmitButton />
      </form>
    </div>
  );
}

// A timestamp as a YYYY-MM-DD day in UK time ("" if there isn't one).
function londonDay(ts: string | null | undefined): string {
  return ts ? new Date(ts).toLocaleDateString("en-CA", { timeZone: "Europe/London" }) : "";
}

// True for a real calendar date in YYYY-MM-DD form that isn't after today (UK time).
function isValidPastDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== value) return false;
  return value <= londonDay(new Date().toISOString());
}
