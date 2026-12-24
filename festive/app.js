// The shop page: filters, saree window, bag and the simulated payment.
const wa = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;   // no number: WhatsApp asks which chat
const list = allSarees(), saved = read("bag", []);
let tag = "all", cur, size = 38;
let bag = (Array.isArray(saved) ? saved : []).filter(b => list.some(s => s.id === b?.id) && SIZES.includes(b.size));
const find = id => list.find(s => s.id === id), has = id => bag.some(b => b.id === id), total = () => bag.reduce((t, b) => t + find(b.id).p, 0);
const COLOURS = ["leaf", "gold", "teal", "maroon", "gold", "blush", "pink", "gold", "teal", "leaf", "maroon", "blush"];   // behind each picture

function drawGrid() {
  const on = list.filter(s => tag === "all" || s.t.includes(tag));
  $(".chips").innerHTML = ["all", ...KINDS, ...FESTS].map(k => `<button type="button" data-tag="${k}" aria-pressed="${k === tag}">${tr(k)}</button>`).join("");
  $(".grid").innerHTML = on.map(s => `<li><button type="button" class="card" data-id="${s.id}"><span class="pic ${COLOURS[s.i] || "blush"}">${pic(s)}${has(s.id) ? `<em>${tr("inBag")}</em>` : s.photo ? `<em>${tr("ownerTag")}</em>` : ""}</span><b>${esc(say(s, "n"))}</b><strong>${inr(s.p)}</strong><small>${esc(say(s, "c"))}</small></button></li>`).join("") || `<li class="none">${tr("none")}</li>`;
}
function filter(k) { tag = k; drawGrid() }
$(".chips").onclick = e => { const k = e.target.dataset.tag; if (k) { filter(k); $(`[data-tag="${k}"]`).focus() } };
$$("[data-go]").forEach(a => a.addEventListener("click", () => filter(a.dataset.go)));   // the link itself scrolls to the shop
$(".grid").onclick = e => { const c = e.target.closest(".card"); if (c) openSaree(c.dataset.id) };

// ---- windows: <dialog> keeps focus inside and closes on Escape ----
let paying = false, done;
const item = $("#item"), bagd = $("#bag"), payd = $("#pay");
const only = d => { $$("dialog[open]").forEach(o => o !== d && o.close()); if (!d.open) d.showModal(); d.scrollTop = 0 };
$$("dialog").forEach(d => d.addEventListener("click", e => { if (!paying && (e.target === d || e.target.closest(".x"))) d.close() }));
function drawItem() {
  if (!cur) return;
  const s = cur, b = $(".put");
  $(".shot").innerHTML = pic(s); $(".shot").className = "shot " + (COLOURS[s.i] || "blush");
  $("#iname").textContent = say(s, "n"); $(".iprice").textContent = inr(s.p); $(".icolour").textContent = say(s, "c"); $(".idesc").textContent = say(s, "d");
  $(".care").hidden = !s.f; $(".fab").textContent = say(s, "f");
  $(".zoom").hidden = !!s.photo; $(".zoom").textContent = tr("weave");
  $(".sizes").innerHTML = SIZES.map(n => `<button type="button" aria-pressed="${n === size}">${n}</button>`).join("");
  b.disabled = has(s.id); b.textContent = tr(b.disabled ? "inBag" : "put");
}
function openSaree(id) { cur = find(id); size = 38; $(".care").open = false; drawItem(); only(item) }
$(".sizes").onclick = e => { if (e.target.tagName === "BUTTON") { size = +e.target.textContent; $$(".sizes button").forEach(b => b.setAttribute("aria-pressed", b === e.target)) } };
$(".zoom").onclick = () => { const w = $(".shot").classList.toggle("weave"); $(".zoom").textContent = tr(w ? "full" : "weave") };
$(".put").onclick = () => { if (!has(cur.id)) bag.push({ id: cur.id, size }); drawBag(); drawGrid(); only(bagd) };

