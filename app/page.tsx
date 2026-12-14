"use client";

/* Page shell: loader, sticky navigation, and section composition.
   Each section lives in its own file under app/sections/. */

import { useEffect, useState } from "react";
import Script from "next/script";
import { displayFont, bodyFont } from "./fonts";
import { CSS } from "./landing/styles";
import { LOGO } from "./data";
import { Logo } from "./components/ui";
import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Trust } from "./sections/Trust";
import { Fleet } from "./sections/Fleet";
import { Promo } from "./sections/Promo";
import { Rates } from "./sections/Rates";
import { Requirements } from "./sections/Requirements";
import { Why } from "./sections/Why";
import { How } from "./sections/How";
import { About } from "./sections/About";
import { Testimonials } from "./sections/Testimonials";
import { TikToks } from "./sections/TikToks";
import { PastCustomers } from "./sections/PastCustomers";
import { Faqs } from "./sections/Faqs";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function Page() {
  const [js, setJs] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setJs(true);
  }, []);

  // favicon from LOGO.url (layout.tsx is not editable)
  useEffect(() => {
    if (!LOGO.url || document.getElementById("cr-favicon")) return;
    const link = document.createElement("link");
    link.id = "cr-favicon";
    link.rel = "icon";
    link.href = LOGO.url;
    document.head.appendChild(link);
  }, []);

  // loader: min ~1.2s, max ~3s, then fade out and remove
  useEffect(() => {
    let minDone = false;
    let pageReady = false;
    let closed = false;
    let removeTimer = 0;
    const close = () => {
      if (closed) return;
      closed = true;
      setLeaving(true);
      removeTimer = window.setTimeout(() => setGone(true), 320);
    };
    const check = () => {
      if (minDone && pageReady) close();
    };
    const minTimer = window.setTimeout(() => {
      minDone = true;
      check();
    }, 1200);
    const maxTimer = window.setTimeout(close, 3000);
    const onLoad = () => {
      pageReady = true;
      check();
    };
    if (document.readyState === "complete") pageReady = true;
    else window.addEventListener("load", onLoad);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(removeTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className={`cr-root ${displayFont.variable} ${bodyFont.variable}${js ? " cr-js" : ""}${gone ? " cr-ready" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {!gone && (
        <div className={`cr-loader${leaving ? " is-leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading Central Auto">
          <div className="cr-loader-in">
            <Logo eager />
            <div className="cr-loader-bar" aria-hidden="true"><span /></div>
            <p>Getting your ride ready</p>
          </div>
        </div>
      )}
      <Nav scrolled={scrolled} />
      <main>
        <Hero />
        <Trust />
        <Fleet />
        <Promo />
        <Rates />
        <Requirements />
        <Why />
        <How />
        <About />
        <Testimonials />
        <TikToks />
        <PastCustomers />
        <Faqs />
        <Contact />
      </main>
      <Footer />
      <Script
        src="https://api.formbeep.com/v1/s/formbeep.js"
        data-api-key={process.env.NEXT_PUBLIC_FORMBEEP_API_KEY ?? "fbp_M41oCcmTf28AnUcnig74ZEWCiBWE"}
        strategy="afterInteractive"
      />
    </div>
  );
}
