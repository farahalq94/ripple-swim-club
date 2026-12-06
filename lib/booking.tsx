"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { GroupId, PeriodId, SeasonId, ShiftId } from "./data";

export type Child = { firstName: string; grade: string; school: string; group: GroupId | null; health: string };

export type Booking = {
  season: SeasonId | null;
  period: PeriodId | null;
  shift: ShiftId | null;
  group: GroupId | null; // the group picked on the class screen; Child 1 starts in it
  children: Child[];
  parentName: string;
  mobile: string;
  method: "apple" | "knet" | "card" | null;
  confirmation: { ref: string; paid: number } | null;
};

export const emptyChild = (group: GroupId | null = null): Child => ({ firstName: "", grade: "", school: "", group, health: "" });

const initial: Booking = {
  season: null, period: null, shift: null, group: null,
  children: [emptyChild()], parentName: "", mobile: "", method: null, confirmation: null,
};

type Ctx = { booking: Booking; ready: boolean; update: (patch: Partial<Booking>) => void; reset: () => void };
const BookingContext = createContext<Ctx | null>(null);
const KEY = "ripple-booking-v1";

/** Holds the booking in memory and in sessionStorage, so a refresh mid-journey keeps the parent's answers. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<Booking>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setBooking({ ...initial, ...JSON.parse(saved) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) sessionStorage.setItem(KEY, JSON.stringify(booking));
  }, [booking, ready]);

  const update = useCallback((patch: Partial<Booking>) => setBooking((b) => ({ ...b, ...patch })), []);
  const reset = useCallback(() => setBooking(initial), []);
  const value = useMemo(() => ({ booking, ready, update, reset }), [booking, ready, update, reset]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
