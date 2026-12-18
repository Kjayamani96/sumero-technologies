import type { MetadataRoute } from "next";
import { GUIDE_HUBS, GUIDE_PATHS } from "@/lib/guide-paths";
import {
  SITE_URL,
  PAGE_PAIRS,
  HOME_PAGES,
  CLINIC_PAGES,
  CONTACT_PAGES,
  languageAlternates,
} from "@/lib/seo";
// Only indexable pages. Do not claim fresh content dates on every build.
export default function sitemap(): MetadataRoute.Sitemap {
  const localized = [
    ...Object.values(PAGE_PAIRS),
    HOME_PAGES,
    CLINIC_PAGES,
    CONTACT_PAGES,
    GUIDE_HUBS,
    ...Object.values(GUIDE_PATHS),
  ].flatMap((pair) =>
    Object.values(pair).map((path) => ({
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      alternates: { languages: languageAlternates(pair) },
    })),
  );
  return localized;
}
