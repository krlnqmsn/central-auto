"use client";
import { useInView, Reveal, SectionHeader } from "../components/ui";
import { STEPS } from "../data";
export function How() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <section id="how" className="cr-sec cr-band--cream" aria-labelledby="cr-how-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="stacked" num="05" eyebrow="How it works" title={<span id="cr-how-h">From inquiry to <mark className="cr-mark">driving off</mark></span>} intro="Four steps, one office. No online booking, so a real person confirms your rental." />
        </Reveal>
        <div className="cr-steps-wrap" ref={ref}>
          <span className="cr-line-base" aria-hidden="true" />
          <span className={`cr-line-draw${seen ? " is-in" : ""}`} aria-hidden="true" />
          <ol className="cr-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="cr-step">
                <span className="cr-node" aria-hidden="true">{i + 1}</span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
