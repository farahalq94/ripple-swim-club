"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Hero } from "@/components/Hero";
import { SeasonCard } from "@/components/SeasonCard";
import { DiscountPromo } from "@/components/DiscountBadge";
import { fromPrice, seasons, type SeasonId } from "@/lib/data";
import { useBooking } from "@/lib/booking";

export default function Home() {
  const router = useRouter();
  const { booking, reset, update } = useBooking();
  const [notified, setNotified] = useState<string[]>([]);

  const choose = (id: SeasonId) => {
    // A new season starts a fresh class choice, but keeps any children already typed in.
    if (booking.confirmation) { reset(); update({ season: id }); }
    else if (booking.season !== id) update({ season: id, period: null, shift: null, group: null });
    router.push("/book");
  };

  return (
    <main style={{ flex: 1 }}>
      <Hero />
      <div className="pad stack" style={{ paddingBlock: "var(--space-22)" }} id="seasons">
        <DiscountPromo />
        <h2 className="title">Choose a season</h2>
        {seasons.map((s) => (
          <SeasonCard key={s.id} season={s} fromPrice={fromPrice} onChoose={() => choose(s.id)}
            notified={notified.includes(s.id)} onNotify={() => setNotified((n) => [...n, s.id])} />
        ))}
        <p className="foot">Questions? Call the pool desk, 9 am – 8 pm.</p>
      </div>
    </main>
  );
}
