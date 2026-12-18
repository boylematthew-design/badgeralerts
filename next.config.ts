import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
  experimental: {
    serverActions: {
      // Admin image uploads (blog tips, alerts/posts) go through Server
      // Actions as multipart/form-data. Next's default cap here is 1MB,
      // which is below the 2MB we tell admins is fine to upload — raise
      // it so a normal photo/screenshot doesn't get rejected mid-upload.
      bodySizeLimit: "10mb",
    },
  },
  // The site moved from badgeralerts.live to compoundingwins.com. Permanent
  // (308) redirects, path preserved, so old links and Google rankings carry
  // over. Only fires while the old domain is still attached in Vercel.
  // IndexNow key file: /{INDEXNOW_KEY}.txt is served by app/api/indexnow-key (see lib/indexnow.ts).
  // Only a 32-character hex key is accepted, so nothing odd can end up in the route pattern.
  async rewrites() {
    const key = process.env.INDEXNOW_KEY;
    return key && /^[a-f0-9]{32}$/.test(key) ? [{ source: `/${key}.txt`, destination: "/api/indexnow-key" }] : [];
  },
  // Tips link to /contact?subject=Tool%20listing&tip=… to pre-fill the form. Those are the same
  // page as /contact (which has the canonical), so keep every pre-filled version out of Google.
  async headers() {
    return ["subject", "tip"].map((key) => ({
      source: "/contact",
      has: [{ type: "query" as const, key }],
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }));
  },
  async redirects() {
    return [
      ...["badgeralerts.live", "www.badgeralerts.live"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://www.compoundingwins.com/:path*",
        permanent: true,
      })),
      // Renamed service page (Dec 2026). An explicit 301, so it keeps working
      // even if the page's linked guide changes.
      {
        source: "/services/google-maps-marketing",
        destination: "/services/google-business-profile-maps-marketing",
        statusCode: 301 as const,
      },
      // compoundingwins.com/book is the booking link used on the Google
      // Business Profile, the contact page and anywhere else. To switch
      // booking tools, change only this destination. The destination is fixed
      // here and never comes from the request, so it can't be abused as an open
      // redirect. It's temporary (307) so browsers don't cache it forever.
      {
        source: "/book",
        destination: "https://calendar.app.google/4LUyNAGm27kxw1Rv8",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
