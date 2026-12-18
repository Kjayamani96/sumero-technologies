"use client";
import { Analytics } from "@vercel/analytics/next";
import { trackingAllowed } from "@/lib/metrics";
export function WebsiteAnalytics() {
  if (process.env.NEXT_PUBLIC_SITE_ANALYTICS !== "enabled") return null;
  return (
    <Analytics
      beforeSend={(event) => {
        if (!trackingAllowed()) return null;
        const url = new URL(event.url, window.location.origin);
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      }}
    />
  );
}
