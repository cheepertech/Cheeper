const $=s=>document.querySelector(s),P=new URLSearchParams(location.search),pg=document.body.dataset.page;
const T=Object.keys(LINEUP);
const ebay=q=>`https://www.ebay.co.uk/sch/i.html?_nkw=${encodeURIComponent(q)}&mkcid=1&mkrid=710-53481-19255-0&siteid=3&campid=${CFG.ebay}&toolid=10001&mkevt=1`;
const amz=q=>`https://www.amazon.co.uk/s?k=${encodeURIComponent(q)}&tag=${CFG.amazon}`;
const S='<svg width="44" height="72" viewBox="0 0 40 40" fill="none" stroke="#FFC72C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const ICON={iphone:S+'<rect x="12" y="5" width="16" height="30" rx="3"/><line x1="17" y1="31" x2="23" y2="31"/></svg>',mac:S+'<rect x="8" y="9" width="24" height="17" rx="2"/><path d="M4 31h32"/></svg>',ipad:S+'<rect x="8" y="6" width="24" height="28" rx="3"/></svg>',watch:S+'<rect x="13" y="11" width="14" height="18" rx="4"/><path d="M16 5h8l-1 6h-6zM16 35h8l-1-6h-6z"/></svg>'};
$("#hdr").innerHTML=`<a class="logo" href="index.html">CHEEP<b>ER</b></a><nav>${T.map(k=>`<a href="index.html#${k}">${LINEUP[k].label}</a>`).join("")}</nav>`;
$("#ftr").innerHTML=`<p>${CFG.name} may earn a commission when you buy through a link, at no extra cost to you. ${CFG.name} is not affiliated with Apple.</p><nav><a href="grade-levels.html">Grade levels</a><a href="buying-guide.html">Buying guide</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="disclosure.html">Affiliate disclosure</a><a href="privacy.html">Privacy and cookies</a></nav>`;
if(pg==="home"){
let cur=T.includes(location.hash.slice(1))?location.hash.slice(1):"iphone",q="";
const row=v=>{const o=OFFERS[v]||{};return `<div class="vr"><span>${v}</span>${o.price?`<span class="vp">£${o.price}</span>`:""}<a class="dl" href="${o.ebay||ebay("refurbished "+v)}" target="_blank" rel="sponsored noopener">eBay</a><a class="dl" href="${o.amazon||amz("renewed "+v)}" target="_blank" rel="sponsored noopener">Amazon</a></div>`};
const draw=()=>{
const L=LINEUP[cur],m=s=>s.toLowerCase().includes(q);
$("#tabs").innerHTML=T.map(k=>`<button class="tab" role="tab" id="t-${k}" aria-selected="${k===cur}" aria-controls="row" data-k="${k}">${LINEUP[k].label}<small>${LINEUP[k].cards.length} ranges</small></button>`).join("");
$("#ttl").textContent="Refurbished "+L.label;
$("#row").setAttribute("aria-labelledby","t-"+cur);
const cs=L.cards.map(c=>({c,vs:c.vars.filter(v=>!q||m(v)||m(c.name))})).filter(x=>x.vs.length);
$("#row").innerHTML=cs.length?cs.map(({c,vs})=>`<div class="mc"><div class="ph">${ICON[cur]}<img src="assets/products/${c.img}.png" alt="${c.name}" onerror="this.remove()"></div><span class="yr">${c.year}</span><h3>${c.name}</h3><p>${c.desc}</p><ul>${c.specs.map(s=>`<li>${s}</li>`).join("")}</ul><div class="vl"><b class="vh">Compare prices</b>${vs.map(row).join("")}</div></div>`).join(""):"<p>No matches here. Try another device tab.</p>";
};
$("#tabs").onclick=e=>{const b=e.target.closest("button");if(b){cur=b.dataset.k;history.replaceState(null,"","#"+cur);draw()}};
$("#prev").onclick=()=>$("#row").scrollBy({left:-360,behavior:"smooth"});
$("#next").onclick=()=>$("#row").scrollBy({left:360,behavior:"smooth"});
$("#q").oninput=e=>{q=e.target.value.toLowerCase().trim();draw()};
addEventListener("hashchange",()=>{const k=location.hash.slice(1);if(T.includes(k)){cur=k;draw()}});
draw();
}
