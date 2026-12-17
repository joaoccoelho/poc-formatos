/* Seamless Switching Skin: 3 skins (2 casino, 1 forex) trocados por hover nos botões do lado direito.
   Specs: https://www.adnami.io/specs/seamless-switching-skin */
{
const P=window.POC,$=i=>document.getElementById(i);
const q=new URLSearchParams(location.search);
const mob=q.get('d')==='mobile';
const FMT='seamless-switching-skin';
const link=(k,prod)=>`../registo.html?marca=${k}&formato=${FMT}&produto=${prod}&dispositivo=${mob?'mobile':'desktop'}`;

const reels=`<div class="reels3"><b>7</b><b>7</b><b>7</b></div>`;
const fxm=`<div class="fxmini"><div class="pr"><span>EUR/USD</span><span class="bid"></span></div><div class="ch">${P.fxSvg()}</div></div>`;
const SK=[
 {k:'casino',p:'roleta',lab:'Roleta',gl:'#e5b53a',head:'Roleta ao vivo <em>100% até 200€</em>',sub:'Bónus de boas-vindas no primeiro depósito',cta:'Jogar roleta',pic:()=>`<div class="pic">${P.wheel()}</div>`},
 {k:'casino',p:'slots',lab:'Slots',gl:'#ffcc4d',head:'<em>50 rodadas</em> grátis em slots',sub:'Mais de 1 500 slots, levantamentos rápidos',cta:'Rodar agora',pic:()=>reels},
 {k:'forex',p:'forex',lab:'Forex',gl:'#22d3ee',head:'EUR/USD com <em>spreads desde 0,6 pips</em>',sub:'Conta demo grátis com 10 000€ virtuais',cta:'Abrir conta demo',pic:()=>fxm}
];
/* 350x350 transparent-style buttons, drawn as SVG */
const BTN=[
 ()=>P.wheel(),
 ()=>`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#f0b429"/><circle cx="50" cy="50" r="43" fill="#5a0d1a"/><rect x="18" y="34" width="64" height="32" rx="5" fill="#fff"/><text x="50" y="58" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="#c4202b">777</text><circle cx="50" cy="22" r="4" fill="#f0b429"/><circle cx="50" cy="78" r="4" fill="#f0b429"/></svg>`,
 ()=>`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#22d3ee"/><circle cx="50" cy="50" r="43" fill="#071a3a"/>${[[24,60,48,40,66],[34,50,40,44,58],[44,52,30,36,56],[54,40,34,38,46],[64,36,26,28,42],[74,30,20,24,36]].map(([x,o,h,a,l],i)=>`<line x1="${x}" x2="${x}" y1="${h}" y2="${l}" stroke="${i%3==1?'#ef4444':'#22c55e'}" stroke-width="1.5"/><rect x="${x-3}" y="${Math.min(o,a)}" width="6" height="${Math.abs(o-a)||2}" fill="${i%3==1?'#ef4444':'#22c55e'}"/>`).join('')}<path d="M20 70L40 58L56 62L80 34" fill="none" stroke="#22d3ee" stroke-width="2.5"/></svg>`
];
const coins=Array.from({length:14},(_,i)=>{const x=(i*37+11)%100,y=(i*53+7)%100,s=24+((i*17)%40);return `<i class="coin" style="left:${x<50?x*.16:84+(x-50)*.3}%;top:${y}%;width:${s}px;height:${s}px"></i>`}).join('');

const T={circle:'Circular Wipe (padrão)',star:'Star Wipe',fade:'Fade',h:'Horizontal Wipe',v:'Vertical Wipe'};
let tr=T[q.get('t')]?q.get('t'):'circle';
const qs=d=>'?'+new URLSearchParams({...(d==='mob'?{d:'mobile'}:{}),...(tr!=='circle'?{t:tr}:{})});

document.body.innerHTML=`<header class="bar">
  <div class="t"><a href="../index.html">← Todos os formatos</a>Seamless Switching Skin</div>
  <label for="selT">Transição<select id="selT">${Object.entries(T).map(([k,v])=>`<option value="${k}"${k===tr?' selected':''}>${v}</option>`).join('')}</select></label>
  <div class="seg" role="group" aria-label="Dispositivo"><a class="sb" id="dD" aria-pressed="${!mob}" href="${qs('desk')}">Desktop</a><a class="sb" id="dM" aria-pressed="${mob}" href="${qs('mob')}">Mobile</a></div>
 </header>
 <div class="info"><b>Seamless Switching Skin</b> · Skin com 3 produtos: passe o rato pelos botões do lado direito para trocar entre Roleta, Slots (casino) e Forex. Cada skin tem o seu link de registo, tal como o top banner 970×250. Em mobile, as 3 skins aparecem numa unidade de topo com os botões em baixo, para tocar; depois do scroll, passa a um sticky 320×50 com as 3 marcas e o mesmo efeito de troca. Ao clicar num link ou artigo do site, o conteúdo abre numa tab nova e a tab atual carrega o registo da skin ativa. Specs: fundo 2560×1440, overlay até 800×1440, botões 350×350, máx. 3,5 MB.</div>
 <main class="stage${mob?' mob':''}"><div class="phone"><div class="vp${mob?'':' sss'}" id="vp"></div></div></main>`;

const vp=$('vp');
const setVh=()=>vp.style.setProperty('--vh',vp.clientHeight+'px');
const tb=`<div class="tbw"><div class="tbl">Publicidade</div><div class="tb">${SK.map((s,i)=>`<a class="k${i} sk${i===0?' on':''}" data-i="${i}" href="${link(s.k,s.p)}"><span class="art"></span><span style="position:relative">${P.bLogo(P.BR[s.k])}</span><span style="position:relative"><h3 class="hd">${s.head}</h3><span class="lg">${P.BR[s.k].legal}</span></span><span style="position:relative;display:flex;align-items:center;gap:16px"><span class="pic">${BTN[i]()}</span><span class="btn">${s.cta}</span></span></a>`).join('')}</div></div>`;

if(mob){
  vp.innerHTML=`<div class="lab" style="padding:4px">Publicidade</div><div class="mtop swc" id="bgw">
    ${SK.map((s,i)=>`<a class="sk k${i}" data-i="${i}" href="${link(s.k,s.p)}" style="z-index:${i===0?3:1};${i===0?'':'clip-path:inset(0 0 0 100%)'}" aria-label="${s.cta}">
      <span class="art">${i===1?coins:''}</span>
      <span class="mov">${P.bLogo(P.BR[s.k])}${s.pic()}<h3 class="hd">${s.head}</h3><span style="font-size:14px">${s.sub}</span><span class="btn">${s.cta}</span><span class="lg">${P.BR[s.k].legal}</span></span>
    </a>`).join('')}
    <div class="btns glow m"><div class="hov">Toque para explorar <svg width="10" height="14" viewBox="0 0 10 14"><path d="M2 2l5 5-5 5" stroke="currentColor" stroke-width="2.4" fill="none"/></svg></div>
      ${SK.map((s,i)=>`<button class="sb3${i===0?' on':''}" data-i="${i}" style="--gl:${s.gl}" aria-label="Mostrar ${s.lab}">${BTN[i]()}<span>${s.lab}</span></button>`).join('')}
    </div>
  </div>`+P.siteHTML('',null);
}else{
  vp.innerHTML=`<div class="bgw swc" id="bgw">
    ${SK.map((s,i)=>`<a class="sk k${i}" data-i="${i}" href="${link(s.k,s.p)}" style="z-index:${i===0?3:1};${i===0?'':'clip-path:inset(0 0 0 100%)'}" aria-label="${s.cta}">
      <span class="art">${i===1?coins:''}</span>
      <span class="ov">${P.bLogo(P.BR[s.k])}${s.pic()}<h3 class="hd">${s.head}</h3><span style="font-size:14px">${s.sub}</span><span class="btn">${s.cta}</span><span class="lg">${P.BR[s.k].legal}</span></span>
    </a>`).join('')}
    <div class="btns glow" id="btns"><div class="hov">Passe o rato para explorar <svg width="10" height="14" viewBox="0 0 10 14"><path d="M2 2l5 5-5 5" stroke="currentColor" stroke-width="2.4" fill="none"/></svg></div>
      ${SK.map((s,i)=>`<button class="sb3${i===0?' on':''}" data-i="${i}" style="--gl:${s.gl}" aria-label="Mostrar ${s.lab}">${BTN[i]()}<span>${s.lab}</span></button>`).join('')}
    </div>
  </div>`+tb+P.siteHTML('',null);
}
setVh();new ResizeObserver(setVh).observe(vp);
P.drawFx();setInterval(P.tickFx,900);

/* switching */
let act=0;
function star(r,x,y){let p=[];for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;p.push(`${(x+rr*Math.cos(a)).toFixed(1)}px ${(y+rr*Math.sin(a)).toFixed(1)}px`)}return `polygon(${p.join(',')})`}
function go(i){
  if(i===act)return;
  document.querySelectorAll('.swc').forEach(C=>{
    const Ls=C.querySelectorAll('.sk'),L=Ls[i],btn=C.querySelector(`.sb3[data-i="${i}"]`);if(!L||!btn)return;
    const br=C.getBoundingClientRect(),b=btn.getBoundingClientRect();
    const x=b.left+b.width/2-br.left,y=b.top+b.height/2-br.top,R=Math.hypot(br.width,br.height);
    const S={circle:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`],star:[star(0,x,y),star(R/.45*1.05,x,y)],h:['inset(0 0 0 100%)','inset(0 0 0 0%)'],v:['inset(100% 0 0 0)','inset(0% 0 0 0)']}[tr];
    C._z=C._z||3;
    L.style.transition='none';
    if(C._z>9000){C._z=3;Ls.forEach((e,k)=>{if(e!==L)e.style.zIndex=k===act?3:1})}
    L.style.zIndex=++C._z;
    if(tr==='fade'){L.style.clipPath='none';L.style.opacity=0}else{L.style.opacity=1;L.style.clipPath=S[0]}
    L.offsetWidth;
    L.style.transition='clip-path .8s cubic-bezier(.6,0,.3,1),opacity .8s ease';
    if(tr==='fade')L.style.opacity=1;else L.style.clipPath=S[1];
  });
  document.querySelectorAll('.sb3').forEach(e=>e.classList.toggle('on',+e.dataset.i===i));
  vp.querySelectorAll('.tb a').forEach(e=>e.classList.toggle('on',+e.dataset.i===i));
  act=i;
}
const ph=document.querySelector('.phone');
if(mob){
  const SH=['Roleta <em>100% até 200€</em>','<em>50 rodadas</em> grátis','EUR/USD <em>0,6 pips</em>'],CT=['Jogar','Rodar','Abrir conta'];
  ph.insertAdjacentHTML('beforeend',`<div class="m320 swc" id="m320" aria-label="Publicidade 320x50">
    ${SK.map((s,i)=>`<a class="sk k${i}" data-i="${i}" href="${link(s.k,s.p)}" style="z-index:${i===0?3:1};${i===0?'':'clip-path:inset(0 0 0 100%)'}"><span class="art"></span><span class="mc"><span class="mt"><small>${P.BR[s.k].full}</small><b>${SH[i]}</b></span><span class="btn">${CT[i]}</span></span></a>`).join('')}
    <div class="mb">${SK.map((s,i)=>`<button class="sb3${i===0?' on':''}" data-i="${i}" style="--gl:${s.gl}" aria-label="Mostrar ${s.lab}">${BTN[i]()}</button>`).join('')}</div>
  </div>`);
  const m=$('m320'),top=$('bgw');
  const chk=()=>m.classList.toggle('show',top.getBoundingClientRect().bottom<vp.getBoundingClientRect().top+4);
  vp.addEventListener('scroll',chk,{passive:true});chk();
}
/* Qualquer <a> ou artigo do site leva à landing page da skin ativa nesse momento */
const ART_SEL='a,.side li,.cards>div,.nl span';
ph.addEventListener('click',e=>{
  if(e.target.closest('.sb3,[data-go],[data-close]'))return;
  const el=e.target.closest(ART_SEL);if(!el||!ph.contains(el))return;
  e.preventDefault();e.stopPropagation();
  const s=SK[act],lp=link(s.k,s.p);
  if(el.closest('.sk,.tb')){location.href=lp;return}  /* clique no próprio anúncio: LP na mesma tab */
  /* clique no conteúdo: o conteúdo abre numa tab nova e a tab atual carrega a LP da skin ativa */
  const h=el.tagName==='A'&&el.getAttribute('href')&&!el.getAttribute('href').startsWith('#')?el.href:location.href;
  window.open(h,'_blank');
  location.href=lp;
},true);
ph.addEventListener('pointerover',e=>{const b=e.target.closest('.sb3');if(b)go(+b.dataset.i)});
ph.addEventListener('click',e=>{const b=e.target.closest('.sb3');if(b)go(+b.dataset.i)});
ph.addEventListener('focusin',e=>{const b=e.target.closest('.sb3');if(b)go(+b.dataset.i)});
$('selT').onchange=e=>{tr=e.target.value;$('dD').href=qs('desk');$('dM').href=qs('mob');history.replaceState(null,'',qs(mob?'mob':'desk'))};
}
