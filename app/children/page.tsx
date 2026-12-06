"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { StepHeader } from "@/components/StepHeader";
import { ActionBar } from "@/components/ActionBar";
import { ChildStepper } from "@/components/ChildStepper";
import { ChildCard } from "@/components/ChildCard";
import { FamilyDiscount } from "@/components/DiscountBadge";
import { Icon } from "@/components/Icon";
import { byId, seatsLeft, type GroupId } from "@/lib/data";
import { emptyChild, useBooking, type Child } from "@/lib/booking";
import { quote } from "@/lib/pricing";

const mobileOk = (m: string) => m.replace(/\D/g, "").length >= 8;

export default function Children() {
  const router = useRouter();
  const { booking, ready, update } = useBooking();
  const season = byId.season(booking.season);
  const period = byId.period(booking.period);
  const shift = byId.shift(booking.shift);

  useEffect(() => {
    if (ready && (!season || !period || !shift || !booking.group)) router.replace(season ? "/book" : "/");
  }, [ready, season, period, shift, booking.group, router]);
  if (!ready || !season || !period || !shift) return null;

  const kids = booking.children;
  const q = quote(period.price, kids.length);

  // Seats left for a group, minus the other children already placed in it.
  const seatsFor = (index: number) => (g: GroupId) =>
    seatsLeft(season.id, shift.id, g) - kids.filter((c, i) => i !== index && c.group === g).length;

  const setCount = (n: number) => {
    if (n > kids.length) {
      // A new child starts in the class group if there's still room, otherwise unpicked.
      const g = booking.group && seatsFor(-1)(booking.group) > 0 ? booking.group : null;
      update({ children: [...kids, emptyChild(g)] });
    } else update({ children: kids.slice(0, n) });
  };
  const setChild = (i: number, c: Child) => update({ children: kids.map((k, j) => (j === i ? c : k)) });

  const missing = (() => {
    for (const [i, c] of kids.entries()) {
      if (!c.firstName.trim()) return `Add Child ${i + 1}'s first name`;
      if (!c.group) return `Choose a group for ${c.firstName.trim()}`;
    }
    if (!booking.parentName.trim()) return "Add your name";
    if (!mobileOk(booking.mobile)) return "Add your mobile number";
    return null;
  })();

  return (
    <>
      <StepHeader title="Your children" step={2} backHref="/book" />
      <main className="screen pad">
        <section className="card row" style={{ alignItems: "center" }}>
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>How many children?</h2>
          <ChildStepper value={kids.length} onChange={setCount} />
        </section>

        <FamilyDiscount count={kids.length} percent={q.percent} saved={q.discount} onAddChild={() => setCount(kids.length + 1)} />

        {kids.map((c, i) => (
          <ChildCard key={i} index={i} child={c} time={shift.time} seatsFor={seatsFor(i)} onChange={(nc) => setChild(i, nc)} />
        ))}

        <section className="card stack" aria-label="Your details">
          <h2 className="disp" style={{ fontSize: 19 }}>You</h2>
          <label className="f">Your name
            <input className="in-f" value={booking.parentName} autoComplete="name" placeholder="e.g. Huda Al-Sabah"
              onChange={(e) => update({ parentName: e.target.value })} />
          </label>
          <label className="f">Mobile <span className="muted" style={{ fontSize: 12, fontWeight: 400, marginTop: -4 }}>We text the confirmation here.</span>
            <input className="in-f" type="tel" inputMode="tel" autoComplete="tel" value={booking.mobile} placeholder="e.g. 9xxx xxxx"
              onChange={(e) => update({ mobile: e.target.value })} />
          </label>
        </section>
      </main>
      <ActionBar quote={q}>
        <button className="btn" disabled={!!missing} onClick={() => router.push("/pay")}>
          {missing ?? <>Next: review &amp; pay <Icon name="arrow-right" /></>}
        </button>
      </ActionBar>
    </>
  );
}
