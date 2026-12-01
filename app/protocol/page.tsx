"use client";

import { useEffect, useMemo, useState } from "react";
import type { AuditResult, ProtocolItem, Schedule, ScheduleEntry, Supplement } from "@/lib/types";
import { MEDICAL_DISCLAIMER } from "@/lib/rules";

const SLOTS = ["morning", "midday", "evening", "with_meal", "empty_stomach", "as_needed"] as const;

export default function ProtocolPage() {
  const [all, setAll] = useState<Supplement[]>([]);
  const [items, setItems] = useState<ProtocolItem[]>([
    {
      slug: "collagen-hydrolysate",
      doseAmount: 10,
      doseUnit: "g",
      form: "powder",
      slot: "morning",
      note: "",
    },
    { slug: "nac", doseAmount: 600, doseUnit: "mg", form: "capsules", slot: "morning", note: "" },
    {
      slug: "triple-strength-fish-oil",
      doseAmount: 2,
      doseUnit: "g",
      form: "softgels",
      slot: "with_meal",
      note: "",
    },
    {
      slug: "zinc-picolinate",
      doseAmount: 15,
      doseUnit: "mg",
      form: "veg capsules",
      slot: "morning",
      note: "",
    },
  ]);
  const [name, setName] = useState("My holistic protocol");
  const [addSlug, setAddSlug] = useState("");
  const [audit, setAudit] = useState<AuditResult | null>(null);
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/supplements?limit=200")
      .then((r) => r.json())
      .then((d) => setAll(d.results ?? []))
      .catch(() => undefined);
  }, []);

  const names = useMemo(() => new Map(all.map((s) => [s.slug, s.name])), [all]);

  function update(i: number, patch: Partial<ProtocolItem>) {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  }
  function remove(i: number) {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }
  function add() {
    const slug = addSlug.trim().toLowerCase();
    if (!slug) return;
    setItems((prev) => [
      ...prev,
      { slug, doseAmount: 1, doseUnit: "mg", form: "unspecified", slot: "morning", note: "" },
    ]);
    setAddSlug("");
  }

  async function runAudit() {
    const res = await fetch("/api/protocol/audit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items }),
    });
    setAudit(await res.json());
  }
  async function runSchedule() {
    const res = await fetch("/api/protocol/schedule", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items }),
    });
    setSchedule(await res.json());
  }
  async function save() {
    const res = await fetch("/api/protocols", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, items }),
    });
    const data = await res.json();
    if (res.ok) {
      setSavedId(data.protocol.id);
      setMsg(`Saved protocol ${data.protocol.id}.`);
    } else setMsg(data.error ?? "save failed");
  }

  return (
    <div style={{ display: "grid", gap: 16 }} className="protocol">
      <h1 style={{ fontFamily: "var(--font-serif)", margin: 0 }}>Personal protocol ledger</h1>
      <p className="disclaimer" role="note">
        {MEDICAL_DISCLAIMER}
      </p>

      <section className="card" style={{ display: "grid", gap: 10 }}>
        <label htmlFor="pname" style={{ fontWeight: 600 }}>
          Protocol name
        </label>
        <input id="pname" value={name} onChange={(e) => setName(e.target.value)} style={inp} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="btn btn-primary" data-testid="audit-protocol" onClick={runAudit}>
            Audit protocol
          </button>
          <button className="btn" onClick={runSchedule}>
            Build schedule
          </button>
          <button className="btn" onClick={save}>
            Save
          </button>
          <button className="btn" onClick={() => window.print()}>
            Print report
          </button>
          {savedId && (
            <a className="btn" href={`/api/export?id=${savedId}&format=json`}>
              Export JSON
            </a>
          )}
          {savedId && (
            <a className="btn" href={`/api/export?id=${savedId}&format=csv`}>
              Export CSV
            </a>
          )}
          {savedId && (
            <a className="btn" href={`/api/export?id=${savedId}&format=markdown`}>
              Export Markdown
            </a>
          )}
        </div>
        {msg && (
          <p role="status" style={{ margin: 0, color: "var(--ink-soft)", fontSize: 13 }}>
            {msg}
          </p>
        )}
      </section>

      <section className="card" style={{ display: "grid", gap: 10 }} aria-labelledby="items">
        <h2 id="items" style={{ margin: 0, fontFamily: "var(--font-serif)" }}>
          Items
        </h2>
        {items.map((it, i) => (
          <div
            key={i}
            style={{ display: "grid", gap: 6, borderBottom: "1px solid var(--line)", paddingBottom: 10 }}
          >
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <input
                aria-label="slug"
                value={it.slug}
                onChange={(e) => update(i, { slug: e.target.value })}
                style={{ ...inp, flex: 1, minWidth: 140 }}
                list="slugs"
              />
              <span style={{ color: "var(--muted)", fontSize: 13 }}>{names.get(it.slug) ?? "unknown"}</span>
              <button className="btn" onClick={() => remove(i)} aria-label={`Remove ${it.slug}`}>
                Remove
              </button>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input
                aria-label="amount"
                type="number"
                min={0}
                value={it.doseAmount}
                onChange={(e) => update(i, { doseAmount: Number(e.target.value) })}
                style={{ ...inp, width: 100 }}
              />
              <input
                aria-label="unit"
                value={it.doseUnit}
                onChange={(e) => update(i, { doseUnit: e.target.value })}
                style={{ ...inp, width: 90 }}
              />
              <input
                aria-label="form"
                value={it.form}
                onChange={(e) => update(i, { form: e.target.value })}
                style={{ ...inp, width: 140 }}
                placeholder="form"
              />
              <label>
                <span className="sr-only">slot</span>
                <select
                  value={it.slot}
                  onChange={(e) => update(i, { slot: e.target.value as ProtocolItem["slot"] })}
                  style={inp}
                  aria-label="slot"
                >
                  {SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        ))}
        <datalist id="slugs">
          {all.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </datalist>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            aria-label="add slug"
            value={addSlug}
            onChange={(e) => setAddSlug(e.target.value)}
            placeholder="add slug"
            style={{ ...inp, flex: 1 }}
          />
          <button className="btn" onClick={add}>
            Add
          </button>
        </div>
      </section>

      {audit && (
        <section className="card" aria-labelledby="audit">
          <h2 id="audit" style={{ marginTop: 0, fontFamily: "var(--font-serif)" }}>
            Audit: {audit.score}/100, grade {audit.grade}
          </h2>
          <p style={{ color: "var(--ink-soft)" }}>{audit.disclaimer}</p>
          {audit.findings.length === 0 ? (
            <p>No findings. This is not a clinical safety guarantee.</p>
          ) : (
            <ul>
              {audit.findings.map((f, i) => (
                <li key={i} style={{ marginBottom: 8 }}>
                  <span className="badge badge-warn">{f.severity}</span> <strong>{f.ruleSlug}</strong> [
                  {f.slugs.join(", ")}] {f.message}
                  {f.disclosed && <span className="badge">disclosed</span>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {schedule && (
        <section className="card" aria-labelledby="sched">
          <h2 id="sched" style={{ marginTop: 0, fontFamily: "var(--font-serif)" }}>
            Schedule
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 13 }}>{schedule.disclaimer}</p>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr>
                <th style={th}>Time</th>
                <th style={th}>Slot</th>
                <th style={th}>Supplement</th>
                <th style={th}>Dose</th>
                <th style={th}>With food</th>
              </tr>
            </thead>
            <tbody>
              {schedule.entries.map((e: ScheduleEntry, i) => (
                <tr key={i}>
                  <td style={td}>{e.time}</td>
                  <td style={td}>{e.slot}</td>
                  <td style={td}>{e.name}</td>
                  <td style={td}>
                    {e.doseAmount} {e.doseUnit} {e.form}
                  </td>
                  <td style={td}>{e.withFood ? "yes" : "no"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

const inp: React.CSSProperties = {
  padding: 8,
  borderRadius: 8,
  border: "1px solid var(--line)",
  background: "var(--bg)",
  color: "var(--ink)",
  font: "inherit",
  minHeight: 44,
};
const th: React.CSSProperties = { textAlign: "left", borderBottom: "1px solid var(--line)", padding: 6 };
const td: React.CSSProperties = { borderBottom: "1px solid var(--line)", padding: 6 };
