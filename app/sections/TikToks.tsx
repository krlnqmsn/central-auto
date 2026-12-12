"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { Icon } from "../components/icons";
import { Reveal, SectionHeader } from "../components/ui";
import { REEL_DROP, TIKTOKS, TIKTOK_PROFILE } from "../data";
export function Reel({ index, reel }: { index: number; reel: (typeof TIKTOKS)[number] }) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    const attempt = video.play();
    if (attempt) attempt.then(() => setStarted(true)).catch(() => setStarted(false));
    else setStarted(true);
  };
  return (
    <div className="cr-reel-frame">
      <video
        ref={videoRef}
        className="cr-reel-video"
        controls
        playsInline
        preload="none"
        poster={reel.poster}
        aria-label={reel.caption}
        onPlay={() => setStarted(true)}
      >
        <source src={reel.video} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      {!started && (
        <button type="button" className="cr-reel-play" aria-label={`Play reel ${index + 1}: ${reel.caption}`} onClick={play}>
          <span><Icon name="play" size={18} /></span>
        </button>
      )}
    </div>
  );
}

export function TikToks() {
  const railRef = useRef<HTMLUListElement>(null);
  const nudge = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".cr-reel");
    const step = card ? card.offsetWidth + 6 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <section id="tiktok" className="cr-sec cr-band--cream cr-tiktok" aria-labelledby="cr-tiktok-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="08" eyebrow="On TikTok" title={<span id="cr-tiktok-h">The fleet, <mark className="cr-mark">in motion</mark></span>} intro="Pickups, handovers, and road trips, filmed by the Central Auto team. Tap a clip to play it right here." />
        </Reveal>
        <Reveal delay={80}>
          <div className="cr-tiktok-deck">
            <div className="cr-tiktok-bar">
              <a className="cr-tiktok-follow" href={TIKTOK_PROFILE} target="_blank" rel="noopener noreferrer">
                <Icon name="tiktok" size={20} />
                <span><b>Follow on TikTok</b><small>@centralautocarrental</small></span>
              </a>
              <div className="cr-arrows">
                <button type="button" className="cr-arrow cr-arrow--prev" aria-label="Previous TikTok videos" onClick={() => nudge(-1)}><Icon name="arrow" size={22} /></button>
                <button type="button" className="cr-arrow" aria-label="Next TikTok videos" onClick={() => nudge(1)}><Icon name="arrow" size={22} /></button>
              </div>
            </div>
            <ul className="cr-tiktok-rail" ref={railRef} tabIndex={0} aria-label="TikTok videos from Central Auto, scroll horizontally">
              {TIKTOKS.map((t, i) => (
                <li
                  key={t.id}
                  className="cr-reel"
                  style={{ "--cr-dy": `${REEL_DROP[i % REEL_DROP.length]}px` } as CSSProperties}
                >
                  <Reel index={i} reel={t} />
                </li>
              ))}
            </ul>
            <div className="cr-tiktok-mobile-nav">
              <button type="button" className="cr-arrow cr-arrow--prev" aria-label="Previous TikTok videos" onClick={() => nudge(-1)}><Icon name="arrow" size={22} /></button>
              <button type="button" className="cr-arrow" aria-label="Next TikTok videos" onClick={() => nudge(1)}><Icon name="arrow" size={22} /></button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== PAST CUSTOMERS =====
