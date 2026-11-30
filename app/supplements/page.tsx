import { CATEGORIES, listSupplements } from "@/lib/data";
import { SupplementBrowser } from "@/app/components/supplement-browser";

export const dynamic = "force-dynamic";

export const metadata = { title: "Supplements" };

export default function SupplementsPage() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <h1 style={{ fontFamily: "var(--font-serif)", margin: 0 }}>Holistic healthcare supplements</h1>
      <p style={{ margin: 0, color: "var(--ink-soft)" }}>
        {listSupplements().length} evidence-graded supplements. Research-grade summaries, honest evidence, sourcing, safety.
        Educational only, not medical advice. Nothing is sold.
      </p>
      <SupplementBrowser items={listSupplements()} categories={CATEGORIES} />
    </div>
  );
}
