"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icons";
import { Reveal, SectionHeader } from "../components/ui";
import { FAQ_GROUPS } from "../data";
export function Faqs() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="faq" className="cr-sec cr-band--cream" aria-labelledby="cr-faq-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="10" eyebrow="Questions" title={<span id="cr-faq-h"><mark className="cr-mark">FAQs</mark></span>} intro="Find answers to common questions about renting with CentralAuto, from booking requirements to pickup, during your rental, and return." />
        </Reveal>
        {FAQ_GROUPS.map((g, gi) => (
          <div key={g.topic} className="cr-faq-group">
            <h3><small>{String(gi + 1).padStart(2, "0")} / {g.label}</small>{g.topic}</h3>
            <div>
              {g.items.map((f, fi) => {
                const key = `${gi}-${fi}`;
                const isOpen = open === key;
                return (
                  <div key={key} className="cr-acc-item">
                    <h4>
                      <button type="button" className="cr-acc-btn" aria-expanded={isOpen} aria-controls={`cr-faq-${key}`} id={`cr-faq-btn-${key}`} onClick={() => setOpen(isOpen ? null : key)}>
                        <span>{f.q}</span><Icon name="plus" size={22} />
                      </button>
                    </h4>
                    <div id={`cr-faq-${key}`} role="region" aria-labelledby={`cr-faq-btn-${key}`} className={`cr-acc-panel${isOpen ? " is-open" : ""}`}>
                      <div><p>{f.a}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ===== MAP (Leaflet from CDN, loaded client-side only) =====
