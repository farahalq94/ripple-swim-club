One-tap choice tiles laid three across: period chips, shift chips with a big time, and compact group chips.

- `.chip` in a `.grid3`: `card` ground, 1.5px `line` border, `radius-lg`, min height `chip-min`. Selected = `aria-pressed="true"` → solid `pool` with white text.
- Shift chips put the time in `.t` (`time-chip`, display 27px, tabular) between a label and "45 min".
- `.gchip` is the compact version inside a child card (52px, centred). A full group is `disabled`: dashed `full-line` border on `full-bg`, label "Full".
- Always exactly one selected per row; use `<button aria-pressed>` so screen readers announce it.
