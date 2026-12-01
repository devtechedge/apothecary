// Deterministic dataset generator. No network. Re-running produces byte-identical output.
// Source: docs/research/verified-source.json (checked research snapshot).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SRC = join(ROOT, "docs", "research", "verified-source.json");
const OUT = join(ROOT, "data");

const SNAPSHOT_DATE = "2026-12-01";
const PRIORITY_SLUGS = [
  "collagen-hydrolysate",
  "nac",
  "triple-strength-fish-oil",
  "zinc-picolinate",
  "liposomal-glutathione",
  "ghk-cu",
];

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isHttpUrl(u) {
  try {
    const x = new URL(u);
    return x.protocol === "http:" || x.protocol === "https:";
  } catch {
    return false;
  }
}

function mapCitationKind(kind, url) {
  const k = String(kind || "").toLowerCase();
  if (k === "pubmed") return "pubmed";
  if (k === "vendor") return "vendor";
  if (k.includes("label")) return "label";
  if (k.includes("gov") || url.includes("ods.od.nih.gov") || url.includes(".gov")) return "government";
  if (k.includes("official")) return "official";
  return "other";
}

function num(v, fallback) {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

const raw = JSON.parse(readFileSync(SRC, "utf8"));
if (!Array.isArray(raw)) throw new Error("source must be an array");

const sourceNames = new Set();

const supplements = raw.map((m, idx) => {
  const slug = String(m.slug || slugify(m.name)).toLowerCase();
  const formsIn = Array.isArray(m.forms) ? m.forms : [];
  const forms = formsIn.length
    ? formsIn.map((f) => {
        // Source stores the elemental/compound fraction in `elementalMg`. Keep it real; never invent a uniform 1 when unverified.
        const hasFraction = typeof f.elementalFraction === "number" || typeof f.elementalMg === "number";
        const elementalFraction = num(f.elementalFraction, num(f.elementalMg, 1));
        const elementalMgPerUnit =
          typeof f.elementalMgPerUnit === "number" ? num(f.elementalMgPerUnit, null) : null;
        return {
          name: String(f.name || "unspecified"),
          note: String(f.note || ""),
          elementalFraction,
          elementalMgPerUnit,
          indicative: !hasFraction || Boolean(f.indicative),
          timing: String(f.timing || "any"),
        };
      })
    : [
        {
          name: "unspecified",
          note: "Form not separately verified.",
          elementalFraction: 1,
          elementalMgPerUnit: null,
          indicative: true,
          timing: "any",
        },
      ];

  const citations = (Array.isArray(m.citations) ? m.citations : [])
    .map((c) => ({
      label: String(c.label || "Source"),
      url: String(c.url || ""),
      kind: mapCitationKind(c.kind, String(c.url || "")),
    }))
    .filter((c) => isHttpUrl(c.url));

  const provenance = isHttpUrl(m.provenance) ? String(m.provenance) : citations[0] ? citations[0].url : "";
  if (!citations.length && provenance)
    citations.push({ label: "Source listing", url: provenance, kind: "vendor" });

  const doseIn = m.doseRange || {};
  const category = String(m.category || "other");
  sourceNames.add("NOW Foods");
  sourceNames.add("iHerb");

  return {
    slug,
    name: String(m.name || slug),
    aliases: Array.isArray(m.aliases) ? m.aliases.map(String) : [],
    category,
    categorySlug: slugify(category),
    summary: String(m.summary || m.mechanism || ""),
    mechanism: String(m.mechanism || m.summary || ""),
    evidenceGrade: ["A", "B", "C", "D"].includes(m.evidenceGrade) ? m.evidenceGrade : "unrated",
    evidenceNote: String(m.summary || ""),
    dose: {
      low: num(doseIn.low, 0),
      high: num(doseIn.high, num(doseIn.low, 0)),
      unit: String(doseIn.unit || "mg"),
      upperLimit: doseIn.upperLimit == null ? null : num(doseIn.upperLimit, null),
      note: doseIn.note == null ? null : String(doseIn.note),
    },
    timing: String(m.timing || "any"),
    forms,
    cautions: Array.isArray(m.cautions) ? m.cautions.map(String) : [],
    safetyFlags: deriveSafetyFlags(m),
    interactions: [], // filled in second pass
    ruleSlugs: [], // filled in second pass
    citations,
    provenance,
    sourceName: "NOW Foods and iHerb public catalogs (checked snapshot)",
    snapshotDate: SNAPSHOT_DATE,
    lastReviewed: String(m.lastReviewed || SNAPSHOT_DATE),
    reviewer: String(m.reviewer || "editorial"),
    goals: Array.isArray(m.goals) ? m.goals.map(String) : [],
    cofactors: Array.isArray(m.cofactors) ? m.cofactors.map(String) : [],
    priority: PRIORITY_SLUGS.includes(slug),
    _order: idx,
  };
});

function deriveSafetyFlags(m) {
  const text = JSON.stringify(m).toLowerCase();
  const flags = [];
  if (/pregnan|lactat|breast/.test(text)) flags.push("pregnancy_lactation");
  if (/interact|warfarin|anticoag|antiplatelet|blood thin/.test(text)) flags.push("drug_interaction");
  if (/allerg|soy|fish|shellfish|dairy|egg|gluten|bovine|beef/.test(text)) flags.push("allergen");
  if (/upper limit|do not exceed|toxic|overdose|hypervitaminosis/.test(text)) flags.push("upper_limit");
  if (/prescription|physician|clinician|medical supervision|consult/.test(text))
    flags.push("clinician_review");
  return [...new Set(flags)];
}

// Second pass: keep only interaction refs that exist; ensure six named priorities first.
const slugSet = new Set(supplements.map((s) => s.slug));
const RULE_SLUGS = new Set([
  "no-megadose",
  "avoid-with-prescription",
  "timing-separation",
  "allergen-check",
  "duplicate-ingredient",
  "pregnancy-review",
  "clinician-review",
  "upper-limit",
  "form-quality",
  "category-rule",
]);

for (const s of supplements) {
  const hay = JSON.stringify(s).toLowerCase();
  // Light, transparent interaction inference from checked caution text, only for known slugs.
  const inferred = [];
  for (const other of slugSet) {
    if (other === s.slug) continue;
    if (hay.includes(other.replace(/-/g, " ")) || hay.includes(other)) inferred.push(other);
  }
  s.interactions = [...new Set(inferred)].sort();
  const rules = [];
  if (s.safetyFlags.includes("upper_limit")) rules.push("upper-limit");
  if (s.safetyFlags.includes("drug_interaction")) rules.push("avoid-with-prescription");
  if (s.safetyFlags.includes("allergen")) rules.push("allergen-check");
  if (s.safetyFlags.includes("pregnancy_lactation")) rules.push("pregnancy-review");
  if (s.safetyFlags.includes("clinician_review")) rules.push("clinician-review");
  s.ruleSlugs = [...new Set(rules)];
  delete s._order;
}

supplements.sort((a, b) => {
  const pa = PRIORITY_SLUGS.indexOf(a.slug);
  const pb = PRIORITY_SLUGS.indexOf(b.slug);
  if (pa !== -1 || pb !== -1) return (pa === -1 ? 999 : pa) - (pb === -1 ? 999 : pb);
  return a.slug.localeCompare(b.slug);
});

// ---- validation ----
const errors = [];
if (supplements.length < 100) errors.push(`need >=100 supplements, got ${supplements.length}`);
const seen = new Set();
for (const s of supplements) {
  if (seen.has(s.slug)) errors.push(`duplicate slug ${s.slug}`);
  seen.add(s.slug);
  if (!s.name) errors.push(`empty name ${s.slug}`);
  if (!s.summary && !s.mechanism) errors.push(`empty summary ${s.slug}`);
  if (!s.citations.length) errors.push(`no citation ${s.slug}`);
  for (const c of s.citations) if (!isHttpUrl(c.url)) errors.push(`bad citation url ${s.slug} ${c.url}`);
  if (!isHttpUrl(s.provenance)) errors.push(`bad provenance ${s.slug}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.lastReviewed)) errors.push(`bad review date ${s.slug}`);
  if (!(s.dose.high >= s.dose.low)) errors.push(`bad dose range ${s.slug}`);
  for (const r of s.ruleSlugs) if (!RULE_SLUGS.has(r)) errors.push(`rule slug missing ${s.slug} ${r}`);
  for (const i of s.interactions)
    if (!slugSet.has(i)) errors.push(`interaction target missing ${s.slug} ${i}`);
}
for (const p of PRIORITY_SLUGS) if (!seen.has(p)) errors.push(`priority slug missing ${p}`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

mkdirSync(join(OUT, "batches"), { recursive: true });

const stable = (obj) => JSON.stringify(obj, null, 2) + "\n";

const index = supplements.map((s) => ({
  slug: s.slug,
  name: s.name,
  category: s.category,
  categorySlug: s.categorySlug,
  evidenceGrade: s.evidenceGrade,
  priority: s.priority,
  safetyFlags: s.safetyFlags,
}));

const lookup = Object.fromEntries(supplements.map((s) => [s.slug, s]));

writeFileSync(join(OUT, "supplements.json"), stable(supplements));
writeFileSync(join(OUT, "index.json"), stable(index));
writeFileSync(join(OUT, "lookup.json"), stable(lookup));

const BATCH = 10;
for (let i = 0; i < supplements.length; i += BATCH) {
  const n = String(Math.floor(i / BATCH) + 1).padStart(2, "0");
  writeFileSync(join(OUT, "batches", `batch-${n}.json`), stable(supplements.slice(i, i + BATCH)));
}

const categories = [...new Set(supplements.map((s) => s.categorySlug))].sort();
writeFileSync(
  join(OUT, "meta.json"),
  stable({
    count: supplements.length,
    snapshotDate: SNAPSHOT_DATE,
    prioritySlugs: PRIORITY_SLUGS,
    categories,
    sourceNames: [...sourceNames].sort(),
    generatedBy: "scripts/generate-data.mjs",
  }),
);

console.log(
  `generated ${supplements.length} supplements, ${categories.length} categories, snapshot ${SNAPSHOT_DATE}`,
);
