"use client";
import { Icon } from "../components/icons";
import { A, Reveal, SectionHeader } from "../components/ui";
import { WHY } from "../data";
export function Why() {
  return (
    <section id="why" className="cr-sec cr-band--white" aria-labelledby="cr-why-h">
      <div className="cr-wrap cr-why">
        <Reveal>
          <SectionHeader layout="left" num="04" eyebrow="Why choose us" title={<span id="cr-why-h">A rental that <mark className="cr-mark">just works</mark></span>} />
          <p className="cr-statement">We keep the fleet small so every car is looked after, and the process short so you spend your time on the road, not at the counter.</p>
          <A id="contact" className="cr-link">Talk to the office <Icon name="arrow" size={18} /></A>
        </Reveal>
        <Reveal delay={80}>
          <ul className="cr-why-list">
            {WHY.map((w) => (
              <li key={w.title}>
                <span className="cr-why-ico"><Icon name={w.icon} size={22} /></span>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
