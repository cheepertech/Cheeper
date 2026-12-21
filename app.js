const $=s=>document.querySelector(s),P=new URLSearchParams(location.search),pg=document.body.dataset.page;
const T=Object.keys(LINEUP),IMG="assets/products/";
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const S='<svg width="44" height="72" viewBox="0 0 40 40" fill="none" stroke="#FFC72C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const ICON={iphone:S+'<rect x="12" y="5" width="16" height="30" rx="3"/><line x1="17" y1="31" x2="23" y2="31"/></svg>',mac:S+'<rect x="8" y="9" width="24" height="17" rx="2"/><path d="M4 31h32"/></svg>',ipad:S+'<rect x="8" y="6" width="24" height="28" rx="3"/></svg>',watch:S+'<rect x="13" y="11" width="14" height="18" rx="4"/><path d="M16 5h8l-1 6h-6zM16 35h8l-1-6h-6z"/></svg>'};
$("#hdr").innerHTML=`<a class="logo" href="index.html">${CFG.logoA}<b>${CFG.logoB}</b></a><nav>${T.map(k=>`<a href="index.html#${k}">${LINEUP[k].label}</a>`).join("")}</nav>`;
$("#ftr").innerHTML=`<p>${CFG.name} may earn a commission when you buy through a link, at no extra cost to you. ${CFG.name} is not affiliated with Apple.</p><nav><a href="grade-levels.html">Grade levels</a><a href="buying-guide.html">Buying guide</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="disclosure.html">Affiliate disclosure</a><a href="privacy.html">Privacy and cookies</a></nav>`;
if(pg==="home"){
let cur=T.includes(location.hash.slice(1))?location.hash.slice(1):"iphone",q="",sel=[],vis=false;
const ORD=T.flatMap(k=>LINEUP[k].cards.flatMap(c=>c.vars));
const j=a=>a.length<2?a[0]:a.slice(0,-1).join(", ")+" and "+a[a.length-1];
const sp=s=>{const i=s.indexOf(":");return `<li><b>${s.slice(0,i)}</b> ${s.slice(i+1).trim()}</li>`};
const from=v=>{const o=OFFERS[v]||{},p=STORES.map(s=>o[s.id]&&o[s.id].price).filter(Boolean);return p.length?Math.min(...p):0};
const deals=v=>{const o=OFFERS[v]||{},f=from(v);return `${f?`<span class="fr">From £${f}</span>`:""}<span class="dz">${STORES.map(s=>{const x=o[s.id]||{};return `<a class="dl" href="${x.url||s.link(v)}" target="_blank" rel="sponsored noopener">${x.price?`${s.name} £${x.price}`:`See prices on ${s.name}`}</a>`}).join("")}</span>`};
const row=v=>{const on=sel.includes(v),f=from(v);return `<div class="vr"><label class="vn"><input type="checkbox" data-m="${v}"${on?" checked":""}${!on&&sel.length>2?" disabled":""}><span><b>${v}</b>${f?`<small>From £${f}</small>`:""}</span></label></div>`};
const card=(c,vs)=>{const s0=`${IMG}${c.img}-series.png`;return `<div class="mc" data-s="${s0}"><div class="mi">${ICON[cur]}<img class="mimg" src="${s0}" alt="${c.name}" onerror="this.style.display='none'"></div><div class="gal">${[1,2,3,4].map(i=>`<img src="${IMG}${c.img}-series-${i}.png" alt="${c.name} photo ${i}" loading="lazy" onerror="this.remove()">`).join("")}</div><span class="yr">${c.year}</span><h3>${c.name}</h3><p>${c.desc}</p><ul>${c.specs.map(sp).join("")}</ul><div class="vl"><b class="vh">Tick a model to see prices, or up to three to compare</b>${vs.map(row).join("")}</div></div>`};
const setImg=(mc,src)=>{const im=mc.querySelector(".mimg");if(im.getAttribute("src")===src&&im.style.display==="")return;im.style.display="";im.onerror=()=>{if(im.getAttribute("src")===mc.dataset.s)im.style.display="none";else im.src=mc.dataset.s};im.src=src};
const lead=i=>{const r=sel.map(v=>MODELS[v][i]),mx=Math.max(...r);return r.every(x=>x===mx)?null:{mx,w:sel.filter(v=>MODELS[v][i]===mx)}};
const RW=[["Screen",m=>`${m[0]}-inch, ${m[1]>=120?"smooth 120Hz":"standard 60Hz"}`,m=>m[1]],["Chip",m=>m[2],m=>m[3]],["Camera",m=>m[4],m=>m[5]],["Battery",m=>`Up to ${m[6]} hours of video`,m=>m[6]],["Body",m=>m[7],0],["Storage from",m=>m[8]+"GB",m=>m[8]]];
const take=()=>{const L=[],hi=sel.filter(v=>MODELS[v][1]>=120),lo=sel.filter(v=>MODELS[v][1]<120);
L.push(hi.length&&lo.length?`<b>Screen:</b> ${j(hi)} ${hi.length>1?"have":"has"} the smooth 120Hz screen. ${j(lo)} ${lo.length>1?"have":"has"} the standard one.`:`<b>Screen:</b> the same type on all of them.`);
let x=lead(3);if(x)L.push(`<b>Newest chip:</b> ${j(x.w)}.`);
x=lead(6);if(x)L.push(`<b>Longest battery:</b> ${j(x.w)}, up to ${x.mx} hours of video.`);
x=lead(5);if(x)L.push(`<b>Best camera:</b> ${j(x.w)}.`);
const z=sel.filter(v=>/zoom/.test(MODELS[v][4]));if(z.length&&z.length<sel.length)L.push(`<b>Zoom camera:</b> ${j(z)}.`);
x=lead(8);if(x)L.push(`<b>Most storage to start:</b> ${j(x.w)}, ${x.mx}GB.`);
const vd=VERDICTS[[...sel].sort().join("|")];if(vd)L.push(`<b>Best value:</b> ${vd}`);
return L};
const tray=()=>{const n=sel.length,t=$("#tray");t.hidden=!n||vis;t.innerHTML=n?`<div><b>${n} selected:</b> ${sel.join(", ")}</div><div class="tb"><button type="button" class="lk" id="clr">Clear</button><a class="btn" href="#cmp">See ${n>1?"comparison":"prices"} ↓</a></div>`:""};
const renderCmp=()=>{const n=sel.length;tray();
if(!n){$("#cmp").innerHTML="";return}
const all=sel.every(v=>MODELS[v]);
const best=f=>{const r=sel.map(v=>f(MODELS[v])),mx=Math.max(...r);return r.some(x=>x!==mx)?r.map(x=>x===mx):r.map(()=>false)};
const top=v=>`<div class="ci">${ICON[cur]}<img src="${IMG}${slug(v)}.png" alt="${v}" onerror="this.remove()"></div><b class="nm">${v}</b>${deals(v)}`;
const title=n>1?`Compare: ${j(sel)}`:sel[0];
let body;
if(all){body=`<div class="tw"><table><thead><tr><th scope="col"><span class="sr">Feature</span></th>${sel.map(v=>`<th scope="col">${top(v)}</th>`).join("")}</tr></thead><tbody>${RW.map(([nm,t,r])=>{const b=r&&n>1?best(r):[];return `<tr><th scope="row">${nm}</th>${sel.map((v,i)=>`<td>${t(MODELS[v])}${b[i]?'<span class="bt">Best</span>':""}</td>`).join("")}</tr>`}).join("")}</tbody></table></div><p class="note">Battery figures are Apple’s for a new phone. A refurbished battery may have worn, so check the battery health in the listing.</p>${n>1?`<div class="take"><h3>Our take</h3>${take().map(l=>`<p>${l}</p>`).join("")}</div>`:""}`}
else{body=`<div class="dg">${sel.map(v=>`<div class="cd">${top(v)}</div>`).join("")}</div><p class="note">Side-by-side specs for these models are coming soon.</p>`}
$("#cmp").innerHTML=`<h2>${title}</h2>${body}`};
const draw=()=>{
const L=LINEUP[cur],m=s=>s.toLowerCase().includes(q),has=L.cards.some(c=>c.vars.some(v=>MODELS[v]));
$("#tabs").innerHTML=T.map(k=>`<button class="tab" role="tab" id="t-${k}" aria-selected="${k===cur}" aria-controls="row" data-k="${k}">${LINEUP[k].label}<small>${LINEUP[k].cards.length} ranges</small></button>`).join("");
$("#ttl").textContent="Refurbished "+L.label;
$("#sub").textContent="Swipe through the range, oldest to newest. Tick a model to see prices"+(has?", or tick up to three to compare them. Hover over a model to see its photo.":". Side-by-side comparing is coming soon for this device.");
$("#row").setAttribute("aria-labelledby","t-"+cur);
const cs=L.cards.map(c=>({c,vs:c.vars.filter(v=>!q||m(v)||m(c.name))})).filter(x=>x.vs.length);
$("#row").innerHTML=cs.length?cs.map(x=>card(x.c,x.vs)).join(""):"<p>No matches here. Try another device tab.</p>";
};
const go=k=>{cur=k;sel=[];draw();renderCmp()};
$("#tabs").onclick=e=>{const b=e.target.closest("button");if(b){history.replaceState(null,"","#"+b.dataset.k);go(b.dataset.k)}};
$("#prev").onclick=()=>$("#row").scrollBy({left:-380,behavior:"smooth"});
$("#next").onclick=()=>$("#row").scrollBy({left:380,behavior:"smooth"});
$("#q").oninput=e=>{q=e.target.value.toLowerCase().trim();draw()};
$("#row").addEventListener("change",e=>{const m=e.target.dataset&&e.target.dataset.m;if(!m)return;sel=(e.target.checked?[...sel,m].slice(0,3):sel.filter(x=>x!==m)).sort((p,r)=>ORD.indexOf(p)-ORD.indexOf(r));document.querySelectorAll("#row input[data-m]").forEach(i=>{i.disabled=!i.checked&&sel.length>2});renderCmp()});
const peek=e=>{const l=e.target.closest(".vn");if(l){const mc=l.closest(".mc");setImg(mc,IMG+slug(l.querySelector("b").textContent)+".png")}};
$("#row").addEventListener("mouseover",peek);$("#row").addEventListener("focusin",peek);$("#row").addEventListener("click",e=>{const t=e.target.closest(".gal img");if(t){const mc=t.closest(".mc");mc.dataset.cur=t.getAttribute("src");setImg(mc,mc.dataset.cur)}else peek(e)});
$("#row").addEventListener("mouseout",e=>{const v=e.target.closest(".vl");if(v&&!v.contains(e.relatedTarget)){const mc=v.closest(".mc");setImg(mc,mc.dataset.cur||mc.dataset.s)}});
$("#tray").addEventListener("click",e=>{if(e.target.id==="clr"){sel=[];document.querySelectorAll("#row input[data-m]").forEach(i=>{i.checked=false;i.disabled=false});renderCmp()}});
addEventListener("hashchange",()=>{const k=location.hash.slice(1);if(T.includes(k))go(k)});
if(typeof IntersectionObserver!=="undefined")new IntersectionObserver(en=>{vis=en[0].isIntersecting;tray()}).observe($("#cmp"));
draw();renderCmp();
}
