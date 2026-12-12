"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, deleteDoc, doc, getDocs, orderBy, query, type Timestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { CSS } from "../../landing/styles";
import { displayFont, bodyFont } from "../../fonts";

type ReviewDoc = {
  id: string;
  name: string;
  car: string;
  days: number;
  stars: number;
  comment: string;
  createdAt?: Timestamp | null;
};

export default function DeleteReviewsPage() {
  const [reviews, setReviews] = useState<ReviewDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function loadReviews() {
    setLoading(true);
    setError("");
    try {
      const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      const items: ReviewDoc[] = snap.docs.map((d) => {
        const data = d.data() as Omit<ReviewDoc, "id">;
        return {
          id: d.id,
          name: data.name ?? "",
          car: data.car ?? "",
          days: Number(data.days ?? 0),
          stars: Number(data.stars ?? 0),
          comment: data.comment ?? "",
          createdAt: data.createdAt ?? null,
        };
      });
      setReviews(items);
    } catch (err) {
      console.error("Failed to load reviews:", err);
      setError("Could not load reviews. Please check your Firebase setup and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadReviews();
  }, []);

  async function handleDelete(id: string, name: string) {
    const ok = window.confirm(`Delete the review from "${name || "this customer"}"? This cannot be undone.`);
    if (!ok) return;

    setBusyId(id);
    setError("");
    try {
      await deleteDoc(doc(db, "reviews", id));
      setReviews((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Failed to delete review:", err);
      setError("Could not delete the review. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className={`cr-root ${displayFont.variable} ${bodyFont.variable}`} style={{ minHeight: "100vh", background: "var(--cr-cream)" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="cr-sec" style={{ paddingTop: "48px" }}>
        <div className="cr-wrap" style={{ maxWidth: 980 }}>
          <p className="cr-eyebrow">Central Auto</p>
          <h1 className="cr-h2" style={{ marginTop: 16 }}>
            Manage <span className="cr-mark">reviews</span>
          </h1>
          <p className="cr-intro" style={{ marginTop: 16 }}>
            Review submitted customer feedback and delete any entry that should no longer appear on the site.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24, alignItems: "center" }}>
            <Link href="/" className="cr-btn cr-btn--primary">Back to home page</Link>
            <button type="button" className="cr-btn cr-btn--ghost" onClick={() => void loadReviews()} disabled={loading}>
              {loading ? "Refreshing..." : "Refresh"}
            </button>
            <Link href="/other/add" className="cr-link">Add a review</Link>
          </div>

          {error && (
            <p role="alert" style={{ marginTop: 20, padding: "12px 14px", background: "#FDEBEC", color: "#A3161B", border: "1px solid #F2C7CA" }}>
              {error}
            </p>
          )}

          <div style={{ marginTop: 28, display: "grid", gap: 16 }}>
            {loading ? (
              <p style={{ color: "var(--cr-muted-light)" }}>Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <p style={{ color: "var(--cr-muted-light)", background: "#fff", border: "1px solid var(--cr-line)", padding: 20 }}>
                No reviews found.
              </p>
            ) : (
              reviews.map((review) => (
                <article
                  key={review.id}
                  style={{
                    background: "#fff",
                    border: "1px solid var(--cr-line)",
                    padding: 20,
                    display: "grid",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: "50%",
                          background: "var(--cr-ink)",
                          color: "#fff",
                          display: "grid",
                          placeItems: "center",
                          fontWeight: 800,
                          fontSize: ".875rem",
                          flex: "none",
                        }}
                      >
                        {(review.name.trim()[0] || "?").toUpperCase()}
                      </span>
                      <div>
                        <p style={{ fontWeight: 700, color: "var(--cr-on-light)", lineHeight: 1.2 }}>{review.name || "Unnamed customer"}</p>
                        <p style={{ fontSize: ".875rem", color: "var(--cr-muted-light)", marginTop: 4 }}>
                          {review.car || "Unknown car"} · {review.days || 0} day{review.days === 1 ? "" : "s"}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                      <span style={{ color: "var(--cr-red)", fontSize: "1rem", letterSpacing: 2 }} aria-label={`${review.stars} out of 5 stars`}>
                        {"★".repeat(Math.max(0, Math.min(5, review.stars)))}{"☆".repeat(Math.max(0, 5 - Math.max(0, Math.min(5, review.stars))))}
                      </span>
                      <button
                        type="button"
                        className="cr-btn cr-btn--primary"
                        onClick={() => void handleDelete(review.id, review.name)}
                        disabled={busyId === review.id}
                        style={{ minHeight: 40, padding: "0 16px" }}
                      >
                        {busyId === review.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>

                  <p style={{ color: "var(--cr-on-light)", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{review.comment}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
