// Run "node check.js" after editing shop.js, strings.js or index.html.
const assert = require("assert"), fs = require("fs");
const { SHOP, TAGS, SAREES } = require("./shop.js"), { T } = require("./strings.js");
assert.match(SHOP.whatsapp, /^(\d{11,15})?$/, "whatsapp: digits only, with country code");
assert.strictEqual(SAREES.length, 12, "the pictures hold exactly 12 sarees");
for (const s of SAREES) {
  assert(s.p > 0 && s.t.every(t => TAGS.includes(t)), s.n + ": bad price or tag");
  for (const k of ["n", "c", "d", "f"]) assert(s[k] && s.ml[k], `${s.n}: missing ${k}`);
}
for (const t of TAGS) assert(SAREES.some(s => s.t.includes(t)), "empty filter: " + t);
assert.deepStrictEqual(Object.keys(T.en).sort(), Object.keys(T.ml).sort(), "strings.js: the two languages differ");
const page = fs.readFileSync(__dirname + "/index.html", "utf8"), app = fs.readFileSync(__dirname + "/app.js", "utf8");
for (const [, k, text] of page.matchAll(/data-t="(\w+)"[^>]*>([^<]*)</g)) assert.strictEqual(text.replace("&amp;", "&"), T.en[k], "index.html and strings.js differ: " + k);
for (const [, k] of app.matchAll(/\btr\("(\w+)"\)/g)) assert(T.en[k], "app.js uses a missing string: " + k);
const css = fs.readFileSync(__dirname + "/css/style.css", "utf8"), known = css + fs.readFileSync(__dirname + "/css/tokens.css", "utf8");
const byScript = ["--c", "--r", "--k"];
for (const [, v] of css.matchAll(/var\((--[\w-]+)/g)) assert(byScript.includes(v) || known.includes(v + ":"), "style.css uses an undefined token: " + v);
console.log("OK");
