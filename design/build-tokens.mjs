// Turns the built Astryx theme into css/tokens.css: one :root block, light values only, no component styles.
// Usage: node build-tokens.mjs <built perle.css> <core's astryx.css> <output tokens.css>
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert';
const [theme, core, out] = process.argv.slice(2);
/** light-dark(a, b) becomes a, whatever commas and brackets a holds. */
const light = (v) => {
  for (let at; (at = v.indexOf('light-dark(')) >= 0; ) {
    let depth = 0, comma = -1, i = at + 10;
    for (; i < v.length; i++) {
      if (v[i] === '(') depth++;
      else if (v[i] === ')' && --depth === 0) break;
      else if (v[i] === ',' && depth === 1 && comma < 0) comma = i;
    }
    v = v.slice(0, at) + v.slice(at + 11, comma).trim() + v.slice(i + 1);
  }
  return v;
};
assert.equal(light('0 1px light-dark(rgba(0, 0, 0, 1), red), 2px'), '0 1px rgba(0, 0, 0, 1), 2px');
const wanted = /^--(color-(background|text|on|accent|border|success|error|w|scrim|shade|mask|line)|font-|text-(heading|display|body|label|supporting|section)|radius|duration|ease|spacing|size-element|shadow-(low|med|high|lifted)|border-width|focus-outline)/;
const spare = /blue|cyan|gray|green|orange|pink|purple|red$|teal|yellow|info|warning|chat|code/;   // chart, status and code colours a shop page has no use for
const read = (css) => [...css.matchAll(/(--[a-z][\w-]*)\s*:\s*([^;}]+)/g)].map((m) => [m[1], light(m[2].trim())]).filter(([k]) => wanted.test(k) && !spare.test(k));
const tokens = new Map();
for (const [k, v] of read(readFileSync(core, 'utf8'))) if (!tokens.has(k)) tokens.set(k, v);
const themed = readFileSync(theme, 'utf8'), own = themed.slice(themed.indexOf(':scope {'));
for (const [k, v] of read(own.slice(0, own.indexOf('\n  }')))) tokens.set(k, v);
// Astryx sizes text through private variables that follow the phone's own text size; keep the plain rem value.
for (const m of own.matchAll(/--_scaled-(font-size-[\w-]+): (?:min\()?calc\(([\d.]+rem)/g)) tokens.set('--' + m[1], m[2]);
for (const [k, v] of tokens) for (const m of v.matchAll(/var\((--[\w-]+)/g)) if (!tokens.has(m[1])) { tokens.delete(k); break; }
// Hallmark's role names, each pointing at the Astryx token that holds the value.
const roles = {
  'color-paper': 'color-background-body', 'color-paper-2': 'color-background-surface', 'color-paper-3': 'color-background-muted',
  'color-ink': 'color-text-primary', 'color-ink-2': 'color-text-secondary', 'color-muted': 'color-text-secondary', 'color-rule': 'color-border',
  'color-accent-ink': 'color-on-accent', 'color-focus': 'color-accent',
  'font-display': 'font-family-heading', 'font-body': 'font-family-body', 'font-outlier': 'font-family-wordmark',
  'text-md': 'text-body-size', 'text-sm': 'text-supporting-size', 'text-title': 'text-heading-3-size', 'text-section': 'text-section-size',
  'text-lead': 'text-heading-3-size', 'text-display': 'text-section-size',
  'radius-card': 'radius-container', 'radius-pill': 'radius-full', 'rule-hair': 'border-width', 'ease-out': 'ease-standard',
};
for (const to of Object.values(roles)) assert(tokens.has('--' + to), 'missing token --' + to);
const lines = [...tokens].map(([k, v]) => `  ${k}: ${v};`), alias = Object.entries(roles).map(([k, v]) => `  --${k}: var(--${v});`);
writeFileSync(out, `/* Generated from design/perle.theme.ts by design/build-tokens.mjs. Do not edit by hand. */
:root {
  color-scheme: light;
${lines.join('\n')}

  /* Hallmark role names */
${alias.join('\n')}
  --container: 1440px; --gutter: 64px; --gap-columns: 32px;
  --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px; --space-3xl: 96px;
  --display-weight: 400; --tracking-display: 0;
}
`);
console.log(tokens.size + ' tokens, ' + alias.length + ' role names');
