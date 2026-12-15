import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import Link from "next/link";
import ServicePageForm from "./ServicePageForm";
import DeleteServiceButton from "./DeleteServiceButton";
import type { ServicePage } from "@/lib/service-pages";

// The admin layout checks the user is an admin before this renders; the service role key is only
// used on the server.
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const [{ data: page }, { data: guides }] = await Promise.all([
    supabaseAdmin.from("service_pages").select("*").eq("id", id).maybeSingle(),
    supabaseAdmin.from("guides").select("id, title").eq("site", "badgeralerts").order("title", { ascending: true }),
  ]);
  if (!page) notFound();

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <Link href="/admin/services" className="text-sm text-slate-400 hover:text-slate-600 transition">
          ← All service pages
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-900 mt-3">Edit service page</h1>
        {page.published && (
          <a
            href={`/services/${page.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-bold text-emerald-600 hover:text-emerald-700 mt-1"
          >
            View live page ↗
          </a>
        )}
      </div>

      <ServicePageForm page={page as ServicePage} guides={guides ?? []} />

      <DeleteServiceButton id={page.id} />
    </div>
  );
}
