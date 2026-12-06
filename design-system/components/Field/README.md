Labelled text input, select and textarea, stacked in a card.

- `label.f` wraps its control: label 14px/600 above, gap `space-6`. Controls are `.in-f`: `control-md` (50px), 1.5px `line` border, `radius-md`, 16px text (prevents iOS zoom).
- `textarea.in-f` grows with rows, padding 12/14, no resize handle.
- Two short fields side by side: `.two` grid.
- Optional fields say "optional" in muted 12px after the label; truly optional groups (health notes) hide behind a `.link-btn` until asked for.
- Keep forms tiny: parent details are name and mobile only. Validation is said in the primary button's disabled label ("Add Child 1's first name"), not in red text under fields.
