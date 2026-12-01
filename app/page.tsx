import Link from "next/link";
import { prioritySupplements, SUPPLEMENT_COUNT, SNAPSHOT_DATE, CATEGORIES, SOURCE_NAMES } from "@/lib/data";
import { MEDICAL_DISCLAIMER } from "@/lib/rules";

export const dynamic = "force-dynamic";

export default function Home() {
  const priority = prioritySupplements();
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <section
        className="card"
        style={{ padding: 24, background: "var(--accent-soft)", borderColor: "var(--accent)" }}
      >
        <p
          style={{
            margin: 0,
            color: "var(--accent)",
            fontWeight: 600,
            letterSpacing: 0.4,
            textTransform: "uppercase",
            fontSize: 12,
          }}
        >
          Independent research workbench. Sells nothing.
        </p>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px,5vw,44px)",
            margin: "8px 0",
            lineHeight: 1.1,
          }}
        >
          APOTHECARY
        </h1>
        <p style={{ fontSize: 18, margin: "0 0 12px", maxWidth: 760, color: "var(--ink-soft)" }}>
          A holistic healthcare supplements research workbench and personal protocol ledger. Research every
          supplement, grade the evidence honestly, build a daily protocol, audit it deterministically, track
          adherence, and export a private report. Not a storefront, not a clinical formulary printout, not an
          evidence game, not procurement, not a patient record.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link className="btn btn-primary" href="/supplements">
            Browse {SUPPLEMENT_COUNT} supplements
          </Link>
          <Link className="btn" href="/protocol">
            Build a protocol
          </Link>
          <Link className="btn" href="/compare">
            Compare
          </Link>
        </div>
      </section>

      <p className="disclaimer" role="note">
        {MEDICAL_DISCLAIMER}
      </p>

      <section className="card" aria-label="Snapshot facts" style={{ display: "grid", gap: 8 }}>
        <strong>First-screen facts</strong>
        <ul style={{ margin: 0, paddingLeft: 18, color: "var(--ink-soft)" }}>
          <li>Data snapshot date: {SNAPSHOT_DATE}. Nothing is fetched at runtime.</li>
          <li>{SUPPLEMENT_COUNT} distinct holistic healthcare supplements. At least 100.</li>
          <li>
            {CATEGORIES.length} categories. Sources: {SOURCE_NAMES.join(", ")}.
          </li>
          <li>
            Six named priorities first: collagen hydrolysate, NAC, triple strength fish oil, zinc picolinate,
            liposomal glutathione, GHK-Cu.
          </li>
          <li>This site sells nothing. No storefront. No patient record. No procurement.</li>
          <li>
            No medical advice. Evidence grades are honest summaries, not endorsements. Unverified items are
            marked.
          </li>
        </ul>
      </section>

      <section aria-labelledby="priority">
        <h2 id="priority" style={{ fontFamily: "var(--font-serif)", marginBottom: 10 }}>
          Named priorities
        </h2>
        <div
          style={{
            display: "grid",
            gap: 12,
            gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))",
          }}
        >
          {priority.map((s) => (
            <Link
              key={s.slug}
              href={`/supplements/${s.slug}`}
              className="card"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <strong style={{ fontFamily: "var(--font-serif)" }}>{s.name}</strong>
                <span className="badge">Grade {s.evidenceGrade}</span>
              </div>
              <p style={{ margin: "8px 0 0", color: "var(--ink-soft)", fontSize: 14 }}>{s.summary}</p>
              <p style={{ margin: "8px 0 0", color: "var(--muted)", fontSize: 12 }}>
                {s.dose.low}-{s.dose.high} {s.dose.unit} typical. Reviewed {s.lastReviewed}.
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
