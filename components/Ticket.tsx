import type { ReactNode } from "react";
import { kd, type Quote } from "@/lib/pricing";

/** The order summary, styled as a lane booking slip with the class time huge in the header. */
export function Ticket({ lines, time, rows, quote, done }: {
  lines: string[]; time: string; rows: ReactNode; quote: Quote; done?: boolean;
}) {
  return (
    <div className="ticket">
      <div className="head">
        <div>{lines.map((l) => <small key={l}>{l}</small>)}</div>
        <span className="big">{time}</span>
      </div>
      <div className="body">
        {rows}
        {quote.discount > 0 && !done && (
          <div className="row disc">
            <span style={{ display: "flex", gap: 8, alignItems: "center" }}><span className="mini">−{quote.percent}%</span>Family discount</span>
            <span>−{kd(quote.discount)}</span>
          </div>
        )}
        <div className="row total">
          <span style={{ fontWeight: 700 }}>{done ? "Paid" : "Total"}</span>
          <span className="disp" style={{ fontSize: 26 }}>{kd(quote.total)}</span>
        </div>
        {done && quote.discount > 0 && <div className="ok-line">You saved {kd(quote.discount)} with the family discount.</div>}
      </div>
    </div>
  );
}
