"use client";
import Link from "next/link";
import { Icon } from "./Icon";
import { useScrollTop } from "@/lib/useScrollTop";

const steps = ["Class", "Children", "Pay"];

/** Sticky header on booking screens: Back, title, "n/3" and the three-step progress bar. */
export function StepHeader({ title, step, backHref }: { title: string; step: 1 | 2 | 3; backHref: string }) {
  useScrollTop();
  return (
    <header className="top pad">
      <div className="top-row">
        <Link className="icon-btn" href={backHref} aria-label="Back"><Icon name="back" size={22} /></Link>
        <h1 className="disp" style={{ fontSize: 18 }}>{title}</h1>
        <div className="muted" style={{ width: 44, textAlign: "right", fontSize: 13, fontWeight: 600 }} aria-label={`Step ${step} of 3`}>{step}/3</div>
      </div>
      <div className="steps" aria-hidden="true">
        {steps.map((s, i) => (
          <div key={s} className={`step${i < step ? " on" : ""}${i === step - 1 ? " cur" : ""}`}><i />{s}</div>
        ))}
      </div>
    </header>
  );
}
