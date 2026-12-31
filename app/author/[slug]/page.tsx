import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Page from "@/components/site/Page";
import PageHead from "@/components/site/PageHead";
import { TEAM, getTeamMember } from "@/lib/team";
import { guidePath } from "@/lib/blog-guides";
import { jsonLd, profilePageSchema } from "@/lib/business-schema";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// One profile page per person in lib/team.ts; any other /author/... URL is a 404.
export const dynamicParams = false;

// Re-check which guides are published at most once an hour, so new guides get linked without a redeploy.
export const revalidate = 3600;

export function generateStaticParams() {
  return TEAM.map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const person = getTeamMember(slug);
  if (!person) return { title: "Profile not found | Compounding Wins" };

  return {
    title: `${person.name}, ${person.role.charAt(0).toLowerCase()}${person.role.slice(1)} | Compounding Wins`,
    description: person.intro[0],
    alternates: { canonical: `/author/${person.slug}` },
  };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const person = getTeamMember(slug);
  if (!person) notFound();

  // Only link to guides that are live, so the profile never sends people (or Google) to a 404.
  const { data: published } = await supabase
    .from("guides")
    .select("id, slug, parent_id")
    .eq("site", "badgeralerts")
    .eq("published", true);
  const guidePaths = new Map((published ?? []).map((g) => [g.id, guidePath(g, published ?? [])]));

  return (
    <Page>
      {/* ProfilePage around the full Person, same @id as the site-wide schema so Google merges them (see lib/business-schema.ts). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(profilePageSchema(person))} />
      <div className="wrap band">
        <PageHead title={person.name} intro={person.role} crumbs={[{ href: "/blog", label: "Guides" }]} />
        <div className="article">
          <Image src={person.photo} alt={`Photo of ${person.name}`} width={1686} height={1244} sizes="180px" priority className="portrait" />
          {person.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Actions linkedin={person.linkedin} />

          <section aria-labelledby="experience">
            <h2 id="experience">My experience by topic</h2>
            <div className="qa">
              {person.experience.map((item) => {
                const href = item.externalUrl ?? (guidePaths.get(item.guideId) ?? null);
                return (
                  <div key={item.guideId}>
                    <h3>{item.topic}</h3>
                    <p>{item.text}</p>
                    {href && <p><Link href={href}>Read my {item.topic} guide</Link></p>}
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="need-help">
            <h2 id="need-help">Need help with your marketing?</h2>
            <p>
              Whether you need a one-off audit or ongoing support, get in touch and tell me what
              you&apos;re working on. I&apos;ll let you know honestly whether I can help.
            </p>
            <Actions linkedin={person.linkedin} />
          </section>
        </div>
      </div>
    </Page>
  );
}

function Actions({ linkedin }: { linkedin: string }) {
  return (
    <div className="hero-actions">
      <Link href="/contact" className="site-btn">Get in touch</Link>
      <a href={linkedin} target="_blank" rel="noopener noreferrer" className="tap">
        View my LinkedIn profile<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
