"use server";

import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { SITES } from "@/lib/sites";
import { guideUrls, queueGuideChanged, queueIndexNow } from "@/lib/indexnow";
import { chooseAnchor } from "@/lib/anchors-server";

async function getAdminSupabase() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookieStore.getAll() } }
  );
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("users").select("is_admin").eq("id", user.id).single();
  if (!profile?.is_admin) return null;
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
}

export async function deleteGuide(formData: FormData) {
  const guideId = formData.get("guide_id") as string;
  if (!guideId) return;

  const admin = await getAdminSupabase();
  if (!admin) return;

  // Tell IndexNow the page is gone (and the guide list changed). The address has to be worked out
  // before the guide is deleted.
  const removedUrls = await guideUrls(guideId);

  // Tips are removed automatically via ON DELETE CASCADE. Any child guides under it are kept and
  // become top-level guides (ON DELETE SET NULL); their old addresses redirect to the new ones.
  await admin.from("guides").delete().eq("id", guideId);
  if (removedUrls.length) queueIndexNow([...removedUrls, "/blog"]);

  revalidatePath("/admin/blog");
  revalidatePath("/blog", "layout");

  redirect("/admin/blog");
}

// Copies a guide — including its tip_sections, tips, and tip_links — to a
// different site. The original is left completely untouched; the copy
// always starts unpublished so it can be reviewed before it goes live on
// the new site. Reusable for every future site, not just localmapsmarketing.
export async function duplicateGuideToSite(formData: FormData) {
  const guideId = formData.get("guide_id") as string;
  const targetSite = formData.get("target_site") as string;
  if (!guideId || !targetSite) return;
  if (!SITES.some((s) => s.value === targetSite)) return;

  const admin = await getAdminSupabase();
  if (!admin) return;

  const { data: sourceGuide } = await admin.from("guides").select("*").eq("id", guideId).single();
  if (!sourceGuide) return;
  if (sourceGuide.site === targetSite) return; // duplicating onto itself makes no sense

  // Already duplicated before? Go straight to the existing copy instead of
  // trying (and failing, on the unique site+slug constraint) to make another.
  const { data: alreadyExists } = await admin
    .from("guides")
    .select("id")
    .eq("site", targetSite)
    .eq("slug", sourceGuide.slug)
    .maybeSingle();

  if (alreadyExists) {
    redirect(`/admin/blog/${alreadyExists.id}`);
  }

  const { data: newGuide, error: guideError } = await admin
    .from("guides")
    .insert({
      title: sourceGuide.title,
      slug: sourceGuide.slug,
      description: sourceGuide.description,
      meta_title: sourceGuide.meta_title ?? null,
      meta_description: sourceGuide.meta_description ?? null,
      topic_name: sourceGuide.topic_name,
      site: targetSite,
      published: false,
    })
    .select("id")
    .single();

  if (guideError || !newGuide) return;

  const [{ data: sourceSections }, { data: sourceTips }] = await Promise.all([
    admin.from("tip_sections").select("*").eq("guide_id", guideId).order("sort_order", { ascending: true }),
    admin.from("tips").select("*").eq("guide_id", guideId).order("sort_order", { ascending: true }),
  ]);

  const sectionIdMap = new Map<string, string>();
  for (const section of sourceSections ?? []) {
    const { data: newSection } = await admin
      .from("tip_sections")
      .insert({
        guide_id: newGuide.id,
        title: section.title,
        description: section.description,
        sort_order: section.sort_order,
        anchor: section.anchor ?? null,
      })
      .select("id")
      .single();
    if (newSection) sectionIdMap.set(section.id, newSection.id);
  }

  const tipIdMap = new Map<string, string>();
  for (const tip of sourceTips ?? []) {
    const { data: newTip } = await admin
      .from("tips")
      .insert({
        guide_id: newGuide.id,
        title: tip.title,
        anchor: tip.anchor ?? null,
        content: tip.content,
        sort_order: tip.sort_order,
        published: tip.published,
        image_url: tip.image_url,
        image_alt: tip.image_alt,
        image_caption: tip.image_caption,
        images: tip.images ?? [],
        stats: tip.stats,
        tools: tip.tools,
        case_studies: tip.case_studies ?? [],
        case_study_notes: tip.case_study_notes ?? {},
        section_id: tip.section_id ? sectionIdMap.get(tip.section_id) ?? null : null,
      })
      .select("id")
      .single();
    if (newTip) tipIdMap.set(tip.id, newTip.id);
  }

  const sourceTipIds = (sourceTips ?? []).map((t) => t.id);
  if (sourceTipIds.length > 0) {
    const { data: sourceLinks } = await admin
      .from("tip_links")
      .select("*")
      .in("tip_id", sourceTipIds)
      .order("sort_order", { ascending: true });

    const newLinks = (sourceLinks ?? [])
      .map((link) => {
        const newTipId = tipIdMap.get(link.tip_id);
        if (!newTipId) return null;
        return {
          tip_id: newTipId,
          url: link.url,
          context: link.context,
          preview_title: link.preview_title,
          preview_description: link.preview_description,
          preview_image: link.preview_image,
          preview_favicon: link.preview_favicon,
          sort_order: link.sort_order,
        };
      })
      .filter((l): l is NonNullable<typeof l> => l !== null);

    if (newLinks.length > 0) {
      await admin.from("tip_links").insert(newLinks);
    }
  }

  revalidatePath("/admin/blog");

  redirect(`/admin/blog/${newGuide.id}`);
}

