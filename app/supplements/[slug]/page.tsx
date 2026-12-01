import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupplement, SNAPSHOT_DATE } from "@/lib/data";
import { MEDICAL_DISCLAIMER } from "@/lib/rules";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSupplement(slug);
  if (!s) notFound();
  return { title: s.name, description: s.summary };
}

export default async function SupplementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSupplement(slug);
  if (!s) notFound();

  return (
    <article style={{ display: "grid", gap: 16 }} aria-labelledby="name">
      <header>
        <p style={{ margin: 0, color: "var(--muted)", fontSize: 13 }}>
          <Link href="/supplements">Supplements</Link> / {s.category}
        </p>
        <h1
          id="name"
          style={{ fontFamily: "var(--font-serif)", margin: "6px 0", fontSize: "clamp(24px,4vw,36px)" }}
        >
          {s.name}
        </h1>
        <p style={{ margin: 0, color: "var(--ink-soft)" }}>{s.summary}</p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
          <span className="badge">Evidence grade {s.evidenceGrade}</span>
          <span className="badge">{s.category}</span>
          {s.priority && <span className="badge">Named priority</span>}
          {s.safetyFlags.map((f) => (
            <span key={f} className="badge badge-warn">
              {f.replace(/_/g, " ")}
            </span>
          ))}
        </div>
      </header>

      <p className="disclaimer" role="note">
        {MEDICAL_DISCLAIMER}
      </p>

      <section className="card" aria-labelledby="evidence">
        <h2 id="evidence" style={{ marginTop: 0, fontFamily: "var(--font-serif)" }}>
          Evidence
        </h2>
        <p style={{ color: "var(--ink-soft)" }}>{s.evidenceNote}</p>
        <p style={{ color: "var(--ink-soft)" }}>
          <strong>Mechanism:</strong> {s.mechanism}
        </p>
        <p style={{ color: "var(--muted)", fontSize: 13 }}>
          Grade {s.evidenceGrade}. Reviewed {s.lastReviewed}. Snapshot {SNAPSHOT_DATE}. Honest summary, not an
          endorsement.
        </p>
      </section>

      <section className="card" aria-labelledby="dose">
        <h2 id="dose" style={{ marginTop: 0, fontFamily: "var(--font-serif)" }}>
          Dose and timing
        </h2>
        <p>
          <strong>Typical range:</strong> {s.dose.low}-{s.dose.high} {s.dose.unit}
          {s.dose.upperLimit != null ? `. Upper intake limit ${s.dose.upperLimit} ${s.dose.unit}` : ""}
        </p>
        <p style={{ color: "var(--ink-soft)" }}>
          <strong>Timing:</strong> {s.timing}
        </p>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <caption style={{ textAlign: "left", color: "var(--muted)", paddingBottom: 6 }}>
            Forms. Elemental fraction is real when known; indicative when not verified.
          </caption>
          <thead>
            <tr>
              <th style={th}>Form</th>
              <th style={th}>Elemental fraction</th>
              <th style={th}>Active mg/unit</th>
              <th style={th}>Timing</th>
            </tr>
          </thead>
          <tbody>
            {s.forms.map((f, i) => (
              <tr key={i}>
                <td style={td}>{f.name}</td>
                <td style={td}>
                  {f.elementalFraction}
                  {f.indicative ? " (indicative)" : ""}
                </td>
                <td style={td}>{f.elementalMgPerUnit == null ? "not verified" : f.elementalMgPerUnit}</td>
                <td style={td}>{f.timing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card" aria-labelledby="safety">
        <h2 id="safety" style={{ marginTop: 0, fontFamily: "var(--font-serif)" }}>
          Safety
        </h2>
        {s.cautions.length ? (
          <ul>
            {s.cautions.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        ) : (
          <p style={{ color: "var(--muted)" }}>
            No specific cautions listed in source. Individual risk varies.
          </p>
        )}
        {s.interactions.length > 0 && (
          <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>
            <strong>Possible interactions:</strong>{" "}
            {s.interactions.map((x, i) => (
              <span key={x}>
                {i ? ", " : ""}
                <Link href={`/supplements/${x}`}>{x}</Link>
              </span>
            ))}
          </p>
        )}
      </section>

      {s.goals.length > 0 && (
        <section className="card" aria-labelledby="goals">
          <h2 id="goals" style={{ marginTop: 0, fontFamily: "var(--font-serif)" }}>
            Uses noted in source
          </h2>
          <p style={{ color: "var(--ink-soft)" }}>{s.goals.join(", ")}</p>
        </section>
      )}

      <section className="card" aria-labelledby="sources">
        <h2 id="sources" style={{ marginTop: 0, fontFamily: "var(--font-serif)" }}>
          Sources
        </h2>
        <ul>
          {s.citations.map((c, i) => (
            <li key={i}>
              <a href={c.url} target="_blank" rel="noopener noreferrer">
                {c.label}
              </a>{" "}
              <span className="badge">{c.kind}</span>
            </li>
          ))}
        </ul>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          Provenance:{" "}
          <a href={s.provenance} target="_blank" rel="noopener noreferrer">
            {s.sourceName}
          </a>
        </p>
      </section>

      {s.aliases.length > 0 && (
        <section aria-label="Aliases" style={{ color: "var(--muted)", fontSize: 13 }}>
          Also known as: {s.aliases.join(", ")}
        </section>
      )}
    </article>
  );
}

const th: React.CSSProperties = { textAlign: "left", borderBottom: "1px solid var(--line)", padding: 6 };
const td: React.CSSProperties = { borderBottom: "1px solid var(--line)", padding: 6, verticalAlign: "top" };
