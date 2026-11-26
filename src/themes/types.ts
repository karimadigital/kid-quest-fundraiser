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

  colors: {
    /** Full CSS background for the page (gradients and patterns welcome). */
    backdrop: string;
    /** Solid color behind the page, used for the phone's browser bar. */
    base: string;
    /** Text sitting directly on the backdrop. */
    onBg: string;
    onBgMuted: string;
    /** Small pills at the top (countdown, total raised). */
    chipBg: string;
    chipBorder: string;
    /** Big title: first line and second line. */
    title1: string;
    title2: string;
    titleShadow: string;
    /** Card outlines and text on cards. */
    ink: string;
    paper: string;
    mutedOnPaper: string;
    /** Main button, unlocked milestones, icon tiles. Text on it uses `ink`. */
    accent: string;
    /** The biggest give button and the amounts. Text on it is white. */
    hot: string;
    /** Smaller give buttons, the quote bubble, copy buttons. Text uses `ink`. */
    sunny: string;
    /** Total-raised pill and small headings. */
    highlight: string;
    /** Dark box for "next unlock" and the video slot. */
    panel: string;
    panelText: string;
    panelAccent: string;
  };

  /** CSS background for the filled part of each progress bar. */
  barFill: string;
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
