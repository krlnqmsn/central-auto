"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { Icon } from "../components/icons";
import { A, HeroPhoto, Stars } from "../components/ui";
import { CARS, dailyRate, CONTACT } from "../data";
import type { Car } from "../data";
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--cr-py", String(Math.min(window.scrollY, 700))));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const fade = (d: number) => ({ "--cr-d": `${d}ms` } as CSSProperties);
  const car = CARS.find((c) => c.id === "car-7") ?? CARS[0];
  return (
    <section id="home" ref={heroRef} className="cr-hero" aria-label="Central Auto car rental">
      <div className="cr-hero-main">
        <div className="cr-wrap">
          <div className="cr-hero-grid">
            <div className="cr-hero-copy">
              <p className="cr-eyebrow cr-fade" style={fade(0)}>Car rental in Bulacan</p>
              <h1 className="cr-hero-brand cr-fade" style={fade(80)}>Central<b>Auto</b></h1>
              <p className="cr-hero-sub cr-fade" style={fade(160)}>Your next road trip <mark className="cr-mark">starts with our fleet.</mark></p>
              <p className="cr-hero-desc cr-fade" style={fade(220)}>
                Self-drive and with-driver rentals for tourists, families, and business travelers. Insurance included, deposit refunded at return, and a car ready when you arrive.
              </p>
              <div className="cr-hero-cta cr-fade" style={fade(300)}>
                <A id="cars" className="cr-btn cr-btn--primary">View Our Cars <Icon name="arrow" size={18} /></A>
                <A id="rates" className="cr-btn cr-btn--ghost">Rates and Requirements</A>
              </div>
              <div className="cr-hero-proof cr-fade" style={fade(380)}>
                <div className="cr-hero-rating">
                  <Stars n={5} />
                  <b>4.9</b>
                  <span>from 300+ renters</span>
                </div>
                <a className="cr-hero-call" href={`tel:${CONTACT.tel}`}>
                  <Icon name="phone" size={18} /> {CONTACT.phone}
                </a>
              </div>
            </div>
            <div className="cr-hero-stage">
              <div className="cr-hero-card">
                <HeroPhoto alt="A customer's rented car from the Central Auto fleet" />
                <p className="cr-live"><i aria-hidden="true" /> Available today</p>
                <div className="cr-hero-bar">
                  <p className="cr-hero-price">
                    <span>PHP <b>{dailyRate(car).toLocaleString("en-US")}</b></span>
                    <small>per day</small>
                  </p>
                  <div className="cr-hero-model">
                    <b>{car.name}</b>
                    <span>{car.seats} seats · {car.transmission} · {car.fuel} · {car.year}</span>
                  </div>
                  <A id="cars" className="cr-hero-see">See the fleet <Icon name="arrow" size={16} /></A>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== TRUST BAND =====
