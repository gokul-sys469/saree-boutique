// The add-saree page. Photos are shrunk here, then everything is saved in this browser (see items.js).
const form = $("form"), msg = $(".msg");
let photo = "", note = null, turn = 0;
const tell = (key, name = "") => { note = key && [key, name]; msg.textContent = key ? `${name} ${tr(key)}`.trim() : ""; msg.classList.toggle("bad", !!key && key !== "saved") };
const box = k => `<label class="chip"><input type="checkbox" name="t" value="${k}"><span data-t="${k}"></span></label>`;
$("#kinds").innerHTML = KINDS.map(box).join(""); $("#collections").innerHTML = FESTS.map(box).join("");
const preview = () => { $(".preview").innerHTML = photo && `<img src="${photo}" alt="">` };

form.elements.photo.onchange = async e => {
  const f = e.target.files[0], mine = ++turn; photo = ""; preview(); tell(null); if (!f) return;
  try {
    const img = await createImageBitmap(f), k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = Math.max(1, img.width * k); c.height = Math.max(1, img.height * k);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    if (mine === turn) { photo = c.toDataURL("image/jpeg", .8); preview() }
  } catch { if (mine === turn) { e.target.value = ""; tell("photoBad") } }
};
form.onsubmit = e => {
  e.preventDefault();
  const v = Object.fromEntries(["n", "ml", "p", "c", "d"].map(k => [k, form.elements[k].value.trim()])), t = $$("[name=t]:checked").map(b => b.value);
  if (!photo) return tell("needPhoto"), form.elements.photo.focus();
  if (!t.some(k => KINDS.includes(k))) return tell("needKind"), $("[name=t]").focus();
  const s = { id: "own" + Date.now(), n: v.n, p: +v.p, t, c: v.c, d: v.d, photo, ml: { n: v.ml } };
  if (!validSaree(s)) return form.reportValidity();
  if (!write("sarees", [...ownSarees(), s])) return tell("noSpace");
  form.reset(); photo = ""; preview(); draw(); tell("saved", v.n);
};
$(".mine").onclick = e => { const id = e.target.dataset.id; if (id) { write("sarees", ownSarees().filter(s => s.id !== id)); tell(null); draw(); $("aside h2").focus() } };
function draw() {
  $(".mine").innerHTML = ownSarees().reverse().map(s => `<li><span class="th">${pic(s)}</span><span><b>${esc(say(s, "n"))}</b><small>${inr(s.p)}</small></span><button type="button" data-id="${s.id}" aria-label="${tr("remove")} ${esc(say(s, "n"))}">${tr("remove")}</button></li>`).join("") || `<li class="none">${tr("noneYet")}</li>`;
  if (note) tell(...note);
}
