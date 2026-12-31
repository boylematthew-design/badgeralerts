// external: true opens the link in a new tab (for other websites).
type FooterLink = { label: string; href: string; external?: boolean };

// Social and directory profiles, shown as logos in both footers. The label is also in the HTML as
// hidden text, so screen readers, search engines and AI tools still read "YouTube" / "LinkedIn".
// business: true = the profile belongs to Compounding Wins (the business), so lib/business-schema.ts
// lists it in the site's structured data. LinkedIn is Matthew's personal profile, so it goes on him instead.
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=15892319881759668593";

// The business phone number, written one way everywhere it appears (footer, contact page and the
// structured data in lib/business-schema.ts). It must match the Google Business Profile exactly.
export const BUSINESS_PHONE = { display: "+44 7495 880583", href: "tel:+447495880583" } as const;

export const socialLinks = [
  { label: "YouTube", href: "https://www.youtube.com/@compoundingwins", icon: "youtube", business: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mattboyle3/", icon: "linkedin", business: false },
  { label: "X", href: "https://x.com/teamcompounding", icon: "x", business: true },
  { label: "Google Maps", href: GOOGLE_MAPS_URL, icon: "maps", business: true },
  { label: "Yell", href: "https://www.yell.com/biz/compounding-wins-london-11066334/", icon: "yell", business: true },
  { label: "Trustpilot", href: "https://www.trustpilot.com/review/compoundingwins.com", icon: "trustpilot", business: true },
] as const;

const DIGITAL_BOOST_LINK: FooterLink = {
  label: "Digital Boost mentor",
  href: "https://app.digitalboost.org.uk/mentor-details?id=d51acf40-b5e0-446a-a990-46825ad9d85c",
  external: true,
};

// The public site's footer. The profile links come from socialLinks above, so they're only written once.
export const siteFooterLinks: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Work with me",
    links: [
      { label: "Services", href: "/services" },
      { label: "Consulting", href: "/consulting" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Book a call", href: "/book", external: true },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "Guides", href: "/blog" },
      { label: "Free tools", href: "/tools" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Elsewhere",
    links: [
      ...socialLinks.map(({ label, href }) => ({ label, href, external: true })),
      DIGITAL_BOOST_LINK,
    ],
  },
  {
    heading: "Compounding Wins",
    links: [
      { label: BUSINESS_PHONE.display, href: BUSINESS_PHONE.href },
      { label: "About", href: "/about" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Cookie policy", href: "/cookies" },
    ],
  },
];

// The dashboard's footer (components/DashboardFooter.tsx).
export const footerLinks: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Work with me",
    links: [
      { label: "Services", href: "/services" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Tools", href: "/tools" },
      { label: "Consulting", href: "/consulting" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      DIGITAL_BOOST_LINK,
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];
