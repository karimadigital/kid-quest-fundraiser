import type { Theme } from "./types";

const INK = "#0B2530";

function OctoPal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 270" className={className} role="img" aria-label="Octo Pal, a smiling octopus with a snorkel mask">
      <defs>
        <radialGradient id="oc-skin" cx="40%" cy="30%" r="75%">
          <stop offset="0" stopColor="#FF9A9A" />
          <stop offset="1" stopColor="#E5484D" />
        </radialGradient>
      </defs>
      <g stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        {/* tentacles */}
        <g fill="url(#oc-skin)">
          <path d="M70 150 C40 180 30 220 54 240 C66 250 80 236 70 222 C62 210 76 190 96 172 Z" />
          <path d="M190 150 C220 180 230 220 206 240 C194 250 180 236 190 222 C198 210 184 190 164 172 Z" />
          <path d="M100 168 C92 210 88 244 108 256 C122 262 128 246 120 234 C114 222 120 200 128 176 Z" />
          <path d="M160 168 C168 210 172 244 152 256 C138 262 132 246 140 234 C146 222 140 200 132 176 Z" />
        </g>
        {/* head */}
        <ellipse cx="130" cy="110" rx="82" ry="80" fill="url(#oc-skin)" />
        {/* spots */}
        <g stroke="none" fill="#FFC2C2" opacity="0.8">
          <circle cx="86" cy="64" r="9" />
          <circle cx="170" cy="58" r="6" />
          <circle cx="182" cy="84" r="5" />
        </g>
        {/* mask */}
        <rect x="70" y="86" width="120" height="58" rx="26" fill="#7CF0D6" />
        <rect x="80" y="94" width="100" height="42" rx="20" fill="#D8FFF6" strokeWidth="4" />
        <path d="M130 94 L130 136" strokeWidth="4" />
        {/* snorkel */}
        <path d="M196 112 C214 112 216 96 216 70 L216 40" fill="none" stroke="#FFD166" strokeWidth="12" />
        <path d="M196 112 C214 112 216 96 216 70 L216 40" fill="none" strokeWidth="3" />
        <rect x="206" y="28" width="20" height="14" rx="4" fill="#FFD166" />
        {/* eyes */}
        <g stroke="none" fill={INK}>
          <ellipse cx="106" cy="116" rx="9" ry="11" />
          <ellipse cx="154" cy="116" rx="9" ry="11" />
        </g>
        <g stroke="none" fill="#fff">
          <circle cx="109" cy="111" r="3.2" />
          <circle cx="157" cy="111" r="3.2" />
        </g>
        {/* smile */}
        <path d="M112 160 Q130 176 148 160" fill="none" />
        <g stroke="none" fill="#FFB0B0">
          <ellipse cx="88" cy="158" rx="9" ry="6" />
          <ellipse cx="172" cy="158" rx="9" ry="6" />
        </g>
      </g>
      {/* bubbles */}
      <g fill="rgb(255 255 255 / 0.25)" stroke="#BFF7EC" strokeWidth="3">
        <circle cx="34" cy="70" r="12" />
        <circle cx="50" cy="34" r="7" />
        <circle cx="236" cy="150" r="9" />
      </g>
    </svg>
  );
}

export const ocean: Theme = {
  id: "ocean",
  name: "Deep sea explorer",
  fonts: { title: "Lilita One", label: "Lilita One", body: "Nunito" },
  colors: {
    backdrop: [
      "radial-gradient(circle at 30% 40%, rgb(255 255 255 / 0.22) 3px, transparent 4px) 0 0 / 46px 58px",
      "radial-gradient(circle, rgb(124 240 214 / 0.25) 1.5px, transparent 2.2px) 23px 29px / 46px 58px",
      "linear-gradient(180deg, #0A6B7A 0%, #08485A 55%, #06303F 100%)",
    ].join(", "),
    base: "#0A6B7A",
    onBg: "#FFFFFF",
    onBgMuted: "#BCEBEA",
    chipBg: "rgb(6 48 63 / 0.7)",
    chipBorder: "#2C8C99",
    title1: "#FFD166",
    title2: "#7CF0D6",
    titleShadow: "0 4px 0 #03202A",
    ink: INK,
    paper: "#FFF8E7",
    mutedOnPaper: "#3D5862",
    accent: "#7CF0D6",
    hot: "#D93A3F",
    sunny: "#FFD166",
    highlight: "#FFD166",
    panel: "#06303F",
    panelText: "#FFFFFF",
    panelAccent: "#7CF0D6",
  },
  barFill:
    "radial-gradient(circle at 50% 30%, rgb(255 255 255 / 0.45) 2px, transparent 3px) 0 0 / 16px 16px, linear-gradient(90deg, #1FB6C9, #7CF0D6)",
  barPledged: "repeating-linear-gradient(90deg, rgb(31 182 201 / 0.28) 0 10px, transparent 10px 20px)",
  words: {
    thanks: "Octo Pal says THANK YOU!",
    questsTitle: "Treasure dives",
    questsSub: "Pick a dive and watch it go deeper. Every chest unlocks something real.",
    wallTitle: "Dive crew",
    sampleTitle: "Treasure Dive",
    cta: "Pick a dive",
  },
  Mascot: OctoPal,
};
