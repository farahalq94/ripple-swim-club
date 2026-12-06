# Ripple Swim Club — enrollment site

A phone-first Next.js site where a parent books swim classes: season → weeks, time, group → children → family discount → pay → confirmation.
Styled entirely by the design system in [design-system/](design-system/HANDOFF.md).

**Demo only:** no database, no accounts, no real payments. Seasons, prices and seats live in `lib/data.ts`; the booking is kept in the browser tab (sessionStorage) until you press Done.

## Live site

https://ripple-swim-club-five.vercel.app — every push to `main` deploys there automatically (Vercel is connected to this repo).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 (on your phone: http://<your-computer's-IP>:3000 on the same Wi-Fi).

## Where things are

| Path | What |
|---|---|
| `app/page.tsx` | Home: hero, family-discount promo, season cards |
| `app/book/page.tsx` | Step 1: weeks, time, group (full groups offer another time or the waitlist) |
| `app/children/page.tsx` | Step 2: how many children, each child's details, the family discount, parent name + mobile |
| `app/pay/page.tsx` | Step 3: ticket summary, payment method, Pay (simulated) |
| `app/done/page.tsx` | Confirmation: toast, "You're enrolled!", ticket, Add to calendar |
| `components/` | Reusable pieces (see below) |
| `lib/data.ts` | Seasons, periods, times, groups, seats |
| `lib/pricing.ts` | Family discount (2 children 10%, 3+ 15%) and `KD` formatting |
| `lib/booking.tsx` | Booking state shared by all screens |

## Components

`SeasonCard`, `ChipRow` (period/time chips and group chips), `GroupCard`, `ChildStepper`, `ChildCard`,
`DiscountBadge` + `FamilyDiscount` + `DiscountPromo`, `Ticket`, `PaymentMethods`, `PayButton`,
`ConfirmationToast`, `StepHeader`, `ActionBar`, `Hero`, `Icon`.

## Try the edge cases

- **Full group:** Winter term → Evening 18:30 → Dolphins is full; try the suggested time or join the waitlist.
- **Discount:** on the children step, press + once for 10%, twice for 15%.
- **Coming soon:** Summer camp → "Text me when it opens".
