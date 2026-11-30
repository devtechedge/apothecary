import type { ProtocolItem, Supplement, SupplementForm } from "./types";

export interface DoseCalcInput {
  supplement: Supplement;
  amount: number;
  unit: string;
  formName?: string;
}

export interface DoseCalcResult {
  amount: number;
  unit: string;
  form: string;
  elementalFraction: number;
  elementalMgPerUnit: number | null;
  /** Elemental/active amount implied by `amount`, or null when not verifiable. */
  effectiveAmount: number | null;
  effectiveUnit: string;
  indicative: boolean;
  upperLimit: number | null;
  exceedsUpperLimit: boolean;
  aboveTypicalRange: boolean;
  note: string;
}

function pickForm(s: Supplement, formName?: string): SupplementForm {
  if (formName) {
    const f = s.forms.find((x) => x.name.toLowerCase() === formName.toLowerCase());
    if (f) return f;
  }
  return (
    s.forms[0] ?? {
      name: "unspecified",
      note: "",
      elementalFraction: 1,
      elementalMgPerUnit: null,
      indicative: true,
      timing: "any",
    }
  );
}

// Convert a listed amount into implied elemental/active amount using REAL fractions only.
export function calcDose(input: DoseCalcInput): DoseCalcResult {
  const { supplement: s, amount, unit } = input;
  const form = pickForm(s, input.formName);
  const amt = Number.isFinite(amount) ? amount : 0;
  const sameUnit = form.elementalMgPerUnit != null || unit.toLowerCase() === s.dose.unit.toLowerCase();

  let effectiveAmount: number | null = null;
  let effectiveUnit = s.dose.unit;

  if (form.elementalMgPerUnit != null && unit.toLowerCase() !== "mg") {
    // per-unit mg of active weight times count
    effectiveAmount = amt * form.elementalMgPerUnit;
    effectiveUnit = "mg";
  } else if (unit.toLowerCase() === s.dose.unit.toLowerCase()) {
    effectiveAmount = amt * form.elementalFraction;
    effectiveUnit = s.dose.unit;
  } else if (unit.toLowerCase() === "mg" && s.dose.unit.toLowerCase() === "mg") {
    effectiveAmount = amt * form.elementalFraction;
    effectiveUnit = "mg";
  } else {
    effectiveAmount = null; // honest: cannot convert across units without a verified factor
  }

  const upperLimit = s.dose.upperLimit;
  const exceedsUpperLimit =
    upperLimit != null &&
    effectiveUnit === s.dose.unit &&
    effectiveAmount != null &&
    effectiveAmount > upperLimit;
  const aboveTypicalRange =
    effectiveUnit === s.dose.unit && effectiveAmount != null && effectiveAmount > s.dose.high;

  return {
    amount: amt,
    unit,
    form: form.name,
    elementalFraction: form.elementalFraction,
    elementalMgPerUnit: form.elementalMgPerUnit,
    effectiveAmount,
    effectiveUnit,
    indicative: form.indicative || !sameUnit,
    upperLimit,
    exceedsUpperLimit,
    aboveTypicalRange,
    note: form.note,
  };
}

export interface DailyTotal {
  slug: string;
  unit: string;
  totalEffective: number | null;
  parts: { amount: number; form: string; effective: number | null }[];
}

export function dailyTotals(supplements: Supplement[], items: ProtocolItem[]): DailyTotal[] {
  const bySlug = new Map<string, Supplement>(supplements.map((s) => [s.slug, s]));
  const acc = new Map<string, DailyTotal>();
  for (const it of items) {
    const s = bySlug.get(it.slug);
    if (!s) continue;
    const calc = calcDose({ supplement: s, amount: it.doseAmount, unit: it.doseUnit, formName: it.form });
    const key = `${it.slug}::${calc.effectiveUnit}`;
    const cur = acc.get(key) ?? { slug: it.slug, unit: calc.effectiveUnit, totalEffective: 0, parts: [] };
    cur.parts.push({ amount: it.doseAmount, form: it.form, effective: calc.effectiveAmount });
    if (calc.effectiveAmount == null) cur.totalEffective = null;
    else if (cur.totalEffective != null) cur.totalEffective += calc.effectiveAmount;
    acc.set(key, cur);
  }
  return [...acc.values()].sort((a, b) => a.slug.localeCompare(b.slug));
}
