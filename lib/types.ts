// Strict types for the APOTHECARY dataset. No `any`.

export type EvidenceGrade = "A" | "B" | "C" | "D" | "unrated";

export type CitationKind = "official" | "government" | "pubmed" | "vendor" | "label" | "other";

export interface Citation {
  label: string;
  url: string;
  kind: CitationKind;
}

export interface SupplementForm {
  name: string;
  note: string;
  /** Real elemental/compound fraction relative to the listed unit. Never a uniform 1 when the real fraction is known. */
  elementalFraction: number;
  /** Elemental or active weight per listed unit in mg, or null when not verified. */
  elementalMgPerUnit: number | null;
  /** Indicative flag when the fraction could not be verified. */
  indicative: boolean;
  timing: string;
}

export interface DoseRange {
  low: number;
  high: number;
  unit: string;
  upperLimit: number | null;
  note: string | null;
}

export interface Supplement {
  slug: string;
  name: string;
  aliases: string[];
  category: string;
  /** Stable lower-kebab category slug. */
  categorySlug: string;
  summary: string;
  mechanism: string;
  evidenceGrade: EvidenceGrade;
  evidenceNote: string;
  dose: DoseRange;
  timing: string;
  forms: SupplementForm[];
  cautions: string[];
  /** Plain-language safety flags used by the deterministic audit. */
  safetyFlags: string[];
  /** Supplement slugs known to interact. Every entry is checked to exist in the dataset. */
  interactions: string[];
  /** Rule slugs that exist in the rule set, or category rules. */
  ruleSlugs: string[];
  citations: Citation[];
  provenance: string;
  sourceName: string;
  snapshotDate: string;
  lastReviewed: string;
  reviewer: string;
  goals: string[];
  cofactors: string[];
  /** Curated priority entries surfaced first. */
  priority: boolean;
}

export interface Rule {
  slug: string;
  title: string;
  severity: "info" | "caution" | "warning";
  /** Supplement slugs this rule targets, or a category rule when `categoryOnly`. */
  targets: string[];
  categoryOnly: boolean;
  message: string;
  rationale: string;
  /** Disclose when no checked source exists for the ingredient. */
  disclosed: boolean;
}

export type ProtocolSlot = "morning" | "midday" | "evening" | "with_meal" | "empty_stomach" | "as_needed";

export interface ProtocolItem {
  slug: string;
  doseAmount: number;
  doseUnit: string;
  form: string;
  slot: ProtocolSlot;
  note: string;
}

export interface Protocol {
  id: string;
  accountRef: string;
  name: string;
  items: ProtocolItem[];
  createdAt: string;
  updatedAt: string;
}

export interface AdherenceEntry {
  id: string;
  accountRef: string;
  protocolId: string;
  date: string;
  slot: ProtocolSlot;
  slug: string;
  taken: boolean;
  note: string;
}

export interface OutcomeNote {
  id: string;
  accountRef: string;
  protocolId: string;
  date: string;
  feeling: string;
  note: string;
}

export interface AuditFinding {
  ruleSlug: string;
  severity: Rule["severity"];
  slugs: string[];
  message: string;
  rationale: string;
  disclosed: boolean;
}

export interface AuditResult {
  score: number;
  grade: string;
  findings: AuditFinding[];
  reviewedSlugs: string[];
  snapshotDate: string;
  disclaimer: string;
}

export interface ScheduleEntry {
  slot: ProtocolSlot;
  time: string;
  slug: string;
  name: string;
  doseAmount: number;
  doseUnit: string;
  form: string;
  withFood: boolean;
  note: string;
}

export interface Schedule {
  entries: ScheduleEntry[];
  snapshotDate: string;
  disclaimer: string;
}
