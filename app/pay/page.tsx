"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { StepHeader } from "@/components/StepHeader";
import { ActionBar } from "@/components/ActionBar";
import { Ticket } from "@/components/Ticket";
import { PaymentMethods } from "@/components/PaymentMethods";
import { PayButton } from "@/components/PayButton";
import { byId } from "@/lib/data";
import { useBooking } from "@/lib/booking";
import { kd, quote } from "@/lib/pricing";

export default function Pay() {
  const router = useRouter();
  const { booking, ready, update } = useBooking();
  const [paying, setPaying] = useState(false);
  const season = byId.season(booking.season);
  const period = byId.period(booking.period);
  const shift = byId.shift(booking.shift);
  const complete = booking.children.every((c) => c.firstName.trim() && c.group) && booking.parentName.trim();

  useEffect(() => {
    if (!ready) return;
    if (booking.confirmation) router.replace("/done");
    else if (!season || !period || !shift) router.replace("/");
    else if (!complete) router.replace("/children");
  }, [ready, booking.confirmation, season, period, shift, complete, router]);
  if (!ready || !season || !period || !shift || booking.confirmation) return null;

  const q = quote(period.price, booking.children.length);

  // Demo only: no real payment is taken. Waits like a payment would, then confirms.
  const pay = () => {
    setPaying(true);
    setTimeout(() => {
      const ref = `R-${Math.floor(10000 + Math.random() * 89999)}`;
      update({ confirmation: { ref, paid: q.total } });
      router.push("/done");
    }, 1600);
  };

  return (
    <>
      <StepHeader title="Review & pay" step={3} backHref="/children" />
      <main className="screen pad">
        <Ticket lines={[`${season.name} · ${period.label}`, `${shift.label} · ${season.days}`]} time={shift.time} quote={q}
          rows={booking.children.map((c, i) => (
            <div className="row" key={i}>
              <span><strong>{c.firstName.trim()}</strong> <span className="muted">· {byId.group(c.group)?.name}</span></span>
              <span>{kd(period.price)}</span>
            </div>
          ))} />
        <PaymentMethods value={booking.method} onChange={(m) => update({ method: m })} />
        <p className="muted" style={{ fontSize: 14, margin: 0 }}>
          {period.lessons} lessons per child, 45 minutes each. Arrive 10 minutes early. Demo site: no money is taken.
        </p>
      </main>
      <ActionBar quote={q}>
        <PayButton total={q.total} paying={paying} missing={booking.method ? undefined : "Choose how to pay"} onPay={pay} />
      </ActionBar>
    </>
  );
}
