import type { Supplement } from "./types";

export interface SearchFilters {
  query?: string;
  categorySlug?: string;
  evidenceGrade?: string;
  safetyFlag?: string;
  form?: string;
  sort?: "name" | "evidence" | "category";
  limit?: number;
  offset?: number;
}

function norm(s: string): string {
  return s.toLowerCase().trim();
}

function haystack(s: Supplement): string {
  return norm(
    [s.name, s.slug, s.category, s.summary, s.mechanism, ...s.aliases, ...s.goals, ...s.cofactors].join(" "),
  );
}

// Subsequence fuzzy match. Deterministic. No external service.
export function fuzzyScore(query: string, text: string): number {
  const q = norm(query);
  const t = norm(text);
  if (!q) return 1;
  if (t.includes(q)) return 1000 - t.indexOf(q);
  let qi = 0;
  let score = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      score += 1;
      qi += 1;
    }
  }
  return qi === q.length ? score : 0;
}

export function searchSupplements(items: Supplement[], filters: SearchFilters): Supplement[] {
  const q = filters.query ? norm(filters.query) : "";
  let out = items.filter((s) => {
    if (filters.categorySlug && s.categorySlug !== filters.categorySlug) return false;
    if (filters.evidenceGrade && s.evidenceGrade !== filters.evidenceGrade) return false;
    if (filters.safetyFlag && !s.safetyFlags.includes(filters.safetyFlag)) return false;
    if (filters.form && !s.forms.some((f) => norm(f.name).includes(norm(filters.form!)))) return false;
    if (q) {
      const hay = haystack(s);
      if (!(hay.includes(q) || fuzzyScore(q, hay) > 0)) return false;
    }
    return true;
  });

  const sort = filters.sort ?? "name";
  out = out.sort((a, b) => {
    if (q) {
      const d = fuzzyScore(q, haystack(b)) - fuzzyScore(q, haystack(a));
      if (d !== 0) return d;
    }
    if (sort === "evidence")
      return a.evidenceGrade.localeCompare(b.evidenceGrade) || a.name.localeCompare(b.name);
    if (sort === "category")
      return a.categorySlug.localeCompare(b.categorySlug) || a.name.localeCompare(b.name);
    return a.name.localeCompare(b.name);
  });

  const offset = Math.max(0, filters.offset ?? 0);
  const limit = filters.limit == null ? out.length : Math.max(0, Math.min(filters.limit, 200));
  return out.slice(offset, offset + limit);
}

export function compareSupplements(items: Supplement[], slugs: string[]): Supplement[] {
  const set = new Set(slugs.map((s) => s.toLowerCase()));
  return items.filter((s) => set.has(s.slug));
}
