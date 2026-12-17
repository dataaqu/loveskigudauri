import Link from "next/link";
import { Logo } from "./Logo";
import type { Dict, Locale } from "@/lib/i18n";

export function Footer({ t, lang }: { t: Dict["footer"]; lang: Locale }) {
  return (
    <footer className="footer">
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
