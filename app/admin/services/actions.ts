"use server";

import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { cleanServicePage, isValidSlug, toSlug, LIMITS } from "@/lib/service-pages";
import { GUIDE_PRICES } from "@/lib/guide-pricing";
import { queueIndexNow } from "@/lib/indexnow";

// Server actions for /admin/services. Every action checks the signed-in user is an admin before
// using the service role key (the only key that can write to service_pages, see migration 021),
// so calling these directly without being an admin does nothing.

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

function refresh() {
  revalidatePath("/admin/services", "layout"); // the list & edit screens show the saved values
  revalidatePath("/services", "layout");
  revalidatePath("/blog", "layout"); // guides link to their service page
}

const SLUG_TAKEN = "23505"; // Postgres unique violation

// Starts a new draft page with the standard pricing filled in, then opens it for editing.
export async function createServicePage(formData: FormData) {
  const admin = await getAdminSupabase();
  if (!admin) redirect("/login");

  const serviceName = ((formData.get("service_name") as string) ?? "").trim();
  const slug = toSlug(((formData.get("slug") as string) ?? "") || serviceName);
  const guideId = ((formData.get("guide_id") as string) ?? "").trim();
  if (!serviceName || serviceName.length > LIMITS.serviceName || !isValidSlug(slug)) return;
  if (guideId && !/^[0-9a-f-]{36}$/i.test(guideId)) return;

  const { data, error } = await admin
    .from("service_pages")
    .insert({
      slug,
      guide_id: guideId || null,
      published: false,
      service_name: serviceName,
      hero_title: `${serviceName.charAt(0).toUpperCase()}${serviceName.slice(1)} expert, agency & consultant services`,
      audit_price: GUIDE_PRICES.audit,
      monthly_price: GUIDE_PRICES.monthly,
    })
    .select("id")
    .single();

  if (error?.code === SLUG_TAKEN) {
    const { data: existing } = await admin.from("service_pages").select("id").eq("slug", slug).single();
    if (existing) redirect(`/admin/services/${existing.id}`);
  }
  if (error || !data) return;

  refresh();
  redirect(`/admin/services/${data.id}`);
}

export type SaveState = { error?: string; saved?: boolean };

export async function updateServicePage(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await getAdminSupabase();
  if (!admin) return { error: "You need to be signed in as an admin." };

  const id = (formData.get("id") as string) ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { error: "That page doesn't exist." };

  const cleaned = cleanServicePage(formData);
  if ("error" in cleaned) return cleaned;
  const { row } = cleaned;

  if (row.guide_id) {
    const { data: guide } = await admin.from("guides").select("id").eq("id", row.guide_id).maybeSingle();
    if (!guide) return { error: "That guide doesn't exist." };
  }

  const { data: before } = await admin.from("service_pages").select("slug, published").eq("id", id).single();
  if (!before) return { error: "That page doesn't exist." };

  const { error } = await admin.from("service_pages").update(row).eq("id", id);
  if (error?.code === SLUG_TAKEN) return { error: "Another service page already uses that URL slug." };
  if (error) return { error: "Couldn't save. Please try again." };

  refresh();
  // Tell Bing about the page (and its old address after a rename, or when it's been unpublished).
  if (before.published || row.published) {
    queueIndexNow([`/services/${row.slug}`, `/services/${before.slug}`, "/services"]);
  }
  return { saved: true };
}

export async function deleteServicePage(formData: FormData) {
  const admin = await getAdminSupabase();
  if (!admin) redirect("/login");

  const id = (formData.get("id") as string) ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;

  const { data: page } = await admin.from("service_pages").select("slug, published").eq("id", id).single();
  await admin.from("service_pages").delete().eq("id", id);

  refresh();
  if (page?.published) queueIndexNow([`/services/${page.slug}`, "/services"]);
  redirect("/admin/services");
}
