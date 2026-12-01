import type { ProtocolItem, ProtocolSlot, Schedule, ScheduleEntry, Supplement } from "./types";

const SLOT_ORDER: ProtocolSlot[] = [
  "empty_stomach",
  "morning",
  "with_meal",
  "midday",
  "evening",
  "as_needed",
];

const SLOT_TIME: Record<ProtocolSlot, string> = {
  empty_stomach: "07:00",
  morning: "08:00",
  with_meal: "12:30",
  midday: "13:00",
  evening: "20:00",
  as_needed: "as needed",
};

function slotFor(s: Supplement, item: ProtocolItem): { slot: ProtocolSlot; withFood: boolean; note: string } {
  if (item.slot) {
    const withFood = item.slot === "with_meal" || item.slot === "midday" || /food|meal/i.test(item.note);
    return { slot: item.slot, withFood, note: item.note };
  }
  const t = s.timing.toLowerCase();
  if (t.includes("empty")) return { slot: "empty_stomach", withFood: false, note: s.timing };
  if (t.includes("evening") || t.includes("night") || t.includes("bed"))
    return { slot: "evening", withFood: true, note: s.timing };
  if (t.includes("with") || t.includes("food") || t.includes("meal"))
    return { slot: "with_meal", withFood: true, note: s.timing };
  return { slot: "morning", withFood: false, note: s.timing };
}

// Deterministic timing schedule. No medical claims.
export function buildSchedule(
  supplements: Supplement[],
  items: ProtocolItem[],
  snapshotDate: string,
): Schedule {
  const bySlug = new Map<string, Supplement>(supplements.map((s) => [s.slug, s]));
  const entries: ScheduleEntry[] = [];
  for (const it of items) {
    const s = bySlug.get(it.slug);
    if (!s) continue;
    const { slot, withFood, note } = slotFor(s, it);
    entries.push({
      slot,
      time: SLOT_TIME[slot],
      slug: s.slug,
      name: s.name,
      doseAmount: it.doseAmount,
      doseUnit: it.doseUnit,
      form: it.form,
      withFood,
      note,
    });
  }
  entries.sort(
    (a, b) => SLOT_ORDER.indexOf(a.slot) - SLOT_ORDER.indexOf(b.slot) || a.name.localeCompare(b.name),
  );
  return {
    entries,
    snapshotDate,
    disclaimer:
      "Schedule is a planning aid, not medical advice. Timing suggestions come from checked source text and are not a prescription. Confirm with a clinician or pharmacist.",
  };
}