export async function deleteTip(formData: FormData) {
  const tipId = formData.get("tip_id") as string;
  const guideId = formData.get("guide_id") as string;
  if (!tipId || !guideId) return;

  const admin = await getAdminSupabase();
  if (!admin) return;

  await admin.from("tips").delete().eq("id", tipId);


  revalidatePath(`/admin/blog/${guideId}`);
  revalidatePath("/blog", "layout");
  queueGuideChanged(guideId);
}

export async function createSection(formData: FormData) {
  const guideId = formData.get("guide_id") as string;
  const title = (formData.get("title") as string)?.trim();
  if (!guideId || !title) return;

  const admin = await getAdminSupabase();
  if (!admin) return;

  const { data: maxSection } = await admin
    .from("tip_sections")
    .select("sort_order")
    .eq("guide_id", guideId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextOrder = (maxSection?.sort_order ?? 0) + 1;

  const description = (formData.get("description") as string)?.trim() || null;
  const anchor = await chooseAnchor(admin, { guideId, title, requested: formData.get("anchor") });

  await admin.from("tip_sections").insert({
    guide_id: guideId,
    title,
    description,
    sort_order: nextOrder,
    anchor,
  });

  revalidatePath(`/admin/blog/${guideId}`);
  revalidatePath("/blog", "layout");
  queueGuideChanged(guideId);
}

export async function updateSection(formData: FormData) {
  const sectionId = formData.get("section_id") as string;
  const guideId = formData.get("guide_id") as string;
  const title = (formData.get("title") as string)?.trim();
  if (!sectionId || !guideId || !title) return;

  const admin = await getAdminSupabase();
  if (!admin) return;

  const description = (formData.get("description") as string)?.trim() || null;
  // The anchor only changes when it's sent, so renaming a section keeps its existing link working.
  const anchor = formData.has("anchor")
    ? await chooseAnchor(admin, {
        guideId,
        title,
        requested: formData.get("anchor"),
        self: { table: "tip_sections", id: sectionId },
      })
    : undefined;

  await admin
    .from("tip_sections")
    .update({ title, description, ...(anchor ? { anchor } : {}) })
    .eq("id", sectionId)
    .eq("guide_id", guideId);

  revalidatePath(`/admin/blog/${guideId}`);
  revalidatePath("/blog", "layout");
  queueGuideChanged(guideId);
}

export async function deleteSection(formData: FormData) {
  const sectionId = formData.get("section_id") as string;
  const guideId = formData.get("guide_id") as string;
  if (!sectionId || !guideId) return;

  const admin = await getAdminSupabase();
  if (!admin) return;

  // Tips in this section become unsectioned (ON DELETE SET NULL), not deleted
  await admin.from("tip_sections").delete().eq("id", sectionId);

  revalidatePath(`/admin/blog/${guideId}`);
  revalidatePath("/blog", "layout");
  queueGuideChanged(guideId);
}

export async function reorderTips(
  guideId: string,
  orderedItems: Array<{ tipId: string; sectionId: string | null; sortOrder: number }>
) {
  const admin = await getAdminSupabase();
  if (!admin) return { error: "Unauthorized" };

  // Validate all tips belong to this guide
  const { data: guideTips } = await admin
    .from("tips")
    .select("id")
    .eq("guide_id", guideId);

  const validTipIds = new Set(guideTips?.map((t) => t.id) ?? []);
  const allValid = orderedItems.every((item) => validTipIds.has(item.tipId));
  if (!allValid) return { error: "Invalid tip IDs" };

  for (const item of orderedItems) {
    await admin
      .from("tips")
      .update({ section_id: item.sectionId, sort_order: item.sortOrder })
      .eq("id", item.tipId);
  }


  revalidatePath(`/admin/blog/${guideId}`);
  revalidatePath("/blog", "layout");
  queueGuideChanged(guideId);

  return { success: true };
}

export async function reorderSections(
  guideId: string,
  orderedSections: Array<{ sectionId: string; sortOrder: number }>
) {
  const admin = await getAdminSupabase();
  if (!admin) return { error: "Unauthorized" };

  // Validate all sections belong to this guide
  const { data: guideSections } = await admin
    .from("tip_sections")
    .select("id")
    .eq("guide_id", guideId);

  const validSectionIds = new Set(guideSections?.map((s) => s.id) ?? []);
  const allValid = orderedSections.every((item) => validSectionIds.has(item.sectionId));
  if (!allValid) return { error: "Invalid section IDs" };

  for (const item of orderedSections) {
    await admin
      .from("tip_sections")
      .update({ sort_order: item.sortOrder })
      .eq("id", item.sectionId);
  }

  revalidatePath(`/admin/blog/${guideId}`);
  revalidatePath("/blog", "layout");
  queueGuideChanged(guideId);

  return { success: true };
}
