import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function MarketingShell({
  children,
  locale = "en",
}: {
  children: ReactNode;
  locale?: "en" | "ms";
}) {
  return (
    <div className="relative min-h-screen bg-white text-slate-950">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-white"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_100%_70%_at_50%_-30%,rgba(0,139,255,0.07),transparent_55%),radial-gradient(ellipse_70%_50%_at_100%_0%,rgba(0,194,168,0.045),transparent_45%)]"
        aria-hidden
      />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">
        {locale === "ms" ? "Langkau ke kandungan" : "Skip to content"}
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="relative">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
