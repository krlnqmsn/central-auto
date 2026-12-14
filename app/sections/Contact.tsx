"use client";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "../components/icons";
import { LeafletMap } from "../components/LeafletMap";
import { Reveal, SectionHeader } from "../components/ui";
import { CARS, CONTACT, SOCIAL } from "../data";

const MIN_RENTAL_DAYS = 7;

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

type InquiryValues = {
  name: string;
  email: string;
  phone: string;
  car: string;
  daysRaw: string;
  days: number;
  pickupDate: string;
  message: string;
};

function readInquiry(form: HTMLFormElement): InquiryValues {
  const data = new FormData(form);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const daysRaw = value("days");
  return {
    name: value("name"),
    email: value("email"),
    phone: value("phone"),
    car: value("car"),
    daysRaw,
    days: Number(daysRaw),
    pickupDate: value("pickupDate"),
    message: value("message"),
  };
}

function validateInquiry(values: InquiryValues) {
  const found: Record<string, string> = {};
  if (!values.name) found.name = "Please enter your full name.";
  if (values.phone.replace(/\D/g, "").length < 7) found.phone = "Please enter a phone or mobile number.";
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) found.email = "That email address does not look right.";
  if (!values.car) found.car = "Please choose a car, or select “Not sure yet”.";
  if (values.daysRaw && (!Number.isInteger(values.days) || values.days < MIN_RENTAL_DAYS)) found.days = `Minimum rental is ${MIN_RENTAL_DAYS} days.`;
  if (values.pickupDate && values.pickupDate < todayISO()) found.pickupDate = "Pickup date cannot be in the past.";
  return found;
}

type Status = "idle" | "success";

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sent, setSent] = useState<{ name: string; phone: string; email: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // The FormBeep script mirrors every submit event it sees. Guard the form in
  // the capture phase so invalid submissions never reach it.
  useEffect(() => {
    const node = formRef.current;
    if (!node) return;

    function guard(event: Event) {
      const form = event.currentTarget;
      if (!(form instanceof HTMLFormElement)) return;
      const found = validateInquiry(readInquiry(form));
      if (Object.keys(found).length === 0) return;
      event.preventDefault();
      event.stopPropagation();
      setErrors(found);
      const first = Object.keys(found)[0];
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
    }

    node.addEventListener("submit", guard, true);
    return () => node.removeEventListener("submit", guard, true);
  }, [status]);

  function clearError(name: string) {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function resetForm() {
    setErrors({});
    setSent(null);
    setStatus("idle");
  }

  function handleInquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const values = readInquiry(form);
    const found = validateInquiry(values);

    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    // FormBeep's script posts the submission to its API in parallel.
    setSent({ name: values.name, phone: values.phone, email: values.email });
    setStatus("success");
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
          {status === "success" && sent ? (
            <div className="cr-cform cr-form-success" role="status" aria-live="polite">
              <span className="cr-form-success-ico"><Icon name="check" size={26} /></span>
              <h3>Inquiry sent</h3>
              <p>
                Thanks, {sent.name}! Your inquiry is with our team. We will reply to {sent.phone}
                {sent.email ? ` or ${sent.email}` : ""}, usually within business hours ({CONTACT.hours}).
              </p>
              <p className="cr-formnote">Need a faster answer? Call <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>.</p>
              <button type="button" className="cr-btn cr-btn--ghost cr-btn--block" onClick={resetForm}>Send another inquiry</button>
            </div>
          ) : (
          <form ref={formRef} className="cr-cform" noValidate aria-label="Rental inquiry form" onSubmit={handleInquiry} onChange={(e) => { const target = e.target; if ((target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) && target.name) clearError(target.name); }}>
            <h3>Rental inquiry</h3>
            <p>No payment is taken here. Fill this in and we will reply to your phone or email.</p>
            <div className="cr-hp" aria-hidden="true">
              <label htmlFor="cr-website">Website</label>
              <input id="cr-website" type="text" name="website" tabIndex={-1} autoComplete="off" data-formbeep-ignore />
            </div>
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
            <button type="submit" className="cr-btn cr-btn--primary cr-btn--block">
              Send inquiry <Icon name="arrow" size={18} />
            </button>
            <p className="cr-formnote">
              We reply to your phone or email, usually within business hours ({CONTACT.hours}).
            </p>
          </form>
          )}
        </Reveal>
        <div className="cr-map-wrap"><LeafletMap /></div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
