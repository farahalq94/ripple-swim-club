# Ripple Swim Club — design system handoff

Everything a developer needs to build the Ripple enrollment flow. Pulled from the
"Ripple Swim Club" design system artifact on 2026-12-03. Plain CSS + HTML, no framework or build step.

Open `index.html` in a browser to see every token, icon and component.

## What's here

| Path | What |
|---|---|
| `README.md` | The brand book: principles, voice, colour roles, type, layout, motion. **Read first.** |
| `tokens.json` | Source of truth for every token (colour, type, spacing, radius, size, shadow), each with a usage note. |
| `css/tokens.css` | The tokens as CSS custom properties (`--pool`, `--space-16`, `--radius-lg`, `--text-body`…). Generated — don't edit. |
| `css/components.css` | All component classes (`.btn`, `.chip`, `.group`, `.ticket`, …). Loads Inter + Space Grotesk from Google Fonts. |
| `components/<Name>/README.md` | Rules for each component: when to use it, states, copy. |
| `components/<Name>/example.html` | Copy-paste markup for each component. |
| `icons/*.svg` | 12 stroke icons, `stroke="currentColor"` (they take the text colour). |
| `logos/` | The mark (wave on aqua tile) and the lockup. |
| `scripts/` | `build-tokens.mjs` (tokens.json → css/tokens.css), `build-preview.mjs` (rebuilds index.html). |

## Getting started

```html
<link rel="stylesheet" href="design-system/css/tokens.css">
<link rel="stylesheet" href="design-system/css/components.css">

<div class="app">
  <header class="top pad">…StepHeader…</header>
  <main class="pad stack">…cards, chips…</main>
  <footer class="bar pad"><button class="btn">Next: add your child</button></footer>
</div>
```

Order matters: `tokens.css` before `components.css`. `components.css` also sets base `body`,
focus ring and reset styles.

## Rules that matter most

1. **One primary `.btn` per screen**, in the sticky `.bar`. When the user can't continue, keep it visible,
   `disabled`, with a label saying what's missing ("Choose a time to continue").
2. **Selection = `aria-pressed="true"`** on `<button>` chips, group cards and payment methods — the CSS keys off it.
3. **Tap targets ≥ 44px** (`--tap-min`); inputs ≥ 16px text (stops iOS zoom).
4. **Orange (`sun`) only means a gain** — the family discount, "choose this season", savings pills.
5. **Full / unavailable = dashed border** on `full-bg`, never colour alone.
6. **Text on `aqua` and `sun` is always `ink`**, never white.
7. **Motion** (`.pop`, `.sk`, `.spin`) is already switched off under `prefers-reduced-motion`.

## Changing tokens

Edit `tokens.json`, then run:

```bash
node scripts/build-tokens.mjs
```

and to refresh the preview:

```bash
node scripts/build-preview.mjs
```

## Known gaps

- **Light theme only** — the source has no dark theme.
- **No JS components** — just CSS classes and static markup. State (selection, counters, discount maths,
  loading) is up to the app.
- **Live 3D pool in the Hero** (Three.js water) is described in README.md but not included; the CSS lane ropes are the fallback.
- **Fonts load from Google Fonts** at runtime; no font files are bundled.
- The `.ds-frame` class in `components.css` is only for previews — don't use it in the app.
