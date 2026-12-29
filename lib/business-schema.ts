// Structured data (schema.org JSON-LD) for the whole site, in one place. Every entity has a fixed
// @id, and other entities point at it with { "@id": ... }, so Google reads the site as one
// connected graph: the Organization, the ProfessionalService (its local listing), the Person who
// founded it, the WebSite, and each guide (Article).
//
// Where each block is output:
//   siteSchema()                -> every page (app/layout.tsx): Organization, WebSite, Person (short)
//   professionalServiceSchema() -> homepage and contact page only
//   guideSchema()               -> every guide and sub-guide (components/GuidePage.tsx): Article + BreadcrumbList
//   servicePageSchema()         -> every service page (app/services/[slug]): Service + Offers + BreadcrumbList
//   caseStudySchema()           -> every case study (app/case-studies/[slug]): Article about the client
//   profilePageSchema()         -> the author page: ProfilePage wrapping the full Person
//
// Only put facts here that match the Google Business Profile exactly. It is a service-area
// business: never add the street address, postcode or map coordinates (geo).
// Profile links and the phone number come from lib/footer-links.ts, so the footer, the contact page
// and the schema can never disagree.

import { BUSINESS_PHONE, GOOGLE_MAPS_URL, socialLinks } from "./footer-links";
import { getTeamMember, type TeamProfile } from "./team";

export const BASE_URL = "https://www.compoundingwins.com";

export const ORGANIZATION_ID = `${BASE_URL}/#organization`;
export const BUSINESS_ID = `${BASE_URL}/#business`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
const LOGO_ID = `${BASE_URL}/#logo`;
const FOUNDER_SLUG = "matthew-boyle";
export const personSchemaId = (slug: string) => `${BASE_URL}/#${slug}`;
export const FOUNDER_ID = personSchemaId(FOUNDER_SLUG);
const FOUNDER_JOB_TITLE = "Digital Marketing Consultant";

// Square logo made from app/icon.svg (Google needs at least 112x112px).
const logo = {
  "@type": "ImageObject",
  "@id": LOGO_ID,
  url: `${BASE_URL}/logo.png`,
  contentUrl: `${BASE_URL}/logo.png`,
  width: 512,
  height: 512,
  caption: "Compounding Wins",
};

// Profiles that belong to the business. Matthew's personal LinkedIn is deliberately not here: it
// goes on his Person instead (see `business` in lib/footer-links.ts).
const businessProfiles = socialLinks.filter((l) => l.business).map((l) => l.href);

// Safe to drop into <script type="application/ld+json">: escapes "<" so text can't close the tag.
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

// Every page.
export function siteSchema() {
  const founder = getTeamMember(FOUNDER_SLUG);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "Compounding Wins",
        url: `${BASE_URL}/`,
        logo,
        image: { "@id": LOGO_ID },
        sameAs: businessProfiles,
        founder: { "@id": FOUNDER_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${BASE_URL}/`,
        name: "Compounding Wins",
        inLanguage: "en-GB",
        publisher: { "@id": ORGANIZATION_ID },
      },
      // Short version so the @id references (e.g. a guide's author) resolve on every page, including
      // the LinkedIn sameAs. The full Person is on the author page.
      ...(founder
        ? [
            {
              "@type": "Person",
              "@id": FOUNDER_ID,
              name: founder.name,
              jobTitle: FOUNDER_JOB_TITLE,
              url: authorUrl(founder.slug),
              image: `${BASE_URL}${founder.photo}`,
              sameAs: [founder.linkedin],
              worksFor: { "@id": ORGANIZATION_ID },
            },
          ]
        : []),
    ],
  };
}

// Homepage and contact page only.
export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: "Compounding Wins",
    url: `${BASE_URL}/`,
    logo,
    image: `${BASE_URL}/opengraph-image.png`,
    description:
      "Digital marketing consulting, guides and tools from Compounding Wins: SEO, local SEO, social, content and paid media strategy.",
    telephone: BUSINESS_PHONE.display,
    priceRange: "£500–£1,500",
    address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
    hasMap: GOOGLE_MAPS_URL,
    // Matches the Google Business Profile service areas, plus the UK for remote work.
    areaServed: [
      { "@type": "City", name: "London" },
      { "@type": "City", name: "Croydon" },
      { "@type": "Place", name: "Lewisham, London" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    sameAs: businessProfiles,
    parentOrganization: { "@id": ORGANIZATION_ID },
    founder: { "@id": FOUNDER_ID },
  };
}

const authorUrl = (slug: string) => `${BASE_URL}/author/${slug}`;

// The author page: a ProfilePage whose main entity is the full Person.
export function profilePageSchema(person: TeamProfile) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${authorUrl(person.slug)}#profilepage`,
    url: authorUrl(person.slug),
    dateModified: person.updated,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personEntity(person),
  };
}

