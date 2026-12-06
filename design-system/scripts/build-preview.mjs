// Rebuilds index.html (a gallery of every component example). Run: node scripts/build-preview.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = new URL("..", import.meta.url);
const p = (x) => fileURLToPath(new URL(x, root));
const order = ["Hero","StepHeader","ActionBar","Button","IconButton","Chip","GroupCard","SeasonCard","Field","FamilyDiscount","PaymentMethod","Ticket","Tag","Alert","Loading","Confirmation"];
const all = readdirSync(p("components/"));
const names = [...order.filter((n) => all.includes(n)), ...all.filter((n) => !order.includes(n)).sort()];
const first = (md) => md.split("\n")[0];
const sections = names.map((n) => {
  const ex = readFileSync(p(`components/${n}/example.html`), "utf8");
  const md = readFileSync(p(`components/${n}/README.md`), "utf8");
  return `<section class="g-sec" id="${n}"><h2 class="g-h">${n}</h2><p class="g-p">${first(md)}</p><div class="g-box">${ex}</div></section>`;
}).join("\n");
const tokens = JSON.parse(readFileSync(p("tokens.json"), "utf8"));
const swatches = tokens.color.tokens.map((c) => `<div><i style="background:var(--${c.name})"></i><span><b>${c.name}</b><br>${c.value}</span></div>`).join("");
const icons = readdirSync(p("icons/")).filter((f) => f.endsWith(".svg"))
  .map((f) => `<figure class="g-ic">${readFileSync(p(`icons/${f}`), "utf8")}<figcaption>${f.replace(".svg","")}</figcaption></figure>`).join("");
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ripple Swim Club — design system preview</title>
<link rel="stylesheet" href="css/tokens.css"><link rel="stylesheet" href="css/components.css">
<style>
.g{max-width:960px;margin:0 auto;padding:32px 20px 80px}
.g-top{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.g-lead{color:var(--muted);margin:0 0 24px}
.g-nav{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:32px}
.g-nav a{font-size:13px;font-weight:600;color:var(--pool);text-decoration:none;padding:6px 10px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--card)}
.g-sec{margin-bottom:40px}
.g-h{font-family:var(--font-display);font-size:22px}
.g-p{color:var(--muted);margin:4px 0 12px;max-width:640px}
.g-box{background:var(--bg);border:1px solid var(--line);border-radius:var(--radius-2xl);overflow:hidden}
.g-icons{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}
.g-ic{margin:0;background:var(--card);border:1px solid var(--line);border-radius:var(--radius-lg);padding:14px 8px;display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--ink)}
.g-ic figcaption{font-size:12px;color:var(--muted)}
.g-sw{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.g-sw div{border:1px solid var(--line);border-radius:var(--radius-lg);overflow:hidden;background:var(--card);font-size:12px}
.g-sw i{display:block;height:48px}.g-sw span{display:block;padding:6px 8px}
</style></head>
<body><main class="g">
<div class="g-top"><img src="logos/ripple-lockup.svg" alt="Ripple Swim Club" height="38"></div>
<p class="g-lead">Design system preview. Tokens in <code>css/tokens.css</code>, components in <code>css/components.css</code>. See HANDOFF.md.</p>
<nav class="g-nav"><a href="#colors">Colours</a><a href="#icons">Icons</a>${names.map((n)=>`<a href="#${n}">${n}</a>`).join("")}</nav>
<section class="g-sec" id="colors"><h2 class="g-h">Colours</h2><div class="g-sw">${swatches}</div></section>
<section class="g-sec" id="icons"><h2 class="g-h">Icons</h2><div class="g-icons">${icons}</div></section>
${sections}
</main>
</body></html>
`;
writeFileSync(p("index.html"), html);
console.log("wrote index.html with", names.length, "components");
