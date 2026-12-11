"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useWedding } from "./WeddingProvider";
import { IconCopy } from "./Icons";
import { useToast, copyText } from "./useToast";

// photos never shown in "Our Story in Frames", even if they are in the gallery list
const HIDDEN = new Set([
  "/images/portrait/couples (4).webp",
  "/images/portrait/couples (15).webp",
  "/images/portrait/couples (60).webp",
]);
const isHidden = (src: string) => {
  try { return HIDDEN.has(decodeURI(src.split(/[?#]/)[0])); } catch { return HIDDEN.has(src); }
};

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const wedding = useWedding();
  const srcs = useMemo(() => wedding.photos.gallery.filter((s) => !isHidden(s)), [wedding.photos.gallery]);
  const toast = useToast();
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + srcs.length) % srcs.length)), [srcs.length]);

  // carousel: a scroll-snap track (native swipe on phones); the slide nearest the centre is "current"
  const track = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const slideTo = useCallback((i: number) => {
    const el = track.current, n = srcs.length;
    if (!el || !n) return;
    const k = (i + n) % n, slide = el.children[k] as HTMLElement | undefined;
    if (!slide) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  }, [srcs.length]);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0, dist = Infinity;
        Array.from(el.children).forEach((c, i) => {
          const s = c as HTMLElement, d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
          if (d < dist) { dist = d; best = i; }
        });
        setCur(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [srcs.length]);
  // keep the current thumbnail centred in its strip (scrolls the strip only, never the page)
  useEffect(() => {
    const strip = thumbs.current, t = strip?.children[cur] as HTMLElement | undefined;
    if (!strip || !t) return;
    strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: "smooth" });
  }, [cur]);

  useEffect(() => {
    if (idx === null) return;
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("locked"); };
  }, [idx, go]);

  return (
    <section id="gallery" className="section sec-ivory">
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow">Moments</p>
          <h2 className="title">Our <em>Story</em> in Frames</h2>
          <div className="rule" />
        </header>
        {wedding.hashtag && (
          <div className="gal-tag reveal">
            <p className="gal-tag-hint">Help us capture! Please share your photos and videos with us using our official hashtag</p>
            <p className="gal-tag-name">
              {wedding.hashtag}
              <button type="button" className="gal-tag-copy" aria-label="Copy hashtag" title="Copy hashtag"
                onClick={async () => (await copyText(wedding.hashtag)) && toast.show("Hashtag copied")}>
                <IconCopy />
              </button>
            </p>
          </div>
        )}
        {srcs.length > 0 && (
          <div className="gc reveal" onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); slideTo(cur + 1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); slideTo(cur - 1); }
          }}>
            <div ref={track} className="gc-track" role="region" aria-roledescription="carousel" aria-label="Photo gallery" tabIndex={0}>
              {srcs.map((src, i) => (
                <button key={src} type="button" className="gc-slide" data-cur={i === cur || undefined}
                  onClick={() => (i === cur ? setIdx(i) : slideTo(i))}
                  aria-label={i === cur ? `Open photo ${i + 1} of ${srcs.length}` : `Show photo ${i + 1}`}>
                  <span className="gc-frame">
                    <img src={src} alt="" loading={i < 3 ? "eager" : "lazy"} decoding="async" draggable={false} />
                    {i === cur && (
                      <span className="gc-count" aria-hidden>
                        <b>{String(i + 1).padStart(2, "0")}</b> of {srcs.length}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
            <div className="gc-nav">
              <button type="button" className="gc-arrow" aria-label="Previous photo" onClick={() => slideTo(cur - 1)}>‹</button>
              <span className="gc-hint">Swipe to explore</span>
              <button type="button" className="gc-arrow" aria-label="Next photo" onClick={() => slideTo(cur + 1)}>›</button>
            </div>
            <div ref={thumbs} className="gc-thumbs">
              {srcs.map((src, i) => (
                <button key={src} type="button" className="gc-thumb" data-cur={i === cur || undefined}
                  aria-label={`Show photo ${i + 1}`} aria-current={i === cur || undefined} onClick={() => slideTo(i)}>
                  <img src={src} alt="" loading="lazy" decoding="async" draggable={false} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <img src={srcs[idx]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIdx(null)}>✕</button>
          <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          <div className="lb-count">{idx + 1} / {srcs.length}</div>
        </div>
      )}
      {toast.node}
    </section>
  );
}
