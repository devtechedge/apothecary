import supplementsJson from "../data/supplements.json";
import indexJson from "../data/index.json";
import metaJson from "../data/meta.json";
import type { Supplement } from "./types";

const SUPPLEMENTS = supplementsJson as Supplement[];
const BY_SLUG = new Map(SUPPLEMENTS.map((s) => [s.slug, s]));

export const SNAPSHOT_DATE = metaJson.snapshotDate;
export const SUPPLEMENT_COUNT = SUPPLEMENTS.length;
export const PRIORITY_SLUGS = metaJson.prioritySlugs;
export const CATEGORIES = metaJson.categories;
export const SOURCE_NAMES = metaJson.sourceNames;

export function listSupplements(): Supplement[] {
  return SUPPLEMENTS;
}

export function listIndex() {
  return indexJson;
}

export function getSupplement(slug: string): Supplement | undefined {
  return BY_SLUG.get(slug.toLowerCase());
}

export function hasSlug(slug: string): boolean {
  return BY_SLUG.has(slug.toLowerCase());
}

export function prioritySupplements(): Supplement[] {
  return PRIORITY_SLUGS.map((s) => BY_SLUG.get(s)).filter((s): s is Supplement => Boolean(s));
}

export function byCategory(categorySlug: string): Supplement[] {
  return SUPPLEMENTS.filter((s) => s.categorySlug === categorySlug);
}
