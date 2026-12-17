import { Plus } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Loader } from "@/components/Loader";
import { MobileBar } from "@/components/MobileBar";
import { Pricing } from "@/components/Pricing";
import { Weather } from "@/components/Weather";
import { dictionaries, isLocale, SITE } from "@/lib/i18n";
import { CONTACT, DURATIONS, PRICES } from "@/lib/lesson";
import kid from "@/public/img/kid.jpg";
import ridge from "@/public/img/ridge.webp";
import lineup from "@/public/img/lineup.jpg";

const TALL = "(max-aspect-ratio: 1/1)";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];

  preload("/img/hero-tall.webp", { as: "image", media: TALL, fetchPriority: "high" });
  preload("/img/hero-wide.webp", { as: "image", media: `not all and ${TALL}`, fetchPriority: "high" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: "Love Ski Gudauri",
    description: t.meta.description,
    url: `${SITE}/${lang}`,
    image: `${SITE}/og.jpg`,
    telephone: CONTACT.phone,
    address: { "@type": "PostalAddress", addressLocality: "Gudauri", addressCountry: "GE" },
    makesOffer: (["solo", "group"] as const).flatMap((kind) =>
      DURATIONS.map((d) => ({
        "@type": "Offer",
        name: `${t.pricing[kind]}, ${t.durations[d]}`,
        price: PRICES[kind][d],
        priceCurrency: "USD",
      })),
    ),
  };

  return (
    <>
      <Loader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header t={t} lang={lang} overlay />

      <main id="main">
        <section id="top" className="hero">
          <div className="hero-sky">
            <h1>
              <span>{t.hero.line1}</span> <span>{t.hero.line2}</span>
            </h1>
          </div>
          {/* The sky is cut out of this photo, so the headline can stand behind the ridge. */}
          <picture className="hero-mountain">
            <source media={TALL} srcSet="/img/hero-tall.webp" width={1400} height={2100} />
            <img src="/img/hero-wide.webp" width={2400} height={1600} alt={t.hero.alt} fetchPriority="high" />
          </picture>
          <div className="wrap hero-copy">
            <p>{t.hero.text}</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                {t.hero.cta}
              </a>
              <a href="#pricing" className="btn btn-snow">
                {t.hero.prices}
              </a>
            </div>
          </div>
        </section>

        <Weather t={t.weather} lang={lang} />
        <Pricing t={t} />

        <section id="about" className="about">
          <div className="wrap section-head">
            <h2>{t.about.title}</h2>
            <p>{t.about.text}</p>
          </div>
          <Image className="about-photo" src={lineup} alt={t.about.alt} sizes="100vw" quality={80} />
          <dl className="wrap about-facts">
            {t.about.facts.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Gallery t={t.gallery} />

        <section id="faq" className="section wrap faq">
          <Image src={kid} alt={t.faq.alt} placeholder="blur" sizes="(max-width: 900px) 92vw, 44vw" />
          <div>
            <h2>{t.faq.title}</h2>
            {t.faq.items.map(([question, answer]) => (
              <details key={question} name="faq">
                <summary>
                  {question}
                  <Plus size={20} weight="bold" aria-hidden />
                </summary>
                <div>
                  <p>{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          {/* The ridge above New Gudauri, cut out of its photo: the page ends in the mountains at dusk. */}
          <div className="contact-ridge" aria-hidden>
            <Image src={ridge} alt="" sizes="(max-width: 760px) 760px, 100vw" />
          </div>
          <div className="wrap booking">
            <div className="section-head">
              <h2>{t.book.title}</h2>
              <p>{t.book.text}</p>
            </div>
            <BookingForm t={t} lang={lang} />
          </div>
        </section>
      </main>

      <Footer t={t.footer} lang={lang} />
      <MobileBar label={t.hero.cta} />
      <div className="altimeter" aria-hidden>
        <span />
      </div>
    </>
  );
}
