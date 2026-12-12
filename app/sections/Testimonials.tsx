"use client";
import { useEffect, useState } from "react";
import { collection, getDocs, type Timestamp } from "firebase/firestore";
import { Reveal, Avatar, Stars, SectionHeader } from "../components/ui";
import { db } from "../lib/firebase";

type ReviewRecord = {
  id: string;
  name: string;
  car: string;
  days: number;
  stars: number;
  comment: string;
  createdAt?: Timestamp | null;
};

function formatDays(days: number) {
  const n = Number.isFinite(days) && days > 0 ? Math.round(days) : 0;
  return `${n} day${n === 1 ? "" : "s"}`;
}

export function Testimonials() {
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const snap = await getDocs(collection(db, "reviews"));
        const items: ReviewRecord[] = snap.docs.map((d) => {
          const data = d.data() as Omit<ReviewRecord, "id">;
          return {
            id: d.id,
            name: data.name ?? "Customer",
            car: data.car ?? "",
            days: Number(data.days ?? 0),
            stars: Math.max(1, Math.min(5, Number(data.stars ?? 5))),
            comment: data.comment ?? "",
            createdAt: data.createdAt ?? null,
          };
        });

        items.sort((a, b) => {
          const aTime = a.createdAt?.toMillis?.() ?? 0;
          const bTime = b.createdAt?.toMillis?.() ?? 0;
          return bTime - aTime;
        });

        if (active) {
          setReviews(items);
          setIdx(0);
        }
      } catch (err) {
        console.error("Failed to load reviews:", err);
        if (active) setReviews([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  const safeIdx = reviews.length === 0 ? 0 : Math.min(idx, reviews.length - 1);
  const r = reviews[safeIdx];

  return (
    <section id="testimonials" className="cr-sec cr-band--white" aria-labelledby="cr-rev-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader
            layout="split"
            num="07"
            eyebrow="Renter reviews"
            title={<span id="cr-rev-h">Heard from <mark className="cr-mark">the road</mark></span>}
            intro="Real feedback from customers who rented with Central Auto."
          />
        </Reveal>

        {loading ? (
          <div className="cr-rev">
            <div className="cr-featured">
              <p style={{ color: "var(--cr-muted-light)" }}>Loading reviews...</p>
            </div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="cr-rev">
            <div className="cr-featured">
              <p style={{ color: "var(--cr-on-light)", fontWeight: 700 }}>No reviews yet.</p>
              <p style={{ color: "var(--cr-muted-light)", marginTop: 8 }}>
                Be the first to share your experience.
              </p>
              <a className="cr-link" href="/other/add" style={{ marginTop: 12, display: "inline-flex" }}>
                Write a review
              </a>
            </div>
          </div>
        ) : (
          <div className="cr-rev">
            <figure className="cr-featured" aria-live="polite">
              <Stars n={r.stars} />
              <blockquote>{`“${r.comment}”`}</blockquote>
              <figcaption className="cr-who">
                <Avatar name={r.name} />
                <div>
                  <b>{r.name}</b>
                  <span>{r.car} · {formatDays(r.days)}</span>
                </div>
              </figcaption>
            </figure>
            <div className="cr-thumbs" role="group" aria-label="Choose a review">
              {reviews.map((t, i) => (
                <button key={t.id} type="button" className="cr-thumb" aria-pressed={i === safeIdx} onClick={() => setIdx(i)}>
                  <Avatar name={t.name} />
                  <span>
                    <span className="cr-tn">{t.name}</span>
                    <span className="cr-tc">{t.car} · {formatDays(t.days)}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {!loading && reviews.length > 0 && (
          <p style={{ marginTop: 20, fontSize: ".875rem", color: "var(--cr-muted-light)" }}>
            Rented with us? <a className="cr-link" href="/other/add">Write a review</a>
          </p>
        )}
      </div>
    </section>
  );
}