function drawBag() {
  write("bag", bag);
  $(".count").textContent = bag.length; $(".bagbtn").setAttribute("aria-label", `${tr("bag")}: ${bag.length}`);
  $(".rows").innerHTML = bag.map(b => { const s = find(b.id); return `<li><span class="th">${pic(s)}</span><span><b>${esc(say(s, "n"))}</b><small>${tr("blouse")} ${b.size}</small></span><span class="r">${inr(s.p)}<button type="button" data-id="${s.id}" aria-label="${tr("remove")} ${esc(say(s, "n"))}">${tr("remove")}</button></span></li>` }).join("") || `<li class="none">${tr("empty")}</li>`;
  $(".total").textContent = inr(total());
  $$(".buy").forEach(e => e.hidden = !bag.length);
  $(".order").href = wa([tr("hello"), ...bag.map((b, k) => { const s = find(b.id); return `${k + 1}. ${say(s, "n")} (${say(s, "c")}), ${tr("blouse")} ${b.size}, ${inr(s.p)}` }), `${tr("total")}: ${inr(total())}`].join("\n"));
}
$(".rows").onclick = e => { const id = e.target.dataset.id; if (id) { bag = bag.filter(b => b.id !== id); drawBag(); drawGrid(); $(".x", bagd).focus() } };
$(".bagbtn").onclick = () => only(bagd);

// ---- payment ----
// shortcut: simulated, and the payment fields are locked samples so nobody can type a real card; the real shop needs a payment company's own checkout.
const form = $("#pay form"), how = () => form.elements.how.value;
function drawPay() {
  $$("[data-how]").forEach(e => e.hidden = e.dataset.how !== how());
  $(".paynow").textContent = paying ? tr("paying") : `${tr("payNow")} ${inr(total())}`;
  if (done) $(".receipt").textContent = `${tr("orderNo")}: ${done.no}. ${tr("paidBy")}: ${tr(done.how)}, ${inr(done.sum)}.`;
}
$(".pay").onclick = () => { done = null; form.hidden = false; $(".thanks").hidden = true; drawPay(); only(payd) };
form.onchange = drawPay;
payd.addEventListener("keydown", e => { if (paying && e.key === "Escape") e.preventDefault() });
$(".back").onclick = () => only(bagd);
form.onsubmit = async e => {
  e.preventDefault(); if (paying || !bag.length) return;
  paying = true; $(".paynow").disabled = $(".back").disabled = true; drawPay();
  await new Promise(r => setTimeout(r, 1200));
  done = { no: "DEMO-" + (1000 + Math.random() * 9000 | 0), how: how(), sum: total() };
  paying = false; $(".paynow").disabled = $(".back").disabled = false; bag = []; form.reset(); form.hidden = true; $(".thanks").hidden = false;
  drawBag(); drawGrid(); drawPay(); $(".thanks h2").focus();
};
$(".again").onclick = () => payd.close();

// ---- words that fill the screen, in either script ----
function fit() { $$(".giant").forEach(g => { g.style.fontSize = "100px"; g.style.setProperty("--fit", 100 / g.offsetWidth); g.style.fontSize = "" }) }
document.fonts.ready.then(fit);
document.fonts.addEventListener("loadingdone", fit);
const path = $("#ribbontext"), band = $(".band");
const slide = () => { const y = $(".ribbon").getBoundingClientRect().top; path.setAttribute("startOffset", y * .6 - 700); band.style.setProperty("--x", y * .3 - 300 + "px") };
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) addEventListener("scroll", slide, { passive: true });

function draw() {
  $(".addr").textContent = SHOP.address[lang]; $(".hours").textContent = SHOP.hours[lang];
  $(".chat").href = wa(tr("ask")); $(".maplink").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SHOP.map);
  path.textContent = band.textContent = Array(8).fill(tr("ribbon")).join("  ✿  ");
  drawGrid(); drawItem(); drawBag(); drawPay(); fit(); slide();
}
