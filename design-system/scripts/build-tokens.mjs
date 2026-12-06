// Regenerates css/tokens.css from tokens.json. Run: node scripts/build-tokens.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = new URL("..", import.meta.url);
const t = JSON.parse(readFileSync(new URL("tokens.json", root), "utf8"));
const o = ["/* Ripple Swim Club — generated from tokens.json by scripts/build-tokens.mjs. Don't edit by hand. */", ":root {", "  color-scheme: light;"];
for (const k of ["color", "spacing", "radius", "size", "shadow"]) {
  o.push(`\n  /* ${k} */`);
  for (const e of t[k].tokens) {
    const v = typeof e.value === "object" ? e.value.light : e.value;
    o.push(`  --${e.name}: ${v};`);
  }
}
o.push("\n  /* type: families */");
for (const [n, v] of Object.entries(t.type.families)) o.push(`  --font-${n}: ${v};`);
o.push("\n  /* type: styles (use as `font: var(--text-…)`) */");
for (const g of t.type.groups)
  for (const s of g.styles)
    o.push(`  --text-${s.name}: ${s.fontWeight} ${s.fontSize}/${s.lineHeight} var(--font-${g.family});`);
o.push("}");
writeFileSync(fileURLToPath(new URL("css/tokens.css", root)), o.join("\n") + "\n");
console.log("wrote css/tokens.css");
