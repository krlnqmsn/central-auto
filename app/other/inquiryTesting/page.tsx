import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "../../components/InquiryForm";
import { displayFont, bodyFont } from "../../fonts";
import { CSS } from "../../landing/styles";

export const metadata: Metadata = {
  title: "Inquiry form test — Central Auto",
  robots: { index: false, follow: false },
};

export default function InquiryTestingPage() {
  return (
    <div className={`cr-root ${displayFont.variable} ${bodyFont.variable}`} style={{ minHeight: "100vh", background: "var(--cr-cream)" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="cr-sec" style={{ paddingTop: 40, paddingBottom: 64 }}>
        <div className="cr-wrap" style={{ maxWidth: 760 }}>
          <p className="cr-eyebrow">Central Auto · Test page</p>
          <h1 className="cr-h2" style={{ marginTop: 16 }}>
            Inquiry form <span className="cr-mark">test</span>
          </h1>
          <p className="cr-intro" style={{ marginTop: 16 }}>
            Test page for the landing-page inquiry form. Submissions use the same Gupshup endpoint
            as the landing page.
          </p>
          <p className="cr-formnote" style={{ color: "var(--cr-muted-light)", marginTop: 12 }}>
            Gupshup session messages only deliver within 24 hours of the recipient&apos;s last
            message to the business number.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <Link href="/" className="cr-btn cr-btn--ghost">Back to home</Link>
          </div>
          <div className="cr-cpanel" style={{ marginTop: 28, gridTemplateColumns: "1fr" }}>
            <InquiryForm submitTo="/api/gupshup" debug />
          </div>
        </div>
      </main>
    </div>
  );
}
