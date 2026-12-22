// Team profiles: each person's profile page at /author/[slug].
// To add a new person: add an object to TEAM (photo goes in /public) and they get a profile page
// automatically.

export interface TopicExperience {
  guideId: string; // the guide's ID (guides.id), so a slug change can't break the link; linked once the guide is published
  topic: string;
  text: string;
  externalUrl?: string; // set when the topic's guide lives on another site
}

export interface TeamProfile {
  slug: string;
  name: string;
  role: string;
  photo: string;
  linkedin: string;
  otherProfiles?: string[]; // this person's profile pages on other sites (tells Google they're the same person)
  intro: string[];
  experience: TopicExperience[];
  // Date this profile last changed (YYYY-MM-DD), used as the author page's sitemap lastmod.
  // Bump it when you edit this person's bio, intro or experience.
  updated: string;
}

export const TEAM: TeamProfile[] = [
  {
    slug: "matthew-boyle",
    updated: "2026-12-22",
    name: "Matthew Boyle",
    role: "Digital marketing consultant",
    photo: "/matthew-boyle.png",
    linkedin: "https://www.linkedin.com/in/mattboyle3/",
    otherProfiles: ["https://www.youtube.com/@compoundingwins"],
    intro: [
      "I'm a digital marketing consultant with over 20 years' experience helping businesses get found online and turn that visibility into leads and sales.",
      "My background spans SEO, local search, social platforms, marketplaces and, more recently, AI search. I write the guides on this site from hands-on work, and I offer the same expertise as one-off audits or ongoing monthly support.",
    ],
    experience: [
      {
        guideId: "61a11591-c634-4041-96d4-71b3f5b7c346", // local-seo
        topic: "Local SEO",
        text: "I've helped local businesses rank higher in their area by fixing their Google Business Profiles, cleaning up citations and building location pages that convert. Local SEO is where a small business can beat much bigger competitors, and it's often the quickest win I see.",
      },
      {
        guideId: "3a088945-3c0d-4765-946e-12528d628d33", // google-business-profile-maps-marketing
        topic: "Google Maps marketing",
        text: "Maps marketing is a specialism of mine, covering Google Maps, Bing Maps and Apple Maps. I've helped businesses climb into the map pack with better profiles, regular posts and a steady flow of reviews.",
      },
      {
        guideId: "5ed8819d-a2c4-48dd-950a-dc921be4ffd8", // technical-seo
        topic: "Technical SEO",
        text: "I've audited sites of all sizes for crawling, indexing and speed problems that quietly hold back rankings. I turn the findings into a prioritised fix list that a developer can work through, so the biggest problems get fixed first.",
      },
      {
        guideId: "f6ebcaf1-27f3-43e8-b5e8-87d2ecaea9d2", // aio
        topic: "AIO and GEO optimisation",
        text: "As search shifts towards AI answers, I help businesses get cited by ChatGPT, Gemini, Perplexity and Google's AI Overviews. That means clear, well-structured content, strong entity signals and mentions on the sites AI tools trust.",
      },
      {
        guideId: "4eb92d33-1634-42f1-980a-70bded6bdb7d", // ecommerce-seo
        topic: "Ecommerce SEO",
        text: "I've worked on online stores where category and product pages are the main source of organic revenue. My focus is site structure, product schema and copy that ranks without harming conversion.",
      },
      {
        guideId: "5244e96f-78a9-481d-bd7c-9f6f817cc365", // reddit-marketing
        topic: "Reddit marketing",
        text: "Reddit rewards genuine contribution and punishes anything that looks like an advert. I help brands find the right subreddits, take part in a way the community welcomes, and pick up the search visibility Reddit threads now get on Google.",
      },
      {
        guideId: "bebe2d64-4c8c-4c29-b922-052706cc8320", // amazon-listing-optimisation
        topic: "Amazon listing optimisation",
        text: "I've helped sellers improve their Amazon rankings and conversion rates through keyword research, better titles and bullet points, and A+ content that answers buyers' questions before they ask them.",
      },
      {
        guideId: "a1b3ec2b-366f-4b20-97ab-8ae9a7b91272", // airbnb-listing-optimisation-guide
        topic: "Airbnb listing optimisation",
        text: "I help hosts rank higher in Airbnb search and win more bookings, using the same principles as any other marketplace: strong photos, clear copy, competitive pricing and great reviews.",
      },
      {
        guideId: "9c3d7c19-ae27-45bd-b6cb-b3b02d2fc79c", // youtube-search-optimisation
        topic: "YouTube search optimisation",
        text: "YouTube is the world's second-biggest search engine. I help channels get found through keyword research, optimised titles and descriptions, chapters and thumbnails that earn the click.",
      },
      {
        guideId: "61151c53-700a-446d-9bb4-b341e75e81ed", // tiktok-search-optimisation
        topic: "TikTok search optimisation",
        text: "More and more people search on TikTok before Google. I help brands show up in those searches with the right keywords in captions, on-screen text and profiles, plus content built around what people are actually looking for.",
      },
      {
        guideId: "0d0566d4-f1b9-4685-bdc8-3db6d54fde78", // instagram-optimisation
        topic: "Instagram optimisation",
        text: "I help businesses grow their reach on Instagram with optimised profiles, keyword-rich captions, a Reels strategy and consistent engagement with their community.",
      },
      {
        guideId: "f825dc5c-7077-4e37-80c8-bd4a340a9ebd", // x-optimisation
        topic: "X optimisation",
        text: "I help brands and founders grow their reach on X with a clear profile, focused content pillars and an engagement routine that builds an audience over time.",
      },
    ],
  },
];

export function getTeamMember(slug: string) {
  return TEAM.find((person) => person.slug === slug);
}
