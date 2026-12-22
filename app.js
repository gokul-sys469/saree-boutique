// The shop page. Details and sarees are in shop.js, words in strings.js.
let lang=localStorage.getItem("lang")==="ml"?"ml":"en";
const tr=k=>T[lang][k], L=(i,k)=>lang==="ml"?SAREES[i].ml[k]:SAREES[i][k];
const wa=text=>`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;   // no number: WhatsApp asks which chat
const FW = 307, FH = [1054,1034,1054,1069,1054,1039,1024,1069,1054,1039,1054,1029];   // hanging width and heights, in sheet px
const S=.44, HOOK=291, RAIL_L=347, RAIL_W=970, FLOOR=838, EASE="cubic-bezier(.2,.8,.2,1)";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement, hero=$(".hero"), nav=$(".nav"), rack=$(".rack"), stage=$(".stage"), cap=$(".cap"), hits=$(".hits"), sticker=$(".sticker"), more=$(".more"), foot=$(".foot"), bagEl=$(".bag"), pdp=$("#pdp"), bagp=$("#bagp");
const still=matchMedia("(prefers-reduced-motion:reduce)"), small=matchMedia("(max-width:819.98px),(max-aspect-ratio:6/5)");
const inr=n=>"₹"+n.toLocaleString("en-IN");
const wait=ms=>new Promise(r=>setTimeout(r,ms));

const K=FH.map(h=>Math.min(1.42,(FLOOR-HOOK)/(h*S)));
const cell=(el,i)=>{el.style.setProperty("--c",i%6);el.style.setProperty("--r",i/6|0)};
const dresses=SAREES.map((_,i)=>{
  const d=document.createElement("div"); d.className="dress"; d.style.zIndex=i+1; d.style.setProperty("--k",K[i]); cell(d,i);
  d.innerHTML='<div class="art side"></div><div class="art front"></div>';
  return $("#dresses").appendChild(d);
});
const cols=SAREES.map((s,i)=>{
  const b=document.createElement("button"); b.type="button";
  let touch=false, seen=false;
  b.onpointerenter=e=>{if(e.pointerType==="mouse")setHover(i)};
  b.onpointerdown=e=>{touch=e.pointerType!=="mouse";seen=hover===i};
  b.onfocus=()=>{if(b.matches(":focus-visible"))setHover(i)};
  b.onclick=e=>{ if(busy)return; if(e.detail&&touch&&!seen)setHover(i); else openPdp(i,true) };
  return hits.appendChild(b);
});

let hover=-1, busy=false, cur=0, size=38, bag=[], cx=[];

function place(){
  const on=SAREES.map((_,i)=>i).filter(i=>!bag.some(b=>b.i===i)), n=on.length, h=on.includes(hover);
  const G=n===1?RAIL_W:Math.min(FW*S*(K[hover]||1)*.8+28,RAIL_W*.42), rest=h&&n>1?(RAIL_W-G)/(n-1):RAIL_W/n;
  let x=RAIL_L;
  cols.forEach((c,i)=>c.hidden=!on.includes(i));
  for(const i of on){
    const w=h&&i===hover?G:rest; cx[i]=x+w/2;
    dresses[i].style.translate=cx[i]+"px 0"; cols[i].style.left=x+"px"; cols[i].style.width=w+"px"; x+=w;
  }
}
const idle=()=>[tr("idle"),tr(matchMedia("(hover:none)").matches?"touchHint":"hoverHint")];
let capT;
function caption(a,b){
  clearTimeout(capT); cap.classList.add("swap");
  capT=setTimeout(()=>{$(".l1",cap).textContent=a;$(".l2",cap).textContent=b;cap.classList.remove("swap")},110);
}
function setHover(i,force){
  if((busy&&!force)||i===hover)return;
  dresses[hover]?.classList.remove("on"); hover=i; place();
  sticker.classList.toggle("show",i>=0);
  if(i<0)return caption(...idle());
  dresses[i].classList.add("on");
  sticker.style.left=cx[i]+"px"; sticker.style.top=HOOK+FH[i]*S*K[i]-44+"px";
  caption(`${L(i,"n")}, ${inr(SAREES[i].p)}`,`${L(i,"c")}. ${tr("piece")}.`);
}
hits.addEventListener("pointerout",e=>{if(e.pointerType==="mouse"&&!hits.contains(e.relatedTarget)&&!sticker.contains(e.relatedTarget))setHover(-1)});
sticker.onpointerleave=e=>{if(e.pointerType==="mouse"&&!hits.contains(e.relatedTarget))setHover(-1)};
hits.addEventListener("focusout",e=>{if(!hits.contains(e.relatedTarget)&&e.target.matches(":focus-visible"))setHover(-1)});
sticker.onclick=()=>{if(hover>=0&&!busy)openPdp(hover,true)};

// ---- windows ----
let opener;
function show(w){
  if(!$(".scrim.open"))opener=document.activeElement;
  $$(".scrim.open").forEach(o=>o.classList.remove("open"));
  $(".toast").classList.remove("show"); w.classList.add("open"); document.body.classList.add("dim"); hero.inert=nav.inert=more.inert=foot.inert=true; root.style.overflow="hidden";
  $(".x",w).focus({preventScroll:true});
}
function hide(){
  if(!$(".scrim.open"))return;
  $$(".scrim.open").forEach(o=>o.classList.remove("open"));
  document.body.classList.remove("dim"); hero.inert=nav.inert=more.inert=foot.inert=false; root.style.overflow="";
  if(opener?.isConnected&&!opener.hidden)opener.focus({preventScroll:true});
}
$$(".scrim").forEach(s=>s.onclick=e=>{if(e.target===s||e.target.closest(".x"))hide()});
addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
$(".sizes").innerHTML=SIZES.map(s=>`<button type="button">${s}</button>`).join("");
const press=(sel,k)=>$$(sel).forEach((b,j)=>b.setAttribute("aria-pressed",j===k));
const view=k=>{press(".tog button",k);$$(".view").forEach((v,j)=>v.classList.toggle("on",j===k))};
const pick=k=>{size=SIZES[k];press(".sizes button",k)};
$$(".tog button").forEach((b,k)=>b.onclick=()=>view(k));
$$(".sizes button").forEach((b,k)=>b.onclick=()=>pick(k));
let fromRail;
function openPdp(i,rail){
  cur=i; fromRail=rail; const s=SAREES[i];
  $("#pname").textContent=L(i,"n"); $(".price").textContent=inr(s.p); $(".desc").textContent=L(i,"d"); $(".fab").textContent=L(i,"f");
  cell($(".shot"),i); view(0); pick(2); $("details").open=false;
  const b=$(".put"); const has=bag.some(b=>b.i===i); b.textContent=tr(has?"done":"put"); b.disabled=has;
  show(pdp); $(".panel",pdp).scrollTop=0;
}
function drawBag(){
  $$(".count").forEach(c=>c.textContent=bag.length); $(".count",bagEl).classList.toggle("none",!bag.length);
  $(".pill").setAttribute("aria-label",`${tr("bag")}: ${bag.length}`);
  $(".rows").innerHTML=bag.map(({i,size})=>`<li><div class="th"><div class="fit" style="--c:${i%6};--r:${i/6|0}"></div></div><div><b>${L(i,"n")}</b><small>${L(i,"c")}, ${tr("blouse")} ${size}</small></div><div class="r">${inr(SAREES[i].p)}<button type="button" data-i="${i}" aria-label="${tr("remove")} ${L(i,"n")}">${tr("remove")}</button></div></li>`).join("")
    ||`<li class="empty">${tr("empty")}</li>`;
  const total=inr(bag.reduce((t,b)=>t+SAREES[b.i].p,0));
  $(".total").textContent=total;
  const order=$(".order"); order.hidden=!bag.length;
  order.href=wa([tr("hello"),...bag.map(({i,size},k)=>`${k+1}. ${L(i,"n")} (${L(i,"c")}), ${tr("blouse")} ${size}, ${inr(SAREES[i].p)}`),`${tr("total")}: ${total}`].join("\n"));
  drawGrid();
}
$(".rows").onclick=e=>{
  const i=e.target.dataset.i; if(i===undefined)return;
  bag=bag.filter(b=>b.i!=i); dresses[i].classList.remove("gone"); place(); drawBag(); $(".x",bagp).focus();
};
bagEl.onclick=$(".pill").onclick=()=>{if(!busy)show(bagp)};
let toastT;
function toast(t){const el=$(".toast");el.textContent=t;el.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove("show"),2600)}

// ---- put in bag ----
$(".put").onclick=async()=>{
  if(busy)return; busy=true;
  const i=cur, sz=size, d=dresses[i], b=$(".put");
  b.textContent=tr("done"); b.disabled=true;
  await wait(380);
  opener=$(".pill"); hide(); hits.classList.add("off");
  let anim;
  if(fromRail&&!still.matches){
    setHover(i,true); sticker.classList.remove("show");
    if(small.matches){rack.scrollTo({left:0,behavior:"smooth"});rack.scrollIntoView({block:"nearest",behavior:"smooth"})}
    const dx=186-cx[i], dy=712-HOOK-FH[i]*S*K[i]*.16*.55, T=(x,y,s)=>`translate(${x}px,${y}px) scale(${s})`;
    anim=d.animate([
      {offset:0,transform:T(0,0,1)},{offset:.2,transform:T(.06*dx,-34,.92)},{offset:.48,transform:T(.45*dx,.2*dy,.6)},
      {offset:.76,transform:T(.85*dx,.72*dy,.3)},{offset:.9,transform:T(dx,dy,.16)},{offset:1,transform:T(dx,dy+46,.144)}
    ],{delay:420,duration:820,easing:"cubic-bezier(.45,.05,.55,.95)",fill:"forwards"});
    const f=setTimeout(()=>d.classList.add("flying"),420+820*.55);
    await anim.finished.catch(()=>{}); clearTimeout(f);
    bagEl.animate([{transform:"translateY(0) scale(1,1)"},{offset:.35,transform:"translateY(4px) scale(1.05,.95)"},{offset:.7,transform:"translateY(-2px) scale(.98,1.02)"},{transform:"none"}],{duration:420,easing:"ease-out"});
    $(".count",bagEl).animate([{transform:"scale(1)"},{transform:"scale(1.35)"},{transform:"scale(1)"}],{duration:380});
  }
  d.classList.add("snap","gone"); bag.push({i,size:sz});
  setHover(-1,true); place(); d.offsetWidth; anim?.cancel();
  requestAnimationFrame(()=>d.classList.remove("snap","flying"));
  hits.classList.remove("off"); busy=false; drawBag(); toast(`${L(i,"n")} ${tr("added")}`);
};

// ---- collection, language, shop details ----
let tag="all";
function drawGrid(){
  $(".grid").innerHTML=SAREES.map((s,i)=>{
    if(tag!=="all"&&!s.t.includes(tag))return "";
    const has=bag.some(b=>b.i===i);
    return `<li><button type="button" class="card" data-i="${i}"${has?" disabled":""}><span class="pic"><span class="fit" style="--c:${i%6};--r:${i/6|0}"></span></span><b>${L(i,"n")}</b><strong>${inr(s.p)}</strong><small>${has?tr("done"):L(i,"c")}</small></button></li>`;
  }).join("");
}
$(".grid").onclick=e=>{const c=e.target.closest(".card");if(c&&!busy)openPdp(+c.dataset.i,false)};
function drawChips(){$(".chips").innerHTML=["all",...TAGS].map(k=>`<button type="button" data-tag="${k}" aria-pressed="${k===tag}">${tr(k)}</button>`).join("")}
$(".chips").onclick=e=>{const k=e.target.dataset.tag;if(!k)return;tag=k;drawChips();drawGrid();$(`[data-tag="${k}"]`).focus()};
let wv=4, pile;   // the saree whose weave is showing, and the Hairline figure that picks it
function drawNames(){
  $(".names ul").innerHTML=SAREES.map((_,i)=>`<li><button type="button" data-i="${i}" aria-pressed="${i===wv}">${L(i,"n")}</button></li>`).join("");
  showWeave(wv);
}
function showWeave(i){
  wv=i; cell($(".swatch"),i); $(".swatch").setAttribute("aria-label",`${tr("weave")}: ${L(i,"n")}`);
  $(".wname").textContent=L(i,"n"); $(".wcolour").textContent=`${L(i,"c")}, ${inr(SAREES[i].p)}`;
  press(".names button",i);
}
const pickWeave=i=>{showWeave(i);pile?.pick(i)};
$(".names ul").onclick=e=>{const i=e.target.dataset.i;if(i!==undefined)pickWeave(+i)};
$(".wopen").onclick=()=>{if(!busy)openPdp(wv,false)};
// folds.js hands its figure here. Its read-out is a number from 01, or "rest" when the pointer leaves: then it goes back to the chosen saree.
window.hairline=fig=>{
  const box=$(".pile"); HL.inject(document); box.setAttribute("data-hairline",fig.name);
  const svg=HL.mk("svg",{viewBox:"48 24 304 280","aria-hidden":"true"},box);
  pile=fig.mount({stage:box,svg,read:{set textContent(v){v==="rest"?pile?.pick(wv):showWeave(v-1)}}},fig.range[1]);
  pile.pick(wv);
};
function setLang(l){
  lang=l; localStorage.setItem("lang",l); root.lang=l;
  $$("[data-t]").forEach(e=>e.textContent=tr(e.dataset.t));
  $(".lang").textContent=l==="en"?"മലയാളം":"English"; $(".lang").lang=l==="en"?"ml":"en";
  $$(".x").forEach(x=>x.setAttribute("aria-label",tr("close"))); bagEl.setAttribute("aria-label",tr("openBag")); $(".map").title=tr("map"); drawNames();
  cols.forEach((b,i)=>b.setAttribute("aria-label",`${L(i,"n")}, ${L(i,"c")}, ${inr(SAREES[i].p)}`));
  $(".addr").textContent=SHOP.address[l]; $(".hours").textContent=SHOP.hours[l];
  $(".contact").replaceChildren(...[[SHOP.phone,"tel:"+SHOP.phone,`${tr("call")} ${SHOP.phone}`],[SHOP.instagram,SHOP.instagram,"Instagram"]].filter(x=>x[0]).flatMap(([,href,text])=>{const a=document.createElement("a");a.href=href;a.textContent=text;return [a," "]}));
  $(".chat").href=wa(tr("ask"));
  setHover(-1,true); clearTimeout(capT); cap.classList.remove("swap"); [$(".l1",cap).textContent,$(".l2",cap).textContent]=idle();
  drawChips(); drawBag();
}
$(".lang").onclick=()=>{if(!busy)setLang(lang==="en"?"ml":"en")};
$(".map").src=`https://maps.google.com/maps?q=${encodeURIComponent(SHOP.map)}&output=embed`;

