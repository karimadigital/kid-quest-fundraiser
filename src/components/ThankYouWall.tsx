import { FUNDRAISER } from "../config/fundraiser";
import { money, type Gift } from "../lib/store";
import { currentTheme } from "../themes";

const COLORS = ["lime", "yellow", "white", "red"] as const;
const nameOf = (id: string) => FUNDRAISER.activities.find((a) => a.id === id)?.name ?? "";

export default function ThankYouWall({ gifts }: { gifts: Gift[] }) {
  return (
    <section className="wall-section" aria-labelledby="wall-h">
      <h2 id="wall-h" className="section-title">
        {currentTheme().words.wallTitle}
      </h2>
      <p className="section-sub">Every name here helped {FUNDRAISER.kidName} power up.</p>
      {gifts.length === 0 ? (
        <p className="wall-empty">Be the first name on {FUNDRAISER.kidName}'s wall.</p>
      ) : (
        <ul className="wall">
          {gifts.map((g, i) => (
            <li key={g.id} className={`wall-sticker c-${COLORS[i % COLORS.length]} ${g.status}`} style={{ rotate: `${((i * 37) % 7) - 3}deg` }}>
              <span className="w-name">{g.name}</span>
              <span className="w-meta">
                {nameOf(g.activityId)}
                {g.showAmount && <> · {money(g.amount)}</>}
              </span>
              {g.message && <span className="w-msg">“{g.message}”</span>}
              {g.status === "pledged" && <span className="w-tag">Pledged</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
