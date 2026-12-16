"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";

// Share links carry design parameters in the query string; the privacy policy promises
// those are never stored, so only the bare path is reported.
const stripQuery: BeforeSend = (event) => ({ ...event, url: event.url.split(/[?#]/)[0] });

export function SiteAnalytics() {
  return <Analytics beforeSend={stripQuery} />;
}