// The full Person. Only the current business as employer, nothing else.
function personEntity(person: TeamProfile) {
  const isFounder = person.slug === FOUNDER_SLUG;
  return {
    "@type": "Person",
    "@id": personSchemaId(person.slug),
    name: person.name,
    jobTitle: isFounder ? FOUNDER_JOB_TITLE : person.role,
    url: authorUrl(person.slug),
    image: `${BASE_URL}${person.photo}`,
    sameAs: [person.linkedin],
    worksFor: { "@id": ORGANIZATION_ID },
    knowsAbout: person.experience.map((e) => e.topic),
  };
}

// Every guide and sub-guide: the Article plus its breadcrumb trail.
export function guideSchema(guide: {
  url: string; // canonical URL
  headline: string; // the page H1
  description?: string | null; // the meta description
  datePublished: string; // ISO 8601
  dateModified: string; // ISO 8601, the same value as "Last updated" on the page
  image?: string; // site-relative path of the guide's own share image, if it has one
  crumbs: { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${guide.url}#article`,
        headline: guide.headline,
        ...(guide.description && { description: guide.description }),
        image: `${BASE_URL}${guide.image ?? "/opengraph-image.png"}`,
        author: { "@id": FOUNDER_ID },
        publisher: { "@id": ORGANIZATION_ID },
        mainEntityOfPage: guide.url,
        inLanguage: "en-GB",
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${guide.url}#breadcrumb`,
        itemListElement: guide.crumbs.map((crumb, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
    ],
  };
}

// "£1,500" -> "1500". Returns null if the text holds no number, so a price written as words
// ("Get in touch") is simply left out of the schema rather than marked up wrongly.
function priceNumber(text: string | null | undefined): string | null {
  const n = (text ?? "").replace(/[^0-9.]/g, "");
  return n && !isNaN(Number(n)) ? n : null;
}

// Every service page. The audit is a one-off price and the monthly support a price per month, so
// they are two separate Offers rather than one "£500–£1,500" range that would blur the two.
// Both prices are shown on the page itself (ServicePricing), as Google requires.
export function servicePageSchema(page: {
  url: string; // canonical URL
  name: string; // the page H1
  serviceType: string;
  description?: string | null;
  image: string; // site-relative path of the page's share image
  auditPrice: string;
  monthlyPrice: string;
}) {
  const audit = priceNumber(page.auditPrice);
  const monthly = priceNumber(page.monthlyPrice);
  const offers = [
    ...(audit
      ? [{ "@type": "Offer", name: "One-off audit", price: audit, priceCurrency: "GBP", url: `${page.url}#pricing` }]
      : []),
    ...(monthly
      ? [
          {
            "@type": "Offer",
            name: "Monthly support",
            price: monthly,
            priceCurrency: "GBP",
            url: `${page.url}#pricing`,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: monthly,
              priceCurrency: "GBP",
              unitCode: "MON",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
          },
        ]
      : []),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${page.url}#service`,
        name: page.name,
        serviceType: page.serviceType,
        ...(page.description && { description: page.description }),
        url: page.url,
        image: `${BASE_URL}${page.image}`,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United Kingdom" },
        ...(offers.length && { offers }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${page.url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Services", item: `${BASE_URL}/services` },
          { "@type": "ListItem", position: 2, name: page.name, item: page.url },
        ],
      },
    ],
  };
}

// Every case study: an Article written by Matthew, about the client business.
export function caseStudySchema(study: {
  url: string;
  headline: string;
  description: string;
  dateModified: string; // YYYY-MM-DD, the case study's `updated`
  images: string[]; // site-relative paths
  client: string;
  clientWebsite: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${study.url}#article`,
    headline: study.headline,
    description: study.description,
    ...(study.images.length && { image: study.images.map((src) => `${BASE_URL}${src}`) }),
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: study.url,
    inLanguage: "en-GB",
    dateModified: study.dateModified,
    about: { "@type": "Organization", name: study.client, url: study.clientWebsite },
  };
}
