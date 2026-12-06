A season on the home list: status tag, price from, name, dates and one button.

- `.card.stack` (gap `space-10`). Top row: `.tag.open` or `.tag.soon` on the left, "From KD 35" / "Opens Apr 1" muted on the right.
- Name in `title` (display 22px), dates in `body-sm` muted.
- Open season: `.btn.sm.btn-sun` "Choose <season>". Not open: `.btn-ghost` "Text me when it opens", which turns into a check + "We'll text you when it opens".
- Loading: three skeleton cards (see Loading). Empty: one card saying "No seasons open — get notified".
