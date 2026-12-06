import { Icon } from "./Icon";
import { kd } from "@/lib/pricing";

/** The Pay button: lock icon and total; a spinner while paying; says what's missing when it can't be used yet. */
export function PayButton({ total, paying, missing, onPay }: {
  total: number; paying: boolean; missing?: string; onPay: () => void;
}) {
  if (paying) {
    return (
      <button className="btn" disabled style={{ background: "var(--pool)", color: "var(--card)" }} aria-live="polite">
        <span className="spin" /> Processing payment…
      </button>
    );
  }
  return (
    <button className="btn" disabled={!!missing} onClick={onPay}>
      {missing ?? <><Icon name="lock" size={18} /> Pay {kd(total)}</>}
    </button>
  );
}
