"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { StepHeader } from "@/components/StepHeader";
import { ActionBar } from "@/components/ActionBar";
import { ChipRow } from "@/components/Chips";
import { GroupCard, seatsText } from "@/components/GroupCard";
import { Icon } from "@/components/Icon";
import { byId, groups, periods, seatsLeft, shifts, type GroupId, type ShiftId } from "@/lib/data";
import { useBooking } from "@/lib/booking";
import { kd } from "@/lib/pricing";

export default function PickClass() {
  const router = useRouter();
  const { booking, ready, update } = useBooking();
  const [waitlist, setWaitlist] = useState<string[]>([]);
  const season = byId.season(booking.season);

  useEffect(() => { if (ready && (!season || season.status !== "open")) router.replace("/"); }, [ready, season, router]);
  if (!ready || !season) return null;

  const { period, shift, group } = booking;
  const seats = (s: ShiftId, g: GroupId) => seatsLeft(season.id, s, g);

  // For a full group, the nearest other time that still has seats.
  const nearestOpen = (g: GroupId) => {
    if (!shift) return undefined;
    const i = shifts.findIndex((s) => s.id === shift);
    return [...shifts].map((s, j) => ({ s, d: Math.abs(j - i) })).filter(({ s }) => s.id !== shift && seats(s.id, g) > 0)
      .sort((a, b) => a.d - b.d)[0]?.s;
  };

  const missing = !period ? "Choose weeks to continue" : !shift ? "Choose a time to continue" : !group ? "Choose a group to continue" : null;

  const next = () => {
    // Child 1 starts in the group picked here; other children keep their choice unless it's now full.
    const children = booking.children.map((c, i) =>
      i === 0 ? { ...c, group } : c.group && seats(shift!, c.group) > 0 ? c : { ...c, group: null });
    update({ children });
    router.push("/children");
  };

  return (
    <>
      <StepHeader title={season.name} step={1} backHref="/" />
      <main className="screen pick pad">
        <section className="sec">
          <h2>1. Which weeks?</h2>
          <ChipRow label="Which weeks" value={period} onChange={(p) => update({ period: p })}
            options={periods.map((p) => ({
              id: p.id, label: `${p.label}, ${p.lessons} lessons, ${kd(p.price)}`,
              content: <><b>{p.label}</b><small>{p.lessons} lessons</small><span className="price">{kd(p.price)}</span></>,
            }))} />
        </section>

        <section className="sec">
          <h2>2. What time?</h2>
          <ChipRow label="What time" value={shift} onChange={(s) => update({ shift: s, group: group && seats(s, group) > 0 ? group : null })}
            options={shifts.map((s) => ({
              id: s.id, label: `${s.label}, ${s.time}, 45 minutes`,
              content: <><small style={{ fontWeight: 600 }}>{s.label}</small><span className="t">{s.time}</span><small>45 min</small></>,
            }))} />
          <p className="muted" style={{ fontSize: 14, margin: "8px 0 0" }}>{season.days} · {season.dates}</p>
        </section>

        <section className="sec">
          <h2>3. Which group?</h2>
          <div className="stack" style={{ gap: 10 }}>
            {groups.map((g) => {
              if (!shift) {
                return (
                  <div key={g.id} className="group">
                    <div><div className="n">{g.name} <span>{g.ages}</span></div><div style={{ fontSize: 14, opacity: 0.85 }}>{g.blurb}</div></div>
                    <span className="pill">Pick a time</span>
                  </div>
                );
              }
              const alt = nearestOpen(g.id);
              return (
                <GroupCard key={g.id} name={g.name} ages={g.ages} blurb={g.blurb} seats={seats(shift, g.id)} selected={group === g.id}
                  onSelect={() => update({ group: g.id })} time={byId.shift(shift)!.time}
                  alternative={alt && { label: `Try ${alt.label} ${alt.time} · ${seatsText(seats(alt.id, g.id)).replace(" left", "")}`, onTry: () => update({ shift: alt.id, group: g.id }) }}
                  waitlisted={waitlist.includes(`${shift}-${g.id}`)} onWaitlist={() => setWaitlist((w) => [...w, `${shift}-${g.id}`])} />
              );
            })}
          </div>
        </section>
      </main>
      <ActionBar>
        <button className="btn" disabled={!!missing} onClick={next}>
          {missing ?? <>Next: add your child <Icon name="arrow-right" /></>}
        </button>
      </ActionBar>
    </>
  );
}
