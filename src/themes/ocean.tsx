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
    band: "linear-gradient(170deg, #0B8293 0%, #06485A 100%)",
    bandText: "#FFFFFF",
    bandAccent: "#FFD166",
    pill: "#FFD166",
    pillText: "#06303F",
    page: "#EEF8F7",
    text: "#0B2E38",
    textMuted: "#4A6970",
    card: "#FFFFFF",
    soft: "#E1F2F0",
    line: "#CBE5E2",
    primary: "#06485A",
    accent: "#119DB0",
    accentSoft: "#D3F1EE",
    hot: "#D2373C",
  },
  barFill: "linear-gradient(90deg, #1FB6C9, #7CF0D6)",
  barTrack: "#DCECEA",
  barPledged: "repeating-linear-gradient(135deg, rgb(31 182 201 / 0.35) 0 6px, transparent 6px 12px)",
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
