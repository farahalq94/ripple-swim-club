Buttons move the parent forward: one solid `.btn` per screen, everything else is secondary.

| Class | Use |
|---|---|
| `.btn` | The single primary action, in the sticky action bar. `pool` ground, white 17px/700 text, `control-lg` tall, full width. |
| `.btn.sm` | Primary action inside a card (54 → 50px, 16px text). |
| `.btn.btn-sun` | "Choose this season" on season cards — a gain, so it's orange. Ink text. Hover `sun-hover`. |
| `.btn-aqua` | Only on the `pool` hero ("See open seasons"). Ink text. |
| `.btn-ghost` | Secondary choice: "Add to calendar", "Join the waitlist", "Text me when it opens". 1.5px `line` border. |
| `.link-btn` | Optional extras inside a form ("Add a health note"). Still 44px tall. |
| `:disabled` | `off` ground with `off-ink` text. Keep it visible and make the label say what's missing. |

- Labels name the outcome and may carry the price: "Pay KD 63", "Try again · KD 63".
- Trailing arrow icon on "next" buttons; leading icon (lock, calendar, plus) when it explains the action.
- While working, swap the label for `<span class="spin"></span> Processing payment…` and disable the button.
- Consumer provides: the label, icon SVG, and a `<button>` (or `<a>` for `.btn-aqua` anchors).
