# Accessibility

Target: WCAG 2.2 AA. Verified with axe where available and manual keyboard review.

- Semantic HTML, one h1 per page, headings in order.
- Skip to content link. Focus visible. Logical tab order. No keyboard trap.
- Labels for all inputs. `aria-live` for filter counts. `role=alert` for errors. `sr-only` text.
- Color contrast in day and night verified. Not color-only status. Badges paired with text.
- `color-scheme` set. `prefers-reduced-motion` respected. No autoplay. No motion-only meaning.
- 320px reflow, no horizontal overflow. Long text wraps. Tables scroll in a pane with minmax safety.
- `aria-label` includes visible text for icon buttons. Theme toggle sun/moon + text.
- Print stylesheet. Links underlined in print.
- Page titles and meta. Lang. Canonical.
