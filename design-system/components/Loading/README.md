Skeleton cards and spinners: loading always shows the shape of what's coming plus a sentence.

- `.sk` blocks (shimmer `skeleton-a` → `skeleton-b`) mirror the real card layout, with `aria-hidden`.
- Pair them with a `role="status"` line: `.spin.dark` + "Loading this year's seasons…".
- Inside a primary button use the white `.spin` and a verb: "Processing payment…".
- Shimmer and spin stop under `prefers-reduced-motion`.
