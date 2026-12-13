"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "../components/icons";
import { LeafletMap } from "../components/LeafletMap";
import { Reveal, SectionHeader } from "../components/ui";
import { CARS, CONTACT, SOCIAL } from "../data";
import type { Car } from "../data";

const MIN_RENTAL_DAYS = 7;

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function prettyDate(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waHref, setWaHref] = useState<string | null>(null);

  function clearError(name: string) {
    setWaHref(null);
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function handleInquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const name = value("name");
    const email = value("email");
    const phone = value("phone");
    const car = value("car");
    const daysRaw = value("days");
    const days = Number(daysRaw);
    const pickupDate = value("pickupDate");
    const message = value("message");

    const found: Record<string, string> = {};
    if (!name) found.name = "Please enter your full name.";
    if (phone.replace(/\D/g, "").length < 7) found.phone = "Please enter a phone or mobile number.";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) found.email = "That email address does not look right.";
    if (!car) found.car = "Please choose a car, or select “Not sure yet”.";
    if (daysRaw && (!Number.isInteger(days) || days < MIN_RENTAL_DAYS)) found.days = `Minimum rental is ${MIN_RENTAL_DAYS} days.`;
    if (pickupDate && pickupDate < todayISO()) found.pickupDate = "Pickup date cannot be in the past.";

    setErrors(found);
    setWaHref(null);
    const first = Object.keys(found)[0];
    if (first) {
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const lines = [
      "Hi Central Auto! I would like to ask about a car rental.",
      "",
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
    ];
    if (email) lines.push(`*Email:* ${email}`);
    lines.push(`*Car of interest:* ${car}`);
    if (daysRaw) lines.push(`*Rental days:* ${days}`);
    if (pickupDate) lines.push(`*Pickup date:* ${prettyDate(pickupDate)}`);
    if (message) lines.push("", "*Message:*", message);

    const href = `${CONTACT.inquiryWhatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`;
    const link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
    setWaHref(href);
  }

  return (
    <section id="contact" className="cr-sec cr-band--white" aria-labelledby="cr-contact-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="11" eyebrow="Contact and pickup" title={<span id="cr-contact-h">Send an inquiry, <mark className="cr-mark">we will reply</mark></span>} intro="Tell us the car, the dates, and whether you want a driver. The office confirms rates and availability directly with you." />
        </Reveal>
        <Reveal className="cr-cpanel">
          <div className="cr-cinfo">
            <a className="cr-fbcard" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Central Auto is active on Facebook — message us for a fast reply">
              <span className="cr-fbcard-head">
                <span className="cr-fbcard-ico"><Icon name="facebook" size={28} /></span>
                <b>Active on Facebook</b>
              </span>
              <span className="cr-fbcard-badge"><i aria-hidden="true" />Active now · Facebook page</span>
              <span className="cr-fbcard-sub">Our page is active daily and it is the fastest way to reach us. Message us for quick answers on availability, rates, and bookings.</span>
              <span className="cr-fbcard-cta">Message us on Facebook <Icon name="arrow" size={18} /></span>
            </a>
            <h3>Visit the pickup office</h3>
            <ul className="cr-clist">
              <li><Icon name="pin" size={20} /><span>{CONTACT.address}</span></li>
              <li><Icon name="whatsapp" size={20} /><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.whatsapp}</a></li>
              <li><Icon name="phone" size={20} /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
              <li><Icon name="mail" size={20} /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><Icon name="clock" size={20} /><span>{CONTACT.hours}</span></li>
            </ul>
            <div className="cr-socials">
              <a className="cr-social" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on WhatsApp"><Icon name="whatsapp" size={20} /></a>
              <a className="cr-social" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Facebook"><Icon name="facebook" size={20} /></a>
              <a className="cr-social" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Instagram"><Icon name="instagram" size={20} /></a>
              <a className="cr-social" href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on TikTok"><Icon name="tiktok" size={20} /></a>
            </div>
          </div>
          <form className="cr-cform" noValidate aria-label="Rental inquiry form" onSubmit={handleInquiry} onChange={(e) => { const target = e.target; if ((target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) && target.name) clearError(target.name); }}>
            <h3>Rental inquiry</h3>
            <p>No payment is taken here. Fill this in and we will continue the conversation on WhatsApp.</p>
            <div className="cr-fields">
              <div className="cr-field-wrap">
                <label htmlFor="cr-name">Full name</label>
                <input id="cr-name" className="cr-field" type="text" name="name" placeholder="Juan Dela Cruz" autoComplete="name" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "cr-name-err" : undefined} />
                {errors.name && <p className="cr-field-err" id="cr-name-err">{errors.name}</p>}
              </div>
              <div className="cr-field-wrap">
                <label htmlFor="cr-email">Email <span className="cr-optional">(optional)</span></label>
                <input id="cr-email" className="cr-field" type="email" name="email" placeholder="you@example.com" autoComplete="email" aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "cr-email-err" : undefined} />
                {errors.email && <p className="cr-field-err" id="cr-email-err">{errors.email}</p>}
              </div>
              <div className="cr-field-wrap">
                <label htmlFor="cr-phone">Phone number</label>
                <input id="cr-phone" className="cr-field" type="tel" name="phone" placeholder="+63 9XX XXX XXXX" autoComplete="tel" aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "cr-phone-err" : undefined} />
                {errors.phone && <p className="cr-field-err" id="cr-phone-err">{errors.phone}</p>}
              </div>
              <div className="cr-field-wrap">
                <label htmlFor="cr-car">Car of interest</label>
                <select id="cr-car" className="cr-field" name="car" defaultValue="" aria-invalid={errors.car ? true : undefined} aria-describedby={errors.car ? "cr-car-err" : undefined}>
                  <option value="" disabled>Select a car</option>
                  {CARS.map((c) => (
                    <option key={c.id} value={c.name}>{c.name} ({c.category})</option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                {errors.car && <p className="cr-field-err" id="cr-car-err">{errors.car}</p>}
              </div>
              <div className="cr-field-wrap">
                <label htmlFor="cr-days">Rental days <span className="cr-optional">(min {MIN_RENTAL_DAYS})</span></label>
                <input id="cr-days" className="cr-field" type="number" name="days" inputMode="numeric" min={MIN_RENTAL_DAYS} step={1} placeholder="7" aria-invalid={errors.days ? true : undefined} aria-describedby={errors.days ? "cr-days-err" : undefined} />
                {errors.days && <p className="cr-field-err" id="cr-days-err">{errors.days}</p>}
              </div>
              <div className="cr-field-wrap">
                <label htmlFor="cr-pickup">Pickup date</label>
                <input id="cr-pickup" className="cr-field" type="date" name="pickupDate" ref={(el) => { if (el) el.min = todayISO(); }} aria-invalid={errors.pickupDate ? true : undefined} aria-describedby={errors.pickupDate ? "cr-pickup-err" : undefined} />
                {errors.pickupDate && <p className="cr-field-err" id="cr-pickup-err">{errors.pickupDate}</p>}
              </div>
              <div className="cr-field-wrap cr-full"><label htmlFor="cr-msg">Message</label><textarea id="cr-msg" className="cr-field" name="message" placeholder="Pickup time, with or without a driver, airport delivery, and anything else we should know." /></div>
            </div>
            <button type="submit" className="cr-btn cr-btn--primary cr-btn--block">Send on WhatsApp <Icon name="whatsapp" size={18} /></button>
            <p className="cr-formnote" aria-live="polite">
              {waHref ? (
                <>WhatsApp opened in a new tab with your details filled in. Nothing happened? <a href={waHref} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>.</>
              ) : (
                <>Your details go straight to our WhatsApp ({CONTACT.inquiryWhatsapp}), so the office can reply right away.</>
              )}
            </p>
          </form>
        </Reveal>
        <div className="cr-map-wrap"><LeafletMap /></div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
