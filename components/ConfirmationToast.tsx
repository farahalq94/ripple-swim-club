"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/** Slides in at the top after payment, then gets out of the way. Announced to screen readers. */
export function ConfirmationToast({ message, detail, duration = 4500 }: { message: string; detail?: string; duration?: number }) {
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShown(false), duration);
    return () => clearTimeout(t);
  }, [duration]);
  return (
    <div className={`toast${shown ? " in" : ""}`} role="status" aria-live="polite">
      <span className="toast-ic"><Icon name="check" size={18} /></span>
      <div><strong>{message}</strong>{detail && <div className="toast-d">{detail}</div>}</div>
      <button type="button" className="toast-x" aria-label="Dismiss" onClick={() => setShown(false)}>×</button>
    </div>
  );
}
