import Image from "next/image";
import Link from "next/link";
import { Logo } from "./Logo";
import type { Dict, Locale } from "@/lib/i18n";
import ridge from "@/public/img/ridge.webp";

export function Footer({ t, lang, children }: { t: Dict["footer"]; lang: Locale; children?: React.ReactNode }) {
  return (
    <footer className="footer">
      {/* The ridge above New Gudauri, cut out of its photo: the page ends in the mountains at dusk. */}
      <div className="footer-ridge" aria-hidden>
        <Image src={ridge} alt="" sizes="(max-width: 760px) 760px, 100vw" />
      </div>
      {children}
      <div className="wrap">
        <div className="footer-row">
          <p className="wordmark">
            <Logo />
          </p>
          <p>{t.place}</p>
          <nav aria-label={t.terms}>
            <Link href={`/${lang}/privacy-policy`}>{t.privacy}</Link>
            <Link href={`/${lang}/terms-of-service`}>{t.terms}</Link>
          </nav>
        </div>
        <p className="footer-small">
          © 2026 Love Ski Gudauri. {t.rights}.
        </p>
      </div>
    </footer>
  );
}
