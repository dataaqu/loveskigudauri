"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import chair from "@/public/img/chair.jpg";
import clouds from "@/public/img/clouds.jpg";
import crowd from "@/public/img/crowd.jpg";
import gondola from "@/public/img/gondola.jpg";
import monument from "@/public/img/monument.jpg";
import newgudauri from "@/public/img/newgudauri.jpg";

const PHOTOS: [keyof Dict["gallery"]["captions"], StaticImageData][] = [
  ["gondola", gondola],
  ["newgudauri", newgudauri],
  ["clouds", clouds],
  ["crowd", crowd],
  ["chair", chair],
  ["monument", monument],
];

/**
 * The section pins while the page scrolls, and the photos pass sideways (CSS scroll timeline).
 * Where that is unsupported or unwanted, it is a plain strip to swipe, with arrows.
 */
export function Gallery({ t }: { t: Dict["gallery"] }) {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [near, setNear] = useState(false);

  // Photos waiting off to the side would otherwise load only once they slide in.
  useEffect(() => {
    if (!section.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  const slide = (step: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const forward = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: step * forward * el.clientWidth * 0.7 });
  };

  return (
    <section ref={section} id="gallery" className="section gallery">
      <div className="gallery-stage">
        <div className="wrap gallery-head">
          <div className="section-head">
            <h2>{t.title}</h2>
            <p>{t.text}</p>
          </div>
          <div className="gallery-arrows">
            <button type="button" className="icon-btn icon-btn-line" aria-label={t.prev} onClick={() => slide(-1)}>
              <ArrowLeft size={22} />
            </button>
            <button type="button" className="icon-btn icon-btn-line" aria-label={t.next} onClick={() => slide(1)}>
              <ArrowRight size={22} />
            </button>
          </div>
        </div>

        <ul ref={strip} className="strip">
          {PHOTOS.map(([key, src]) => (
            <li key={key}>
              <Image
                src={src}
                alt={t.captions[key]}
                placeholder="blur"
                loading={near ? "eager" : "lazy"}
                sizes="(max-width: 760px) 84vw, 820px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
