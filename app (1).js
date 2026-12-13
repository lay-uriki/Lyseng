/* Ly Seng Shop - page logic: drawing products, cart, search, Telegram order */
const S={n:24,lk:"",view:"detail",q:"",tab:"all",cat:null,sort:"def",br:new Set(),pr:"",av:false,ty:"",cart:0,sl:0};
const $=s=>document.querySelector(s),usd=n=>"$"+n.toFixed(2);
const TABS=[["all","View All Products"],["new","New Arrivals"],["popular","Popular Products"],["best","Best Sellers"],["promo","Special Promotions"]];
function match(p){const q=S.q.toLowerCase();return !q||[p.n,p.b,CATS.find(c=>c[0]===p.c)[1]].join(" ").toLowerCase().includes(q)}
function tabOk(p){return S.tab==="all"||(S.tab==="new"&&p.g.includes("n"))||(S.tab==="popular"&&p.g.includes("p"))||(S.tab==="best"&&p.g.includes("b"))||(S.tab==="promo"&&p.o>0)}
const vsw=()=>`<span style="margin-left:auto;display:flex;gap:6px"><button class="chip ${S.view==='compact'?'on':''}" onclick="S.view='compact';draw()">Picture &amp; Price</button><button class="chip ${S.view==='detail'?'on':''}" onclick="S.view='detail';draw()">Details</button></span>`;
const gcl=()=>S.view==='compact'?'grid cg':'grid';
function pg(l,k){if(S.lk!==k){S.lk=k;S.n=24}return l.slice(0,S.n).map(card).join("")}
function more(l){return l.length>S.n?`<div class="more"><span>Showing ${S.n} of ${l.length} products</span><button onclick="S.n+=24;draw()">Show more products</button></div>`:(l.length>24?`<div class="more"><span>All ${l.length} products shown</span></div>`:"")}
function card(p){return S.view==='detail'?cardFull(p):cardCompact(p)}
function cardCompact(p){const out=p.s===0;
return `<div class="cc"><div class="ci" onclick="detail(${p.id})">${p.o?'<span class="tag">-'+Math.round((1-p.p/p.o)*100)+'%</span>':''}${out?'<span class="tag" style="left:auto;right:8px;background:#6b7785">Out of stock</span>':''}${ic(p.e)}<span class="bl">${p.b}</span><div class="hv"><button aria-label="Details" onclick="event.stopPropagation();detail(${p.id})"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></button>${out?'':`<button aria-label="Add to cart" onclick="event.stopPropagation();add(${p.id})"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 4h2l2.5 11h10.5l2-8H6.5"/><circle cx="9" cy="19" r="1.5" fill="#fff"/><circle cx="17" cy="19" r="1.5" fill="#fff"/></svg></button>`}</div></div><div class="cn" title="${p.n}" onclick="detail(${p.id})">${p.n}</div><div class="cp2">${usd(p.p)}${p.o?'<s>'+usd(p.o)+'</s>':''}</div></div>`}
function cardFull(p){const st=p.s===0?'<span class="st no">✕ Out of Stock</span>':p.s===2?'<span class="st low">✓ Low Stock</span>':'<span class="st">✓ In Stock</span>';
const cart='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.5 11h10.5l2-8H6.5"/><circle cx="9" cy="19" r="1.5" fill="#fff"/><circle cx="17" cy="19" r="1.5" fill="#fff"/></svg>';
return `<div class="pc">${p.o?'<span class="tag">-'+Math.round((1-p.p/p.o)*100)+'%</span>':''}<div class="pi" onclick="detail(${p.id})">${ic(p.e)}<span class="bl">${p.b}</span></div><div class="top"><span class="code">Code: ${p.k}</span>${p.v>=1000?`<span class="views">🔥 ${p.v.toLocaleString("en-US")} Top Viewed</span>`:`<span class="vw"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg> ${p.v||0} views</span>`}</div><h3 onclick="detail(${p.id})">${p.n}</h3><div class="pr"><b>${usd(p.p)}</b>${p.o?'<s>'+usd(p.o)+'</s>':''}</div>${st}<button class="add" ${p.s===0?'disabled':''} onclick="add(${p.id})">${cart} ${p.s===0?'Unavailable':'Add to Cart'}</button></div>`}
function home(){const list=P.filter(p=>match(p)&&tabOk(p));
return `<div class="banner" id="bn"></div>
<div class="sec" id="groups"><h2>Shop by Product Group · ប្រភេទទំនិញ</h2><p class="hint">Swipe or scroll sideways to see more</p><div class="chips">${CATS.slice(0,8).map(c=>`<button class="chip" onclick="go('${c[0]}')">${c[1]}</button>`).join("")}</div><div class="cats">${CATS.map(c=>`<div class="cat" title="${c[1]}" onclick="go('${c[0]}')"><div>${CATPIC[c[0]]?`<img src="${CATPIC[c[0]]}" alt="${c[1]}">`:ic(c[0])}</div><span>${c[1]}</span></div>`).join("")}</div></div>
<div class="sec" id="prods"><h2>All Products${S.q?' – results for “'+S.q+'”':''}</h2><div class="chips">${TABS.map(t=>`<button class="chip ${S.tab===t[0]?'on':''}" onclick="S.tab='${t[0]}';draw()">${t[1]}</button>`).join("")}${vsw()}</div>${list.length?`<div class="${gcl()}">${pg(list,S.tab+"|"+S.q+"|"+S.view)}</div>${more(list)}`:'<div class="empty">No products found.</div>'}</div><div class="note">Prototype with sample products. Connect it to your real product database/API to show Ly Seng Shop’s actual items.</div>`}
function catPage(){const c=CATS.find(x=>x[0]===S.cat);let all=P.filter(p=>p.c===S.cat);
const brands=[...new Set(all.map(p=>p.b))],types=[...new Set(all.map(p=>p.t))];
let l=all.filter(p=>(!S.br.size||S.br.has(p.b))&&(!S.av||p.s>0)&&(!S.ty||p.t===S.ty)&&(!S.pr||(S.pr==="1"?p.p<10:S.pr==="2"?p.p>=10&&p.p<30:p.p>=30)));
if(S.sort==="lo")l.sort((a,b)=>a.p-b.p);if(S.sort==="hi")l.sort((a,b)=>b.p-a.p);if(S.sort==="az")l.sort((a,b)=>a.n.localeCompare(b.n));
return `<div class="crumb"><a onclick="go('home')">Home</a> › <a onclick="go('home',1)">Product Groups</a> › ${c[1]}</div>
<div class="sec"><h2>${c[1]}</h2><p style="margin:0;color:var(--mut)">${c[3]} · ${all.length} product${all.length===1?'':'s'}</p></div>
<div class="lay"><aside class="sec fl"><h4>Brand</h4>${brands.map(b=>`<label><input type="checkbox" ${S.br.has(b)?'checked':''} onchange="tg('${b}')"> ${b}</label>`).join("")||'—'}<h4>Price range</h4>${[["","Any"],["1","Under $10"],["2","$10 – $30"],["3","$30 and up"]].map(r=>`<label><input type="radio" name="pr" ${S.pr===r[0]?'checked':''} onchange="S.pr='${r[0]}';draw()"> ${r[1]}</label>`).join("")}<h4>Availability</h4><label><input type="checkbox" ${S.av?'checked':''} onchange="S.av=this.checked;draw()"> In stock only</label><h4>Product type</h4><select onchange="S.ty=this.value;draw()"><option value="">All</option>${types.map(t=>`<option ${S.ty===t?'selected':''}>${t}</option>`).join("")}</select></aside>
<div class="sec"><div class="bar"><span>${l.length} shown</span>${vsw()}<label>Sort: <select onchange="S.sort=this.value;draw()">${[["def","Default"],["lo","Price: low to high"],["hi","Price: high to low"],["az","Name A–Z"]].map(o=>`<option value="${o[0]}" ${S.sort===o[0]?'selected':''}>${o[1]}</option>`).join("")}</select></label></div>${l.length?`<div class="${gcl()}">${pg(l,[S.cat,S.view,S.sort,S.pr,S.av,S.ty,[...S.br].join()].join("|"))}</div>${more(l)}`:'<div class="empty">'+(all.length?'No products match these filters.':'No products in this category yet.')+'</div>'}</div></div>`}
const BIMG={"chargers": "images/banner-chargers.jpg"};
const SL=[["cases","Phone Cases &amp; Protectors","Cases and tempered glass for every phone","linear-gradient(120deg,#d71920,#8e0d12)","cases",["cat_screen","cat_cases"]],["chargers","Fast Chargers &amp; Cables","Original Anker, Baseus and Ugreen","linear-gradient(120deg,#e8392f,#a3121a)","chargers",["cat_cables","cat_chargers"]],["earphones","Audio Deals","Earbuds, headphones and speakers","linear-gradient(120deg,#c4151c,#5e0a0e)","earphones",["cat_speakers","cat_earphones","cat_headphones"]]];
function banner(){const b=$("#bn");if(!b)return;b.innerHTML=SL.map((s,i)=>BIMG[s[4]]?`<div class="sl im ${i===S.sl?'on':''}" onclick="go('${s[4]}')" role="link" aria-label="${s[1]}" style="background:#c8131a url(${BIMG[s[4]]}) center/cover no-repeat"></div>`:`<div class="sl ${i===S.sl?'on':''}" style="background:${s[3]}"><div><h2>${s[1]}</h2><p>${s[2]}</p><button onclick="go('${s[4]}')">Shop Now</button></div><div class="pics">${s[5].map(ic).join("")}</div></div>`).join("")+`<button class="ar l" aria-label="Previous" onclick="slide(-1)">‹</button><button class="ar r" aria-label="Next" onclick="slide(1)">›</button><div class="dots">${SL.map((s,i)=>`<span class="${i===S.sl?'on':''}"></span>`).join("")}</div>`}
function slide(d){S.sl=(S.sl+d+SL.length)%SL.length;banner()}
setInterval(()=>{if(S.cat===null)slide(1)},5000);
function draw(){$("#nav").innerHTML=[["Home","home"],["Popular","popular"],["Promotion","promo"],["Category","cat"],["Brand","brand"],["Product Groups","grp"]].map(n=>`<a class="${n[1]==='home'&&!S.cat?'on':''}" onclick="navTo('${n[1]}')">${n[0]}</a>`).join("");
$("#app").innerHTML=S.cat?catPage():home();banner()}
function go(k,scroll){S.br=new Set();S.pr="";S.av=false;S.ty="";S.sort="def";if(k==="home"){S.cat=null;S.q="";S.tab="all";$("#q").value=""}else S.cat=k;history.replaceState(null,"","#"+(k==="home"?"home":"cat-"+k));draw();if(scroll){go2("groups")}else window.scrollTo(0,0)}
function go2(id){setTimeout(()=>{const e=document.getElementById(id);e&&e.scrollIntoView({behavior:"smooth"})},30)}
function navTo(k){if(k==="home")return go("home");if(S.cat){S.cat=null;S.q=""}
if(k==="popular"||k==="promo")S.tab=k;if(k==="cat"||k==="grp"||k==="brand"){S.tab="all"}draw();go2(k==="popular"||k==="promo"?"prods":"groups")}
function doSearch(){S.q=$("#q").value.trim();S.cat=null;S.tab="all";draw();go2("prods")}
function tg(b){S.br.has(b)?S.br.delete(b):S.br.add(b);draw()}
function add(){S.cart++;$("#cc").textContent=S.cart;toast("Added to cart")}
function detail(i){const p=P[i];$("#mb").innerHTML=`<div class="pi" style="height:220px">${ic(p.e)}<span class="bl">${p.b}</span></div><h3>${p.n}</h3><p class="br">${p.b} · ${p.t}</p><div class="pr"><b>${usd(p.p)}</b>${p.o?'<s>'+usd(p.o)+'</s>':''}</div><p>Link this to your real product detail page.</p><button class="add" style="width:100%" onclick="orderModal(${p.id})">Add to Cart</button>`;$("#md").classList.add("on")}
let cur=null;S.items=[];
const closeM=()=>$("#md").classList.remove("on");
const cnt=()=>S.items.reduce((a,b)=>a+b.qty,0);
function snack(t){const e=$("#sn");e.textContent=t;e.classList.add("on");clearTimeout(snack.t);snack.t=setTimeout(()=>e.classList.remove("on"),2400)}
function add(i){orderModal(i)}
function orderModal(i){const p=P[i];cur={id:i};
$("#mb").innerHTML=`<div class="mh"><div><b>Add to Cart</b><div class="sub">Choose quantity or share with your chat app</div></div><button class="x" aria-label="Close" onclick="closeM()">×</button></div><div class="pi" style="height:180px;margin:12px 0">${ic(p.e)}<span class="bl">${p.b}</span></div><div class="pn"><b>${p.n}</b><div class="pr"><b>${usd(p.p)}</b>${p.o?'<s>'+usd(p.o)+'</s>':''}</div></div><label class="lb">Quantity</label><div class="qty"><button onclick="qd(-1)">−</button><input id="qn" type="number" min="1" value="1"><button onclick="qd(1)">+</button></div><label class="lb">Remark</label><input id="rm" class="in" placeholder="Color, model or note"><div class="two"><button class="ghost" onclick="closeM()">Cancel</button><button class="add" style="margin:0" onclick="addCart()">Add to Cart</button></div><button class="add blue" onclick="tgOne()">Send to Telegram</button>`;$("#md").classList.add("on")}
function qd(d){const n=$("#qn");n.value=Math.max(1,(+n.value||1)+d)}
function addCart(){const q=Math.max(1,+$("#qn").value||1),r=$("#rm").value.trim(),id=cur.id,x=S.items.find(o=>o.id===id&&o.r===r);x?x.qty+=q:S.items.push({id,qty:q,r});$("#cc").textContent=cnt();closeM();snack("Added to cart")}
function orderText(it){const t=it.reduce((a,o)=>a+P[o.id].p*o.qty,0);return "Ly Seng Shop order\n"+it.map((o,k)=>`${k+1}. ${P[o.id].n} x${o.qty} = ${usd(P[o.id].p*o.qty)}${o.r?' ('+o.r+')':''}`).join("\n")+"\nTotal: "+usd(t)}
async function shareText(t){try{if(navigator.share){await navigator.share({title:"Ly Seng Shop order",text:t});return}}catch(e){if(e&&e.name==="AbortError")return}
try{await navigator.clipboard.writeText(t);snack("Order copied. Paste it into your chat.")}catch(e){}
window.open("https://t.me/share/url?url="+encodeURIComponent("https://lysengshop.com")+"&text="+encodeURIComponent(t),"_blank")}
function shareOne(){shareOrder([{id:cur.id,qty:Math.max(1,+$("#qn").value||1),r:$("#rm").value.trim()}])}
let lastText="";
const ldImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const svgImg=k=>ldImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200"><style>*{stroke:#2b3440;stroke-width:2.5;fill:#fff;stroke-linejoin:round;stroke-linecap:round}.n{fill:none}.a{fill:#d71920;stroke:#d71920}</style>${ICON[k]||""}</svg>`));
function fit(x,t,w){if(x.measureText(t).width<=w)return t;while(t.length>1&&x.measureText(t+"…").width>w)t=t.slice(0,-1);return t+"…"}
async function orderPng(it,no){const W=800,RH=110,H=135+it.length*RH+110,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
x.fillStyle="#fff";x.fillRect(0,0,W,H);
const lg=await ldImg(document.querySelector(".lg").src);if(lg)x.drawImage(lg,30,24,Math.round(lg.width*60/lg.height),60);
x.textAlign="right";x.fillStyle="#1d2733";x.font="bold 28px system-ui,sans-serif";x.fillText("Order #"+no,W-30,52);
x.font="16px system-ui,sans-serif";x.fillStyle="#6b7785";x.fillText(new Date().toLocaleString(),W-30,80);
x.fillStyle="#d71920";x.fillRect(0,106,W,5);x.textAlign="left";
let y=130,tot=0;
for(const o of it){const p=P[o.id],im=await(PHOTO[p.e]?ldImg(PHOTO[p.e]):isU(p.e)?ldImg(p.e):svgImg(p.e));
x.strokeStyle="#dfe4ea";x.lineWidth=1;x.strokeRect(30,y,90,90);if(im)x.drawImage(im,36,y+6,78,78);
x.fillStyle="#1d2733";x.font="bold 20px system-ui,sans-serif";x.fillText(fit(x,p.n,470),140,y+28);
x.font="16px system-ui,sans-serif";x.fillStyle="#6b7785";x.fillText(p.b+"  ·  "+usd(p.p)+" × "+o.qty,140,y+54);
if(o.r)x.fillText("Remark: "+fit(x,o.r,440),140,y+78);
const lt=p.p*o.qty;tot+=lt;x.textAlign="right";x.fillStyle="#d71920";x.font="bold 22px system-ui,sans-serif";x.fillText(usd(lt),W-30,y+40);x.textAlign="left";y+=RH}
x.fillStyle="#dfe4ea";x.fillRect(30,y+6,W-60,2);
x.fillStyle="#1d2733";x.font="bold 26px system-ui,sans-serif";x.fillText("Total",30,y+48);x.textAlign="right";x.fillStyle="#d71920";x.fillText(usd(tot),W-30,y+48);
x.textAlign="center";x.fillStyle="#6b7785";x.font="14px system-ui,sans-serif";x.fillText("Ly Seng Shop · lysengshop.com",W/2,H-22);
return new Promise(r=>c.toBlob(b=>r({blob:b,url:c.toDataURL("image/png")}),"image/png"))}
async function shareOrder(it){if(!it.length){snack("Your cart is empty");return}
snack("Preparing order image…");const no=String(Math.floor(10000+Math.random()*90000)),text=orderText(it);lastText=text;
let res;try{res=await orderPng(it,no)}catch(e){shareText(text);return}
try{const file=new File([res.blob],no+"-order.png",{type:"image/png"});
if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"Ly Seng Shop order",text});return}}catch(e){if(e&&e.name==="AbortError")return}
$("#mb").innerHTML=`<div class="mh"><div><b>Order #${no}</b><div class="sub">Press and hold (or right-click) the picture to save or copy it, then send it in your chat.</div></div><button class="x" aria-label="Close" onclick="closeM()">×</button></div><img src="${res.url}" alt="Order ${no}" style="width:100%;border:1px solid var(--line);border-radius:8px;margin-top:10px"><button class="add blue" style="margin-top:10px" onclick="shareText(lastText)">Send as text instead</button>`;$("#md").classList.add("on")}
const TG="lyseng_086776757";let lastItems=[];
function tgOne(){sendTG([{id:cur.id,qty:Math.max(1,+$("#qn").value||1),r:$("#rm").value.trim()}])}
function copyPic(){try{if(window._blob&&navigator.clipboard&&window.ClipboardItem)navigator.clipboard.write([new ClipboardItem({"image/png":window._blob})])}catch(e){}}
async function sendTG(it){if(!it.length){snack("Your cart is empty");return}
snack("Preparing order…");lastItems=it;const no=String(Math.floor(10000+Math.random()*90000)),text=orderText(it);lastText=text;
let res=null;try{res=await orderPng(it,no)}catch(e){}
window._blob=res&&res.blob;
$("#mb").innerHTML=`<div class="mh"><div><b>Send order #${no} to Telegram</b><div class="sub">Tap the blue button. The order picture is copied and Telegram opens a chat with @${TG}, with your order text ready. Paste the picture (press and hold, then Paste), then press Send.</div></div><button class="x" aria-label="Close" onclick="closeM()">×</button></div>${res?`<img src="${res.url}" alt="Order ${no}" style="width:100%;border:1px solid var(--line);border-radius:8px;margin-top:10px">`:''}<a class="add blue" style="text-align:center;display:block;margin-top:10px" href="https://t.me/${TG}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener" onclick="copyPic()">Open Telegram and send</a>`;$("#md").classList.add("on")}
function rmItem(k){S.items.splice(k,1);$("#cc").textContent=cnt();cartModal()}
function cartModal(){const it=S.items,tot=it.reduce((a,o)=>a+P[o.id].p*o.qty,0);
$("#mb").innerHTML=`<div class="mh"><div><b>Your Cart</b><div class="sub">${cnt()} item(s)</div></div><button class="x" aria-label="Close" onclick="closeM()">×</button></div>`+(it.length?it.map((o,k)=>`<div class="ln"><div class="pi sm">${ic(P[o.id].e)}</div><div style="flex:1"><div>${P[o.id].n}</div><div class="sub">${usd(P[o.id].p)} × ${o.qty}${o.r?' · '+o.r:''}</div></div><button class="x" aria-label="Remove" onclick="rmItem(${k})">×</button></div>`).join("")+`<div class="tot"><span>Total</span><b>${usd(tot)}</b></div><div class="two"><button class="ghost" onclick="closeM()">Keep shopping</button><button class="add" style="margin:0" onclick="loginModal()">Login to order</button></div><button class="add blue" onclick="sendTG(S.items)">Send to Telegram</button>`:'<div class="empty">Your cart is empty.</div>');$("#md").classList.add("on")}
function loginModal(){const lg=document.querySelector(".lg").src;
$("#mb").innerHTML=`<img src="${lg}" alt="Ly Seng Shop" style="height:36px;width:auto"><h2 style="margin:14px 0 2px;font-size:22px">Welcome back</h2><div class="sub">Customer login · ចូលគណនីរបស់អ្នក</div><label class="lb">Phone Number · លេខទូរស័ព្ទ</label><input class="in" id="ph" type="tel" placeholder="Enter phone number" autocomplete="off"><label class="lb">Password · ពាក្យសម្ងាត់</label><div class="pw"><input class="in" id="pwd" type="password" placeholder="Password" autocomplete="off"><button type="button" onclick="const p=$('#pwd');p.type=p.type==='password'?'text':'password'">Show</button></div><label class="rem"><input type="checkbox" checked> Remember me for 30 days · ចងចាំខ្ញុំ ៣០ ថ្ងៃ</label><button class="add blue" style="background:var(--red)!important" onclick="loginDemo()">Login · ចូលគណនី</button><div id="lm" class="note" style="display:none"></div><div style="text-align:center;margin-top:14px"><a style="color:var(--red);cursor:pointer" onclick="closeM()">← Back to shopping</a></div>`;$("#md").classList.add("on")}
function loginDemo(){$("#pwd").value="";const m=$("#lm");m.style.display="block";m.textContent="Preview only: no account system is connected, so nothing was sent or saved."}
function toast(t){$("#mb").innerHTML=`<p style="margin:0 0 12px">${t}</p><button class="add" style="width:100%" onclick="$('#md').classList.remove('on')">OK</button>`;$("#md").classList.add("on")}
function route(){const h=location.hash.slice(1);const c=h.startsWith("cat-")?h.slice(4):null;if(c&&CATS.some(x=>x[0]===c))S.cat=c;else S.cat=null;draw()}
addEventListener("hashchange",route);route();
/* Load real products from the database (products.php). If it fails, the sample data above stays. */
fetch("products.php").then(r=>{if(!r.ok)throw 0;return r.json()}).then(rows=>{
  if(!Array.isArray(rows)||!rows.length)return;
  P.length=0;
  rows.forEach((r,i)=>P.push({id:i,n:r[0],b:r[1],c:r[2],p:+r[3],o:+r[4],s:+r[5],t:r[6],g:r[7],e:r[8],k:r[9]||1001+i,v:+r[10]||0}));
  draw();
}).catch(()=>{});
addEventListener("scroll",()=>$("#up").classList.toggle("on",scrollY>600),{passive:true});
