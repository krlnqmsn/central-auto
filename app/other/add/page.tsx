"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { CARS } from "../../data";
import { CSS } from "../../landing/styles";
import { displayFont, bodyFont } from "../../fonts";

const STAR_OPTIONS = [1, 2, 3, 4, 5] as const;
const STAR_LABELS: Record<number, string> = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very good",
  5: "Excellent",
};

export default function AddReviewPage() {
  const [name, setName] = useState("");
  const [car, setCar] = useState(CARS[0]?.name ?? "");
  const [days, setDays] = useState<string>("7");
  const [stars, setStars] = useState<number>(5);
  const [hoverStars, setHoverStars] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

  const selectedCar = useMemo(() => CARS.find((c) => c.name === car) ?? CARS[0], [car]);
  const activeStars = hoverStars || stars;
  const dayCount = Number(days);
  const daysValid = Number.isFinite(dayCount) && dayCount >= 7;

  function resetForm() {
    setName("");
    setCar(CARS[0]?.name ?? "");
    setDays("7");
    setStars(5);
    setHoverStars(0);
    setComment("");
    setStatus("idle");
    setMessage("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName) {
      setStatus("error");
      setMessage("Please enter your name.");
      return;
    }
    if (!car) {
      setStatus("error");
      setMessage("Please select a rented car.");
      return;
    }
    if (!daysValid) {
      setStatus("error");
      setMessage("Rental days must be 7 or more.");
      return;
    }
    if (!trimmedComment) {
      setStatus("error");
      setMessage("Please write a short comment about your experience.");
      return;
    }

    setStatus("saving");
    try {
      await addDoc(collection(db, "reviews"), {
        name: trimmedName,
        car,
        days: Math.round(dayCount),
        stars,
        comment: trimmedComment,
        createdAt: serverTimestamp(),
      });
      setStatus("saved");
      setMessage("Thank you!");
    } catch (err) {
      console.error("Failed to submit review:", err);
      setStatus("error");
      setMessage("Could not submit your review. Please check your connection and try again.");
    }
  }

  return (
    <div className={`cr-root ${displayFont.variable} ${bodyFont.variable}`} style={{ minHeight: "100vh", background: "var(--cr-cream)" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="cr-sec" style={{ paddingTop: 40, paddingBottom: 64 }}>
        <div className="cr-wrap" style={{ maxWidth: 1120 }}>
          {status === "saved" ? (
            <div
              style={{
                minHeight: "60vh",
                display: "grid",
                placeItems: "center",
              }}
            >
              <div
                style={{
                  width: "100%",
                  maxWidth: 620,
                  background: "#fff",
                  border: "1px solid var(--cr-line)",
                  boxShadow: "0 12px 36px rgba(20,18,17,.08)",
                  padding: "52px 32px",
                  textAlign: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 6,
                    background: "linear-gradient(90deg, var(--cr-red), #D94A4F)",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    width: 64,
                    height: 64,
                    margin: "0 auto 20px",
                    borderRadius: "50%",
                    background: "#EEF8F0",
                    border: "1px solid #BFE0C8",
                    color: "#1F6A36",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  ✓
                </div>
                <p style={{ fontSize: ".75rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--cr-accent)", marginBottom: 12 }}>
                  Review submitted
                </p>
                <h2
                  style={{
                    fontFamily: "var(--cr-display)",
                    fontSize: "clamp(2.25rem, 6vw, 3.5rem)",
                    lineHeight: 1.05,
                    color: "var(--cr-on-light)",
                    fontWeight: 800,
                    marginBottom: 16,
                  }}
                >
                  Thank you!
                </h2>
                <p style={{ color: "var(--cr-muted-light)", fontSize: "1rem", lineHeight: 1.75, maxWidth: 420, margin: "0 auto 28px" }}>
                  Your review has been submitted successfully. We appreciate your feedback and it will help other renters choose with confidence.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                  <button type="button" className="cr-btn cr-btn--primary" onClick={resetForm}>
                    Submit another review
                  </button>
                  <Link href="/" className="cr-btn cr-btn--ghost">
                    Back to landing page
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", flexWrap: "wrap", marginBottom: 28 }}>
                <div>
                  <p className="cr-eyebrow">Central Auto</p>
                  <h1 className="cr-h2" style={{ marginTop: 16, maxWidth: 760 }}>
                    Share your <span className="cr-mark">rental experience</span>
                  </h1>
                  <p className="cr-intro" style={{ marginTop: 16, maxWidth: 680 }}>
                    Your feedback helps future renters know what to expect. It only takes a minute.
                  </p>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <Link href="/" className="cr-btn cr-btn--ghost">Back to home</Link>
                </div>
              </div>
            <div className="cr-review-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, .85fr)", gap: 24, alignItems: "start" }}>
              <form
                onSubmit={handleSubmit}
                style={{
                  background: "#fff",
                  border: "1px solid var(--cr-line)",
                  boxShadow: "0 8px 28px rgba(20,18,17,.05)",
                  padding: "28px",
                  display: "grid",
                  gap: 22,
                }}
              >
                <div>
                  <p style={{ fontSize: ".75rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--cr-accent)", marginBottom: 8 }}>
                    Review details
                  </p>
                  <h2 style={{ fontSize: "1.5rem", lineHeight: 1.15, color: "var(--cr-on-light)", fontFamily: "var(--cr-display)", fontWeight: 800 }}>
                    Tell us about your trip
                  </h2>
                </div>

                <div className="cr-review-fields" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label htmlFor="review-name" style={labelStyle}>Customer name <span style={reqStyle}>*</span></label>
                    <input
                      id="review-name"
                      className="cr-field"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Juan D."
                      required
                      maxLength={80}
                      style={fieldStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="review-car" style={labelStyle}>Rented car <span style={reqStyle}>*</span></label>
                    <select
                      id="review-car"
                      className="cr-field"
                      value={car}
                      onChange={(e) => setCar(e.target.value)}
                      required
                      style={fieldStyle}
                    >
                      {CARS.map((c) => (
                        <option key={c.id} value={c.name} style={{ background: "#fff", color: "#141211" }}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="review-days" style={labelStyle}>How many days <span style={reqStyle}>*</span></label>
                    <input
                      id="review-days"
                      className="cr-field"
                      type="number"
                      min={7}
                      step={1}
                      inputMode="numeric"
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      required
                      style={fieldStyle}
                    />
                    <p style={hintStyle}>Minimum rental is 7 days.</p>
                  </div>
                </div>

                <div>
                  <span style={labelStyle}>Rating <span style={reqStyle}>*</span></span>
                  <div
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      flexWrap: "wrap",
                      padding: "14px 16px",
                      border: "1px solid var(--cr-line)",
                      background: "var(--cr-cream)",
                    }}
                    aria-label="Star rating"
                  >
                    <div style={{ display: "flex", gap: 8 }}>
                      {STAR_OPTIONS.map((value) => {
                        const filled = value <= activeStars;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setStars(value)}
                            onMouseEnter={() => setHoverStars(value)}
                            onMouseLeave={() => setHoverStars(0)}
                            onFocus={() => setHoverStars(value)}
                            onBlur={() => setHoverStars(0)}
                            aria-label={`${value} star${value === 1 ? "" : "s"}`}
                            aria-pressed={stars === value}
                            style={{
                              width: 46,
                              height: 46,
                              display: "grid",
                              placeItems: "center",
                              border: filled ? "1px solid var(--cr-red)" : "1px solid #D8D2CF",
                              background: filled ? "var(--cr-red)" : "#fff",
                              color: filled ? "#fff" : "#8A807C",
                              fontSize: 24,
                              lineHeight: 1,
                              cursor: "pointer",
                              transition: "transform 160ms ease, background-color 160ms ease, color 160ms ease",
                              transform: filled && hoverStars === value ? "translateY(-1px)" : "none",
                            }}
                          >
                            ★
                          </button>
                        );
                      })}
                    </div>
                    <div style={{ minWidth: 120 }}>
                      <p style={{ fontWeight: 700, color: "var(--cr-on-light)", lineHeight: 1.2 }}>{activeStars} / 5</p>
                      <p style={{ fontSize: ".8125rem", color: "var(--cr-muted-light)", marginTop: 2 }}>{STAR_LABELS[activeStars]}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline", flexWrap: "wrap" }}>
                    <label htmlFor="review-comment" style={labelStyle}>Comment <span style={reqStyle}>*</span></label>
                    <span style={{ fontSize: ".75rem", color: "var(--cr-muted-light)" }}>{comment.trim().length}/500</span>
                  </div>
                  <textarea
                    id="review-comment"
                    className="cr-field"
                    value={comment}
                    onChange={(e) => setComment(e.target.value.slice(0, 500))}
                    placeholder="What did you like about the car and the service? Would you rent with us again?"
                    required
                    rows={6}
                    maxLength={500}
                    style={{ ...fieldStyle, minHeight: 160, resize: "vertical", lineHeight: 1.6 }}
                  />
                  <p style={hintStyle}>Keep it honest and helpful. Mention the car, trip, or service if you can.</p>
                </div>

                {message && status === "error" && (
                  <div
                    role="status"
                    aria-live="polite"
                    style={{
                      padding: "14px 16px",
                      background: "#FDEBEC",
                      color: "#A3161B",
                      border: "1px solid #F2C7CA",
                      fontSize: ".9375rem",
                      lineHeight: 1.5,
                    }}
                  >
                    <p style={{ fontWeight: 700, marginBottom: 4 }}>Please check the form</p>
                    <p>{message}</p>
                  </div>
                )}

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", paddingTop: 4 }}>
                  <button type="submit" className="cr-btn cr-btn--primary" disabled={status === "saving"} style={{ minWidth: 180 }}>
                    {status === "saving" ? "Submitting..." : "Submit review"}
                  </button>
                  <button
                    type="button"
                    className="cr-btn cr-btn--ghost"
                    onClick={resetForm}
                    disabled={status === "saving"}
                  >
                    Clear form
                  </button>
                </div>
              </form>

              <aside style={{ display: "grid", gap: 16 }}>
                <div style={{ background: "var(--cr-ink)", color: "#fff", padding: 24, border: "1px solid var(--cr-ink)" }}>
                  <p style={{ fontSize: ".75rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--cr-red-lite)", marginBottom: 10 }}>
                    Live preview
                  </p>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18 }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: "var(--cr-red)",
                        color: "#fff",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 800,
                        fontSize: "1rem",
                        flex: "none",
                      }}
                    >
                      {(name.trim()[0] || "C").toUpperCase()}
                    </span>
                    <div>
                      <p style={{ fontWeight: 700, lineHeight: 1.2 }}>{name.trim() || "Your name"}</p>
                      <p style={{ fontSize: ".875rem", color: "#C2B8B3", marginTop: 4 }}>
                        {selectedCar?.name || "Selected car"} · {daysValid ? `${Math.round(dayCount)} days` : "7+ days"}
                      </p>
                    </div>
                  </div>
                  <p style={{ color: "var(--cr-red-lite)", fontSize: "1.1rem", letterSpacing: 2, marginBottom: 12 }} aria-hidden="true">
                    {"★".repeat(activeStars)}{"☆".repeat(5 - activeStars)}
                  </p>
                  <p style={{ color: "#F3EEEC", lineHeight: 1.75, fontSize: ".9375rem" }}>
                    {comment.trim() ? `“${comment.trim()}”` : "Your comment will appear here as you type."}
                  </p>
                </div>

                <div style={{ background: "#fff", border: "1px solid var(--cr-line)", padding: 24 }}>
                  <p style={{ fontWeight: 800, color: "var(--cr-on-light)", fontFamily: "var(--cr-display)", fontSize: "1.1rem", marginBottom: 12 }}>
                    Before you submit
                  </p>
                  <ul style={{ margin: 0, paddingLeft: 18, color: "var(--cr-muted-light)", display: "grid", gap: 10, lineHeight: 1.6, fontSize: ".9375rem" }}>
                    <li>Use the name you want shown on the review.</li>
                    <li>Select the car you rented from the list.</li>
                    <li>Rental days must be at least 7.</li>
                    <li>Your rating and comment will appear on the website&apos;s review section.</li>
                  </ul>
                </div>
              </aside>
            </div>
            </>
          )}
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .cr-review-grid > * { min-width: 0; }
        @media (max-width: 980px) {
          .cr-review-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 680px) {
          .cr-review-fields { grid-template-columns: 1fr !important; }
          .cr-review-fields > * { grid-column: auto !important; }
        }
      ` }} />
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: 8,
  fontWeight: 700,
  fontSize: ".875rem",
  color: "var(--cr-on-light)",
};

const reqStyle: React.CSSProperties = {
  color: "var(--cr-red)",
};

const hintStyle: React.CSSProperties = {
  marginTop: 8,
  fontSize: ".8125rem",
  color: "var(--cr-muted-light)",
  lineHeight: 1.5,
};

const fieldStyle: React.CSSProperties = {
  background: "#fff",
  color: "var(--cr-on-light)",
  borderColor: "#D8D2CF",
};
