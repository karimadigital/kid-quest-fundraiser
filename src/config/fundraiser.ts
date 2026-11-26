// ---------------------------------------------------------------
// EDIT THIS FILE to make the page yours.
// Everything about YOUR family lives here: names, goals, milestones,
// payment handles and your kid's message. The LOOK (colors, fonts,
// mascot) comes from the theme you pick below.
// ---------------------------------------------------------------

export type IconName = "code" | "paint" | "swim" | "music" | "ball" | "belt" | "dance" | "book" | "star";

export interface Milestone {
  amount: number;
  label: string;
  detail: string;
}

export interface Activity {
  id: string;
  name: string;
  icon: IconName;
  goal: number;
  why: string;
  milestones: Milestone[];
}

export const FUNDRAISER = {
  /** Which look to use: "rocket", "sprinkle" or "ocean". See src/themes. */
  theme: "rocket",

  kidName: "Maya",
  titleTop: "Maya's",
  titleBottom: "Mission Fund",
  tagline: "Help Maya power up three new skills this year.",

  /** The countdown runs to this moment (your local time). */
  deadline: "2026-12-25T00:00:00",
  /** Shown after the number, like "29 days to Christmas". */
  countdownLabel: "to Christmas",
  /** Shown once the deadline passes. */
  countdownDone: "Merry Christmas!",

  /**
   * Shows sample gifts and a yellow "these are samples" strip.
   * Keep it false on the page you share.
   */
  demoMode: false,

  /** Your kid's own voice. Paste a video link (.mp4) when it's recorded. */
  voice: {
    videoUrl: "",
    // SAMPLE ONLY. Replace with your kid's own words, written or dictated by them.
    note: "Hi family! This year I want to build my own game, swim in the deep end and paint something for every one of you. Every bit you give fills my power bars. Thank you!",
    signedBy: "Maya",
  },

  activities: [
    {
      id: "coding",
      name: "Coding camp",
      icon: "code",
      goal: 400,
      why: "A week of building real games.",
      milestones: [
        { amount: 100, label: "Deposit paid", detail: "Her spot is saved" },
        { amount: 250, label: "Half the camp covered", detail: "Two and a half days of camp" },
        { amount: 400, label: "Full week booked", detail: "The whole week, start to finish" },
      ],
    },
    {
      id: "swim",
      name: "Swim lessons",
      icon: "swim",
      goal: 150,
      why: "Water safety first, deep end second.",
      milestones: [
        { amount: 50, label: "Swim gear", detail: "Goggles, cap and a new suit" },
        { amount: 150, label: "Lessons booked", detail: "A beginner group lesson session" },
      ],
    },
    {
      id: "art",
      name: "Art class",
      icon: "paint",
      goal: 250,
      why: "Paint, clay and a real art show.",
      milestones: [
        { amount: 60, label: "Art supplies", detail: "Paints, brushes and a sketchbook" },
        { amount: 150, label: "First month", detail: "Four weekly classes" },
        { amount: 250, label: "Art show ready", detail: "The full term, ending in a show" },
      ],
    },
  ] satisfies Activity[] as Activity[],

  quickAmounts: [25, 50, 100],

  /**
   * Payment handles. Leave one empty ("") to hide that option.
   * stripeCheckout: a Stripe Payment Link URL. The Card option appears once it's set
   * (see README, "Card gifts").
   */
  payments: {
    stripeCheckout: "",
    cashapp: "$YourCashtag",
    venmo: "your-venmo-name",
    zelle: "you@example.com",
  },
};

// Sample gifts shown in demo mode. Not real people.
export const DEMO_GIFTS = [
  { name: "Grandma J", amount: 50, activityId: "coding", method: "card", status: "confirmed", showAmount: true, message: "Make me a game!" },
  { name: "Uncle T", amount: 100, activityId: "coding", method: "zelle", status: "confirmed", showAmount: true },
  { name: "Cousin M", amount: 30, activityId: "coding", method: "cashapp", status: "pledged", showAmount: true },
  { name: "Pop-Pop", amount: 100, activityId: "art", method: "venmo", status: "confirmed", showAmount: false, message: "Paint me a dog" },
  { name: "Auntie K", amount: 25, activityId: "art", method: "cashapp", status: "pledged", showAmount: true },
  { name: "Nana R", amount: 50, activityId: "swim", method: "card", status: "confirmed", showAmount: true },
] as const;

/** "Cash App, Venmo or Zelle", built from whichever handles are filled in. */
export function appNamesText(): string {
  const p = FUNDRAISER.payments;
  const names = [p.cashapp && "Cash App", p.venmo && "Venmo", p.zelle && "Zelle"].filter(Boolean) as string[];
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} or ${names[names.length - 1]}`;
}
