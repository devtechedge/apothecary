import type { Protocol } from "./types";

// Export. No external service. Deterministic.

export function protocolToJson(p: Protocol): string {
  return JSON.stringify(p, null, 2);
}

function csvEscape(v: string | number): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function protocolToCsv(p: Protocol): string {
  const header = [
    "protocol",
    "slug",
    "name_unknown",
    "dose_amount",
    "dose_unit",
    "form",
    "slot",
    "note",
  ].join(",");
  const rows = p.items.map((i) =>
    [p.name, i.slug, "", i.doseAmount, i.doseUnit, i.form, i.slot, i.note]
      .map((x) => csvEscape(x as string | number))
      .join(","),
  );
  return [header, ...rows].join("\n") + "\n";
}

export function protocolToMarkdown(
  p: Protocol,
  nameOf: (slug: string) => string,
  disclaimer: string,
): string {
  const lines = [
    `# ${p.name}`,
    ``,
    `Saved protocol. Snapshot data. Not medical advice.`,
    ``,
    `| Supplement | Dose | Form | Slot | Note |`,
    `| --- | --- | --- | --- | --- |`,
    ...p.items.map(
      (i) =>
        `| ${nameOf(i.slug)} | ${i.doseAmount} ${i.doseUnit} | ${i.form} | ${i.slot} | ${i.note.replace(/\|/g, "\\|")} |`,
    ),
    ``,
    `---`,
    ``,
    disclaimer,
    ``,
  ];
  return lines.join("\n");
}
