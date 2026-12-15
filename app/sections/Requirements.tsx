"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icons";
import { Reveal, SectionHeader } from "../components/ui";
import { REQUIREMENTS } from "../data";
import type { Requirement } from "../data";
export function Requirements() {
  const [preview, setPreview] = useState<Requirement | null>(null);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const openPreview = (r: Requirement) => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setClosing(false);
    setPreview(r);
  };
  const closePreview = () => {
    setClosing(true);
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setPreview(null);
      setClosing(false);
      closeTimer.current = null;
    }, 180);
  };
  useEffect(() => {
    if (!preview) return;
    let escapeTimer: number | undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setClosing(true);
        escapeTimer = window.setTimeout(() => {
          setPreview(null);
          setClosing(false);
        }, 180);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      if (escapeTimer !== undefined) window.clearTimeout(escapeTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [preview]);
  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);
  return (
    <section id="requirements" className="cr-sec cr-band--dark" aria-labelledby="cr-req-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="03" eyebrow="Requirements and terms" title={<span id="cr-req-h">Booking Requirements</span>} intro="To proceed with your car rental reservation, please prepare the following documents and travel details for verification. These requirements help ensure a smooth and hassle-free booking experience with CentralAuto Car Rental." />
        </Reveal>
        <ol className="cr-req">
          {REQUIREMENTS.map((r, i) => (
            <li key={r.title}>
              <span className="cr-req-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <div className="cr-req-head">
                  <h3>{r.title}</h3>
                  <button type="button" className="cr-req-example" aria-haspopup="dialog" onClick={() => openPreview(r)}>
                    <Icon name="eye" size={16} /> View example
                  </button>
                </div>
                <p>{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {preview && (
          <div className={`cr-modal${closing ? " is-closing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="cr-example-h" onClick={closePreview}>
            <div className="cr-modal-in" onClick={(e) => e.stopPropagation()}>
              <div className="cr-modal-head">
                <h3 id="cr-example-h">{preview.title} example</h3>
                <button type="button" className="cr-modal-close" aria-label="Close example" onClick={closePreview} autoFocus><Icon name="close" size={22} /></button>
              </div>
              <img className="cr-modal-img" src={preview.example.url} alt={preview.example.label} width={1200} height={900} loading="lazy" decoding="async" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ===== WHY CHOOSE US =====
