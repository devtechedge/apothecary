"use client";

import { useState } from "react";
import type { Supplement } from "@/lib/types";

const MAX = 4;

export default function ComparePage() {
  const [slugs, setSlugs] = useState<string>("collagen-hydrolysate,zinc-picolinate");
  const [results, setResults] = useState<Supplement[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setError(null);
    const list = slugs
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, MAX);
    try {
      const res = await fetch(`/api/compare?slugs=${encodeURIComponent(list.join(","))}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "error");
        setResults([]);
        return;
      }
      setResults(data.results);
    } catch {
      setError("network error");
    }
  }

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <h1 style={{ fontFamily: "var(--font-serif)", margin: 0 }}>Compare up to {MAX} supplements</h1>
      <p style={{ margin: 0, color: "var(--ink-soft)" }}>
        Side by side evidence, dose, form, safety. Educational only, not medical advice. Nothing is sold.
      </p>
      <div className="card" style={{ display: "grid", gap: 10 }}>
        <label htmlFor="slugs" style={{ fontWeight: 600 }}>
          Comma separated slugs
        </label>
        <input
          id="slugs"
          value={slugs}
          onChange={(e) => setSlugs(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid var(--line)",
            background: "var(--bg)",
            color: "var(--ink)",
            font: "inherit",
            minHeight: 44,
          }}
        />
        <div>
          <button className="btn btn-primary" onClick={run}>
            Compare
          </button>
        </div>
        {error && (
          <p role="alert" className="badge badge-warn">
            {error}
          </p>
        )}
      </div>

      {results.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 480 }}>
            <thead>
              <tr>
                {["", ...results.map((r) => r.name)].map((h, i) => (
                  <th key={i} style={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label="Evidence" cells={results.map((r) => `Grade ${r.evidenceGrade}`)} />
              <Row label="Category" cells={results.map((r) => r.category)} />
              <Row
                label="Typical dose"
                cells={results.map((r) => `${r.dose.low}-${r.dose.high} ${r.dose.unit}`)}
              />
              <Row
                label="Upper limit"
                cells={results.map((r) =>
                  r.dose.upperLimit == null ? "n/a" : `${r.dose.upperLimit} ${r.dose.unit}`,
                )}
              />
              <Row label="Timing" cells={results.map((r) => r.timing)} />
              <Row label="Forms" cells={results.map((r) => r.forms.map((f) => f.name).join(", "))} />
              <Row label="Summary" cells={results.map((r) => r.summary)} />
              <Row
                label="Safety flags"
                cells={results.map((r) => (r.safetyFlags.length ? r.safetyFlags.join(", ") : "none listed"))}
              />
              <Row
                label="Cautions"
                cells={results.map((r) => (r.cautions.length ? r.cautions.join("; ") : "none listed"))}
              />
              <Row label="Reviewed" cells={results.map((r) => r.lastReviewed)} />
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Row({ label, cells }: { label: string; cells: string[] }) {
  return (
    <tr>
      <th style={{ ...td, fontWeight: 600 }} scope="row">
        {label}
      </th>
      {cells.map((c, i) => (
        <td key={i} style={td}>
          {c}
        </td>
      ))}
    </tr>
  );
}

const th: React.CSSProperties = { textAlign: "left", borderBottom: "1px solid var(--line)", padding: 8 };
const td: React.CSSProperties = { borderBottom: "1px solid var(--line)", padding: 8, verticalAlign: "top" };
