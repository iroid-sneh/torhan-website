/* Client-review switch between the two designs (src/v1 and src/). Each design
   brings its own global CSS, so switching reloads the page rather than swapping
   live. Styled inline so it looks the same on top of either design.
   Remove this file and the switch in main.jsx once the client has chosen. */

export const VERSIONS = ["1", "2"];
export const DEFAULT_VERSION = "2";
const KEY = "toran-design-version";

/** ?v=1 / ?v=2 in the URL wins (and is remembered), then the last choice. */
export function pickVersion() {
  const fromUrl = new URLSearchParams(location.search).get("v");
  if (VERSIONS.includes(fromUrl)) {
    try { localStorage.setItem(KEY, fromUrl); } catch { /* private mode */ }
    return fromUrl;
  }
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* private mode */ }
  return VERSIONS.includes(saved) ? saved : DEFAULT_VERSION;
}

function choose(v) {
  try { localStorage.setItem(KEY, v); } catch { /* private mode */ }
  const url = new URL(location.href);
  url.searchParams.set("v", v);
  location.assign(url);
}

const wrap = {
  position: "fixed", left: "50%", bottom: 14, transform: "translateX(-50%)", zIndex: 2147483000,
  display: "flex", gap: 2, padding: 3, borderRadius: 999,
  background: "rgba(28,26,22,.9)", boxShadow: "0 6px 24px rgba(0,0,0,.28), 0 0 0 1px rgba(255,255,255,.14)",
  backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
  font: '600 11px/1 "Cormorant Garamond", Georgia, serif', letterSpacing: ".16em",
};
const btn = (on) => ({
  appearance: "none", border: 0, cursor: on ? "default" : "pointer",
  padding: "8px 13px", borderRadius: 999, font: "inherit", letterSpacing: "inherit",
  background: on ? "#f6f0e4" : "transparent", color: on ? "#1c1a16" : "#f6f0e4",
  transition: "background .25s, color .25s",
});

export default function VersionSwitch({ current }) {
  return (
    <div style={wrap} role="group" aria-label="Design version">
      {VERSIONS.map((v) => (
        <button
          key={v}
          type="button"
          style={btn(v === current)}
          aria-pressed={v === current}
          onClick={() => v !== current && choose(v)}
        >
          V{v}
        </button>
      ))}
    </div>
  );
}
