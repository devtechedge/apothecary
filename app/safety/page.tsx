import { MEDICAL_DISCLAIMER } from "@/lib/rules";

export const metadata = { title: "Safety" };

export default function SafetyPage() {
  return (
    <article style={{ display: "grid", gap: 14 }}>
      <h1 style={{ fontFamily: "var(--font-serif)", margin: 0 }}>Safety</h1>
      <p className="disclaimer" role="note">
        {MEDICAL_DISCLAIMER}
      </p>
      <section className="card">
        <h2 style={{ fontFamily: "var(--font-serif)" }}>Read this first</h2>
        <ul>
          <li>
            This site is educational and research information. It is not medical advice, diagnosis, or
            treatment.
          </li>
          <li>Consult a qualified clinician before starting, stopping, or changing any supplement.</li>
          <li>
            Tell your clinician and pharmacist about all medicines, conditions, allergies, pregnancy,
            lactation, and planned surgery.
          </li>
          <li>This site sells nothing. No product is recommended for purchase.</li>
        </ul>
      </section>
      <section className="card">
        <h2 style={{ fontFamily: "var(--font-serif)" }}>Higher care situations</h2>
        <ul>
          <li>Pregnancy, lactation, pediatric use, and kidney or liver disease need clinician review.</li>
          <li>
            Prescription medicines, blood thinners, antibiotics, thyroid medicine, and immunosuppressants need
            interaction review.
          </li>
          <li>
            Allergies: verify the label. Source may list soy, fish, shellfish, dairy, egg, gluten, or bovine.
          </li>
          <li>Upper intake limits exist for many nutrients. More is not safer.</li>
        </ul>
      </section>
      <section className="card">
        <h2 style={{ fontFamily: "var(--font-serif)" }}>Emergencies</h2>
        <p>
          If someone may be hurting themselves or is in danger, contact emergency services or a crisis line.
          The protocol ledger does not replace care.
        </p>
      </section>
      <section className="card">
        <h2 style={{ fontFamily: "var(--font-serif)" }}>Privacy</h2>
        <p>
          No PHI is collected. Saved protocols and adherence notes are scoped to an anonymous httpOnly account
          reference. No runtime external requests. No secrets in the browser.
        </p>
      </section>
    </article>
  );
}
