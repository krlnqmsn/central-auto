"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icons";
import { A, Reveal, CarImg, SectionHeader } from "../components/ui";
import { CARS, FILTERS, peso, dailyRate, rateRange } from "../data";
import type { Car } from "../data";
export function CarCard({ car, onOpen }: { car: Car; onOpen: () => void }) {
  return (
    <li className="cr-car">
      <article className="cr-card">
        <div className="cr-fstage">
          <span className="cr-chip">{car.category}</span>
          <CarImg id={car.id} alt={`${car.name}, ${car.category}, available for rent`} />
        </div>
        <div className="cr-card-body">
          <div className="cr-card-head">
            <h3>{car.name}</h3>
            <p className="cr-rate"><b>{rateRange(car)}</b><small>per day</small></p>
          </div>
          <ul className="cr-specs" aria-label={`${car.name} specifications`}>
            <li><Icon name="seat" size={18} /> {car.seats} seats</li>
            <li><Icon name="wheel" size={18} /> {car.transmission}</li>
            <li><Icon name="fuel" size={18} /> {car.fuel}</li>
            <li><Icon name="calendar" size={18} /> {car.year}</li>
          </ul>
          <div className="cr-card-actions">
            <button type="button" className="cr-btn cr-btn--ink" aria-haspopup="dialog" onClick={onOpen}>
              View Details
            </button>
            <A id="contact" className="cr-btn cr-btn--primary">Ask About This Car <Icon name="arrow" size={18} /></A>
          </div>
        </div>
      </article>
    </li>
  );
}

// Price estimate for a rental length: per-day rate, total, savings, 10% reservation fee.

export function PriceCalculator({ car }: { car: Car }) {
  const MIN_DAYS = 7;
  const rates = car.pricing.longTerm.rates;
  const [value, setValue] = useState(String(MIN_DAYS));
  const typed = Number(value);
  const days = value !== "" && Number.isFinite(typed) ? Math.max(MIN_DAYS, Math.floor(typed)) : MIN_DAYS;
  // Lower per-day rates kick in at 10, 15, and 25+ days and apply to the whole stay.
  const isPromo = days >= 25;
  const perDay = isPromo ? rates[4] : days >= 15 ? rates[2] : days >= 10 ? rates[1] : rates[0];
  const tierLabel = isPromo ? "Promo rate · 25 days or more" : days >= 15 ? "15-day rate" : days >= 10 ? "10-day rate" : "7-day rate";
  const total = perDay * days;
  const save = (rates[0] - perDay) * days;
  const fee = Math.round(total * 0.1);
  const set = (n: number) => setValue(String(Math.max(MIN_DAYS, n)));
  return (
    <div className="cr-calc">
      <div>
        <h4>Estimate your bill</h4>
        <p className="cr-calc-sub">Minimum rental is {MIN_DAYS} days.</p>
      </div>
      <div className="cr-calc-grid">
        <div className="cr-calc-days">
          <label htmlFor={`cr-calc-days-${car.id}`}>Rental days</label>
          <div className="cr-daystep">
            <button type="button" aria-label="Decrease rental days" disabled={days <= MIN_DAYS} onClick={() => set(days - 1)}><Icon name="minus" size={18} /></button>
            <input
              id={`cr-calc-days-${car.id}`}
              type="number"
              inputMode="numeric"
              min={MIN_DAYS}
              step={1}
              value={value}
              onChange={(e) => setValue(e.target.value.replace(/[^0-9]/g, ""))}
              onBlur={() => setValue(String(days))}
            />
            <button type="button" aria-label="Increase rental days" onClick={() => set(days + 1)}><Icon name="plus" size={18} /></button>
          </div>
        </div>
        <dl className="cr-calc-rows">
          <div className="is-total"><dt>{days} {days === 1 ? "day" : "days"} total</dt><dd>{peso(total)}</dd></div>
          <div className="is-save"><dt>You save vs. 7-day rate</dt><dd>{peso(save)}</dd></div>
          <div className="is-fee"><dt>Reservation fee (10%)</dt><dd>{peso(fee)}</dd></div>
          <div><dt>Rent per day<small className={isPromo ? "is-promo" : undefined}>{tierLabel}</small></dt><dd>{peso(perDay)}</dd></div>
        </dl>
      </div>
    </div>
  );
}

