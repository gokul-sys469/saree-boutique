// Run "node check.js" after editing shop.js.
const assert = require("assert");
const { SHOP, TAGS, SAREES } = require("./shop.js");
assert.match(SHOP.whatsapp, /^(\d{11,15})?$/, "whatsapp: digits only, with country code");
assert.strictEqual(SAREES.length, 12, "the pictures hold exactly 12 sarees");
for (const s of SAREES) {
  assert(s.p > 0 && s.t.every(t => TAGS.includes(t)), s.n + ": bad price or tag");
  for (const k of ["n", "c", "d", "f"]) assert(s[k] && s.ml[k], `${s.n}: missing ${k}`);
}
for (const t of TAGS) assert(SAREES.some(s => s.t.includes(t)), "empty filter: " + t);
console.log("shop.js OK");
