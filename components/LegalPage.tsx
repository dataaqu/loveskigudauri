import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { dictionaries, isLocale, LOCALES } from "@/lib/i18n";
import { legal } from "@/lib/legal";
import { share } from "@/lib/share";

type Kind = keyof typeof legal;
const SLUG: Record<Kind, string> = { privacy: "privacy-policy", terms: "terms-of-service" };

export function legalMetadata(kind: Kind, lang: string): Metadata {
  if (!isLocale(lang)) notFound();
  const title = `${legal[kind][lang].title} | Love Ski Gudauri`;
  return {
    title,
    description: undefined,
    ...share(lang, `/${lang}/${SLUG[kind]}`, title),
    alternates: {
      canonical: `/${lang}/${SLUG[kind]}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/${SLUG[kind]}`])),
    },
  };
}

export function LegalPage({ kind, lang }: { kind: Kind; lang: string }) {
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const doc = legal[kind][lang];
  return (
    <>
      <Header t={t} lang={lang} />
      <main id="main" className="legal wrap">
        <h1>{doc.title}</h1>
        <p className="legal-date">{doc.lastUpdated}</p>
        {doc.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.content}</p>
          </section>
        ))}
        <Link className="link" href={`/${lang}`}>
          {t.footer.back}
        </Link>
      </main>
      <Footer t={t.footer} lang={lang} />
    </>
  );
}
