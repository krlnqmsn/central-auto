"use client";
import { Icon } from "../components/icons";
import { Reveal } from "../components/ui";
import { TRUST } from "../data";
export function Trust() {
  return (
    <section className="cr-trustband" aria-label="Why renters trust us">
      <div className="cr-wrap">
        <Reveal>
          <ul className="cr-trust-grid">
            {TRUST.map((t) => (
              <li key={t.title} className="cr-trust-item">
                <span className="cr-trust-ico"><Icon name={t.icon} size={18} /></span>
                <div><b>{t.title}</b><span>{t.sub}</span></div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

// ===== FLEET =====
