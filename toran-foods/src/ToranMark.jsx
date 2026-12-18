/* Toran Foods mark, shared by both designs (src/ and src/v1/).
   A toran is the garland hung over an Indian doorway: a lintel, marigolds
   and a mango leaf. Drawn in currentColor (lintel + leaf) and the accent
   colour (marigolds), so it follows the nav from light to dark sections.
   The brand kit has no Toran Foods logo yet; swap this for one when it comes. */
export default function ToranMark({ className = "" }) {
  return (
    <svg className={"toranmark " + className} viewBox="0 0 56 40" aria-hidden="true" focusable="false">
      <path d="M4 5h48" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M10 5v4M21 5v7M35 5v7M46 5v4" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <g style={{ fill: "var(--c-accent)" }}>
        <circle cx="10" cy="12.5" r="3.6" />
        <circle cx="21" cy="15.5" r="3.6" />
        <circle cx="35" cy="15.5" r="3.6" />
        <circle cx="46" cy="12.5" r="3.6" />
      </g>
      <path d="M28 6c5.2 7 5.4 17.5 0 28.5C22.6 23.5 22.8 13 28 6z" fill="currentColor" />
      <path d="M28 11v19" style={{ stroke: "var(--paper)" }} strokeOpacity=".35" strokeWidth=".8" fill="none" />
    </svg>
  );
}
