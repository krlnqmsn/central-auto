"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icons";
import { Reveal, PastPhoto, SectionHeader } from "../components/ui";
import { PAST_CUSTOMERS } from "../data";
export function PastCustomers() {
  const [showAll, setShowAll] = useState(false);
  return (
    <section id="past" className="cr-sec cr-band--dark" aria-labelledby="cr-past-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="09" eyebrow="Past customers" title={<span id="cr-past-h">Cars we have <mark className="cr-mark">handed over</mark></span>} intro="Real handovers with our customers, and the car they took on the road." />
        </Reveal>
        <Reveal delay={80}>
          <ul className={`cr-past-grid${showAll ? " is-expanded" : ""}`}>
            {PAST_CUSTOMERS.map((c, i) => (
              <li key={i}>
                <figure className="cr-past-card">
                  <PastPhoto img={c.photo} />
                  <figcaption>
                    <b>{c.car}</b>
                    <span>Past customer</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <button type="button" className="cr-btn cr-btn--light cr-past-more" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show less" : "View more"} <Icon name="arrow" size={18} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

// ===== FAQ =====
