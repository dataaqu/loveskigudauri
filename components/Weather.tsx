"use client";

import {
  Cloud,
  CloudFog,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type Icon,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { altitude, type Dict, type Locale } from "@/lib/i18n";
import { Skier } from "./Skier";

/** Station altitudes in metres, from gudauri.com/about/ski-lifts.html. */
const TOP = 2993;
const BASE = 1989;

type Sky = keyof Dict["weather"]["sky"];
type Reading = { base: number; top: number; wind: number; precipitation: number; sky: Sky; night: boolean };
type Forecast = {
  properties: {
    timeseries: {
      time: string;
      data: {
        instant: { details: { air_temperature: number; wind_speed: number } };
        next_1_hours?: { summary: { symbol_code: string }; details: { precipitation_amount: number } };
      };
    }[];
  };
};

/** MET Norway symbol codes, such as "lightsnowshowers_day", reduced to what a skier asks about. */
function skyFrom(code: string): Sky {
  if (code.includes("snow")) return "snow";
  if (code.includes("sleet")) return "sleet";
  if (code.includes("rain")) return "rain";
  if (code.startsWith("fog")) return "fog";
  if (code.startsWith("clearsky")) return "clear";
  if (code.startsWith("fair") || code.startsWith("partlycloudy")) return "partly";
  return "cloudy";
}

const ICONS: Record<Sky, [day: Icon, night: Icon]> = {
  clear: [Sun, Moon],
  partly: [CloudSun, CloudMoon],
  cloudy: [Cloud, Cloud],
  fog: [CloudFog, CloudFog],
  rain: [CloudRain, CloudRain],
  sleet: [CloudSnow, CloudSnow],
  snow: [CloudSnow, CloudSnow],
};

/** Index into the wind words, by rounded m/s. */
const windStep = (ms: number) => (ms < 2 ? 0 : ms < 6 ? 1 : ms < 11 ? 2 : 3);

const url = (metres: number) =>
  `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=42.4758&lon=44.4786&altitude=${metres}`;

async function load(signal: AbortSignal): Promise<Reading> {
  const [base, top] = await Promise.all(
    [BASE, TOP].map(async (m) => {
      const res = await fetch(url(m), { signal });
      if (!res.ok) throw new Error(`Forecast ${res.status}`);
      return (await res.json()) as Forecast;
    }),
  );
  // The series can start an hour back: read from the current hour on.
  const hour = Date.now() - 3600_000;
  const from = (f: Forecast) => f.properties.timeseries.filter((s) => Date.parse(s.time) > hour);
  const [b, p] = [from(base), from(top)];
  const symbol = b[0].data.next_1_hours?.summary.symbol_code ?? "cloudy";
  return {
    sky: skyFrom(symbol),
    night: symbol.endsWith("_night"),
    base: Math.round(b[0].data.instant.details.air_temperature),
    top: Math.round(p[0].data.instant.details.air_temperature),
    wind: Math.round(b[0].data.instant.details.wind_speed),
    precipitation: b.slice(0, 24).reduce((sum, s) => sum + (s.data.next_1_hours?.details.precipitation_amount ?? 0), 0),
  };
}

// The run between the stations. Skier and trail are sampled from the same curve.
const descent = (x: number) => {
  const u = (x - 4) / 192;
  return 10 + 128 * (u - (0.75 * Math.sin(4 * Math.PI * u)) / (4 * Math.PI)); // level at both ends
};
const points = Array.from({ length: 97 }, (_, i) => [4 + i * 2, descent(4 + i * 2)]);
const RUN = `M${points.map(([x, y]) => `${x},${y.toFixed(2)}`).join(" ")}`;
const lengths = points.map(
  (
    (sum) =>
    ([x, y], i) =>
      (sum += i ? Math.hypot(x - points[i - 1][0], y - points[i - 1][1]) : 0)
  )(0),
);
const steps = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24;
  const x = 12 + 168 * (0.4 * t + 0.6 * t * t * (3 - 2 * t)); // stops short of the figures
  const angle = (Math.atan((descent(x + 1) - descent(x - 1)) / 2) * 180) / Math.PI;
  const done = lengths[Math.round((x - 4) / 2)] / lengths[lengths.length - 1];
  return {
    at: (t * 100).toFixed(2),
    move: `translate(${x.toFixed(2)}px,${descent(x).toFixed(2)}px) rotate(${angle.toFixed(1)}deg)`,
    done,
  };
});
const RUN_CSS = `
.run-skier{transform:${steps[24].move}}
.run-trail{stroke-dashoffset:${(1 - steps[24].done).toFixed(4)}}
@keyframes run-ski{${steps.map((s) => `${s.at}%{transform:${s.move}}`).join("")}}
@keyframes run-trail{${steps.map((s) => `${s.at}%{stroke-dashoffset:${(1 - s.done).toFixed(4)}}`).join("")}}
`;

