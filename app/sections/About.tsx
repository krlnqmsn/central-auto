"use client";
import { Reveal, Counter, Photo } from "../components/ui";
import { SITE_IMAGES, STATS } from "../data";
export function About() {
  return (
    <section id="about" className="cr-sec cr-band--dark" aria-labelledby="cr-about-h">
      <div className="cr-wrap cr-about">
        <Reveal className="cr-about-text">
          <p className="cr-eyebrow">06 / About us</p>
          <h2 id="cr-about-h" className="cr-pq">We started with one question: why is renting a car so complicated?</h2>
          <p>Central Auto began as a small family-run fleet in Malolos, Bulacan, serving neighbors who needed a dependable car for a weekend or a week. Four years on, we are still answering our own phones and still walking around every car with you before the keys change hands.</p>
          <p>Our commitment is simple: honest rates, a clean and safe car, and help when you need it. If something goes wrong on the road, call us and we will sort it out together.</p>
        </Reveal>
        <Reveal className="cr-about-side" delay={80}>
          <Photo img={SITE_IMAGES.about} alt="Central Auto logo" ratio="4/3" className="cr-photo--logo" />
        </Reveal>
        <Reveal className="cr-stats-wrap" delay={140}>
          <div className="cr-stats">
            {STATS.map((s) => (
              <div key={s.label}><b><Counter to={s.to} decimals={s.decimals} suffix={s.suffix} /></b><span>{s.label}</span></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
