"use client";
import { useState } from "react";
import { useWedding } from "./WeddingProvider";
import Photo from "./Photo";
import { IconChevron } from "./Icons";

// Bold every "Semi formal / Formal" (any case/spacing) so the attire stands out.
function highlightAttire(text: string) {
  return text.split(/(semi[\s-]?formal\s*\/\s*formal)/gi).map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="attire-hl">{part}</strong> : part
  );
}

export default function DressCode() {
  const wedding = useWedding();
  const [open, setOpen] = useState<number | null>(null); // every group starts closed; tap one to open it
  const dc = wedding.dressCode;
  // the attire illustration is shown inside the Guests group (not under the banner); a group's own image wins
  const guide = dc.showGuide !== false ? dc.guideImage : "";
  const groups = (dc.showGroups === false ? [] : dc.groups.filter((g) => !g.hidden))
    .map((g) => (!g.image && guide && /guest/i.test(g.title) ? { ...g, image: guide } : g));
  const showMotif = dc.showMotif !== false && wedding.motif.length > 0;

  return (
    <section id="dress-code" className="sec-cream">
      <div className="dress-hero">
        <div className="bg-photo"><Photo name="dresscode" alt="" /></div>
        <div className="shade" />
        <div className="inner reveal">
          <p className="eyebrow">Dress Code</p>
          <h2 className="title">What to <em>Wear</em></h2>
          <div className="rule" />
          {dc.subtitle && <p className="dress-sub">{dc.subtitle}</p>}
        </div>
      </div>
      <div className="section dress-body" style={{ paddingTop: 30 }}>
        <div className="narrow">
          {dc.kind && <p className="dress-kind reveal">{dc.kind}</p>}
          {showMotif && (
            <div className="motif reveal d1">
              {wedding.motif.map((c, i) => (
                <div key={c.hex + c.name} className="motif-item" style={{ ["--i" as string]: i }}>
                  <span className="motif-dot" style={{ background: c.hex }} />
                  <span className="motif-name">{c.name}</span>
                </div>
              ))}
            </div>
          )}
          {groups.length > 0 && (
            <div className="acc reveal d1">
              {groups.map((g, i) => {
                const isOpen = open === i;
                return (
                  <div key={g.title + i} className={`acc-item ${isOpen ? "open" : ""}`}>
                    <button className="acc-btn" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                      <span className="acc-title">{g.title}</span>
                      <span className="acc-icon" aria-hidden><IconChevron /></span>
                    </button>
                    <div className="acc-panel" role="region" aria-hidden={!isOpen}>
                      <div>
                        <div className="acc-content">
                          {g.image && (
                            <img className="acc-img" src={g.image} alt={`${g.title} attire`} loading="lazy" decoding="async" />
                          )}
                          {(g.gentlemen || g.ladies) && (
                            <div className="attire">
                              {g.gentlemen && <div className="attire-col"><h4>Gentlemen</h4><p>{highlightAttire(g.gentlemen)}</p></div>}
                              {g.gentlemen && g.ladies && <span className="attire-sep" aria-hidden />}
                              {g.ladies && <div className="attire-col"><h4>Ladies</h4><p>{highlightAttire(g.ladies)}</p></div>}
                            </div>
                          )}
                          {g.colors.length > 0 && (
                            <div className="swatches">
                              <small>Palette</small>
                              <span className="swatch-row">
                                {g.colors.map((c, k) => <span key={c + k} className="swatch" style={{ background: c }} title={c} />)}
                              </span>
                            </div>
                          )}
                          {g.note && <p className="acc-note">{g.note}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {/* the request to dress in the motif sits below the groups, on its own */}
          {dc.intro && <p className="dress-note dress-note-end reveal d1">{highlightAttire(dc.intro)}</p>}
        </div>
      </div>
    </section>
  );
}