const degrees = (n: number) => `${n < 0 ? "−" : ""}${Math.abs(n)}°C`;

export function Weather({ t, lang }: { t: Dict["weather"]; lang: Locale }) {
  const [reading, setReading] = useState<Reading | "failed" | null>(null);

  useEffect(() => {
    const abort = new AbortController();
    load(abort.signal)
      .then(setReading)
      .catch(() => !abort.signal.aborted && setReading("failed"));
    return () => abort.abort();
  }, []);

  // One ride, the first time the slope is in view. The skier then stays at the base.
  const slope = useRef<SVGSVGElement>(null);
  const [riding, setRiding] = useState(false);
  const ready = reading !== null && reading !== "failed";
  useEffect(() => {
    if (!ready || !slope.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRiding(true);
        io.disconnect();
      },
      { threshold: 0.9, rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(slope.current);
    return () => io.disconnect();
  }, [ready]);

  if (reading === "failed") {
    return (
      <section className="wrap weather">
        <div>
          <h2>{t.now}</h2>
          <p className="weather-failed">{t.failed}</p>
        </div>
      </section>
    );
  }

  const SkyIcon = reading && ICONS[reading.sky][reading.night ? 1 : 0];
  const wet = reading && reading.precipitation >= 0.1;

  return (
    <section className="wrap weather" aria-busy={!reading}>
      <style dangerouslySetInnerHTML={{ __html: RUN_CSS }} />
      <div>
        <h2>
          {reading ? t.sky[reading.sky] : t.now}
          {SkyIcon && <SkyIcon weight="duotone" aria-hidden />}
        </h2>
        {reading ? (
          <p>
            {t.wind[windStep(reading.wind)]}, {reading.wind} {t.ms}.{" "}
            {wet ? t.wet.replace("{mm}", reading.precipitation.toFixed(1)) : t.dry}
          </p>
        ) : (
          <p>{t.loading}</p>
        )}
        <a className="weather-source" href="https://www.met.no/en" target="_blank" rel="noopener noreferrer">
          {t.source}
        </a>
      </div>

      <div className="stations" data-ready={ready} data-riding={riding}>
        <div>
          <strong>{reading ? <bdi dir="ltr">{degrees(reading.top)}</bdi> : <span className="skeleton" />}</strong>
          {t.top}, {altitude(TOP, lang)}&nbsp;{t.metres}
        </div>
        {/* The way down from the top station to the base. */}
        <svg ref={slope} viewBox="0 0 200 150" aria-hidden>
          <path className="run" d={RUN} />
          <path className="run-trail" d={RUN} pathLength={1} />
          <g className="run-skier">
            <g>
              <Skier />
            </g>
          </g>
        </svg>
        <div>
          <strong>{reading ? <bdi dir="ltr">{degrees(reading.base)}</bdi> : <span className="skeleton" />}</strong>
          {t.base}, {altitude(BASE, lang)}&nbsp;{t.metres}
        </div>
      </div>
    </section>
  );
}
