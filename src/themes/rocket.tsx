import type { Theme } from "./types";

const INK = "#1A0B3D";

function RocketBuddy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 300" className={className} role="img" aria-label="Rocket Buddy, a smiling rocket">
      <defs>
        <linearGradient id="rk-body" x1="0" x2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D9D2F2" />
        </linearGradient>
        <linearGradient id="rk-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE24D" />
          <stop offset="1" stopColor="#FF6B2C" />
        </linearGradient>
      </defs>
      <g stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        {/* flame */}
        <path d="M96 236 Q120 300 144 236 Q132 252 120 246 Q108 252 96 236 Z" fill="url(#rk-flame)" />
        {/* fins */}
        <path d="M78 170 L40 226 L84 214 Z" fill="#FF8A3D" />
        <path d="M162 170 L200 226 L156 214 Z" fill="#FF8A3D" />
        {/* body */}
        <path d="M120 20 C170 60 178 140 164 230 L76 230 C62 140 70 60 120 20 Z" fill="url(#rk-body)" />
        {/* nose cone */}
        <path d="M120 20 C142 38 154 58 160 78 L80 78 C86 58 98 38 120 20 Z" fill="#FF8A3D" />
        {/* belt */}
        <path d="M74 196 L166 196" stroke="#7CF4FF" strokeWidth="12" />
        <path d="M74 196 L166 196" fill="none" strokeWidth="3" opacity="0.4" />
        {/* center fin */}
        <path d="M120 200 L120 240" strokeWidth="10" />
        {/* porthole face */}
        <circle cx="120" cy="128" r="40" fill="#7CF4FF" />
        <circle cx="120" cy="128" r="30" fill="#BFFAFF" strokeWidth="4" />
        <g stroke="none" fill={INK}>
          <ellipse cx="108" cy="124" rx="6" ry="8" />
          <ellipse cx="132" cy="124" rx="6" ry="8" />
        </g>
        <g stroke="none" fill="#fff">
          <circle cx="110" cy="121" r="2.2" />
          <circle cx="134" cy="121" r="2.2" />
        </g>
        <path d="M110 140 Q120 149 130 140" fill="none" strokeWidth="4" />
        <g stroke="none" fill="#FF9EC0" opacity="0.8">
          <ellipse cx="99" cy="138" rx="6" ry="4" />
          <ellipse cx="141" cy="138" rx="6" ry="4" />
        </g>
      </g>
      {/* stars */}
      <g fill="#FFD23F">
        <path d="M30 70 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" />
        <path d="M206 40 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" />
        <path d="M210 130 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 z" />
      </g>
    </svg>
  );
}

export const rocket: Theme = {
  id: "rocket",
  name: "Rocket launch",
  fonts: { title: "Chakra Petch", label: "Chakra Petch", body: "Nunito" },
  colors: {
    backdrop: [
      "radial-gradient(circle, rgb(255 255 255 / 0.7) 1px, transparent 1.6px) 0 0 / 34px 34px",
      "radial-gradient(circle, rgb(124 244 255 / 0.5) 1px, transparent 1.4px) 17px 21px / 34px 34px",
      "linear-gradient(180deg, #1A0B3D 0%, #2C1360 60%, #3B1A73 100%)",
    ].join(", "),
    base: "#1A0B3D",
    onBg: "#FFFFFF",
    onBgMuted: "#C9BFF0",
    chipBg: "rgb(26 11 61 / 0.75)",
    chipBorder: "#5B3BA8",
    title1: "#FF9A4D",
    title2: "#7CF4FF",
    titleShadow: "0 4px 0 #0B0420",
    ink: INK,
    paper: "#FFFFFF",
    mutedOnPaper: "#4D4370",
    accent: "#7CF4FF",
    hot: "#E8432E",
    sunny: "#FFD23F",
    highlight: "#FFD23F",
    panel: "#1A0B3D",
    panelText: "#FFFFFF",
    panelAccent: "#7CF4FF",
  },
  barFill: "repeating-linear-gradient(90deg, #FF8A3D 0 12px, #FFC23D 12px 24px)",
  barPledged: "repeating-linear-gradient(90deg, rgb(255 138 61 / 0.3) 0 12px, transparent 12px 24px)",
  words: {
    thanks: "Rocket Buddy says THANK YOU!",
    questsTitle: "Missions",
    questsSub: "Pick a mission and fill the fuel tank. Every stage unlocks something real.",
    wallTitle: "Mission crew",
    sampleTitle: "Mission Fund",
    cta: "Pick a mission",
  },
  Mascot: RocketBuddy,
};
