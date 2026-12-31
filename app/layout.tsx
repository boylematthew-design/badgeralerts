import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import { jsonLd, siteSchema } from "@/lib/business-schema";
import { DEFAULT_SHARE_IMAGE, shareMeta } from "@/lib/share-images";

// Sora is a variable font, so one file covers every weight we use (400–800).
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  // Only admin, dashboard & login pages use Sora now, so public pages shouldn't download it.
  preload: false,
});

// Icons (app/icon.svg, apple-icon.png, favicon.ico) are picked up automatically
// from the app folder. The default social share image is set here (see
// lib/share-images.ts) rather than as app/opengraph-image.png, because that file
// would override the homepage's own share image.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.compoundingwins.com"),
  title: "Compounding Wins | Digital marketing consultant",
  description:
    "Digital marketing consulting, guides, and tools from Compounding Wins — SEO, social, content, and paid media strategy.",
  ...shareMeta(DEFAULT_SHARE_IMAGE),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${sora.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteSchema())} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
