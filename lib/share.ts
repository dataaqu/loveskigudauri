import type { Metadata } from "next";
import { dictionaries, LOCALES, type Locale } from "./i18n";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", ka: "ka_GE", ru: "ru_RU", he: "he_IL" };

/** What a chat or social network shows when the page is shared. Each language has its own picture. */
export function share(lang: Locale, path: string, title: string): Pick<Metadata, "openGraph" | "twitter"> {
  const { hero, meta } = dictionaries[lang];
  const images = [
    { url: `/og/${lang}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: `${hero.line1} ${hero.line2}` },
  ];
  const text = { title, description: meta.description, images };
  return {
    openGraph: {
      ...text,
      url: path,
      siteName: "Love Ski Gudauri",
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
    },
    twitter: { card: "summary_large_image", ...text },
  };
}
