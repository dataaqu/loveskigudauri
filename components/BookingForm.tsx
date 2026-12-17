"use client";

import { WhatsappLogo } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { Choice } from "./Choice";
import { updateBooking, useBooking } from "@/lib/booking-store";
import type { Dict, Locale } from "@/lib/i18n";
import {
  buildMessage,
  CONTACT,
  DURATIONS,
  isOffSeason,
  localToday,
  peopleOptions,
  quote,
  usd,
  waLink,
} from "@/lib/lesson";

export function BookingForm({ t, lang }: { t: Dict; lang: Locale }) {
  const b = useBooking();
  const [past, setPast] = useState(false);
  const dateRef = useRef<HTMLInputElement>(null);
  const f = t.book;
  const q = quote(b);

  return (
    <div className="pass">
      <span className="pass-hole" aria-hidden />

      <Choice
        name="people"
        legend={f.people}
        value={b.people}
        onChange={(people) => updateBooking({ people })}
        options={peopleOptions(t)}
      />
      <Choice
        name="duration"
        legend={f.lesson}
        value={b.duration}
        onChange={(duration) => updateBooking({ duration })}
        options={DURATIONS.map((d) => ({ value: d, label: t.durations[d] }))}
      />
      <div className="field">
        <label htmlFor="date">{f.date}</label>
        <input
          ref={dateRef}
          id="date"
          type="date"
          value={b.date}
          onFocus={(e) => (e.currentTarget.min = localToday())}
          onChange={(e) => {
            updateBooking({ date: e.target.value });
            setPast(false);
          }}
          aria-invalid={past}
          aria-describedby="date-help"
        />
        <p id="date-help" className={past ? "error" : "hint"} aria-live="polite">
          {past ? f.errPast : b.date && isOffSeason(b.date) ? f.offSeason : f.dateHint}
        </p>
      </div>

      <div className="pass-total" aria-live="polite">
        <span>{f.total}</span>
        <strong className={q ? undefined : "pass-request"}>{q ? usd(q.total) : f.onRequest}</strong>
        {q && b.people > 1 && <small>{f.each.replace("{price}", usd(q.perPerson))}</small>}
      </div>

      <a
        className="btn btn-ink"
        href={waLink(buildMessage(b, t, lang))}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (!b.date || b.date >= localToday()) return;
          e.preventDefault();
          setPast(true);
          dateRef.current?.focus();
        }}
      >
        <WhatsappLogo size={24} weight="fill" />
        {f.whatsapp}
      </a>
      <p className="pass-number" dir="ltr">{CONTACT.phone}</p>
    </div>
  );
}
