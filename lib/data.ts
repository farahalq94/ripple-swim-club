// Demo data for the enrollment flow. No database yet: edit here to change seasons, prices or seats.

export type SeasonId = "winter" | "spring" | "summer";
export type PeriodId = "w1-4" | "w5-8" | "full";
export type ShiftId = "morning" | "afternoon" | "evening";
export type GroupId = "ducklings" | "turtles" | "dolphins";

export type Season = {
  id: SeasonId;
  name: string;
  dates: string;
  days: string;
  status: "open" | "soon";
  opens?: string;
};

export const seasons: Season[] = [
  { id: "winter", name: "Winter term", dates: "Jan 5 – Mar 1", days: "Mon & Wed", status: "open" },
  { id: "spring", name: "Spring term", dates: "Mar 15 – May 10", days: "Sun & Tue", status: "open" },
  { id: "summer", name: "Summer camp", dates: "Jun 14 – Aug 20", days: "Sun – Thu", status: "soon", opens: "Apr 1" },
];

export const periods: { id: PeriodId; label: string; lessons: number; price: number }[] = [
  { id: "w1-4", label: "Weeks 1–4", lessons: 8, price: 35 },
  { id: "w5-8", label: "Weeks 5–8", lessons: 8, price: 35 },
  { id: "full", label: "Full term", lessons: 16, price: 65 },
];

export const shifts: { id: ShiftId; label: string; time: string }[] = [
  { id: "morning", label: "Morning", time: "09:00" },
  { id: "afternoon", label: "Afternoon", time: "16:30" },
  { id: "evening", label: "Evening", time: "18:30" },
];

export const groups: { id: GroupId; name: string; ages: string; blurb: string }[] = [
  { id: "ducklings", name: "Ducklings", ages: "3–5 yrs", blurb: "Water confidence and play" },
  { id: "turtles", name: "Turtles", ages: "6–8 yrs", blurb: "Float, kick and first strokes" },
  { id: "dolphins", name: "Dolphins", ages: "9–12 yrs", blurb: "Strokes, laps and diving" },
];

// Seats left per season → shift → group. 0 = full.
const seatTable: Record<"winter" | "spring", Record<ShiftId, Record<GroupId, number>>> = {
  winter: {
    morning: { ducklings: 1, turtles: 6, dolphins: 4 },
    afternoon: { ducklings: 3, turtles: 5, dolphins: 4 },
    evening: { ducklings: 2, turtles: 7, dolphins: 0 },
  },
  spring: {
    morning: { ducklings: 8, turtles: 8, dolphins: 6 },
    afternoon: { ducklings: 0, turtles: 2, dolphins: 5 },
    evening: { ducklings: 4, turtles: 6, dolphins: 3 },
  },
};

export function seatsLeft(season: SeasonId, shift: ShiftId, group: GroupId): number {
  if (season === "summer") return 0;
  return seatTable[season][shift][group];
}

export const byId = {
  season: (id?: SeasonId | null) => seasons.find((s) => s.id === id),
  period: (id?: PeriodId | null) => periods.find((p) => p.id === id),
  shift: (id?: ShiftId | null) => shifts.find((s) => s.id === id),
  group: (id?: GroupId | null) => groups.find((g) => g.id === id),
};

export const fromPrice = Math.min(...periods.map((p) => p.price));
