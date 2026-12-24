// Run "node check.js" here after editing the festive demo's strings, items or pages.
const assert = require("assert"), fs = require("fs"), text = f => fs.readFileSync(`${__dirname}/${f}`, "utf8");
const { W } = require("./strings.js"), { SAREES } = require("../shop.js"), { KINDS, FESTS, validSaree, esc } = require("./items.js");
assert.deepStrictEqual(Object.keys(W.en).sort(), Object.keys(W.ml).sort(), "the two languages differ");
for (const t of [...KINDS, ...FESTS]) assert(SAREES.some(s => s.t.includes(t)), "empty filter: " + t);
for (const f of ["index.html", "admin.html"]) for (const [, k, words] of text(f).matchAll(/data-t="(\w+)"[^>]*>([^<]*)</g)) assert.strictEqual(words, W.en[k], `${f} and strings.js differ: ${k}`);
for (const f of ["app.js", "admin.js"]) for (const [, k] of text(f).matchAll(/\b(?:tr|tell)\("(\w+)"/g)) assert(W.en[k], `${f} uses a missing string: ${k}`);
const ok = { id: "own1", n: "Test", c: "Red", p: 100, t: ["silk"], photo: "data:image/jpeg;base64,AAAA" };
assert(validSaree(ok) && !validSaree(null));
for (const bad of [{ n: " " }, { p: 0 }, { p: 1.5 }, { t: ["onam"] }, { t: ["silk", "x"] }, { photo: '"><img>' }, { id: '"x' }]) assert(!validSaree({ ...ok, ...bad }), "accepted " + JSON.stringify(bad));
assert(!/[<>"']/.test(esc(`<b a="1">'`)), "esc leaves markup in");
console.log("OK");
