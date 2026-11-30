"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="card" role="alert">
      <h1 style={{ fontFamily: "var(--font-serif)" }}>Something went wrong</h1>
      <p style={{ color: "var(--ink-soft)" }}>No data was invented. Try again.</p>
      <button className="btn" onClick={reset}>
        Retry
      </button>
    </div>
  );
}
