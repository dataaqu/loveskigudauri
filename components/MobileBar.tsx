"use client";

import { useEffect, useState } from "react";

/** Booking shortcut for phones: shown between the hero and the booking section,
 * except where the prices have their own button. */
export function MobileBar({ label }: { label: string }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    document.querySelectorAll("#top, .rates-book, #contact, .footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mobile-bar" data-hidden={hidden} inert={hidden}>
      <a href="#contact" className="btn btn-primary">
        {label}
      </a>
    </div>
  );
}
