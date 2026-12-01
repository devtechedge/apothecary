import type { Rule } from "./types";

// Deterministic rule set. Every rule slug here is the only set added to supplements;
// rules that target an ingredient with no checked source are disclosed category rules.
export const RULES: Rule[] = [
  {
    slug: "upper-limit",
    title: "Respect upper intake limit",
    severity: "warning",
    targets: [],
    categoryOnly: false,
    message: "Daily amount should not exceed the listed upper intake limit without clinician guidance.",
    rationale: "Many nutrients have a tolerable upper intake level; chronic overuse can be harmful.",
    disclosed: false,
  },
  {
    slug: "avoid-with-prescription",
    title: "Check prescription interactions",
    severity: "warning",
    targets: [],
    categoryOnly: false,
    message: "This item can interact with prescription medicines; review with a clinician or pharmacist.",
    rationale: "Caution text in the checked source flags drug interactions or anticoagulant effects.",
    disclosed: false,
  },
  {
    slug: "allergen-check",
    title: "Check allergens",
    severity: "caution",
    targets: [],
    categoryOnly: false,
    message:
      "Source lists an allergen consideration (for example soy, fish, shellfish, dairy, egg, gluten, or bovine).",
    rationale: "Allergies are individual; verify the label.",
    disclosed: false,
  },
  {
    slug: "pregnancy-review",
    title: "Review in pregnancy or lactation",
    severity: "warning",
    targets: [],
    categoryOnly: false,
    message: "Pregnancy, lactation, or pediatric use needs clinician review before use.",
    rationale: "Safety in pregnancy, lactation, or children is not established for every form or dose.",
    disclosed: false,
  },
  {
    slug: "clinician-review",
    title: "Clinician review recommended",
    severity: "caution",
    targets: [],
    categoryOnly: false,
    message: "Source suggests clinician review before use.",
    rationale: "Conditions or medicines may change the risk-benefit balance.",
    disclosed: false,
  },
  {
    slug: "duplicate-ingredient",
    title: "Duplicate ingredient",
    severity: "caution",
    targets: [],
    categoryOnly: true,
    message:
      "Two items in the protocol contain the same active ingredient or slug; combined dose may exceed intent.",
    rationale: "Duplicate slugs or aliases can silently double a nutrient.",
    disclosed: true,
  },
  {
    slug: "timing-separation",
    title: "Separate timing",
    severity: "info",
    targets: [],
    categoryOnly: true,
    message:
      "Some items absorb better when separated in time (for example minerals, antibiotics, or thyroid medicine).",
    rationale: "Timing separation reduces competition for absorption.",
    disclosed: true,
  },
  {
    slug: "no-megadose",
    title: "Avoid megadosing",
    severity: "warning",
    targets: [],
    categoryOnly: true,
    message: "Dose is above the typical range or upper limit; more is not safer.",
    rationale: "Hormetic evidence does not justify unbounded megadosing.",
    disclosed: true,
  },
  {
    slug: "form-quality",
    title: "Form and quality matter",
    severity: "info",
    targets: [],
    categoryOnly: true,
    message: "Different forms have different elemental weight and absorption; verify the label.",
    rationale: "Elemental or active weight differs across forms.",
    disclosed: true,
  },
  {
    slug: "category-rule",
    title: "Category-level rule",
    severity: "info",
    targets: [],
    categoryOnly: true,
    message: "No checked source for this specific ingredient; applying a category-level rule.",
    rationale: "Disclosed when an ingredient has no checked source.",
    disclosed: true,
  },
];

export const RULE_BY_SLUG = new Map(RULES.map((r) => [r.slug, r]));
export const RULE_SLUGS = new Set(RULES.map((r) => r.slug));

export const MEDICAL_DISCLAIMER =
  "Educational and research information only. Not medical advice, diagnosis, or treatment. Consult a qualified clinician before starting, stopping, or changing any supplement, especially with medicines, conditions, pregnancy, lactation, or allergies. This site sells nothing.";
