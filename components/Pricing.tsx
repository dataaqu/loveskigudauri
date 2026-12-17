"use client";

import { CheckCircle, Circle } from "@phosphor-icons/react";
import { updateBooking, useBooking } from "@/lib/booking-store";
import type { Dict } from "@/lib/i18n";
import { DURATIONS, peopleLabel, peopleOptions, quote, usd } from "@/lib/lesson";
import { Choice } from "./Choice";

/** Choosing only updates the prices in place. The button is the one thing that leaves the section. */
export function Pricing({ t }: { t: Dict }) {
  const booking = useBooking();
  const { people } = booking;
  const p = t.pricing;
  const chosen = quote(booking);

  return (
    <section id="pricing" className="section wrap">
      <div className="section-head">
        <h2>{p.title}</h2>
        <p>{p.text}</p>
      </div>

      <div className="rates">
        <div className="rates-people">
          <Choice
            name="rate-people"
            legend={t.book.people}
            value={people}
            onChange={(n) => updateBooking({ people: n })}
            options={peopleOptions(t)}
          />
          <p>{p.groupNote}</p>
        </div>

        <fieldset className="rates-list">
          <legend className="sr-only">{t.book.lesson}</legend>
          {DURATIONS.map((d) => {
            const on = booking.duration === d;
            const q = quote({ ...booking, duration: d });
            return (
              <label key={d} className="rate">
                <input type="radio" name="rate" checked={on} onChange={() => updateBooking({ duration: d })} />
                {on ? <CheckCircle size={30} weight="fill" aria-hidden /> : <Circle size={30} aria-hidden />}
                <span className="rate-name">
                  <strong>{t.durations[d]}</strong>
                  <small>{t.durationText[d]}</small>
                </span>
                <span className="rate-price">
                  {q ? <strong>{usd(q.total)}</strong> : <em>{t.book.onRequest}</em>}
                  {q && people > 1 && <small>{t.book.each.replace("{price}", usd(q.perPerson))}</small>}
                </span>
              </label>
            );
          })}
        </fieldset>

        <div className="rates-book">
          <p aria-live="polite">
            <span>
              {peopleLabel(people, t)}, {t.durations[booking.duration].toLowerCase()}
            </span>
            <strong>{chosen ? usd(chosen.total) : t.book.onRequest}</strong>
          </p>
          <a href="#contact" className="btn btn-ink">
            {t.hero.cta}
          </a>
        </div>

        <p className="rates-note">{p.note}</p>
      </div>
    </section>
  );
}
