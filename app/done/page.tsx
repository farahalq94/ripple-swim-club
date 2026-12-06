"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ActionBar } from "@/components/ActionBar";
import { Ticket } from "@/components/Ticket";
import { ConfirmationToast } from "@/components/ConfirmationToast";
import { useScrollTop } from "@/lib/useScrollTop";
import { Icon } from "@/components/Icon";
import { byId } from "@/lib/data";
import { useBooking } from "@/lib/booking";
import { kd, quote } from "@/lib/pricing";

export default function Done() {
  const router = useRouter();
  const { booking, ready, reset } = useBooking();
  useScrollTop();
  const season = byId.season(booking.season);
  const period = byId.period(booking.period);
  const shift = byId.shift(booking.shift);
  const conf = booking.confirmation;

  useEffect(() => { if (ready && (!conf || !season || !period || !shift)) router.replace("/"); }, [ready, conf, season, period, shift, router]);
  if (!ready || !conf || !season || !period || !shift) return null;

  const q = quote(period.price, booking.children.length);
  const names = booking.children.map((c) => c.firstName.trim());

  const addToCalendar = () => {
    // A one-off event for the first lesson; the parent's calendar app takes it from there.
    const [h, m] = shift.time.split(":");
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ripple Swim Club//EN", "BEGIN:VEVENT",
      `UID:${conf.ref}@ripple.example`, `DTSTAMP:${stamp}`,
      `DTSTART:20270105T${h}${m}00`, `DURATION:PT45M`,
      `SUMMARY:Swim class – ${names.join(" & ")}`,
      `DESCRIPTION:${season.name}, ${period.label}, ${season.days}. Booking ${conf.ref}. Arrive 10 minutes early.`,
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "ripple-swim-class.ics";
    a.click();
  };

  const done = () => { reset(); router.push("/"); };

  return (
    <>
      <ConfirmationToast message="Payment received" detail={`${kd(conf.paid)} · Booking ${conf.ref}`} />
      <main className="screen pad" style={{ paddingTop: "max(var(--space-36), env(safe-area-inset-top, 0px))" }}>
        <div className="stack" style={{ alignItems: "center", textAlign: "center", gap: 12 }}>
          <div className="check pop"><Icon name="check" size={50} /></div>
          <h1 className="disp" role="status" style={{ fontSize: 32, letterSpacing: "-.5px" }}>You&apos;re enrolled!</h1>
          <p className="muted" style={{ margin: 0 }}>
            We received <strong style={{ color: "var(--ink)" }}>{kd(conf.paid)}</strong>. A confirmation is on its way to your phone by SMS.
          </p>
        </div>
        <Ticket done lines={[`Booking no. ${conf.ref}`, `${season.name} · ${season.days}`]} time={shift.time} quote={q}
          rows={booking.children.map((c, i) => (
            <div className="kid-ok" key={i}>
              <span><Icon name="check" size={18} /></span>
              <span><strong>{c.firstName.trim()}</strong> <span className="muted">· {byId.group(c.group)?.name}</span></span>
            </div>
          ))} />
        <div className="card" style={{ fontSize: 15 }}>
          <strong>Before the first lesson</strong>
          <p className="muted" style={{ margin: "4px 0 0" }}>Arrive 10 minutes early. Bring a swimsuit, cap and towel. Starts {season.dates.split(" – ")[0]}.</p>
        </div>
      </main>
      <ActionBar>
        <button className="btn" onClick={done}>Done</button>
        <button className="btn-ghost" onClick={addToCalendar}><Icon name="calendar" size={18} /> Add to calendar</button>
      </ActionBar>
    </>
  );
}
