A 44px square icon-only button, used for Back in the header and for the child counter (stepper).

- `.icon-btn`: `card` ground, 1px `line` border, `radius-md`. `.icon-btn.solid`: `pool` ground with white icon, for the "add" side of a stepper.
- Disabled (`:disabled`) drops to 40% opacity — e.g. "remove" when only one child is left.
- Always give an `aria-label` ("Back", "Add a child").
- The stepper is `.counter` > minus button, `.num` (display 26px, `aria-live="polite"`), plus button.
