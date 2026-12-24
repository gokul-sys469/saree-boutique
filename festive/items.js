// Shared by the shop (app.js) and the add-saree page (admin.js): the saree list, pictures and language.
const KINDS = ["silk", "cotton", "kasavu", "bridal"], FESTS = ["onam", "vishu", "wedding"], KEY = "perle-festive-";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const read = (k, or) => { try { return JSON.parse(localStorage.getItem(KEY + k)) ?? or } catch { return or } };
const write = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); return true } catch { return false } };   // false: storage full or blocked
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const inr = n => "₹" + n.toLocaleString("en-IN");

const validSaree = s => !!s && /^own\d+$/.test(s.id) && typeof s.n === "string" && !!s.n.trim() && typeof s.c === "string" && !!s.c.trim() && Number.isInteger(s.p) && s.p > 0 && s.p <= 1e6
  && Array.isArray(s.t) && s.t.some(t => KINDS.includes(t)) && s.t.every(t => KINDS.includes(t) || FESTS.includes(t)) && /^data:image\/jpeg;base64,[\w+/=]+$/.test(s.photo);
// shortcut: added sarees live in this browser's storage (about 5 MB); the real shop needs a server and an owner login.
const ownSarees = () => { const l = read("sarees", []); return Array.isArray(l) ? l.filter(validSaree) : [] };
const allSarees = () => [...ownSarees().reverse(), ...SAREES.map((s, i) => ({ ...s, id: "s" + i, i }))];

let lang = read("lang", "en") === "ml" ? "ml" : "en";
const tr = k => W[lang][k], say = (s, k) => (lang === "ml" && s.ml?.[k]) || s[k] || "";
const pic = s => s.photo ? `<img class="photo" src="${s.photo}" alt="">` : `<span class="saree" style="--c:${s.i % 6};--r:${s.i / 6 | 0}"></span>`;

function setLang(l) {
  lang = l; write("lang", l); document.documentElement.lang = l;
  $$("[data-t]").forEach(e => e.textContent = tr(e.dataset.t));
  $$("[data-label]").forEach(e => e.setAttribute("aria-label", tr(e.dataset.label)));
  const b = $(".lang"); b.textContent = l === "en" ? "മലയാളം" : "English"; b.lang = l === "en" ? "ml" : "en";
  draw();   // each page has its own
}
if (typeof module !== "undefined") module.exports = { KINDS, FESTS, validSaree, esc };
else addEventListener("DOMContentLoaded", () => { $(".lang").onclick = () => setLang(lang === "en" ? "ml" : "en"); setLang(lang) });
