import { useState } from "react";
import { FUNDRAISER, type Activity } from "../config/fundraiser";
import { money, type Totals } from "../lib/store";
import GivePanel from "./GivePanel";
import { currentTheme } from "../themes";
import { ActivityIcon, CheckIcon, LockIcon, UnlockIcon } from "./Icons";

export default function ActivityCard({ activity, totals }: { activity: Activity; totals: Totals }) {
  const { confirmed, pledged } = totals;
  const [amount, setAmount] = useState<number | null>(null);
  const [done, setDone] = useState<{ unlocked: string | null } | null>(null);

  const goal = activity.goal;
  const confirmedPct = Math.min(confirmed / goal, 1) * 100;
  const pledgedPct = Math.min((confirmed + pledged) / goal, 1) * 100 - confirmedPct;
  const next = activity.milestones.find((m) => m.amount > confirmed);
  const complete = !next;

  return (
    <article className="sticker card" id={activity.id}>
      <header className="card-head">
        <h3>
          <span className="card-ico">
            <ActivityIcon name={activity.icon} className="ico" />
          </span>
          {activity.name}
        </h3>
        <p className="card-total">
          {money(confirmed)} <span>of {money(goal)}</span>
        </p>
      </header>
      <p className="why">{activity.why}</p>

      <div
        className="bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={confirmed}
        aria-label={`${activity.name}: ${money(confirmed)} confirmed of ${money(goal)}`}
      >
        <div className="bar-fill" style={{ width: `${confirmedPct}%` }} />
        {pledgedPct > 0 && <div className="bar-pledged" style={{ left: `${confirmedPct}%`, width: `${pledgedPct}%` }} />}
        {activity.milestones.slice(0, -1).map((m) => (
          <span key={m.amount} className="bar-tick" style={{ left: `${(m.amount / goal) * 100}%` }} />
        ))}
      </div>
      {pledged > 0 && <p className="pledged-note">+ {money(pledged)} pledged, waiting to be confirmed</p>}

      <ol className="milestones" style={{ gridTemplateColumns: `repeat(${activity.milestones.length}, 1fr)` }}>
        {activity.milestones.map((m) => {
          const got = confirmed >= m.amount;
          return (
            <li key={m.amount} className={got ? "ms got" : "ms"}>
              <span className="ms-amt">
                {got ? <CheckIcon className="ico-sm" /> : <LockIcon className="ico-sm" />}
                {money(m.amount)}
              </span>
              <span className="ms-label">{m.label}</span>
            </li>
          );
        })}
      </ol>

      {complete ? (
        <p className="next done-next">
          <UnlockIcon className="ico" />
          Quest complete! Every milestone unlocked.
        </p>
      ) : (
        <p className="next">
          <UnlockIcon className="ico" />
          <span>
            <strong>Next unlock: {next.label}.</strong> Just {money(next.amount - confirmed)} to go!
            <span className="next-detail"> {next.detail}.</span>
          </span>
        </p>
      )}

      {done ? (
        <div className="thanks-burst" role="status">
          <p className="thanks-title">{currentTheme().words.thanks}</p>
          <p>
            You're on the wall as pledged.
            {done.unlocked && <> Once it's confirmed, your gift unlocks <strong>{done.unlocked.toLowerCase()}</strong>!</>}
          </p>
          <button className="link-btn" onClick={() => setDone(null)}>
            Give again
          </button>
        </div>
      ) : amount === null ? (
        <div className="chips" role="group" aria-label={`Give to ${activity.name}`}>
          {FUNDRAISER.quickAmounts.map((a, i) => (
            <button key={a} className={i === FUNDRAISER.quickAmounts.length - 1 ? "btn btn-hot" : "btn btn-sunny"} onClick={() => setAmount(a)}>
              {money(a)}
            </button>
          ))}
          <button className="btn btn-white" onClick={() => setAmount(0)}>
            Other
          </button>
        </div>
      ) : (
        <GivePanel
          activity={activity}
          amount={amount}
          before={confirmed + pledged}
          onAmount={setAmount}
          onClose={() => setAmount(null)}
          onDone={(unlocked) => {
            setAmount(null);
            setDone({ unlocked });
          }}
        />
      )}
    </article>
  );
}
