"use client";

import { CaretDown, Check, GlobeSimple, List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { LOCALES, type Dict, type Locale } from "@/lib/i18n";

const NAMES: Record<Locale, [short: string, full: string]> = {
  en: ["EN", "English"],
  ka: ["ქარ", "ქართული"],
  ru: ["РУ", "Русский"],
  he: ["עב", "עברית"],
};

export function Header({ t, lang, overlay = false }: { t: Dict; lang: Locale; overlay?: boolean }) {
  const path = usePathname();
  const sentinel = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [atTop, setAtTop] = useState(overlay);
  const [open, setOpen] = useState(false);
  const langs = useRef<HTMLDivElement>(null);
  const langButton = useRef<HTMLButtonElement>(null);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    if (!overlay || !sentinel.current) return;
    const io = new IntersectionObserver(([entry]) => setAtTop(entry.isIntersecting));
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, [overlay]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!langOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setLangOpen(false);
      langButton.current?.focus();
    };
    const onOutside = (e: Event) => {
      if (!langs.current?.contains(e.target as Node)) setLangOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [langOpen]);

  const links = [
    ["contact", t.nav.pricing],
    ["about", t.nav.about],
    ["gallery", t.nav.gallery],
  ];

  return (
    <>
      <div ref={sentinel} className="header-sentinel" aria-hidden />
      <header className="header" data-clear={atTop && !open}>
        <div className="wrap header-row">
          <Link href={`/${lang}`} className="wordmark">
            <Logo />
          </Link>

          <nav id="site-nav" className="nav" aria-label={t.nav.label} data-open={open}>
            {links.map(([id, label]) => (
              <a key={id} href={`/${lang}#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>

          <div ref={langs} className="langs">
            <button
              ref={langButton}
              type="button"
              className="langs-btn"
              aria-expanded={langOpen}
              aria-controls="site-langs"
              aria-label={`${t.nav.language}: ${NAMES[lang][1]}`}
              onClick={() => {
                setLangOpen(!langOpen);
                setOpen(false);
              }}
            >
              <GlobeSimple size={20} aria-hidden />
              {NAMES[lang][0]}
              <CaretDown size={14} weight="bold" aria-hidden />
            </button>
            <ul id="site-langs" className="langs-list" data-open={langOpen}>
              {LOCALES.map((l) => (
                <li key={l}>
                  <Link
                    href={path.replace(/^\/[a-z]{2}/, `/${l}`)}
                    hrefLang={l}
                    lang={l}
                    scroll={false}
                    aria-current={l === lang ? "true" : undefined}
                    onClick={() => setLangOpen(false)}
                  >
                    {NAMES[l][1]}
                    {l === lang && <Check size={18} weight="bold" aria-hidden />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <a href={`/${lang}#contact`} className="btn btn-primary btn-small header-cta">
            {t.hero.cta}
          </a>

          <button
            ref={menuButton}
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <List size={24} />}
          </button>
        </div>
      </header>
    </>
  );
}
