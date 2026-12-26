import type { Metadata } from "next";
import { Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { jsonLd, siteSchema } from "@/lib/business-schema";
import { DEFAULT_SHARE_IMAGE, shareMeta } from "@/lib/share-images";

// Sora is a variable font, so one file covers every weight we use (400–800).
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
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
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              // Google tag created by Google Ads, sharing the gtag.js loaded above.
              gtag('config', 'G-TSQLNZGLTY');
            `}</Script>
          </>
        )}
        <Script id="reddit-pixel" strategy="afterInteractive">{`
          !function(w,d){if(!w.rdt){var p=w.rdt=function(){p.sendEvent?p.sendEvent.apply(p,arguments):p.callQueue.push(arguments)};p.callQueue=[];var t=d.createElement("script");t.src="https://www.redditstatic.com/ads/pixel.js?pixel_id=a2_iy2syc81ienf",t.async=!0;var s=d.getElementsByTagName("script")[0];s.parentNode.insertBefore(t,s)}}(window,document);rdt('init','a2_iy2syc81ienf');rdt('track','PageVisit');
        `}</Script>
      </body>
    </html>
  );
}
