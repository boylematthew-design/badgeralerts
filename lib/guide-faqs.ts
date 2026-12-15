// FAQ types for the accordions in components/GuideFaqs.tsx (used on tool pages).

export type FaqBlock = { type: "p"; text: string } | { type: "list"; heading: string; items: string[] };

export interface Faq {
  question: string;
  answer: FaqBlock[];
}
