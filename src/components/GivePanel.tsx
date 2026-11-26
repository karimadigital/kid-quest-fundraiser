import { useId, useState } from "react";
import { FUNDRAISER, appNamesText, type Activity } from "../config/fundraiser";
import { addGift, money, type Method } from "../lib/store";
import { CopyIcon, StarIcon } from "./Icons";

const P = FUNDRAISER.payments;

const METHODS: { id: Method; label: string; enabled: boolean }[] = [
  { id: "cashapp", label: "Cash App", enabled: !!P.cashapp },
  { id: "venmo", label: "Venmo", enabled: !!P.venmo },
  { id: "zelle", label: "Zelle", enabled: !!P.zelle },
  { id: "card", label: "Card", enabled: !!P.stripeCheckout },
];

function payLink(method: Method, amount: number, note: string): string | null {
  if (method === "cashapp") return `https://cash.app/${P.cashapp}/${amount}`;
  if (method === "venmo")
    return `https://venmo.com/?txn=pay&recipients=${encodeURIComponent(P.venmo)}&amount=${amount}&note=${encodeURIComponent(note)}`;
  if (method === "card") return P.stripeCheckout || null;
  return null;
}

interface Props {
  activity: Activity;
  amount: number;
  /** Total already given (confirmed + pledged) before this gift. */
  before: number;
  onAmount: (n: number) => void;
  onClose: () => void;
  onDone: (unlocked: string | null) => void;
}

export default function GivePanel({ activity, amount, before, onAmount, onClose, onDone }: Props) {
  const id = useId();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [showAmount, setShowAmount] = useState(true);
  const [method, setMethod] = useState<Method>(METHODS.find((m) => m.enabled && m.id !== "card")?.id ?? "card");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const note = `${FUNDRAISER.kidName}'s ${activity.name}`;
  const link = payLink(method, amount, note);
  const cardReady = method !== "card" || !!P.stripeCheckout;

  const handle = method === "cashapp" ? P.cashapp : method === "venmo" ? `@${P.venmo}` : method === "zelle" ? P.zelle : "";

  async function copy() {
    try {
      await navigator.clipboard.writeText(method === "zelle" ? P.zelle : handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError(`Add your name so ${FUNDRAISER.kidName} knows who to thank.`);
    if (!amount || amount < 1) return setError("Pick an amount of at least $1.");
    if (!cardReady) return;
    setError("");
    if (method === "card" && link) {
      // Card: Stripe handles payment and the webhook adds the gift (README step 4).
      window.open(link, "_blank", "noopener");
      return;
    }
    setSending(true);
    try {
      await addGift({ name: name.trim(), amount, activityId: activity.id, method, status: "pledged", showAmount, message: message.trim() || undefined });
    } catch (err) {
      setSending(false);
      return setError((err as Error).message);
    }
    setSending(false);
    const crossed = activity.milestones.find((m) => before < m.amount && before + amount >= m.amount);
    onDone(crossed ? crossed.label : null);
  }

  return (
    <form className="give" onSubmit={submit} aria-labelledby={`${id}-h`}>
      <div className="give-head">
        <h4 id={`${id}-h`}>
          Give to {activity.name}
        </h4>
        <button type="button" className="link-btn" onClick={onClose}>
          Cancel
        </button>
      </div>

      <label className="field">
        <span>Amount</span>
        <div className="money-input">
          <span aria-hidden>$</span>
          <input
            inputMode="numeric"
            value={amount || ""}
            onChange={(e) => onAmount(Number(e.target.value.replace(/\D/g, "")) || 0)}
            aria-label="Amount in dollars"
          />
        </div>
      </label>

      <label className="field">
        <span>Your name for the wall</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Grandma J" maxLength={40} autoComplete="name" />
      </label>

      <label className="field">
        <span>
          A note to {FUNDRAISER.kidName} <em>(optional)</em>
        </span>
        <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Practice every day!" maxLength={80} />
      </label>

      <label className="check">
        <input type="checkbox" checked={showAmount} onChange={(e) => setShowAmount(e.target.checked)} />
        <span>Show my amount on the wall (it counts toward the bar either way)</span>
      </label>

      <fieldset className="methods">
        <legend>How are you sending it?</legend>
        <div className="method-row">
          {METHODS.filter((m) => m.enabled).map((m) => (
            <button
              type="button"
              key={m.id}
              className="method"
              aria-pressed={method === m.id}
              onClick={() => setMethod(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="how">
        {method === "card" ? (
          P.stripeCheckout ? (
            <p>You'll pay securely with Stripe. Your name goes on the wall as soon as the payment clears.</p>
          ) : (
            <p>Card giving opens soon. For now, pick {appNamesText()}.</p>
          )
        ) : (
          <>
            <p>
              <strong>Step 1.</strong> {method === "zelle" ? "In your bank app, Zelle" : "Send"} {money(amount || 0)} to{" "}
              <button type="button" className="handle" onClick={copy}>
                {handle}
                <CopyIcon className="ico-sm" />
              </button>
              {copied && <span className="copied" role="status"> Copied</span>}
            </p>
            {link && (
              <a className="open-app" href={link} target="_blank" rel="noopener noreferrer">
                Open {METHODS.find((m) => m.id === method)?.label}
              </a>
            )}
            <p>
              <strong>Step 2.</strong> Tap the button below. Your name shows as pledged until it's confirmed.
            </p>
          </>
        )}
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button className="btn btn-hot btn-wide" type="submit" disabled={!cardReady || sending}>
        <StarIcon className="ico" />
        {sending ? "Adding you…" : method === "card" ? `Pay ${money(amount || 0)} by card` : `I sent it, add me to the wall`}
      </button>
    </form>
  );
}
