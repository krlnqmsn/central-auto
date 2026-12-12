"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { Icon } from "./icons";
import { LOGO, HERO_IMAGE, CAR_IMAGES } from "../data";
import type { ImgEntry } from "../data";
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const [el, setEl] = useState<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el, threshold]);
  return [setEl, seen] as const;
}

// ===== ICONS =====

export function goTo(e: ReactMouseEvent<HTMLElement>, id: string, after?: () => void) {
  e.preventDefault();
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  after?.();
}

export function A({ id, className, children, onGo, label }: { id: string; className?: string; children: ReactNode; onGo?: () => void; label?: string }) {
  return (
    <a href={`#${id}`} className={className} aria-label={label} onClick={(e) => goTo(e, id, onGo)}>
      {children}
    </a>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.1);
  return (
    <div ref={ref} className={`cr-reveal${seen ? " is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 1400, 1);
      setVal(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref} className="cr-num">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Logo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  if (bad || !LOGO.url) {
    return (
      <span className={`cr-logo-fallback ${className}`}>
        Central<b>Auto</b>
      </span>
    );
  }
  return (
    <span className={`cr-logo ${className}`}>
      <img src={LOGO.url} alt="Central Auto logo" width={750} height={750} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setBad(true)} />
    </span>
  );
}

export function HeroPhoto({ alt }: { alt: string }) {
  const [bad, setBad] = useState(false);
  if (bad || !HERO_IMAGE.url) {
    return (
      <div className="cr-ph" role="img" aria-label={HERO_IMAGE.label}>
        <Icon name="car" size={36} />
        <span>{HERO_IMAGE.label}</span>
      </div>
    );
  }
  return <img className="cr-carimg" src={HERO_IMAGE.url} alt={alt} width={1170} height={1560} loading="eager" fetchPriority="high" decoding="async" onError={() => setBad(true)} />;
}

export function PastPhoto({ img }: { img: ImgEntry }) {
  const [bad, setBad] = useState(false);
  if (bad || !img.url) {
    return (
      <div className="cr-ph" role="img" aria-label={img.label}>
        <Icon name="pin" size={24} />
        <span>{img.label}</span>
      </div>
    );
  }
  return <img src={img.url} alt="A Central Auto customer at pickup with their rented car" width={1170} height={1463} loading="lazy" decoding="async" onError={() => setBad(true)} />;
}

export function CarImg({ id, alt, eager = false }: { id: string; alt: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  const img = CAR_IMAGES[id];
  if (!img || !img.url || bad) {
    return (
      <div className="cr-ph" role="img" aria-label={img ? img.label : alt}>
        <Icon name="car" size={36} />
        <span>{img ? img.label : alt}</span>
      </div>
    );
  }
  return eager ? (
    <img className="cr-carimg" src={img.url} alt={alt} width={1200} height={750} loading="eager" fetchPriority="high" decoding="async" onError={() => setBad(true)} />
  ) : (
    <img className="cr-carimg" src={img.url} alt={alt} width={1200} height={750} loading="lazy" decoding="async" onError={() => setBad(true)} />
  );
}

export function Photo({ img, alt, ratio = "4/3", className = "" }: { img: ImgEntry; alt: string; ratio?: string; className?: string }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`cr-photo ${className}`} style={{ aspectRatio: ratio }}>
      {img.url && !bad ? (
        <img src={img.url} alt={alt} width={1200} height={900} loading="lazy" decoding="async" onError={() => setBad(true)} />
      ) : (
        <div className="cr-ph" role="img" aria-label={img.label}>
          <Icon name="pin" size={28} />
          <span>{img.label}</span>
        </div>
      )}
    </div>
  );
}

export function Avatar({ img, name }: { img?: ImgEntry; name: string }) {
  const [bad, setBad] = useState(false);
  const initial = (name.trim()[0] || "?").toUpperCase();
  const showImage = Boolean(img?.url) && !bad;
  return (
    <span className="cr-avatar">
      {showImage ? <img src={img!.url} alt={`Portrait of ${name}`} width={96} height={96} loading="lazy" decoding="async" onError={() => setBad(true)} /> : <span aria-hidden="true">{initial}</span>}
    </span>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <div className="cr-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" size={20} className={i <= n ? "cr-star-on" : "cr-star-off"} />
      ))}
    </div>
  );
}

export type HeaderLayout = "left" | "split" | "side-rail" | "stacked";

export function SectionHeader({ num, eyebrow, title, intro, layout }: { num: string; eyebrow: string; title: ReactNode; intro?: string; layout: HeaderLayout }) {
  return (
    <header className={`cr-sh cr-sh--${layout}`}>
      {layout === "side-rail" && (
        <span className="cr-sh-num" aria-hidden="true">
          {num}
        </span>
      )}
      <div className="cr-sh-main">
        <p className="cr-eyebrow">{layout === "side-rail" ? eyebrow : `${num} / ${eyebrow}`}</p>
        <h2 className="cr-h2">{title}</h2>
      </div>
      {intro && <p className="cr-intro">{intro}</p>}
    </header>
  );
}

// ===== NAVIGATION =====
