"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { applyNotrackParam, GA_IDS, REDDIT_PIXEL_ID, trackingBlocked } from "@/lib/analytics";

type TrackedWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  rdt?: ((...args: unknown[]) => void) & { callQueue?: unknown[]; sendEvent?: (...args: unknown[]) => void };
};

let loaded = false;

function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadTracking() {
  const w = window as TrackedWindow;

  if (GA_IDS.length > 0) {
    // Google checks window["ga-disable-<ID>"] before sending each event. Once loaded, its script
    // stays in memory & reports moves between pages by itself, so this is worked out live: it
    // turns true the moment the address becomes a private page, & false again on a public one.
    for (const id of GA_IDS) {
      Object.defineProperty(w, `ga-disable-${id}`, { get: trackingBlocked, configurable: true });
    }
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // Google's script needs the real `arguments` object, not an array.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    for (const id of GA_IDS) w.gtag("config", id);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_IDS[0]}`);
  }

  if (!w.rdt) {
    const rdt: NonNullable<TrackedWindow["rdt"]> = (...args) => {
      if (rdt.sendEvent) rdt.sendEvent(...args);
      else rdt.callQueue!.push(args);
    };
    rdt.callQueue = [];
    w.rdt = rdt;
    addScript(`https://www.redditstatic.com/ads/pixel.js?pixel_id=${REDDIT_PIXEL_ID}`);
    rdt("init", REDDIT_PIXEL_ID);
    rdt("track", "PageVisit");
  }
}

// In the root layout, so it runs on every page. Loads nothing until the visitor is on a page we're
// allowed to track, & checks again on each move between pages. The rules are in lib/analytics.ts.
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    applyNotrackParam();
    if (loaded || trackingBlocked()) return;
    loaded = true;
    loadTracking();
  }, [pathname]);

  return null;
}
