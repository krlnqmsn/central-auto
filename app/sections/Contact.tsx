"use client";
import { Icon } from "../components/icons";
import { InquiryForm } from "../components/InquiryForm";
import { LeafletMap } from "../components/LeafletMap";
import { Reveal, SectionHeader } from "../components/ui";
import { CONTACT, SOCIAL } from "../data";

export function Contact() {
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
          <InquiryForm submitTo="/api/gupshup" />
        </Reveal>
        <div className="cr-map-wrap"><LeafletMap /></div>
      </div>
    </section>
  );
}
