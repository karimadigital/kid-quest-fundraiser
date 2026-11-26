# Kid Quest Fundraiser

A one-page fundraiser that turns your kid's activities into a game family can play along with.
Each activity gets a progress bar with milestones ("$100: gear secured"). Family gives by
Cash App, Venmo, Zelle or card, and every name lands on a thank-you wall.

| Rocket launch | Sprinkle magic | Deep sea explorer |
|---|---|---|
| ![Rocket theme](docs/screenshots/rocket.png) | ![Sprinkle theme](docs/screenshots/sprinkle.png) | ![Ocean theme](docs/screenshots/ocean.png) |

**What's included**
- Countdown, a mascot, and a spot for your kid's own video or note
- Up to as many activities as you want, each with its own goal and milestones
- "Next unlock" teasers that tell family exactly what their gift does
- A thank-you wall. App gifts show as "pledged" until you confirm them.
- A private `/admin` page where you confirm gifts (email sign-in, only you)
- Givers can hide their amount and still be on the wall
- Three themes, and a guide to make your own

**What it costs:** $0. Supabase (database) and Vercel (website) both have free plans that cover this.

---

## The fast way: let Claude Code do it

If you have [Claude Code](https://claude.com/claude-code), click **Use this template** on GitHub,
open your copy, and paste this:

> Set up this kid fundraiser for my family. Read README.md first.
> My kid's name is ___. The occasion is ___ (for example Christmas, a birthday, back to school),
> ending on ___. Use the ___ theme (rocket, sprinkle or ocean).
> The activities are: ___ (goal $___), ___ (goal $___), ___ (goal $___).
> Research typical prices near ___ (my city) and suggest honest milestones before you change anything.
> My payment handles: Cash App ___, Venmo ___, Zelle ___ (leave out any I don't use).
> Show me the page before you put it online.

Claude will edit the settings, set up the database and put it online. You only need to create
the free accounts and sign in when it asks.

---

## The step-by-step way

You'll need: a computer with [Node.js](https://nodejs.org) installed, a free
[GitHub](https://github.com) account, a free [Supabase](https://supabase.com) account and a free
[Vercel](https://vercel.com) account.

### 1. Make your copy
On GitHub, click **Use this template → Create a new repository**. Make it private if you like.
Download it to your computer, open a terminal in the folder, and run:
```
npm install
npm run demo
```
Open http://localhost:5192 to see the page with sample gifts. Add `?theme=sprinkle` or
`?theme=ocean` to the address to try the other looks.

### 2. Make it yours
Open **`src/config/fundraiser.ts`**. Everything about your family is in this one file:

| Setting | What it does |
|---|---|
| `theme` | `"rocket"`, `"sprinkle"` or `"ocean"` |
| `kidName`, `titleTop`, `titleBottom`, `tagline` | The big title and the line under the mascot |
| `deadline`, `countdownLabel`, `countdownDone` | The countdown, like "29 days to Christmas" |
| `voice` | Your kid's note, and a video link once it's recorded |
| `activities` | Each activity: name, icon, goal, one-line reason, and milestones |
| `quickAmounts` | The give buttons, like $25, $50, $100 |
| `payments` | Your Cash App, Venmo and Zelle. Leave one as `""` to hide it. |

Also change the title and description in **`index.html`**. That's what shows when the link
is shared in a text message.

**Tips for milestones that work**
- Make every milestone true. Look up real prices near you first.
- Start with a small, fast win (gear, a deposit). The first unlock gets people moving.
- Keep goals small enough to fill. You can always add a bonus round later.

**Your kid's message (the part family loves most).** A 20 to 40 second phone video, filmed
vertically, at their eye level. Give them three things to hit: hi and who it's for, what they
want to learn and why, and a thank-you with a promise ("I'll show you what I learn!").
Let them say it their own way.

### 3. Set up the database (Supabase)
1. In Supabase, create a new project. Save the database password somewhere safe.
2. Copy `.env.example` to a new file called `.env.local` and fill it in. The URL and keys are in
   **Project Settings → API**. Put your own email as `ADMIN_EMAIL`.
3. Install the [Supabase CLI](https://supabase.com/docs/guides/cli), then run:
   ```
   supabase link --project-ref YOUR-PROJECT-REF
   supabase db push
   npm run setup
   ```
   `npm run setup` creates your parent login and runs safety checks. Every line should say
   **PASS**. Don't share the page until they all do.

### 4. Put it online (Vercel)
1. In Vercel, import your GitHub repo.
2. Add two environment variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (same values as
   `.env.local`). Never add the service role key to Vercel.
3. Deploy. You'll get a link like `your-kid.vercel.app`.
4. Back in Supabase, under **Authentication → URL Configuration**, set the Site URL to your link
   and add `https://your-link/admin` as a redirect URL. Turn off new sign-ups under
   **Authentication → Providers → Email** (your login already exists).
5. Open `https://your-link/admin`, type your email, and tap the link Supabase sends you.

### 5. Share it
Send the link to the family group chat. When an app gift arrives, open `/admin` and tap
**Confirm**. The bar fills and the name moves from "pledged" to confirmed.

### Card gifts (optional)
Card gifts need a Stripe account. Check that Stripe allows personal fundraising for your account
type before you start.
1. Create a Stripe **Payment Link** with "customers choose what to pay".
2. Paste its URL into `payments.stripeCheckout`. The Card option appears on the page.
3. To have card gifts land on the wall automatically, add a Stripe webhook
   (`checkout.session.completed`) that inserts a `confirmed` gift into the `gifts` table using
   the service role key. Until then, confirm card gifts by hand in `/admin`.

---

## Bring your own design
Don't love the three looks? Describe your own, or give Claude a picture to match. In Claude Code, paste:

> Make a new theme for this fundraiser. Read src/themes/types.ts and copy src/themes/rocket.tsx as a
> starting point. The vibe: ___ (for example "soccer field at night", "cozy cottage garden",
> "neon arcade"). Colors I like: ___. My kid loves: ___.
> Draw an original mascot (no characters, logos or designs I don't own).
> Show me 2 or 3 options before you build, then switch the page to the one I pick.

You can also attach a screenshot, a mood board or your kid's drawing and say "match this."

## Make your own theme by hand
1. Copy `src/themes/rocket.tsx` to a new file, like `src/themes/garden.tsx`.
2. Change the colors, fonts, bar pattern, words and mascot drawing. Each value is explained in
   `src/themes/types.ts`.
3. If you use a new font, install it (`npm install @fontsource/your-font`) and import it in
   `src/main.tsx`.
4. Add your theme to `src/themes/index.ts`, then set `theme: "garden"` in the config.

Keep mascots original. Don't use characters, logos or designs you don't own.

## Screenshots for social
With `npm run demo` running, run `npm run screenshots` in a second terminal. Phone-size images
land in the `social/` folder. Add `SHOT_URL="http://localhost:5192/?theme=ocean"` in front to
capture another theme.

## How it works
| File | What it does |
|---|---|
| `src/config/fundraiser.ts` | Everything about your family |
| `src/themes/` | The looks: colors, fonts, mascots, themed words |
| `src/lib/store.ts` | Saves gifts (Supabase when set up, your browser otherwise) |
| `src/components/ActivityCard.tsx` | One activity: bar, milestones, give buttons |
| `src/components/GivePanel.tsx` | The give form and payment steps |
| `src/components/ThankYouWall.tsx` | The wall |
| `src/components/Admin.tsx` | The parent confirm page |
| `supabase/migrations/` | The database and its safety rules |
| `scripts/setup-and-check.mjs` | Creates your login and tests the rules |

**Privacy and safety.** Visitors can only add pledges and read the wall. They can't confirm,
edit or delete gifts, see hidden amounts, or see who the parent is. The setup script checks all
of this. Hidden amounts still count toward the bar total, and givers are told that.

## License
MIT. Free to use and change; keep the copyright notice in `LICENSE`.
