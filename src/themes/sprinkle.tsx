import type { Theme } from "./types";

const INK = "#3A2370";

function SparklePony({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 280" className={className} role="img" aria-label="Sparkle Pony, a smiling pony with a horn">
      <defs>
        <linearGradient id="sp-horn" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFE066" />
          <stop offset="1" stopColor="#FFB3D1" />
        </linearGradient>
        <linearGradient id="sp-mane" x1="0" x2="1">
          <stop offset="0" stopColor="#FF7EB6" />
          <stop offset="0.5" stopColor="#C9B6FF" />
          <stop offset="1" stopColor="#7EE0C5" />
        </linearGradient>
      </defs>
      <g stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        {/* neck / body */}
        <path d="M78 190 C70 230 80 262 120 266 C160 262 170 230 162 190 Z" fill="#FFFFFF" />
        {/* mane behind */}
        <path d="M150 64 C196 70 206 120 186 150 C204 170 190 206 164 214 C176 186 166 150 150 130 Z" fill="url(#sp-mane)" />
        {/* ears */}
        <path d="M86 70 L78 34 L108 58 Z" fill="#FFFFFF" />
        <path d="M154 70 L162 34 L132 58 Z" fill="#FFFFFF" />
        <path d="M88 62 L84 46 L98 58 Z" fill="#FFB3D1" stroke="none" />
        <path d="M152 62 L156 46 L142 58 Z" fill="#FFB3D1" stroke="none" />
        {/* horn */}
        <path d="M108 52 L120 4 L132 52 Z" fill="url(#sp-horn)" />
        <path d="M112 38 L128 34 M115 24 L125 21" fill="none" strokeWidth="3" />
        {/* head */}
        <ellipse cx="120" cy="124" rx="64" ry="66" fill="#FFFFFF" />
        {/* muzzle */}
        <ellipse cx="120" cy="164" rx="40" ry="28" fill="#FFD6E7" />
        <g stroke="none" fill={INK}>
          <ellipse cx="106" cy="160" rx="4" ry="5" />
          <ellipse cx="134" cy="160" rx="4" ry="5" />
        </g>
        <path d="M108 176 Q120 186 132 176" fill="none" strokeWidth="4" />
        {/* forelock */}
        <path d="M96 66 C110 54 140 56 150 70 C140 72 132 82 128 96 C120 84 104 82 96 66 Z" fill="url(#sp-mane)" />
        {/* eyes */}
        <ellipse cx="96" cy="122" rx="13" ry="16" fill={INK} />
        <ellipse cx="144" cy="122" rx="13" ry="16" fill={INK} />
        <g stroke="none" fill="#fff">
          <circle cx="100" cy="116" r="4.5" />
          <circle cx="148" cy="116" r="4.5" />
          <circle cx="92" cy="128" r="2" />
          <circle cx="140" cy="128" r="2" />
        </g>
        <path d="M84 110 L76 104 M156 110 L164 104" strokeWidth="3.5" />
        <g stroke="none" fill="#FF9EC0" opacity="0.8">
          <ellipse cx="80" cy="146" rx="9" ry="6" />
          <ellipse cx="160" cy="146" rx="9" ry="6" />
        </g>
      </g>
      {/* sparkles */}
      <g fill="#FFE066" stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M34 60 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5 z" />
        <path d="M206 214 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" />
      </g>
    </svg>
  );
}

export const sprinkle: Theme = {
  id: "sprinkle",
  name: "Sprinkle magic",
  fonts: { title: "Fredoka", label: "Fredoka", body: "Nunito" },
  colors: {
    backdrop: [
      "radial-gradient(circle, #FF7EB6 1.6px, transparent 2.2px) 0 0 / 28px 28px",
      "radial-gradient(circle, #7EE0C5 1.6px, transparent 2.2px) 14px 14px / 28px 28px",
      "linear-gradient(180deg, #FFF3F8 0%, #FDEBFF 100%)",
    ].join(", "),
    base: "#FFF3F8",
    onBg: "#3A2370",
    onBgMuted: "#5E4A8A",
    chipBg: "#FFFFFF",
    chipBorder: "#F1C6DC",
    title1: "#D43C74",
    title2: "#7A4FD6",
    titleShadow: "0 4px 0 #FFFFFF",
    ink: INK,
    paper: "#FFFFFF",
    mutedOnPaper: "#5E4A8A",
    accent: "#7EE0C5",
    hot: "#D43C74",
    sunny: "#FFE066",
    highlight: "#B3245C",
    panel: "#3A2370",
    panelText: "#FFFFFF",
    panelAccent: "#FFB3D1",
  },
  barFill: "repeating-linear-gradient(135deg, #FF7EB6 0 9px, #FFFFFF 9px 13px, #7EE0C5 13px 22px, #FFFFFF 22px 26px, #FFE066 26px 35px, #FFFFFF 35px 39px)",
  barPledged: "repeating-linear-gradient(135deg, rgb(255 126 182 / 0.3) 0 9px, transparent 9px 18px)",
  words: {
    thanks: "Sparkle Pony says THANK YOU!",
    questsTitle: "Dreams",
    questsSub: "Pick a dream and watch the jar fill. Every sparkle unlocks something real.",
    wallTitle: "Sparkle squad",
    cta: "Pick a dream",
    sampleTitle: "Dream Jar",
  },
  Mascot: SparklePony,
};
