"use client";
import { Reveal, Counter, Photo } from "../components/ui";
import { SITE_IMAGES, STATS } from "../data";
export function About() {
  return (
    <section id="about" className="cr-sec cr-band--dark" aria-labelledby="cr-about-h">
      <div className="cr-wrap cr-about">
        <Reveal className="cr-about-text">
          <p className="cr-eyebrow">06 / About us</p>
          <h2 id="cr-about-h" className="cr-pq">Our Story</h2>
          <p>CentralAuto started with just two vehicles and a simple vision: to make every journey easier, more comfortable, and worry-free.</p>
          <p>Over the years, we&apos;ve grown through the trust of our customers, especially OFWs and balikbayans coming home to the Philippines. We understand that every homecoming is special — whether it&apos;s reuniting with family, exploring new destinations, or simply enjoying a well-deserved vacation.</p>
          <p>From our humble beginnings to the growing fleet we have today, our commitment remains the same: providing reliable vehicles, transparent rates, and a hassle-free rental experience.</p>
          <p>Because we believe that every great road trip begins with the right vehicle and a team you can count on.</p>
          <p>Your next road trip starts with our fleet.</p>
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
