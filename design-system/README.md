# Ripple Swim Club

A calm, quick enrollment system for a kids' swim club: deep pool blue, aqua accents, huge readable times and one obvious next step on every screen. Built for a parent on a phone, one hand free, about 30 seconds to spare.

Extracted from `site/index.html` (the clickable enrollment flow) and `references-and-crafts.md` (the design brief). Light theme only, as in the source.

## Principles

1. **One obvious next step.** Every screen has exactly one sticky primary button in the bottom bar (`.bar` + `.btn`). When the parent can't continue yet, the button stays visible, disabled, and its label says what's missing: "Choose a time to continue", "Add Child 2's first name".
2. **Read it with a toddler on your arm.** Times are set huge in the display face (`time-chip` 27px, `ticket-time` 36px, tabular numerals). Tap targets are never under `tap-min` (44px). Primary buttons are `control-lg` (54px).
3. **Taps, not typing.** Choices are chips and cards (`.chip`, `.group`, `.gchip`, `.method`) in one row. No dropdowns except the grade picker, no search, no menus.
4. **The discount is a reward, not small print.** It's announced on the home screen (promo), teased with one child (teaser), and celebrated in `sun` orange with a round badge when a second child is added. It's shown before payment, never after.
5. **Every state says what to do next.** Loading shows skeletons plus a sentence. A full group offers the nearest open time and a waitlist. A failed payment says you were not charged, that seats are held, and how to retry.

## Voice and content

- Plain, warm, second person: "Pick a season, a time and a group, then pay. No phone calls needed."
- Headings are questions the parent answers: "1. Which weeks?", "2. What time?", "3. Which group?", "How many children?"
- Buttons name the outcome: "Next: add your child", "Next: review & pay", "Pay KD 63", "Try again · KD 63".
- Numbers are concrete: "3 seats left", "You save KD 7", "Arrive 10 minutes early".
- Currency is written `KD 35`; a decimal only when needed (`KD 31.50`). Use `−` (minus sign) for discounts: `−10%`.
- No exclamation marks except the two moments of delight: "Family discount unlocked!" and "You're enrolled!".
- Never: log-in, accounts, passwords, admin, menus with many links.

## Colour

| Role | Tokens | Rule |
|---|---|---|
| Brand water | `pool`, `pool-deep`, `pool-mid` | `pool` is the one primary action colour and the selected state of every chip and card. White (`card`) text on it, `hero-text` for secondary lines. |
| Accent | `aqua`, `aqua-soft`, `aqua-ink` | `aqua` for the hero button, brand tile, lane ropes and the focus ring. Always `ink` text on `aqua`, never white. Tints use `aqua-soft` with `aqua-ink`. |
| Reward | `sun`, `sun-soft`, `sun-ink`, `promo-*`, `teaser-*`, `low-*` | Orange means "you gain something" (discount, choose this season) or "hurry" (`low-bg` = 2 or fewer seats). Always `ink` text on `sun`. |
| Neutrals | `ink`, `muted`, `line`, `bg`, `card` | Cards are `card` on a `bg` page, framed by a 1px `line` border. No drop shadows. |
| Status | `ok*`, `err*` | `ok` for success, the discount line and the confirmation check. `err*` only in the payment-failed alert. |
| Unavailable | `off`, `off-ink`, `full-bg`, `full-line`, `soon-bg` | Disabled and full things use a **dashed** `full-line` border on `full-bg`, so "full" reads by shape as well as colour. |

Contrast (measured): `ink` on `card` 16.2:1, `muted` on `card` 6.4:1 (5.9:1 on `bg`), white on `pool` 8.7:1, `ink` on `aqua` 9.1:1, `ink` on `sun` 6.9:1, `ok` on `card` 5.4:1. Every text pair in the system passes 4.5:1.

## Type

Two Google fonts, loaded from Google Fonts (no font files in this system):

- **Space Grotesk** (`--font-display`, 500–700) for anything the eye should catch: times, prices, names, titles. Usually 700, letter-spacing −0.5px at 27px and up.
- **Inter** (`--font-body`, 400–700) for everything else at 16px / 1.45. Inputs are never below 16px so iOS Safari doesn't zoom in.

Numbers that change or line up (times, prices, totals) use `font-variant-numeric: tabular-nums`.

## Layout

- One column, max `app-max` (480px), centred, `bg` behind it, framed by `shadow-edge`.
- Side gutter `space-16`, or the safe-area inset if larger (`.pad`).
- Sticky header on top (back button, title, step count "2/3", three-step progress bar), sticky action bar at the bottom.
- Vertical rhythm: `space-14` inside stacks, `space-16` between cards, `space-22` between pick-screen sections.
- Three choices sit in a 3-up grid (`.grid3`, gap `space-8`). Group cards stack full width.

## Shape

Soft, rounded rectangles that get rounder as they get bigger: `radius-md` (12px) inputs and icon buttons, `radius-lg` (14px) buttons and chips, `radius-xl` (16px) group cards and banners, `radius-2xl` (18px) cards and the ticket. Tags are full pills, badges full circles.

## Motifs

- **Lane rope.** A 6px bar of alternating 12px `aqua` and white segments (`.rope`), tilted −6° across the hero at fading opacity (.35 / .25 / .15), and laid flat along the bottom of the ticket header at .55.
- **The ticket.** The order summary is a card with a `pool` header showing the time in `ticket-time`, like a lane booking slip.
- **Live pool (optional).** The hero can render a Three.js water surface with caustics and lane-rope beads (deep `pool-deep`, mid `pool-mid`, highlights `aqua`, the last beads `sun`). It sits under `pool-shade` so text stays readable, pauses off-screen, and is static under reduced motion. Without WebGL the CSS ropes show instead.

## Motion

Small and purposeful, always off under `prefers-reduced-motion`:

- `pop` — 0.4s `cubic-bezier(.2,.9,.3,1.3)` scale-in for the discount reward and the confirmation check.
- `sk` — 1.2s skeleton shimmer.
- `spin` — 0.8s linear spinner in the paying button.

## Iconography

12 stroke icons on a 24px grid, round caps, stroke 2–2.6, no fill. They are drawn in `currentColor` in the product; the files in **Icons** are exported in `ink` (#0B2236) so they show on their own. See the Icons group README.

## Logo

There is no separate logo file in the source. The mark is the **wave** icon in `ink` on a 38px `aqua` tile (`radius-md`), next to "Ripple Swim Club" in Space Grotesk 700 / 18px (`.brand`). The **Logos** group holds that mark and lockup exported as SVG.

## Not extracted

- The Three.js pool is described above, not packaged as a component (it's page script, not CSS).
- The brief's reference images (Dribbble shots) are inspirations, not assets, and aren't included.
- No dark theme exists in the source; none was invented.
- Components are delivered as `components/bundle.css` (the page's own classes, now on tokens) with static HTML previews; there is no JavaScript component library. A few inline styles from the page became small modifier classes: `.tag.open`, `.tag.soon`, `.tag.group-tag`, `.pill.is-full`, `.teaser .ic`, `.reward .hint`, `.alert .ic`.
