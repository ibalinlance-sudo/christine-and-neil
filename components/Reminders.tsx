"use client";
import { useRef, useState } from "react";
import { defaultWedding } from "@/lib/wedding";
import { useWedding } from "./WeddingProvider";

/** "FAQs": a slowly gliding, gold-framed marquee of photos, a title, and the questions as cards that open to show their answer. */
export default function Reminders() {
  const wedding = useWedding();
  const r = { ...defaultWedding.reminders, ...wedding.reminders };
  const items = (r.items ?? []).filter((it) => it.title || it.text);
  const photos = (r.photos ?? []).filter(Boolean).slice(0, 12);
  // the strip is drawn twice back to back so it can loop seamlessly; short lists are repeated to fill wide screens
  const reel = photos.length ? Array.from({ length: Math.ceil(8 / photos.length) }, () => photos).flat() : [];

  // the question whose answer is showing (-1 = all closed); the first one starts open
  const [open, setOpen] = useState(0);
  const cards = useRef<(HTMLElement | null)[]>([]);
  // open one question (closing the one that was open); once it has slid open, make sure the whole answer is in view —
  // closing a long answer above it can otherwise leave the new one half off screen
  const toggle = (i: number) => {
    const opening = open !== i;
    setOpen(opening ? i : -1);
    if (!opening) return;
    setTimeout(() => {
      const el = cards.current[i];
      if (!el) return;
      const r = el.getBoundingClientRect(), top = 84, room = window.innerHeight - 16;
      const by = r.top < top ? r.top - top : r.bottom > room ? Math.min(r.bottom - room, r.top - top) : 0;
      if (by) window.scrollBy({ top: by, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 520);
  };
  return (
    <section id="reminders" className="section reminders grain">
      <div className="container gr">
        {reel.length > 0 && (
          <div className="gr-marquee" aria-hidden style={{ "--n": reel.length } as React.CSSProperties}>
            <div className="gr-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="gr-reel">
                  {reel.map((src, i) => (
                    <span key={i} className="gr-frame" style={{ "--k": i } as React.CSSProperties}>
                      <span className="gr-frame-in"><img src={src} alt="" loading="lazy" decoding="async" /></span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
        <header className="gr-head reveal">
          <h2 className="gr-title">{r.title || "Gentle Reminders"}</h2>
          {r.intro && <p className="gr-intro">{r.intro}</p>}
        </header>
        <div className="gr-list">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              // the open state is a data attribute, never part of className: React rewriting className would wipe the
              // "in" class the scroll reveal adds, and the card would fade back out (RevealObserver only adds it once)
              <article key={i} ref={(el) => { cards.current[i] = el; }} className={`gr-item reveal d${Math.min(i, 3) + 1}`} data-open={isOpen || undefined}>
                <h3 className="gr-q-h">
                  <button type="button" className="gr-q" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}>
                    <span className="gr-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <span className="gr-item-title">{it.title || "More information"}</span>
                    <span className="gr-icon" aria-hidden />
                  </button>
                </h3>
                <div className="gr-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div className="gr-a-in">
                    {it.text && <p className="gr-item-text">{it.text}</p>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
