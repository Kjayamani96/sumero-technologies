"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/metrics";
import { PAGE_PAIRS } from "@/lib/seo";
import { BIZOS_TRIAL_URL } from "@/lib/workspace";

export function SiteMetrics() {
  const path = usePathname();
  useEffect(() => {
    switch (path) {
      case PAGE_PAIRS.bizos.en:
      case PAGE_PAIRS.bizos.ms:
        track("bizos_view");
        break;
      case "/ms":
        track("home_ms_view");
        break;
      case PAGE_PAIRS.pricing.en:
      case PAGE_PAIRS.pricing.ms:
        track("pricing_view");
        break;
      case "/contact":
        track("contact_view");
        break;
      case "/ms/hubungi":
        track("contact_ms_view");
        break;
      case PAGE_PAIRS.healthos.en:
      case PAGE_PAIRS.healthos.ms:
        track("product_view");
        break;
      case "/":
        track("home_view");
        break;
    }
    function onClick(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      const link = e.target.closest("a");
      if (!link) return;
      if (link.dataset.bizosTrial && link.href === BIZOS_TRIAL_URL)
        track("bizos_trial_clicked");
      if (path !== "/" && path !== "/ms") return;
      if (link.dataset.homeAction === "demo") track("home_demo_clicked");
      if (link.dataset.homeAction === "pricing") track("home_pricing_clicked");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);
  return null;
}
