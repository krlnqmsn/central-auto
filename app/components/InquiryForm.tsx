"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "./icons";
import { CARS, CONTACT } from "../data";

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
  website: string;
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
    website: value("website"),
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

type Status = "idle" | "submitting" | "success" | "error";

type InquiryFormProps = {
  /** Server endpoint that sends the inquiry (for example /api/gupshup). */
  submitTo: string;
  /** Log the submitted values and server response to the browser console. */
  debug?: boolean;
};

export function InquiryForm({ submitTo, debug = false }: InquiryFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState<{ name: string; phone: string; email: string } | null>(null);
  const [modalClosing, setModalClosing] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const closeTimer = useRef<number | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const resetForm = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setModalClosing(false);
    setErrors({});
    setFormError("");
    setSent(null);
    setStatus("idle");
    formRef.current?.reset();
    lastFocused.current?.focus();
  }, []);

  const closeModal = useCallback(() => {
    if (closeTimer.current !== null) return;
    setModalClosing(true);
    closeTimer.current = window.setTimeout(resetForm, 180);
  }, [resetForm]);

  useEffect(() => {
    if (!sent) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [sent, closeModal]);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, []);

  function clearError(name: string) {
    setFormError("");
    if (status === "error") setStatus("idle");
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function handleInquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const values = readInquiry(form);
    const found = validateInquiry(values);

    setErrors(found);
    setFormError("");
    const first = Object.keys(found)[0];
    if (first) {
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    if (debug) console.log("[inquiry] submitting", { submitTo, values });

    setStatus("submitting");
    try {
      const response = await fetch(submitTo, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (debug) console.log("[inquiry] response", { status: response.status, ok: response.ok, result });

      if (!response.ok || !result?.ok) {
        throw new Error(
          result?.error || `We could not send your inquiry. Please try again, or call us at ${CONTACT.phone}.`
        );
      }

      lastFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setSent({ name: values.name, phone: values.phone, email: values.email });
      setStatus("success");
    } catch (error) {
      if (debug) console.error("[inquiry] submit failed", error);
      setFormError(
        error instanceof Error
          ? error.message
          : `We could not send your inquiry. Please try again, or call us at ${CONTACT.phone}.`
      );
      setStatus("error");
    }
  }

  return (
    <>
    <form ref={formRef} className="cr-cform" noValidate aria-label="Rental inquiry form" onSubmit={handleInquiry} onChange={(e) => { const target = e.target; if ((target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) && target.name) clearError(target.name); }}>
      <h3>Rental inquiry</h3>
      <p>No payment is taken here. Fill this in and we will reply to your phone or email.</p>
      <div className="cr-hp" aria-hidden="true">
        <label htmlFor="cr-website">Website</label>
        <input id="cr-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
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
      {formError && <p className="cr-field-err" role="alert">{formError}</p>}
      <button type="submit" className="cr-btn cr-btn--primary cr-btn--block" disabled={status === "submitting"} aria-busy={status === "submitting"}>
        {status === "submitting" ? "Sending inquiry…" : <>Send inquiry <Icon name="arrow" size={18} /></>}
      </button>
      <p className="cr-formnote">
        We reply to your phone or email, usually within business hours ({CONTACT.hours}).
      </p>
    </form>
    {sent && (
      <div className={`cr-modal cr-modal--success${modalClosing ? " is-closing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="cr-inquiry-success-h" onClick={closeModal}>
        <div className="cr-modal-in" onClick={(e) => e.stopPropagation()}>
          <div className="cr-modal-head">
            <h3 id="cr-inquiry-success-h">Inquiry sent</h3>
            <button type="button" className="cr-modal-close" aria-label="Close confirmation" onClick={closeModal} autoFocus><Icon name="close" size={22} /></button>
          </div>
          <div className="cr-modal-body">
            <span className="cr-form-success-ico"><Icon name="check" size={26} /></span>
            <p>
              Thanks, {sent.name}! Your inquiry is with our team. We will reply to {sent.phone}
              {sent.email ? ` or ${sent.email}` : ""}, usually within business hours ({CONTACT.hours}).
            </p>
            <p className="cr-modal-call">Need a faster answer? Call <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>.</p>
            <button type="button" className="cr-btn cr-btn--primary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
