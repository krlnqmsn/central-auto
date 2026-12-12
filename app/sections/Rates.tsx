"use client";
import { A, Reveal, CarImg, SectionHeader } from "../components/ui";
import { CARS, peso, INCLUSIONS, EXCLUSIONS } from "../data";
import type { Car } from "../data";
export function Rates() {
  const split = Math.ceil(CARS.length / 2);
  const halves = [CARS.slice(0, split), CARS.slice(split)];
  return (
    <section id="rates" className="cr-sec cr-band--cream" aria-labelledby="cr-rates-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="02" eyebrow="Rates and inclusions" title={<span id="cr-rates-h">Clear rates, <mark className="cr-mark">nothing extra</mark></span>} intro="Rates are per day and go down the longer you rent. Minimum rental is 7 days. All rates are in Philippine pesos for self-drive rentals. The Promo column applies to rentals of 25 days or more." />
        </Reveal>
        <Reveal>
          <div className="cr-rt-grid">
            {halves.map((list, t) => (
              <table className="cr-rt" key={t}>
                <caption className="cr-sr" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Rental rates per car, per day ({t + 1} of {halves.length})</caption>
                <thead>
                  <tr><th scope="col">Car</th><th scope="col">7 days</th><th scope="col">10 days</th><th scope="col">15 days</th><th scope="col">30 days</th><th scope="col" className="cr-rt-promo"><A id="promo" className="cr-promo-headlink" label="Promo rates apply to rentals of 25 days or more. View promo details.">Promo</A></th></tr>
                </thead>
                <tbody>
                  {list.map((car) => (
                    <tr key={car.id}>
                      <th scope="row">
                        <span className="cr-rt-car">
                          <CarImg id={car.id} alt="" />
                          <span className="cr-rt-name">
                            <b>{car.name}</b>
                          </span>
                        </span>
                      </th>
                      {car.pricing.longTerm.rates.map((rate, i) => {
                        const isPromo = i === car.pricing.longTerm.days.length - 1;
                        return (
                          <td key={car.pricing.longTerm.days[i]} className={isPromo ? "cr-rt-promo" : undefined}>
                            {isPromo ? (
                              <A id="promo" className="cr-promo-cell" label={`${car.name} promo rate ${peso(rate)} per day, minimum of 25 days. View promo details.`}><span className="cr-big">{peso(rate)}</span></A>
                            ) : (
                              <span className="cr-big">{peso(rate)}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
          <div className="cr-rstack">
            {CARS.map((car) => (
              <div key={car.id}>
                <div className="cr-rstack-head">
                  <CarImg id={car.id} alt="" />
                  <div>
                    <h3>{car.name}</h3>
                  </div>
                </div>
                <dl>
                  {car.pricing.longTerm.days.map((d, i) => (
                    <div key={d} className={d === "Promo" ? "is-promo" : undefined}>
                      {d === "Promo" && <A id="promo" className="cr-promo-rowlink" label={`${car.name} promo rate ${peso(car.pricing.longTerm.rates[i])} per day, minimum of 25 days. View promo details.`}><span aria-hidden="true" /></A>}
                      <dt>{d}{d === "Promo" && <small>Minimum of 25 days</small>}</dt>
                      <dd>{peso(car.pricing.longTerm.rates[i])}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="cr-fee-note"><b>Reservation fee:</b> 10% reservation fee to pencil-book and secure your rental period. Then, remaining balance upon delivery of the unit.</p>
        </Reveal>
        <div className="cr-rates-grid">
          <Reveal className="cr-panel cr-panel--inc">
            <h3>Inclusions</h3>
            <div className="cr-incl cr-inc-grid">
              <div className="cr-inc-main">
                <h4><span>{INCLUSIONS[0].num}.</span> {INCLUSIONS[0].title}</h4>
                <p>{INCLUSIONS[0].intro}</p>
                {INCLUSIONS[0].options?.map((opt) => (
                  <div key={opt.title} className="cr-inc-opt">
                    <h5>{opt.title}</h5>
                    {opt.note && <p className="cr-inc-note">{opt.note}</p>}
                    <ul>
                      {opt.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="cr-inc-side">
                {INCLUSIONS[0].minor && (
                  <div className="cr-inc-minor">
                    <h5>{INCLUSIONS[0].minor.title}</h5>
                    <p>{INCLUSIONS[0].minor.text}</p>
                  </div>
                )}
                {INCLUSIONS.slice(1).map((inc) => (
                  <div key={inc.title} className="cr-inc-item">
                    <h4><span>{inc.num}.</span> {inc.title}</h4>
                    <p>{inc.intro}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal className="cr-panel cr-panel--exc" delay={80}>
            <h3>Exclusions</h3>
            <ul className="cr-excl">
              {EXCLUSIONS.map((ex) => (
                <li key={ex.title}><b>{ex.title}:</b> {ex.text}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS =====
