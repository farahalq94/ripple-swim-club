The sticky header on every booking screen: Back, the screen's title, "n/3", and a three-segment progress bar.

- Steps are always Class → Children → Pay. Completed and current steps are `.step.on` (`pool` bar, `ink` label); the current one adds `.cur` (bold).
- Title in the display face, 18px.
- Hidden on Home and Confirmation; those screens have no back step.
- Sticks below the safe-area inset (`top: env(safe-area-inset-top)` in the product).
