"use client";
import { useEffect, useRef, useState } from "react";
import { MAP_CONFIG, CONTACT } from "../data";
export interface LMap { setView(ll: [number, number], z: number): LMap; invalidateSize(): void; remove(): void }

export interface LMarker { addTo(m: LMap): LMarker; bindPopup(html: string): LMarker }

export interface LNS {
  map(el: HTMLElement, o: Record<string, unknown>): LMap;
  tileLayer(url: string, o: Record<string, unknown>): { addTo(m: LMap): unknown };
  marker(ll: [number, number], o: Record<string, unknown>): LMarker;
  divIcon(o: Record<string, unknown>): unknown;
}

export function LeafletMap() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let cancelled = false;
    const w = window as unknown as { L?: LNS };
    const init = () => {
      const L = w.L;
      const el = ref.current;
      if (cancelled || !L || !el || map) return;
      map = L.map(el, { scrollWheelZoom: true }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
      const pin = '<svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true"><path d="M18 43C18 43 33 28 33 17A15 15 0 0 0 3 17C3 28 18 43 18 43Z" fill="#A3161B"/><circle cx="18" cy="17" r="6" fill="#FFFFFF"/></svg>';
      const icon = L.divIcon({ className: "cr-pin", html: pin, iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon })
        .addTo(map)
        .bindPopup(`<div style="color:#1B1816;font:500 14px/1.4 sans-serif;background:#FFFFFF"><strong style="color:#A3161B">Central Auto - ${MAP_CONFIG.markerLabel}</strong><br/>${CONTACT.address}</div>`);
      map.invalidateSize();
    };
    if (!document.getElementById("cr-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "cr-leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
    let script = document.getElementById("cr-leaflet-js") as HTMLScriptElement | null;
    if (w.L) {
      init();
    } else {
      if (!script) {
        script = document.createElement("script");
        script.id = "cr-leaflet-js";
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", init);
    }
    return () => {
      cancelled = true;
      script?.removeEventListener("load", init);
      map?.remove();
      map = null;
    };
  }, []);
  return <div className="cr-map" ref={ref} role="region" aria-label={`Map showing the ${MAP_CONFIG.markerLabel}: ${CONTACT.address}`} />;
}

// ===== CONTACT =====
