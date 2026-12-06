import type { ReactNode } from "react";
import { kd, type Quote } from "@/lib/pricing";

/** Sticky bottom bar holding the screen's one primary button, with an optional running total. */
export function ActionBar({ quote, children }: { quote?: Quote; children: ReactNode }) {
  return (
    <footer className="bar pad">
      {quote && (
        <div className="sum" aria-live="polite">
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="muted" style={{ fontSize: 14 }}>Total</span>
            {quote.discount > 0 && <s>{kd(quote.subtotal)}</s>}
            <span className="disp" style={{ fontSize: 22, fontVariantNumeric: "tabular-nums" }}>{kd(quote.total)}</span>
          </div>
          {quote.discount > 0 && <span className="save">You save {kd(quote.discount)}</span>}
        </div>
      )}
      {children}
    </footer>
  );
}
