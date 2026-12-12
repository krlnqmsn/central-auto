"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { Icon } from "./icons";
import { A, Logo } from "./ui";
import { NAV_LINKS } from "../data";
export function Nav({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const trap = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const f = e.currentTarget.querySelectorAll<HTMLElement>("a,button");
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  return (
    <>
      <header className={`cr-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="cr-bar">
          <div className="cr-wrap cr-bar-in">
            <A id="home" className="cr-brand" label="Central Auto, back to top"><Logo eager /></A>
            <nav className="cr-links" aria-label="Main">
              {NAV_LINKS.map((l) => (
                <A key={l.id} id={l.id}>{l.label}</A>
              ))}
            </nav>
            <A id="contact" className="cr-btn cr-btn--primary cr-bar-cta">Contact Us</A>
            <button type="button" className="cr-burger" aria-label="Open menu" aria-expanded={open} aria-controls="cr-menu" onClick={() => setOpen(true)}>
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>
      {open && <div className="cr-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      <div id="cr-menu" className={`cr-menu${open ? " is-open" : ""}`} aria-hidden={!open} onKeyDown={trap} role="dialog" aria-label="Site menu">
        <div className="cr-menu-top">
          <Logo />
          <button ref={closeRef} type="button" className="cr-menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <Icon name="close" size={24} />
          </button>
        </div>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <A key={l.id} id={l.id} onGo={() => setOpen(false)}>{l.label}</A>
          ))}
        </nav>
        <A id="contact" className="cr-btn cr-btn--primary cr-btn--block" onGo={() => setOpen(false)}>Contact Us <Icon name="arrow" size={18} /></A>
      </div>
    </>
  );
}

// ===== HERO =====
