import Link from "next/link";
import { MEDICAL_DISCLAIMER } from "@/lib/rules";
import { SNAPSHOT_DATE } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer
      className="no-print"
      style={{ borderTop: "1px solid var(--line)", marginTop: "auto", background: "var(--surface)" }}
    >
      <div className="container" style={{ paddingTop: 16, paddingBottom: 24, display: "grid", gap: 12 }}>
        <p className="disclaimer" role="note">
          {MEDICAL_DISCLAIMER}
        </p>
        <p style={{ color: "var(--muted)", fontSize: 13, margin: 0 }}>
          Educational research workbench. Sells nothing. No runtime network calls. Data snapshot{" "}
          {SNAPSHOT_DATE}. <Link href="/methodology">Methodology</Link>. <Link href="/safety">Safety</Link>.{" "}
          <Link href="/api/health">API health</Link>.
        </p>
      </div>
    </footer>
  );
}
