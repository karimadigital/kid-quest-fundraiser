import type { ComponentType } from "react";

/**
 * A theme is everything about the LOOK: colors, fonts, the progress-bar pattern,
 * the mascot, and a few themed words. Everything about YOUR FAMILY (names, goals,
 * payments) lives in src/config/fundraiser.ts instead.
 *
 * To make a new theme: copy one of the files in this folder, change the values,
 * and add it to src/themes/index.ts.
 */
export interface Theme {
  id: string;
  name: string;

  /** Font family names. Load them in src/main.tsx (see the @fontsource imports). */
  fonts: { title: string; label: string; body: string };

  /**
   * Clean pop layout: a bold color band at the top, a light page below,
   * white cards with soft shadows.
   */
  colors: {
    /** CSS background for the top band (a gradient works well). */
    band: string;
    /** Title line 1 and other text on the band. */
    bandText: string;
    /** Title line 2 on the band. */
    bandAccent: string;
    /** Countdown and total pills on the band. */
    pill: string;
    pillText: string;
    /** The light page behind the cards. */
    page: string;
    /** Main text and headings on the page. */
    text: string;
    textMuted: string;
    /** Cards. */
    card: string;
    /** Tinted background for small buttons, the "next unlock" box and inputs. */
    soft: string;
    /** Hairlines and dashed borders. */
    line: string;
    /** Strong brand color: main buttons (white text on it). */
    primary: string;
    /** Bright color: icons, unlocked milestones, the mascot's glow. */
    accent: string;
    /** Pale version of accent: unlocked-milestone and icon backgrounds. */
    accentSoft: string;
    /** Amounts and the "Next unlock" label. */
    hot: string;
  };

  /** CSS background for the filled part of each progress bar. */
  barFill: string;
  /** CSS background for the empty part of the bar. */
  barTrack: string;
  /** CSS background for the "pledged, not confirmed yet" part. */
  barPledged: string;

  words: {
    /** Shown after someone gives. */
    thanks: string;
    questsTitle: string;
    questsSub: string;
    wallTitle: string;
    cta: string;
    /** Second title line used only when previewing themes with `npm run demo`. */
    sampleTitle: string;
  };

  /** The mascot drawing in the hero. Keep it original (no characters you don't own). */
  Mascot: ComponentType<{ className?: string }>;
}
