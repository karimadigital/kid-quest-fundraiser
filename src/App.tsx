import { useEffect, useState } from "react";
import { FUNDRAISER, appNamesText } from "./config/fundraiser";
import { money, totalsFor, useStore } from "./lib/store";
import ActivityCard from "./components/ActivityCard";
import ThankYouWall from "./components/ThankYouWall";
import Admin from "./components/Admin";
import { currentTheme, isThemePreview } from "./themes";
import { PlayIcon, StarIcon } from "./components/Icons";

function useRoute() {
  const [path, setPath] = useState(location.pathname);
  useEffect(() => {
    const on = () => setPath(location.pathname);
    addEventListener("popstate", on);
    return () => removeEventListener("popstate", on);
  }, []);
  return path.startsWith("/admin") ? "admin" : "home";
}

function daysLeft() {
  const ms = new Date(FUNDRAISER.deadline).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / 86_400_000));
}

const theme = currentTheme();

export default function App() {
  const route = useRoute();
  const { Mascot, words } = theme;
  const { gifts, totals, error } = useStore();

  if (route === "admin") return <Admin />;

  const goal = FUNDRAISER.activities.reduce((s, a) => s + a.goal, 0);
  const raised = FUNDRAISER.activities.reduce((s, a) => s + totalsFor(totals, a.id).confirmed, 0);
  const days = daysLeft();
  const { voice } = FUNDRAISER;

  return (
    <>
      {FUNDRAISER.demoMode && <div className="demo-strip">Preview: the names and gifts on this page are samples.</div>}

      <header className="hero">
        <div className="hero-band">
          <div className="hero-inner">
            <div className="hud">
              <span className="hud-chip">
                <StarIcon className="ico-sm" />
                {days > 0 ? `${days} ${days === 1 ? "day" : "days"} ${FUNDRAISER.countdownLabel}` : FUNDRAISER.countdownDone}
              </span>
              <span className="hud-chip gold">
                {money(raised)} of {money(goal)}
              </span>
            </div>
            <h1 className="title">
              <span className="t-top">{FUNDRAISER.titleTop}</span>
              <span className="t-bottom">{isThemePreview() ? words.sampleTitle : FUNDRAISER.titleBottom}</span>
            </h1>
          </div>
        </div>
        <Mascot className="mascot" />
        <p className="tagline">{FUNDRAISER.tagline}</p>
        <a className="btn btn-accent" href="#quests">
          {words.cta}
        </a>
      </header>

      <main>
        <section className="sticker voice" aria-labelledby="voice-h">
          <h2 id="voice-h">A message from {FUNDRAISER.kidName}</h2>
          {voice.videoUrl ? (
            <video className="voice-video" src={voice.videoUrl} controls playsInline preload="metadata" />
          ) : (
            <div className="voice-slot" aria-hidden>
              <PlayIcon className="ico" />
              <span>{FUNDRAISER.kidName}'s video goes here</span>
            </div>
          )}
          <blockquote>
            <p>{voice.note}</p>
            <footer>Love, {voice.signedBy}</footer>
          </blockquote>
        </section>

        <h2 id="quests" className="section-title">
          {words.questsTitle}
        </h2>
        <p className="section-sub">{words.questsSub}</p>
        {error && (
          <p className="load-error" role="alert">
            {error}
          </p>
        )}
        <div className="cards">
          {FUNDRAISER.activities.map((a) => (
            <ActivityCard key={a.id} activity={a} totals={totalsFor(totals, a.id)} />
          ))}
        </div>

        <ThankYouWall gifts={gifts} />

        <section className="how-it-works" aria-labelledby="how-h">
          <h2 id="how-h">How giving works</h2>
          <ul>
            {FUNDRAISER.payments.stripeCheckout && <li>Card gifts go on the wall right away.</li>}
            <li>{appNamesText()} gifts show as pledged until the family confirms them.</li>
            <li>You can hide your amount and still be on the wall.</li>
          </ul>
        </section>
      </main>
    </>
  );
}
