"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/icons";
import { A, Logo } from "../components/ui";
import { CONTACT, SOCIAL, NAV_LINKS } from "../data";
export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="cr-footer">
      <div className="cr-wrap">
        <div className="cr-foot-grid">
          <div className="cr-foot-left">
            <A id="home" className="cr-plate" label="Central Auto, back to top"><Logo /></A>
            <p>Self-drive car rentals in Malolos, Bulacan. Clean cars, clear rates, and a real person on the phone.</p>
            <ul className="cr-clist">
              <li><Icon name="pin" size={20} /><span>{CONTACT.address}</span></li>
              <li><Icon name="whatsapp" size={20} /><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.whatsapp}</a></li>
              <li><Icon name="phone" size={20} /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
              <li><Icon name="mail" size={20} /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            </ul>
            <div className="cr-socials">
              <a className="cr-social" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on WhatsApp"><Icon name="whatsapp" size={20} /></a>
              <a className="cr-social" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Facebook"><Icon name="facebook" size={20} /></a>
              <a className="cr-social" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Instagram"><Icon name="instagram" size={20} /></a>
              <a className="cr-social" href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on TikTok"><Icon name="tiktok" size={20} /></a>
            </div>
          </div>
          <div className="cr-foot-links">
            <nav aria-label="Footer pages">
              <h4>Explore</h4>
              {NAV_LINKS.map((l) => (
                <A key={l.id} id={l.id}>{l.label}</A>
              ))}
            </nav>
            <nav aria-label="Rental information">
              <h4>Rental info</h4>
              <A id="rates">Rates and add-ons</A>
              <A id="requirements">Requirements</A>
              <A id="why">Why choose us</A>
              <A id="testimonials">Reviews</A>
              <A id="tiktok">TikTok clips</A>
              <A id="past">Past customers</A>
              <A id="faq">FAQ</A>
            </nav>
          </div>
        </div>
        <div className="cr-copy">
          <span>© {year ?? ""} Central Auto. All rights reserved.</span>
          <span>Open {CONTACT.hours}</span>
        </div>
      </div>
    </footer>
  );
}

// ===== PAGE =====