// ---- layout ----
let mode;
function layout(){
  const W=root.clientWidth, H=innerHeight, css=(k,v)=>root.style.setProperty(k,v);
  if(small.matches){
    const u=Math.max(Math.min(H*.64,560)/684,W/1148);
    if(mode==="phone"&&layout.w===W)return;          // ignore the address bar sliding away
    $$(".plate").forEach(p=>p.style.height=p.style.top="");
    rack.style.height=684*u+"px"; $(".track").style.width=1440*u+"px";
    stage.style.transform=`translate(0,${-200*u}px) scale(${u})`;
    if(mode!=="phone")rack.scrollLeft=292*u;
    css("--u",u); mode="phone"; layout.w=W; return;
  }
  mode="desk"; rack.style.height=$(".track").style.width="";
  const cover=Math.max(W/1440,H/900), tall=W/H<1320/900,   // squarish window: fit the width and stretch the wall upwards, so nothing is cropped
    u=tall?W/1320:900*cover-H>24*cover?H/888:cover, ox=(W-1440*u)/2, oy=(H-900*u)*(tall?1:.4), wall=tall?H/u:900;
  $$(".plate").forEach(p=>{p.style.height=wall+"px";p.style.top=900-wall+"px"});
  stage.style.transform=`translate(${ox}px,${oy}px) scale(${u})`;
  $(".copy").style.transform=stage.style.transform;
  css("--u",u); css("--nx",Math.max(20,ox+83.4*u)+"px"); css("--nr",Math.max(20,ox+62*u)+"px");
  cap.style.left=ox+839*u+"px"; cap.style.top=Math.min(oy+842*u,H-52)+"px";
}
addEventListener("resize",layout); layout(); place(); setLang(lang);

