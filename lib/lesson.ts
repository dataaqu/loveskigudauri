import type { Dict, Locale } from "./i18n";

export const CONTACT = {
  phone: "+995 598 23 22 31",
  wa: "995598232231",
};

export const DURATIONS = ["hour", "half", "full"] as const;
export const MAX_GROUP = 4;

export type Duration = (typeof DURATIONS)[number];

/** USD, per lesson. "group" is the price for the whole group of 2 to 4. */
export const PRICES: Record<"solo" | "group", Record<Duration, number>> = {
  solo: { hour: 55, half: 140, full: 250 },
  group: { hour: 120, half: 210, full: 360 },
};

export type Booking = {
  /** 5 stands for "five or more", which is quoted by hand. */
  people: number;
  duration: Duration;
  /** ISO day, or empty while undecided. */
  date: string;
};

export const EMPTY: Booking = { people: 1, duration: "half", date: "" };

export function quote({ people, duration }: Booking) {
  if (people > MAX_GROUP) return null;
  const total = PRICES[people === 1 ? "solo" : "group"][duration];
  return { total, perPerson: total / people };
}

/** Whole dollars when exact, otherwise cents. */
export const usd = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

export function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const INTL: Record<Locale, string> = { en: "en-GB", ka: "ka-GE", ru: "ru-RU", he: "he-IL" };

export function formatDate(iso: string, lang: Locale) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  return new Intl.DateTimeFormat(INTL[lang], {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

/** Lifts usually run from December to April. */
export function isOffSeason(iso: string) {
  const month = Number(iso.split("-")[1]);
  return month >= 5 && month <= 11;
}

export const peopleLabel = (people: number, t: Dict) =>
  people > MAX_GROUP ? t.book.fivePlus : t.book.skiers[people - 1];

export const peopleOptions = (t: Dict) =>
  [1, 2, 3, 4, 5].map((n) => ({
    value: n,
    label: n > MAX_GROUP ? `${n}+` : String(n),
    full: peopleLabel(n, t),
  }));

export function buildMessage(b: Booking, t: Dict, lang: Locale) {
  const q = quote(b);
  const m = t.message;
  const lines = [
    `${m.people}: ${peopleLabel(b.people, t)}`,
    `${m.lesson}: ${t.durations[b.duration]}`,
    b.date && `${m.date}: ${formatDate(b.date, lang)}`,
    `${m.price}: ${q ? usd(q.total) : t.book.onRequest}`,
  ];
  return [m.hello, "", ...lines.filter(Boolean)].join("\n");
}

export const waLink = (text: string) => `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(text)}`;
