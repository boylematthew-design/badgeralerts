// Client case studies. Each one has its own page at /case-studies/[id] (app/case-studies/[slug]),
// listed in the sitemap, and a short card on every services page whose slug is in `services`, so
// adding a slug there is all it takes to show the card on another page.
//
// `updated` is the case study page's sitemap lastmod: bump it when you change what a visitor reads.

export interface CaseStudyImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface CaseStudySection {
  heading: string;
  paragraphs: string[];
  image?: CaseStudyImage;
}

export interface CaseStudy {
  id: string;
  client: string;
  shortName: string; // used in "Visit Gallows Pole"
  summary: string; // one line under the client name, e.g. in guide tip boxes & the page intro
  metaTitle: string;
  metaDescription: string;
  cardTitle: string; // the card on services pages
  cardText: string;
  updated: string; // YYYY-MM-DD, see above
  logo?: { src: string; width: number; height: number }; // dark logo, shown on a white tile
  website: string;
  services: string[];
  intro: string[];
  sections: CaseStudySection[];
}

const IMG = "/case-studies/gallows-pole";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "gallows-pole",
    client: "Gallows Pole London Art Hanging Services",
    shortName: "Gallows Pole",
    summary: "Top of the map pack for “art hanging in London” and ChatGPT’s first recommendation.",
    metaTitle: "Gallows Pole case study: Top of Google Maps for art hanging in London",
    metaDescription: "How a new London art hanging business reached the top of the map pack for “art hanging in London” & became ChatGPT’s first recommendation.",
    cardTitle: "How I helped a London art hanging business reach the top of Google Maps",
    cardText: "Gallows Pole hangs art & mirrors in homes & galleries across London. Read how a business launched in late 2024 reached the top of the map pack for “art hanging in London” & became ChatGPT’s first recommendation.",
    updated: "2026-12-21",
    logo: { src: `${IMG}/logo.webp`, width: 400, height: 351 },
    website: "https://www.gallowspole.co.uk",
    services: ["google-business-profile-maps-marketing", "local-seo", "digital-marketing-services-seo-tradespeople"],
    intro: [
      "Gallows Pole is a specialist picture and art hanging business based in London, founded by Cahlain Healy and officially launched in October 2024. It brings museum-standard art hanging and exhibition installation to homes, galleries and businesses across Central and Greater London, from single paintings and mirrors to full gallery walls, feature walls and exhibition builds. I started working with Gallows Pole in 2025, with one goal: make sure that when someone in London needs art hung properly, they find Gallows Pole first.",
    ],
    sections: [
      {
        heading: "Building a strong online presence",
        paragraphs: [
          "The first job was laying the foundations. I made the website SEO-friendly, with clear pages for each service, such as home art hanging, picture hanging, mirror hanging and exhibition installation, each written around what London customers actually search for. Prices and common questions went on the site where anyone could read them. Alongside the website, I got the social media profiles live and listed the brand on trusted directory sites, with the same name, address and phone number everywhere, so Google and customers saw one consistent, credible business.",
        ],
        image: {
          src: `${IMG}/branded-search.webp`,
          alt: "Google results for “Gallows pole art hanging” showing the Gallows Pole website with sitelinks, its Instagram and Yell listings, and its Google Business Profile panel",
          width: 1600,
          height: 1008,
          caption: "A search for the brand returns the website, sitelinks, social profiles, directory listings and the Google Business Profile.",
        },
      },
      {
        heading: "Working on a strong review profile",
        paragraphs: [
          "Reviews are what turn a search into an enquiry, so we built asking for them into every job. Once a hang was finished, Cahlain asked the customer if they’d be happy to leave a genuine, fair review, and to add photos of the finished work if they felt comfortable. No incentives, no review blitzes, just a steady stream of honest feedback from real customers. The result is a perfect 5.0 rating on Google, with reviews that praise the professionalism, tidiness and quality of the work, often with photos of the finished artwork on the wall.",
        ],
        image: {
          src: `${IMG}/google-reviews.webp`,
          alt: "Gallows Pole’s Google reviews: a 5.0 star rating, with a five-star review praising Cahlain as professional and tidy, plus two photos of hung artwork",
          width: 1339,
          height: 1174,
          caption: "A 5.0 rating on Google, with customers adding photos of the finished hang.",
        },
      },
      {
        heading: "Getting listed in the map pack",
        paragraphs: [
          "For a local service business, the Google map pack is huge. It’s the first thing people see when they search for something like “art hanging in London” or “picture hanging London”. I made sure the Google Business Profile was complete and accurate, with the right services, opening hours, contact details and service area across London, and that it matched the website. Today, Gallows Pole appears at the top of the local results for “art hanging in London”, above established competitors with far more reviews.",
        ],
        image: {
          src: `${IMG}/map-pack.webp`,
          alt: "Google local results for “art hanging in London” with Gallows Pole London Art Hanging Services listed first, above Saatchi Gallery, Seido Art Services and Gilbert Art Services",
          width: 1600,
          height: 971,
          caption: "Gallows Pole at the top of the local results for “art hanging in London”.",
        },
      },
      {
        heading: "Helping AI tools recommend Gallows Pole",
        paragraphs: [
          "More and more people now ask AI tools like ChatGPT for recommendations instead of searching Google. AI tools can only recommend businesses they understand, so I made sure the website and listings clearly answered the questions customers ask: what Gallows Pole does, who it’s for, where it works, what it costs and how it handles valuable artwork. That groundwork is paying off. When someone asks ChatGPT for a professional, insured art hanging service for their London home, Gallows Pole is now the first business it recommends, with its speciality, insurance and starting price all quoted back to the customer.",
        ],
        image: {
          src: `${IMG}/chatgpt-recommendation.webp`,
          alt: "ChatGPT answering a request for an insured art hanging service in London by recommending Gallows Pole first, quoting its £10 million public liability insurance and prices from £150",
          width: 1600,
          height: 977,
          caption: "ChatGPT recommends Gallows Pole first, quoting its speciality, insurance and starting price.",
        },
      },
      {
        heading: "The result",
        paragraphs: [
          "I won’t share the exact figures, but the outcome has been a clear increase in enquiries, which has led to jobs across London and strong reviews left after each one. Every new review, listing and mention builds on the last, giving Gallows Pole a solid base for steady, compounding leads well into the future.",
        ],
        image: {
          src: `${IMG}/website.webp`,
          alt: "The Gallows Pole website homepage: “A Picture & Art hanging service in London” over a gilt-framed painting",
          width: 1600,
          height: 820,
          caption: "The Gallows Pole website at gallowspole.co.uk.",
        },
      },
    ],
  },
  {
    id: "museum-standard",
    client: "Museum Standard",
    shortName: "Museum Standard",
    summary: "SEO advice, keyword targeting & a review strategy for a London museum art handling specialist.",
    metaTitle: "Museum Standard case study: SEO for a museum art handling specialist",
    metaDescription: "How I advised Museum Standard, a London art handling & museum installation company, on SEO, keywords, page layout & a review strategy.",
    cardTitle: "How I helped a museum installation specialist build its search presence",
    cardText: "Museum Standard handles, hangs & installs art for museums & galleries. Read how I advised its founder on SEO best practice, keyword targeting, page layout & building a strong review profile.",
    updated: "2026-12-25",
    logo: { src: "/case-studies/museum-standard/logo.webp", width: 400, height: 336 },
    website: "https://www.museumstandard.co.uk",
    services: ["google-business-profile-maps-marketing", "local-seo", "digital-marketing-services-seo-tradespeople"],
    intro: [
      "Museum Standard is a London-based art handling company offering art hanging, exhibition build & installation, art packing, museum operations support & couriering to museums & galleries. Its technicians have worked full time in museums & galleries, so they can talk the same language as curators, collection managers & conservators. It was founded by Cahlain Healy, who also founded Gallows Pole, & I consulted Cahlain on how to give the business a strong presence in search.",
    ],
    sections: [
      {
        heading: "Advice on SEO best practice",
        paragraphs: [
          "I started by walking Cahlain through SEO best practice: how Google & AI tools work out what a business does, who it’s for & where it works, & why a clear, well-structured website matters as much as the quality of the work itself. That gave him a simple set of principles to follow every time the site changed.",
        ],
      },
      {
        heading: "Targeting the searches museums & galleries make",
        paragraphs: [
          "Museums & galleries search very differently to homeowners, so we focused on the phrases they actually use, such as “museum installation services UK”, along with searches for art hanging, exhibition build & installation, & art packing. Each phrase was matched to the page best placed to answer it, so every service had a clear target rather than every page competing for the same searches.",
        ],
      },
      {
        heading: "Laying out & creating the pages",
        paragraphs: [
          "I advised on the layout of the website & the pages it needed: a page for each core service, such as art hanging & exhibition build & installation, & portfolio pages that group the work by type, from gallery hangs & exhibitions to art packing & technical museum operations. That structure makes it easy for visitors to find the service they need, & for search engines to understand everything the business offers.",
        ],
        image: {
          src: "/case-studies/museum-standard/website.webp",
          alt: "The Museum Standard website homepage, with the Museum Standard logo & navigation above a period room with green walls, large framed paintings & a bronze spider sculpture",
          width: 1600,
          height: 731,
          caption: "The Museum Standard website at museumstandard.co.uk.",
        },
      },
      {
        heading: "Showing experience & past jobs",
        paragraphs: [
          "For a museum or gallery, trust comes from proof. We made sure the site sets out the team’s museum experience & the jobs behind it, such as packing the entire collection of the British Dental Museum, more than 30,000 objects, installing Thomas Gainsborough’s “The Painter’s Daughters Chasing a Butterfly” on loan from the National Gallery, & building the “Self Made” exhibition at the Foundling Museum. Real projects like these show visitors, search engines & AI tools exactly what Museum Standard can do.",
        ],
      },
      {
        heading: "Building a strong review profile",
        paragraphs: [
          "I explained why reviews matter so much, both for winning new work & for how Google ranks a business. The advice was simple: after a job well done, ask the client for a genuine, fair review. Over time, a steady stream of honest reviews from real museum & gallery clients builds the kind of trust that turns a search into an enquiry.",
        ],
      },
    ],
  },
];

