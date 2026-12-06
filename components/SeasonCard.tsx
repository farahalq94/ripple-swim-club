import { Icon } from "./Icon";
import { kd } from "@/lib/pricing";
import type { Season } from "@/lib/data";

/** A season on the home list: status tag, price, name, dates and one button. */
export function SeasonCard({ season, fromPrice, onChoose, notified, onNotify }: {
  season: Season; fromPrice: number; onChoose: () => void; notified: boolean; onNotify: () => void;
}) {
  const open = season.status === "open";
  return (
    <article className="card stack" style={{ gap: 10 }}>
      <div className="row" style={{ alignItems: "center" }}>
        {open ? <span className="tag open">Open now</span> : <span className="tag soon">Coming soon</span>}
        <span className="muted" style={{ fontSize: 14 }}>{open ? `From ${kd(fromPrice)}` : `Opens ${season.opens}`}</span>
      </div>
      <div>
        <h3 className="disp" style={{ fontSize: 22 }}>{season.name}</h3>
        <div className="muted" style={{ fontSize: 15 }}>{season.dates} · {season.days}</div>
      </div>
      {open ? (
        <button className="btn sm btn-sun" onClick={onChoose}>Choose {season.name} <Icon name="arrow-right" /></button>
      ) : notified ? (
        <div className="ok-line" role="status"><Icon name="check" size={18} /> We&apos;ll text you when it opens</div>
      ) : (
        <button className="btn-ghost" onClick={onNotify}>Text me when it opens</button>
      )}
    </article>
  );
}
