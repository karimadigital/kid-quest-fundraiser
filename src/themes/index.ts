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
    "--backdrop": c.backdrop,
    "--base": c.base,
    "--on-bg": c.onBg,
    "--on-bg-muted": c.onBgMuted,
    "--chip-bg": c.chipBg,
    "--chip-border": c.chipBorder,
    "--title-1": c.title1,
    "--title-2": c.title2,
    "--title-shadow": c.titleShadow,
    "--ink": c.ink,
    "--paper": c.paper,
    "--muted-on-paper": c.mutedOnPaper,
    "--accent": c.accent,
    "--hot": c.hot,
    "--sunny": c.sunny,
    "--highlight": c.highlight,
    "--panel": c.panel,
    "--panel-text": c.panelText,
    "--panel-accent": c.panelAccent,
    "--bar-fill": t.barFill,
    "--bar-pledged": t.barPledged,
    "--f-title": `"${t.fonts.title}", system-ui, sans-serif`,
    "--f-label": `"${t.fonts.label}", system-ui, sans-serif`,
    "--f-body": `"${t.fonts.body}", system-ui, sans-serif`,
  };
  const root = document.documentElement;
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", c.base);
}

export type { Theme };
