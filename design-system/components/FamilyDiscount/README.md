The three stages of the family discount: announced, teased, then celebrated.

1. **Promo** (`.promo`, Home): solid `promo-bg`, `promo-line` border, `sun` icon tile with the star. States the rule once: 2 children 10%, 3+ 15%.
2. **Teaser** (`.teaser`, Children screen with one child): dashed `teaser-line` border — dashed = "not yet yours".
3. **Reward** (`.reward`, two or more children): `sun-soft` panel with a 2px `sun` border, a 62px round `.badge` showing `−10%` / `−15%`, "Family discount unlocked!", the amount saved, and a `.hint` nudging to the next tier ("Add a 3rd child to save 15%" / "Best family rate applied."). Animates in with `.pop`; `role="status"` announces it.

The discount must be visible before Pay: it also appears as a `.disc` line in the Ticket and a `.save` pill in the ActionBar.