export function getCaseStudiesForService(serviceSlug: string): CaseStudy[] {
  return CASE_STUDIES.filter((c) => c.services.includes(serviceSlug));
}

// Where a case study lives: its own page.
export function caseStudyHref(study: CaseStudy): string {
  return `/case-studies/${study.id}`;
}

export function getCaseStudy(id: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.id === id);
}

// The case studies chosen for a tip, in order. Ids that no longer exist in CASE_STUDIES are skipped,
// so removing a case study from this file can never break a guide page.
export function getCaseStudiesByIds(ids: string[] | null | undefined): CaseStudy[] {
  return (ids ?? []).flatMap((id) => CASE_STUDIES.filter((c) => c.id === id));
}

// Just the id + name, for the admin dropdown (keeps the full write-ups out of the admin's JavaScript).
export function caseStudyOptions(): { id: string; client: string }[] {
  return CASE_STUDIES.map((c) => ({ id: c.id, client: c.client }));
}

export const MAX_TIP_CASE_STUDIES = 5;

export const MAX_CASE_STUDY_NOTE_LENGTH = 300;

export interface TipCaseStudyChoice {
  ids: string[];
  notes: Record<string, string>;
}

// The admin tip form sends the chosen ids as JSON in a hidden "case_studies" field, and the custom
// context for each one in "case_study_notes" ({id: note}). Returns the cleaned choice, or null if
// it isn't valid. Only ids that exist in CASE_STUDIES are accepted, and only notes for chosen ids.
export function parseTipCaseStudies(formData: FormData): TipCaseStudyChoice | null {
  const parse = (name: string): unknown => {
    const raw = (formData.get(name) as string) ?? "";
    if (!raw.trim()) return undefined;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };

  const idsInput = parse("case_studies") ?? [];
  if (!Array.isArray(idsInput) || idsInput.length > MAX_TIP_CASE_STUDIES) return null;
  const ids: string[] = [];
  for (const id of idsInput) {
    if (typeof id !== "string" || !CASE_STUDIES.some((c) => c.id === id)) return null;
    if (!ids.includes(id)) ids.push(id);
  }

  const notesInput = parse("case_study_notes") ?? {};
  if (typeof notesInput !== "object" || notesInput === null || Array.isArray(notesInput)) return null;
  const notes: Record<string, string> = {};
  for (const [id, note] of Object.entries(notesInput)) {
    if (typeof note !== "string") return null;
    const clean = note.trim();
    if (!clean || !ids.includes(id)) continue; // notes for removed case studies are just dropped
    if (clean.length > MAX_CASE_STUDY_NOTE_LENGTH) return null;
    notes[id] = clean;
  }

  return { ids, notes };
}
