import { Icon } from "./Icon";

export function seatsText(n: number) {
  return n === 1 ? "1 seat left" : `${n} seats left`;
}

/** A class group with live seats left. Full groups show a way out: the nearest open time, or the waitlist. */
export function GroupCard({ name, ages, blurb, seats, selected, onSelect, alternative, onWaitlist, waitlisted, time }: {
  name: string; ages: string; blurb: string; seats: number; selected: boolean; onSelect: () => void;
  alternative?: { label: string; onTry: () => void }; onWaitlist: () => void; waitlisted: boolean; time: string;
}) {
  if (seats <= 0) {
    return (
      <div className="full">
        <div className="row" style={{ alignItems: "flex-start" }}>
          <div>
            <div className="disp" style={{ fontSize: 19 }}>{name} <span style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500 }}>{ages}</span></div>
            <div style={{ fontSize: 14 }}>This time is full.</div>
          </div>
          <span className="pill is-full">Full</span>
        </div>
        {alternative && <button className="btn sm" onClick={alternative.onTry}>{alternative.label}</button>}
        {waitlisted ? (
          <div className="ok-line" role="status"><Icon name="check" size={18} /> You&apos;re on the waitlist. We&apos;ll text you if a seat opens.</div>
        ) : (
          <button className="btn-ghost" style={{ height: 44, fontSize: 15 }} onClick={onWaitlist}>Join the waitlist for {time}</button>
        )}
      </div>
    );
  }
  return (
    <button type="button" className="group" aria-pressed={selected} onClick={onSelect}>
      <div>
        <div className="n">{name} <span>{ages}</span></div>
        <div style={{ fontSize: 14, opacity: 0.85 }}>{blurb}</div>
      </div>
      <span className={`pill${seats <= 2 ? " low" : ""}`}>{seatsText(seats)}</span>
    </button>
  );
}
