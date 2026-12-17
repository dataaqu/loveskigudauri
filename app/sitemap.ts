import type { MetadataRoute } from "next";
import { LOCALES, SITE } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy-policy", "/terms-of-service"].flatMap((path) =>
    LOCALES.map((l) => ({
      url: `${SITE}/${l}${path}`,
      alternates: { languages: Object.fromEntries(LOCALES.map((x) => [x, `${SITE}/${x}${path}`])) },
    })),
  );
}
