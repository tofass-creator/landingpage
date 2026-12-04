const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const kc=n=>Math.round(n).toLocaleString('cs-CZ')+' Kč';
const PAGES=[['uvod','Úvod'],['prohlidka','Prohlídka'],['galerie','Galerie'],['technologie','Technologie'],['kontakt','Kontakt']];
$('#tabs').innerHTML=PAGES.map(p=>`<a href="#${p[0]}" data-t="${p[0]}">${p[1]}<i class="dot" style="display:none"></i></a>`).join('');
function route(){let h=location.hash.slice(1);if(!PAGES.some(p=>p[0]==h))h='uvod';
 $$('.view').forEach(v=>v.classList.toggle('on',v.id==h));
 $$('#tabs a').forEach(a=>{const on=a.dataset.t==h;a.classList.toggle('on',on);a.lastChild.style.display=on?'':'none'});
 window.scrollTo(0,0);if(h=='uvod')counters();if(h=='galerie')renderGal();if(h=='technologie')renderMap()}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){closeDw();location.hash=g.dataset.go}});
function counters(){$$('[data-n]').forEach(el=>{const t=+el.dataset.n;let s=null;const f=ts=>{s=s||ts;const k=Math.min((ts-s)/1200,1);el.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}

/* --- krajina --- */
function land(house){return `<defs><linearGradient id="sk${house?1:0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5e6"/><stop offset="1" stop-color="#f6e6cf"/></linearGradient></defs><rect width="800" height="450" fill="url(#sk${house?1:0})"/><circle cx="650" cy="90" r="38" fill="#fff3c4"/><path d="M0 280Q200 220 420 270T800 250V450H0Z" fill="#7d9b72"/><path d="M0 330Q260 290 520 335T800 320V450H0Z" fill="${house?'#6a8a62':'#8fae7a'}"/>`+
 (house?`<rect x="250" y="215" width="320" height="95" fill="#c9c4ba"/><rect x="290" y="165" width="210" height="55" fill="#d9d4ca"/><rect x="250" y="215" width="320" height="8" fill="#8b6b45"/><rect x="275" y="238" width="120" height="60" fill="#9fc8dc" opacity=".85"/><rect x="415" y="238" width="60" height="72" fill="#8b6b45"/><rect x="495" y="238" width="60" height="60" fill="#9fc8dc" opacity=".85"/><rect x="310" y="182" width="90" height="30" fill="#9fc8dc" opacity=".85"/><rect x="290" y="160" width="210" height="6" fill="#1c1e21"/><circle cx="130" cy="300" r="30" fill="#4a6b5d"/><rect x="127" y="320" width="6" height="30" fill="#5b4632"/>`:
 `<g fill="#f2d44c">${[100,180,260,340,450,540,620,700].map((x,i)=>`<circle cx="${x}" cy="${360+i%3*22}" r="4"/>`).join('')}</g><g fill="#fff">${[140,300,500,660].map((x,i)=>`<circle cx="${x}" cy="${380+i%2*25}" r="3"/>`).join('')}</g>`);}
$('#heroSvg').innerHTML=land(true);$('#before').innerHTML=land(false);$('#after').innerHTML=land(true);

/* --- before/after --- */
const ba=$('#ba');let drag=false;
function setP(p){p=Math.max(0,Math.min(100,p));$('#after').style.clipPath=`inset(0 0 0 ${p}%)`;$('#grip').style.left=p+'%'}
ba.addEventListener('pointerdown',e=>{drag=true;ba.setPointerCapture(e.pointerId);mv(e)});
ba.addEventListener('pointermove',e=>drag&&mv(e));ba.addEventListener('pointerup',()=>drag=false);
function mv(e){const r=ba.getBoundingClientRect();setP((e.clientX-r.left)/r.width*100)}
$$('[data-p]').forEach(b=>b.onclick=()=>setP(+b.dataset.p));

/* --- prohlídka --- */
const RM={living:{n:'Obývací pokoj s kuchyní',a:42,r:[20,20,190,140],c:'#e9e2d5',lamp:[25,55],nav:[['bedroom','Vstoupit do ložnice',80,60],['terrace','Přejít na terasu',18,64],['bath','Koupelna',50,40]],info:[[62,28,'Okno','Trojsklo s teplým rámem, Uw 0,6 W/m²K.'],[50,82,'Podlaha','Dubová třívrstvá podlaha, kartáčovaná, s podlahovým vytápěním.'],[22,48,'Kuchyň','Ostrůvek z betonové stěrky, indukce a vestavné spotřebiče.']]},
 bedroom:{n:'Ložnice',a:16,r:[210,20,170,90],c:'#e4dccd',lamp:[60,50],nav:[['living','Zpět do obýváku',12,64],['kids','Dětský pokoj',88,64]],info:[[40,30,'Okno','Francouzské okno s venkovními žaluziemi.'],[60,75,'Podlaha','Dub, přírodní olej.']]},
 kids:{n:'Dětský pokoj',a:14,r:[210,110,170,70],c:'#ecdfc9',lamp:[40,50],nav:[['bedroom','Do ložnice',12,64],['terrace','Na terasu',88,64]],info:[[50,28,'Okno','Zvýšená bezpečnostní kování.'],[30,80,'Podlaha','Dub, hladký, bez škodlivin.']]},
 bath:{n:'Koupelna',a:9,r:[20,160,100,80],c:'#dfe3df',lamp:[50,45],nav:[['living','Zpět do obýváku',12,64]],info:[[70,35,'Obklad','Velkoformátový slinutý obklad 120×60.'],[40,80,'Vana','Volně stojící akrylátová vana.']]},
 terrace:{n:'Terasa',a:28,r:[120,160,260,80],c:'#cfd9c8',lamp:[70,40],nav:[['living','Do obýváku',12,64],['kids','Dětský pokoj',88,64]],info:[[50,70,'Prkna','Termodřevo bez nutnosti údržby.'],[30,30,'Zeleň','Zahrada s předstihem osázená trvalkami.']]}};
let cur='living',night=false;
$('#planSvg').innerHTML=Object.entries(RM).map(([k,r])=>`<g><rect class="rm" data-k="${k}" x="${r.r[0]}" y="${r.r[1]}" width="${r.r[2]}" height="${r.r[3]}"/><text x="${r.r[0]+r.r[2]/2}" y="${r.r[1]+r.r[3]/2}" text-anchor="middle" font-size="11" fill="#1c1e21" pointer-events="none">${r.n.split(' ')[0]}</text></g>`).join('');
$$('.rm[data-k]').forEach(el=>{el.onmouseenter=()=>$('#planInfo').textContent=RM[el.dataset.k].n+' · '+RM[el.dataset.k].a+' m²';el.onclick=()=>{go(el.dataset.k);mode(2)}});
function mode(m){$('#plan').style.display=m==1?'':'none';$('#walk').style.display=m==2?'':'none';$('#m1').classList.toggle('on',m==1);$('#m2').classList.toggle('on',m==2);if(m==2)go(cur)}
$('#m1').onclick=()=>mode(1);$('#m2').onclick=()=>mode(2);
$('#dn').onclick=()=>{night=!night;$('#scn').classList.toggle('night',night);$('#dn').textContent=night?'☾ Večer':'☀ Den'};
function room(k){const c=RM[k].c;
 let o=`<rect width="800" height="450" fill="${c}"/><rect y="330" width="800" height="120" fill="#b98f62"/><rect x="480" y="70" width="240" height="190" fill="#444"/><rect class="sky" x="488" y="78" width="224" height="174"/><rect x="596" y="78" width="4" height="174" fill="#444"/>`;
 if(k=='living')o+=`<rect x="80" y="260" width="260" height="80" rx="14" fill="#8a8f86"/><rect x="420" y="300" width="360" height="50" fill="#c9c4ba"/>`;
 if(k=='bedroom')o+=`<rect x="120" y="250" width="280" height="100" rx="8" fill="#f2efe8"/><rect x="120" y="230" width="280" height="30" fill="#8b6b45"/>`;
 if(k=='kids')o+=`<rect x="100" y="270" width="200" height="70" rx="8" fill="#9fc0a8"/><circle cx="380" cy="320" r="26" fill="#c9962b"/>`;
 if(k=='bath')o+=`<ellipse cx="220" cy="320" rx="130" ry="36" fill="#fff"/><rect x="60" y="80" width="260" height="20" fill="#bcc6c0"/>`;
 if(k=='terrace')o=`<rect width="800" height="450" class="sky"/><path d="M0 250Q300 200 800 240V450H0Z" fill="#7d9b72"/><rect y="320" width="800" height="130" fill="#a8825a"/><rect x="120" y="290" width="200" height="40" rx="10" fill="#e9e2d5"/><circle cx="620" cy="250" r="50" fill="#4a6b5d"/>`;
 return `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">${o}</svg>`}
function go(k){cur=k;const r=RM[k];let h=room(k)+`<div class="night-ov"></div><div class="lamp" style="left:${r.lamp[0]}%;top:${r.lamp[1]-15}%"></div>`;
 r.nav.forEach(n=>h+=`<button class="hs nv" data-to="${n[0]}" style="left:${n[2]}%;top:${n[3]}%">➜ ${n[1]}</button>`);
 r.info.forEach((n,i)=>h+=`<button class="hs" data-i="${i}" style="left:${n[0]}%;top:${n[1]}%">+</button>`);
 h+=`<svg class="mini" viewBox="0 0 400 260">${Object.entries(RM).map(([q,x])=>`<rect class="rm ${q==k?'cur':''}" style="pointer-events:none" x="${x.r[0]}" y="${x.r[1]}" width="${x.r[2]}" height="${x.r[3]}"/>`).join('')}</svg>`;
 const s=$('#scn');s.innerHTML=h;s.style.animation='none';s.offsetHeight;s.style.animation='in .5s both';
 $('#rmName').textContent=r.n+' · '+r.a+' m²';
 svgPhoto($('#scn svg'),P[k]);$$('#scn [data-to]').forEach(b=>b.onclick=()=>go(b.dataset.to));
 $$('#scn [data-i]').forEach(b=>b.onclick=()=>{const n=r.info[b.dataset.i];$$('#scn .pop').forEach(p=>p.remove());const d=document.createElement('div');d.className='pop';d.innerHTML=`<b>${n[2]}</b><br>${n[3]}`;d.onclick=()=>d.remove();s.appendChild(d)})}

/* --- fotky --- */
const PRICE=12900000,Q='?auto=format&fit=crop&w=1400&q=70',UP='https://images.unsplash.com/photo-';
const P={living:'images/living.webp',night:'images/night.webp',terrace:'images/terrace.webp',bath:'images/bath.webp',studio:'images/studio.webp',bedroom:'images/bedroom.webp',house:'images/house.webp',row:'images/row.webp',kitchen:'images/kitchen.webp',kids:'images/kids.webp',mount:'images/mount.webp',dusk:'images/dusk.webp',map:'images/map.webp',house2:'images/house2.webp',meadow:'images/meadow.webp'};
function svgPhoto(svg,u){if(!svg)return;const t=new Image();t.onload=()=>{const im=document.createElementNS('http://www.w3.org/2000/svg','image');im.setAttribute('href',u);im.setAttribute('width',800);im.setAttribute('height',450);im.setAttribute('preserveAspectRatio','xMidYMid slice');svg.insertBefore(im,svg.querySelector('.night-ov')||null)};t.src=u}
const lm=new Image();lm.alt='Mapa Prahy';lm.style.cssText='width:100%;display:block';lm.src=P.map;$('#loc').appendChild(lm);svgPhoto($('#heroSvg'),P.house);svgPhoto($('#before'),P.meadow);svgPhoto($('#after'),P.house2);
$('#th').onclick=()=>{const r=document.documentElement;r.dataset.theme=getComputedStyle(r).getPropertyValue('--bg').trim().toLowerCase()=='#17181a'?'light':'dark'};
/* --- galerie --- */
const G=[['Fasáda a zahrada','ext','house'],['Zahrada se svahem','ext','house2'],['Pohled do zahrady','ext','row'],['Terasa a zahrada','ext','terrace'],['Západ slunce v lokalitě','ext','mount'],['Večerní fasáda','ext','night'],['Rezidenční blok za soumraku','ext','dusk'],['Obývací pokoj','int','living'],['Kuchyň a jídelna','int','kitchen'],['Ložnice s terasou','int','bedroom'],['Dětský pokoj','int','kids'],['Koupelna','int','bath'],['Studio','int','studio']];let gf='',li=0;
function renderGal(){$('#gal').innerHTML=G.map((g,i)=>({g,i})).filter(o=>!gf||o.g[1]==gf).map((o,n)=>`<div class="card" data-g="${o.i}" style="animation-delay:${n*80}ms;cursor:pointer"><div class="ph" style="height:210px;background:var(--sand)"></div><div class="bd"><b>${o.g[0]}</b></div></div>`).join('');
 $$('#gal .card').forEach(t=>{const g=G[t.dataset.g],ph=t.querySelector('.ph'),im=new Image();im.alt=g[0];im.onload=()=>{im.style.cssText='width:100%;height:100%;object-fit:cover;transition:transform .6s';ph.appendChild(im)};im.src=P[g[2]];t.onclick=()=>lb(+t.dataset.g)})}
$$('[data-gf]').forEach(b=>b.onclick=()=>{gf=b.dataset.gf;$$('[data-gf]').forEach(x=>x.classList.toggle('on',x==b));renderGal()});
function lb(i){li=(i+G.length)%G.length;const g=G[li],im=$('#lbi');im.style.display='';im.onerror=()=>im.style.display='none';im.src=P[g[2]];$('#lbt').textContent=g[0];$('#lb').style.display='flex'}
$('#lp').onclick=()=>lb(li-1);$('#ln').onclick=()=>lb(li+1);$('#lx').onclick=()=>$('#lb').style.display='none';
addEventListener('keydown',e=>{if($('#lb').style.display!='flex')return;if(e.key=='ArrowLeft')lb(li-1);if(e.key=='ArrowRight')lb(li+1);if(e.key=='Escape')$('#lx').click()});
/* --- hypotéka --- */
function openCalc(){$('#dwb').innerHTML=`<h3>Hypoteční kalkulačka · ${kc(PRICE)}</h3><div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><svg viewBox="0 0 100 100" width="130"><circle cx="50" cy="50" r="40" fill="none" stroke="#B85D3B" stroke-width="16"/><circle id="dn1" cx="50" cy="50" r="40" fill="none" stroke="#4A6B5D" stroke-width="16" stroke-dasharray="0 251.3" transform="rotate(-90 50 50)"/></svg><div><div style="font-size:.85rem">Měsíční splátka</div><div class="pr" id="pm" style="font-size:2rem"></div><div style="font-size:.85rem"><span style="color:#4A6B5D">■</span> jistina <span style="color:#B85D3B">■</span> úrok: <span id="ti"></span></div></div></div>
<label>Vlastní zdroje <b id="eqv"></b></label><input type="range" id="eq" min="10" max="60" value="20"><label>Délka splácení <b id="yv"></b></label><input type="range" id="yr" min="10" max="30" value="25"><label>Úroková sazba <b id="rv"></b></label><input type="range" id="rt" min="3" max="7" step=".1" value="4.8">
<div class="row"><button class="btn" id="fin">Poptat financování</button><button class="btn ghost" id="cl">Zavřít</button></div>`;
 const calc=()=>{const e=+$('#eq').value,y=+$('#yr').value,r=+$('#rt').value,Ln=PRICE*(1-e/100),m=r/1200,n=y*12,p=Ln*m/(1-Math.pow(1+m,-n)),tot=p*n;$('#eqv').textContent=e+' % ('+kc(PRICE*e/100)+')';$('#yv').textContent=y+' let';$('#rv').textContent=r.toFixed(1)+' %';$('#pm').textContent=kc(p);$('#ti').textContent=kc(tot-Ln);$('#dn1').setAttribute('stroke-dasharray',`${251.3*Ln/tot} 251.3`)};
 ['eq','yr','rt'].forEach(x=>$('#'+x).oninput=calc);calc();$('#cl').onclick=closeDw;$('#fin').onclick=()=>{closeDw();$('#cm').value=`Mám zájem o financování domu, splátka cca ${$('#pm').textContent}.`;location.hash='kontakt'};$('#dw').classList.add('on')}
function closeDw(){$('#dw').classList.remove('on')}
$('#hc').onclick=openCalc;$('#hc2').onclick=openCalc;
/* --- termíny --- */
let slot='';(function(){let h='',d=new Date(),n=0;while(n<7){d.setDate(d.getDate()+1);if(d.getDay()==0)continue;h+=`<button class="chip" data-s="${d.toLocaleDateString('cs-CZ',{weekday:'short',day:'numeric',month:'numeric'})} 10:00">${d.toLocaleDateString('cs-CZ',{weekday:'short',day:'numeric',month:'numeric'})} 10:00</button>`;n++}
 $('#slots').innerHTML=h;$$('[data-s]').forEach(b=>b.onclick=()=>{slot=b.dataset.s;$$('[data-s]').forEach(x=>x.classList.toggle('on',x==b))})})();

/* --- technologie --- */
const L=[['Tepelná izolace',18400,'<rect x="40" y="90" width="220" height="100" fill="none" stroke="#d98b4b" stroke-width="10"/>'],['Trojskla',9600,'<rect x="70" y="110" width="45" height="40" fill="#9fc8dc"/><rect x="185" y="110" width="45" height="40" fill="#9fc8dc"/>'],['Podlahové vytápění',7200,'<path d="M50 180H250" stroke="#b85d3b" stroke-width="5" stroke-dasharray="10 5"/>'],['Rekuperace',12800,'<path d="M110 100V70H190V100" fill="none" stroke="#4a6b5d" stroke-width="5"/>'],['Fotovoltaika',31500,'<path d="M60 85L240 85L225 70L75 70Z" fill="#1d3557"/>']];
let on=new Set();
$('#xray').innerHTML=`<rect width="300" height="220" fill="none"/><path d="M30 90L150 30L270 90V190H30Z" fill="#e9e2d5" stroke="#1c1e21" stroke-width="3"/>`+L.map((l,i)=>`<g class="xl" id="xl${i}">${l[2]}</g>`).join('');
$('#lays').innerHTML=L.map((l,i)=>`<button class="lay" data-l="${i}"><span>${l[0]}</span><span>−${kc(l[1])}/rok</span></button>`).join('')+`<div class="pr" style="margin-top:12px">Úspora celkem: <span id="sv">0 Kč</span> ročně</div>`;
$$('[data-l]').forEach(b=>b.onclick=()=>{const i=+b.dataset.l;on.has(i)?on.delete(i):on.add(i);b.classList.toggle('on');$('#xl'+i).classList.toggle('on');$('#sv').textContent=kc([...on].reduce((a,x)=>a+L[x][1],0))});
const PT=[['Lesopark',2,'pěšky',60,60],['Školka',4,'pěšky',320,70],['Kavárna',5,'pěšky',90,200],['Centrum',10,'autem',340,200],['Nádraží',15,'autem',200,30]];
let sel=null;$('#tm').oninput=()=>{$('#tmv').textContent=$('#tm').value+' min';renderMap()};
function renderMap(){const t=+$('#tm').value;$('#map').innerHTML=`<rect x="0" y="120" width="400" height="14" fill="#c9c4ba"/><rect x="190" y="0" width="14" height="260" fill="#c9c4ba"/><circle cx="200" cy="130" r="9" fill="#4A6B5D"/><text x="212" y="150" font-size="11" fill="#1c1e21">Rezidence</text>`+PT.filter(p=>p[1]<=t).map((p,i)=>`<g class="pt" data-i="${PT.indexOf(p)}"><path d="M200 130L${p[3]} ${p[4]}" stroke="#B85D3B" stroke-width="3" stroke-dasharray="400" stroke-dashoffset="${sel==PT.indexOf(p)?0:400}" style="transition:stroke-dashoffset 1s" class="rt"/><circle cx="${p[3]}" cy="${p[4]}" r="9"/><text x="${p[3]+12}" y="${p[4]+4}">${p[0]}</text></g>`).join('');
 $$('.pt').forEach(g=>g.onclick=()=>{sel=+g.dataset.i;const p=PT[sel];$('#mapInfo').textContent=`${p[0]}: ${p[1]} min ${p[2]}`;$$('.rt').forEach(r=>r.style.strokeDashoffset=400);g.querySelector('.rt').style.strokeDashoffset=0})}

/* --- kontakt --- */
$('#send').onclick=()=>{const n=$('#cn').value.trim(),e=$('#ce').value.trim();$('#res').innerHTML=(n&&e)?`<div class="ok">Děkujeme, ${n.replace(/</g,'&lt;')}. Ozveme se na ${e.replace(/</g,'&lt;')} do 24 hodin.${slot?' Zvolený termín: '+slot+'.':''}</div>`:'<div class="ok" style="background:var(--cta)">Vyplňte prosím jméno a e-mail.</div>'};
$('#cat').onclick=()=>{$('#res').innerHTML='<div class="ok">Brožuru vám rádi zašleme e-mailem po odeslání formuláře.</div>'};
route();go('living');
