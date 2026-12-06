A class group by age and level, with live seats left; the full state offers a way out.

- `.group` button: name in `card-title` with the age range in body 14px/500, a one-line description, and a `.pill` on the right.
- Pill text: "Pick a time" before a shift is chosen, "n seats left", "1 seat left". 2 or fewer seats → `.pill.low` (orange tint).
- Selected → solid `pool`; its pill flips to `aqua` with ink text.
- Full → not a button but `.full`: dashed `full-line` border on `full-bg`, a `.pill.is-full` "Full", then the nearest open time as `.btn.sm` ("Try Afternoon 16:30 · 4 seats") and a ghost "Join the waitlist". After joining, show an `.ok-line` with a check: "You're on the waitlist. We'll text you if a seat opens."