// Full details for one car, shown as a full-screen modal.

export function CarDetail({ cars, index, onClose, onPrev, onNext }: { cars: Car[]; index: number; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const car = cars[index];
  const prevCar = index > 0 ? cars[index - 1] : null;
  const nextCar = index < cars.length - 1 ? cars[index + 1] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    if (modalRef.current) modalRef.current.scrollTo({ top: 0, behavior: "smooth" });
  }, [index]);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);
  const p = car.pricing;
  return (
    <div ref={modalRef} className="cr-detail" role="dialog" aria-modal="true" aria-labelledby="cr-detail-h">
      <div className="cr-detail-bar">
        <div>
          <small>Fleet details · {index + 1} of {cars.length}</small>
          <b id="cr-detail-h">{car.name}</b>
        </div>
        <button ref={closeRef} type="button" className="cr-detail-close" aria-label="Close car details" onClick={onClose}><Icon name="close" size={22} /></button>
      </div>
            <div className="cr-detail-wrap">
        <div className="cr-detail-body">
          <div className="cr-detail-col">
            <div className="cr-detail-fig">
              <span className="cr-detail-tag">{car.category}</span>
              <CarImg id={car.id} alt={`${car.name}, ${car.category}, available for rent`} />
            </div>
            <div className="cr-detail-titleblock cr-detail-titleblock--mobile">
              <h1 className="cr-detail-title">{car.name}</h1>
              <p className="cr-detail-sub">{car.brand} · {car.year} · {car.seats} seats · {car.transmission} · {car.fuel} <span className="cr-detail-price"><b>{peso(dailyRate(car))}</b> / day</span></p>
            </div>
            <p className="cr-detail-desc">{car.desc}</p>
            <div className="cr-detail-sec">
              <h3>Best for</h3>
              <p className="cr-detail-desc">{car.bestFor}</p>
            </div>
            <div className="cr-detail-sec">
              <h3>What is included</h3>
              <ul className="cr-detail-perks">
                {car.perks.map((perk) => (
                  <li key={perk}><Icon name="check" size={16} /> {perk}</li>
                ))}
              </ul>
            </div>
            <div className="cr-detail-cta cr-detail-cta--desktop">
              <A id="contact" className="cr-btn cr-btn--primary" onGo={onClose}>Ask About This Car <Icon name="arrow" size={18} /></A>
            </div>
          </div>
          <div className="cr-detail-col">
            <div className="cr-detail-titleblock cr-detail-titleblock--desktop">
              <h1 className="cr-detail-title">{car.name}</h1>
              <p className="cr-detail-sub">{car.brand} · {car.year} · {car.seats} seats · {car.transmission} · {car.fuel} <span className="cr-detail-price"><b>{peso(dailyRate(car))}</b> / day</span></p>
            </div>
            <ul className="cr-detail-specs" aria-label={`${car.name} specifications`}>
              <li><Icon name="car" size={18} /> {car.brand} · {car.year}</li>
              <li><Icon name="seat" size={18} /> {car.seats} seats</li>
              <li><Icon name="wheel" size={18} /> {car.transmission}</li>
              <li><Icon name="fuel" size={18} /> {car.fuel} · {car.engine}</li>
            </ul>
            <p className="cr-detail-note"><Icon name="pin" size={18} /> {car.mileage}</p>
            <div className="cr-detail-sec">
              <h3>Rates per day</h3>
              <div className="cr-price-table">
                <div className="cr-price-head"><span>Days</span><span>Price</span></div>
                {p.longTerm.days.map((d, i) => {
                  const isPromo = d === "Promo";
                  return (
                    <div key={d} className={`cr-price-row${isPromo ? " is-promo" : ""}`}>
                      <span>{d}{isPromo && <small className="cr-price-note">Minimum of 25 days</small>}</span>
                      <span>{peso(p.longTerm.rates[i])}</span>
                    </div>
                  );
                })}
              </div>
              <p className="cr-promo-hint"><b>Promo:</b> rent 25 days or more and pay less every day. Free airport delivery &amp; pickup, plus unlimited mileage.</p>
              <p className="cr-fee-note"><b>Reservation fee:</b> 10% reservation fee to pencil-book and secure your rental period. Then, remaining balance upon delivery of the unit.</p>
              <PriceCalculator car={car} />
            </div>
            <div className="cr-detail-cta cr-detail-cta--mobile">
              <A id="contact" className="cr-btn cr-btn--primary" onGo={onClose}>Ask About This Car <Icon name="arrow" size={18} /></A>
            </div>
            <nav className="cr-detail-nav" aria-label="Browse other cars">
              <button type="button" className="cr-detail-navbtn cr-detail-navbtn--prev" disabled={!prevCar} onClick={onPrev} aria-label={prevCar ? `Previous car: ${prevCar.name}` : "No previous car"}>
                {prevCar ? <CarImg id={prevCar.id} alt={prevCar.name} /> : <span />}
                <div>
                  <small>Previous</small>
                  <b className="cr-detail-navname">{prevCar ? prevCar.name : "—"}</b>
                </div>
              </button>
              <button type="button" className="cr-detail-navbtn cr-detail-navbtn--next" disabled={!nextCar} onClick={onNext} aria-label={nextCar ? `Next car: ${nextCar.name}` : "No next car"}>
                <div>
                  <small>Next</small>
                  <b className="cr-detail-navname">{nextCar ? nextCar.name : "—"}</b>
                </div>
                {nextCar ? <CarImg id={nextCar.id} alt={nextCar.name} /> : <span />}
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Fleet() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const list = filter === "All" ? CARS : CARS.filter((c) => c.group === filter);
  const nudge = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const pick = (f: string) => {
    setFilter(f);
    stripRef.current?.scrollTo({ left: 0 });
  };
  return (
    <section id="cars" className="cr-sec cr-band--white" aria-labelledby="cr-fleet-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="01" eyebrow="Our cars" title={<span id="cr-fleet-h">{CARS.length} cars, <mark className="cr-mark">ready for pickup</mark></span>} intro="Every car is cleaned, checked, and fueled before handover. Pick a category, open the details, then send the office an inquiry." />
        </Reveal>
        <div className="cr-fleet-controls">
          <div className="cr-chips" role="group" aria-label="Filter cars by category">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="cr-filter" aria-pressed={filter === f} onClick={() => pick(f)}>{f}</button>
            ))}
          </div>
          <div className="cr-arrows">
            <button type="button" className="cr-arrow cr-arrow--prev" aria-label="Previous cars" onClick={() => nudge(-1)}><Icon name="arrow" size={22} /></button>
            <button type="button" className="cr-arrow" aria-label="Next cars" onClick={() => nudge(1)}><Icon name="arrow" size={22} /></button>
          </div>
        </div>
        <ul className="cr-strip" ref={stripRef} tabIndex={0} aria-label="Rental fleet, scroll horizontally">
          {list.map((c, i) => (
            <CarCard key={c.id} car={c} onOpen={() => setActiveIndex(i)} />
          ))}
        </ul>
        {activeIndex !== null && (
          <CarDetail
            cars={list}
            index={activeIndex}
            onClose={() => setActiveIndex(null)}
            onPrev={() => setActiveIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
            onNext={() => setActiveIndex((i) => (i !== null && i < list.length - 1 ? i + 1 : i))}
          />
        )}
      </div>
    </section>
  );
}

// ===== PROMO =====
