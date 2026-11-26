import { FUNDRAISER } from "../config/fundraiser";
import { ocean } from "./ocean";
import { rocket } from "./rocket";
import { sprinkle } from "./sprinkle";
import type { Theme } from "./types";

export const THEMES: Record<string, Theme> = { rocket, sprinkle, ocean };

/** True when previewing another theme in demo mode (?theme=...). */
export const isThemePreview = () =>
  import.meta.env.VITE_DEMO === "1" && new URLSearchParams(location.search).has("theme");

/**
 * The theme in use. Set `theme` in src/config/fundraiser.ts.
 * While running `npm run demo`, add ?theme=ocean (etc.) to the address to preview others.
 */
export function currentTheme(): Theme {
  const preview = import.meta.env.VITE_DEMO === "1" ? new URLSearchParams(location.search).get("theme") : null;
  return THEMES[preview ?? FUNDRAISER.theme] ?? rocket;
}

/** Turn the theme into CSS variables on the page. */
export function applyTheme(t: Theme) {
  const c = t.colors;
  const vars: Record<string, string> = {
    "--band": c.band,
    "--band-text": c.bandText,
    "--band-accent": c.bandAccent,
    "--pill": c.pill,
    "--pill-text": c.pillText,
    "--page": c.page,
    "--text": c.text,
    "--text-muted": c.textMuted,
    "--card": c.card,
    "--soft": c.soft,
    "--line": c.line,
    "--primary": c.primary,
    "--accent": c.accent,
    "--accent-soft": c.accentSoft,
    "--hot": c.hot,
    "--bar-fill": t.barFill,
    "--bar-track": t.barTrack,
    "--bar-pledged": t.barPledged,
    "--f-title": `"${t.fonts.title}", system-ui, sans-serif`,
    "--f-label": `"${t.fonts.label}", system-ui, sans-serif`,
    "--f-body": `"${t.fonts.body}", system-ui, sans-serif`,
  };
  const root = document.documentElement;
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", c.primary);
}

export type { Theme };
