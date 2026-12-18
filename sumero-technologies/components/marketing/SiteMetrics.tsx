"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/metrics";

export function SiteMetrics() {
  const path = usePathname();
  useEffect(() => {
    switch (path) {
      case "/products/sumero-bizos":
        return track("bizos_view");
      case "/ms":
        return track("home_ms_view");
      case "/pricing":
        return track("pricing_view");
      case "/contact":
        return track("contact_view");
      case "/ms/hubungi":
        return track("contact_ms_view");
      case "/products/sumero-healthos":
        return track("product_view");
      case "/":
        break;
      default:
        return;
    }
    track("home_view");
    function onClick(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      const action = e.target.closest("a")?.dataset.homeAction;
      if (action === "demo") track("home_demo_clicked");
      if (action === "pricing") track("home_pricing_clicked");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);
  return null;
}
