import { dailyTotals } from "./dose";
import { MEDICAL_DISCLAIMER, RULES, RULE_BY_SLUG } from "./rules";
import type { AuditFinding, AuditResult, ProtocolItem, Rule, Supplement } from "./types";

function pushFinding(out: AuditFinding[], rule: Rule, slugs: string[], message?: string) {
  out.push({
    ruleSlug: rule.slug,
    severity: rule.severity,
    slugs,
    message: message ?? rule.message,
    rationale: rule.rationale,
    disclosed: rule.disclosed,
  });
}

// Deterministic protocol audit. No network. No invented rules.
export function auditProtocol(
  supplements: Supplement[],
  items: ProtocolItem[],
  snapshotDate: string,
): AuditResult {
  const bySlug = new Map<string, Supplement>(supplements.map((s) => [s.slug, s]));
  const findings: AuditFinding[] = [];
  const reviewedSlugs: string[] = [];

  // duplicate ingredient / slug
  const counts = new Map<string, number>();
  for (const it of items) counts.set(it.slug, (counts.get(it.slug) ?? 0) + 1);
  for (const [slug, n] of counts) {
    if (n > 1) {
      const rule = RULE_BY_SLUG.get("duplicate-ingredient");
      if (rule) pushFinding(findings, rule, [slug], `${rule.message} (${n} entries)`);
    }
  }

  const totals = dailyTotals(supplements, items);

  for (const it of items) {
    const s = bySlug.get(it.slug);
    if (!s) {
      // unknown slug disclosed; never invent
      const rule = RULE_BY_SLUG.get("category-rule");
      if (rule)
        pushFinding(
          findings,
          rule,
          [it.slug],
          `Unknown supplement slug "${it.slug}"; no checked source. Category-level rule applied.`,
        );
      continue;
    }
    reviewedSlugs.push(s.slug);

    // rule slugs attached to supplement
    for (const ruleSlug of s.ruleSlugs) {
      const rule = RULE_BY_SLUG.get(ruleSlug);
      if (rule) pushFinding(findings, rule, [s.slug]);
    }

    // upper limit from totals
    const t = totals.find((x) => x.slug === s.slug);
    if (s.dose.upperLimit != null && t && t.totalEffective != null) {
      const over =
        totals.filter((x) => x.slug === s.slug).reduce((sum, x) => sum + (x.totalEffective ?? 0), 0) >
        s.dose.upperLimit;
      if (over) {
        const rule = RULE_BY_SLUG.get("upper-limit");
        if (rule) pushFinding(findings, rule, [s.slug]);
      }
    }
    // above typical range
    if (t && t.totalEffective != null && t.totalEffective > s.dose.high) {
      const rule = RULE_BY_SLUG.get("no-megadose");
      if (rule) pushFinding(findings, rule, [s.slug]);
    }
  }

  // interaction pairs among selected slugs
  const selected = new Set(reviewedSlugs);
  for (const slug of selected) {
    const s = bySlug.get(slug);
    if (!s) continue;
    for (const other of s.interactions) {
      if (selected.has(other)) {
        const rule = RULE_BY_SLUG.get("timing-separation");
        if (rule)
          pushFinding(
            findings,
            rule,
            [slug, other].sort(),
            `${s.name} and ${bySlug.get(other)?.name ?? other} interact; consider timing separation.`,
          );
      }
    }
  }

  // de-duplicate identical findings
  const seen = new Set<string>();
  const uniq = findings.filter((f) => {
    const key = `${f.ruleSlug}|${f.slugs.join(",")}|${f.message}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const severityWeight = { info: 0, caution: 4, warning: 10 } as const;
  const penalty = uniq.reduce((sum, f) => sum + severityWeight[f.severity], 0);
  const score = Math.max(0, Math.min(100, 100 - penalty));
  const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";

  return {
    score,
    grade,
    findings: uniq.sort(
      (a, b) =>
        severityWeight[b.severity] - severityWeight[a.severity] || a.ruleSlug.localeCompare(b.ruleSlug),
    ),
    reviewedSlugs: [...new Set(reviewedSlugs)].sort(),
    snapshotDate,
    disclaimer: MEDICAL_DISCLAIMER,
  };
}

export { RULES };