// ---- intro ----
const enter=(els,from,duration,delay,step=0)=>{if(!still.matches)els.forEach((e,k)=>e.animate([from,{}],{duration,delay:delay+k*step,easing:EASE,fill:"backwards"}))};
requestAnimationFrame(()=>{
  root.classList.remove("js-intro");
  enter([$(".logo")],{opacity:0,transform:"translateY(-8px)"},700,60);
  enter([$(".pill")],{opacity:0,transform:"translateY(-8px)"},700,120);
  enter($$(".hl span"),{opacity:0,transform:"translateY(38%)",clipPath:"inset(0 0 100% 0)"},950,140,120);
  enter($$(".sub,.cta"),{opacity:0,transform:"translateY(10px)"},900,380,80);
  enter([bagEl],{opacity:0,transform:"translateY(10px)"},800,520);
  enter([cap],{opacity:0},700,800);
});
setTimeout(()=>root.classList.remove("js-intro"),2600);
const ready=v=>{const im=new Image();im.src=getComputedStyle(root).getPropertyValue(v).trim().slice(4,-1).replace(/"/g,"").replace("../","");return im.decode()};
addEventListener("DOMContentLoaded",()=>Promise.race([Promise.allSettled([ready("--sheet"),ready("--side")]),wait(10000)]).then(()=>{
  root.classList.remove("wait"); enter(dresses,{opacity:0,transform:"translateY(-14px)"},760,0,45);
}));
