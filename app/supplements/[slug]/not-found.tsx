import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card" role="alert">
      <h1 style={{ fontFamily: "var(--font-serif)" }}>Supplement not found</h1>
      <p style={{ color: "var(--ink-soft)" }}>Unknown slug. No checked source. Nothing invented.</p>
      <Link className="btn" href="/supplements">
        Back to supplements
      </Link>
    </div>
  );
}
