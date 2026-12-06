// Family discount: 2 children save 10%, 3 or more save 15%.
export function discountPercent(children: number): 0 | 10 | 15 {
  if (children >= 3) return 15;
  if (children === 2) return 10;
  return 0;
}

export type Quote = { subtotal: number; percent: number; discount: number; total: number };

/** All money is worked out in fils (1/1000 KD) so totals never drift. */
export function quote(pricePerChild: number, children: number): Quote {
  const percent = discountPercent(children);
  const sub = Math.round(pricePerChild * 1000) * children;
  const disc = Math.round((sub * percent) / 100);
  return { subtotal: sub / 1000, percent, discount: disc / 1000, total: (sub - disc) / 1000 };
}

/** "KD 35", "KD 31.50" — a decimal only when needed. */
export function kd(amount: number): string {
  return `KD ${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}
