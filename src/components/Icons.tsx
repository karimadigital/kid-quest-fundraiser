// One hand-drawn icon set: 24px grid, 2.5 stroke, round joins.
import type { IconName } from "../config/fundraiser";

type P = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const Svg = ({ className, children }: P & { children: React.ReactNode }) => (
  <svg {...base} className={className}>
    {children}
  </svg>
);

const ACTIVITY: Record<IconName, React.ReactNode> = {
  code: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />,
  paint: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.9 1.4-2l-.4-1a1.6 1.6 0 0 1 1.5-2.2H17a3.5 3.5 0 0 0 3.5-3.5c0-4.4-3.8-8.3-8.5-8.3z" />
      <circle cx="8" cy="10" r="1.2" />
      <circle cx="12" cy="7.5" r="1.2" />
      <circle cx="16" cy="10" r="1.2" />
    </>
  ),
  swim: (
    <>
      <circle cx="16.5" cy="6" r="2" />
      <path d="M4 12.5l4.5-3.5 3 2.5 3-2" />
      <path d="M2.5 17c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0" />
    </>
  ),
  music: (
    <>
      <path d="M9 17.5V5.5l10-2v12" />
      <circle cx="6.5" cy="17.5" r="2.5" />
      <circle cx="16.5" cy="15.5" r="2.5" />
    </>
  ),
  ball: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5l4 3-1.5 4.5h-5L8 10.5z" />
    </>
  ),
  belt: (
    <>
      <path d="M2.5 9.5h19" />
      <path d="M10 7h4v5h-4z" />
      <path d="M10.5 12l-2.5 6.5M13.5 12l2.5 6.5" />
    </>
  ),
  dance: (
    <>
      <circle cx="13" cy="4.5" r="2" />
      <path d="M13 7l-1 6 3 3 1 5M12 13l-4 2-2 4M9 9l3-2 4 2 2-2" />
    </>
  ),
  book: <path d="M4 5.5A2 2 0 0 1 6 3.5h13v15H6a2 2 0 0 0-2 2zM4 5.5v15M8 8h7" />,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
};

export const ActivityIcon = ({ name, className }: { name: IconName; className?: string }) => (
  <Svg className={className}>{ACTIVITY[name] ?? ACTIVITY.star}</Svg>
);

export const CheckIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const LockIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </svg>
);

export const UnlockIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 7.6-1.7" />
  </svg>
);

export const StarIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
  </svg>
);

export const CopyIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
    <path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5" />
  </svg>
);

export const PlayIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 5.5v13l10.5-6.5z" />
  </svg>
);
