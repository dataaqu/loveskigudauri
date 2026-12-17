import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { dictionaries, dir, isLocale, LOCALES, SITE } from "@/lib/i18n";
import "../globals.css";

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#2b424a", viewportFit: "cover" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { title, description } = dictionaries[lang].meta;
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])), "x-default": "/en" },
    },
    openGraph: { title, description, url: `/${lang}`, siteName: "Love Ski Gudauri", type: "website", images: ["/og.jpg"] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} dir={dir(lang)} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <a href="#main" className="skip">
          {dictionaries[lang].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
