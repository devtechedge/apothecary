"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { searchSupplements } from "@/lib/search";
import type { Supplement } from "@/lib/types";

const GRADES = ["A", "B", "C", "D", "unrated"];

export function SupplementBrowser({ items, categories }: { items: Supplement[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [evidenceGrade, setEvidenceGrade] = useState("");
  const [sort, setSort] = useState<"name" | "evidence" | "category">("name");

  const results = useMemo(
    () =>
      searchSupplements(items, {
        query,
        categorySlug: categorySlug || undefined,
        evidenceGrade: evidenceGrade || undefined,
        sort,
      }),
    [items, query, categorySlug, evidenceGrade, sort],
  );

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div className="card" style={{ display: "grid", gap: 10 }} role="search">
        <label htmlFor="q" style={{ fontWeight: 600 }}>
          Search supplements
        </label>
        <input
          id="q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. zinc picolinate, collagen, NAC"
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid var(--line)",
            background: "var(--bg)",
            color: "var(--ink)",
            font: "inherit",
            minHeight: 44,
          }}
          aria-describedby="result-count"
          data-testid="supplement-search"
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <label>
            <span className="sr-only">Category</span>
            <select
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              style={sel}
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Evidence grade</span>
            <select
              value={evidenceGrade}
              onChange={(e) => setEvidenceGrade(e.target.value)}
              style={sel}
              aria-label="Filter by evidence grade"
            >
              <option value="">Any evidence</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  Grade {g}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              style={sel}
              aria-label="Sort results"
            >
              <option value="name">Sort: name</option>
              <option value="evidence">Sort: evidence</option>
              <option value="category">Sort: category</option>
            </select>
          </label>
        </div>
        <p id="result-count" aria-live="polite" style={{ margin: 0, color: "var(--muted)", fontSize: 13 }}>
          {results.length} of {items.length} supplements. Filters preserve your query.
        </p>
      </div>

      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "grid",
          gap: 10,
          gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
        }}
      >
        {results.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/supplements/${s.slug}`}
              className="card"
              style={{ display: "block", textDecoration: "none", color: "inherit", height: "100%" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <strong style={{ fontFamily: "var(--font-serif)" }}>{s.name}</strong>
                <span className="badge">{s.evidenceGrade}</span>
              </div>
              <p style={{ margin: "4px 0", color: "var(--muted)", fontSize: 12 }}>{s.category}</p>
              <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: 14 }}>{s.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="card">No matches. Try a different term or clear filters.</p>}
    </div>
  );
}

const sel: React.CSSProperties = {
  padding: 8,
  borderRadius: 8,
  border: "1px solid var(--line)",
  background: "var(--bg)",
  color: "var(--ink)",
  font: "inherit",
  minHeight: 44,
};
