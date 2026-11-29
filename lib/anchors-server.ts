import type { SupabaseClient } from "@supabase/supabase-js";
import { anchorFromTitle, toAnchor, uniqueAnchor } from "@/lib/anchors";

// Picks the #anchor to store for a tip or section when the admin saves it (server only; pass the
// admin client, after checking the user is an admin). A typed anchor is cleaned into anchor form,
// e.g. "Gift Guides!" → "gift-guides"; a blank one is made from the title. Either way it's made
// unique across all the tips and sections of the same guide, adding -2, -3… if it's taken.
export async function chooseAnchor(
  admin: SupabaseClient,
  {
    guideId,
    title,
    requested,
    self,
  }: {
    guideId: string;
    title: string;
    requested: FormDataEntryValue | null;
    self?: { table: "tips" | "tip_sections"; id: string }; // the row being edited, so it doesn't clash with itself
  }
): Promise<string> {
  const typed = typeof requested === "string" ? toAnchor(requested) : "";
  const base = typed || anchorFromTitle(title);

  const [{ data: tips }, { data: sections }] = await Promise.all([
    admin.from("tips").select("id, anchor").eq("guide_id", guideId),
    admin.from("tip_sections").select("id, anchor").eq("guide_id", guideId),
  ]);
  const taken = [
    ...(tips ?? []).filter((t) => !(self?.table === "tips" && t.id === self.id)),
    ...(sections ?? []).filter((s) => !(self?.table === "tip_sections" && s.id === self.id)),
  ]
    .map((row) => row.anchor as string | null)
    .filter((a): a is string => !!a);

  return uniqueAnchor(base, taken);
}
