"use client";
import { Icon } from "../components/icons";
import { A, Reveal } from "../components/ui";
import { peso, PROMO_RATES } from "../data";
export function Promo() {
  return (
    <section id="promo" className="cr-sec cr-band--dark cr-promo" aria-labelledby="cr-promo-h">
      <div className="cr-wrap">
        <div className="cr-promo-grid">
          <Reveal className="cr-promo-copy">
            <span className="cr-promo-badge"><Icon name="star" size={14} /> Promo</span>
            <h2 id="cr-promo-h" className="cr-h2">Rent <mark className="cr-mark">25 days</mark> or more. Pay less every day.</h2>
            <p className="cr-intro">Book a long stay and lock in these daily rates. Free airport delivery and pickup, plus unlimited mileage, for the whole rental period.</p>
            <ul className="cr-promo-perks">
              <li><Icon name="check" size={18} /> Minimum 25 days rent</li>
              <li><Icon name="check" size={18} /> Free delivery &amp; pick up (airport)</li>
              <li><Icon name="check" size={18} /> Unlimited mileage</li>
            </ul>
            <A id="contact" className="cr-btn cr-btn--primary">Book this promo <Icon name="arrow" size={18} /></A>
          </Reveal>
          <Reveal className="cr-promo-prices" delay={80}>
            <div className="cr-promo-prices-head">
              <div>
                <b>Daily rate</b>
                <span className="cr-promo-kicker">Minimum 25 days</span>
              </div>
              <span className="cr-promo-tag">25+ days</span>
            </div>
            <ul>
              {PROMO_RATES.map((p) => (
                <li key={p.name}>
                  <span className="cr-promo-car">
                    <b>{p.name}</b>
                    <span>{p.seats}{p.note ? ` · ${p.note}` : ""}</span>
                  </span>
                  <span className="cr-promo-price">
                    <span className="cr-promo-was">
                      <span className="cr-promo-off">-{Math.round((1 - p.price / p.regular) * 100)}%</span>
                      <s>{peso(p.regular)}</s>
                    </span>
                    <span className="cr-promo-now"><b>{peso(p.price)}</b><small>/ day</small></span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="cr-promo-fine">Promo rate applies to rentals of 25 days or more. Regular rates shown are our 7-day daily rate.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== RATES =====
