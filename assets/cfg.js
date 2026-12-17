/* Configurador de ofertas: o leitor escolhe o produto (Casino, Apostas, Forex) como se fosse a versão de um carro
   e a oferta como se fosse a cor. Cada oferta tem imagem, texto e link de registo próprios. */
{
const P=window.POC,$=i=>document.getElementById(i);
const q=new URLSearchParams(location.search),mob=q.get('d')==='mobile',FMT='configurador-ofertas';
const badge=(t,c,x=330,y=60,r=52)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r-6}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-dasharray="4 5"/><text x="${x}" y="${y+2}" text-anchor="middle" dominant-baseline="middle" font-family="Inter" font-weight="800" font-size="${t.length>4?22:30}" fill="#111">${t}</text></g>`;
const shadow=`<ellipse cx="200" cy="280" rx="150" ry="14" fill="#0006"/>`;
const ART={
 slots:c=>`<svg viewBox="0 0 400 300">${shadow}<rect x="80" y="40" width="220" height="235" rx="26" fill="#c9952a"/><rect x="88" y="48" width="204" height="219" rx="20" fill="#f4cf63"/><rect x="104" y="96" width="172" height="96" rx="10" fill="#3d0712"/>${[0,1,2].map(i=>`<rect x="${114+i*54}" y="106" width="46" height="76" rx="6" fill="#fff"/><text x="${137+i*54}" y="160" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="44" fill="#c4202b">7</text>`).join('')}<rect x="116" y="60" width="148" height="26" rx="13" fill="#3d0712"/><text x="190" y="78" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="#f4cf63">FREE SPINS</text><rect x="124" y="208" width="132" height="40" rx="12" fill="#c4202b"/><path d="M300 110h24v-60" stroke="#999" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="324" cy="44" r="16" fill="#c4202b"/>${badge('50',c,70,70,44)}</svg>`,
 chips:c=>`<svg viewBox="0 0 400 300">${shadow}${[[150,'#c4202b',5],[250,'#111',4],[200,'#1fa36b',7]].map(([x,f,n])=>Array.from({length:n},(_,k)=>`<ellipse cx="${x}" cy="${258-k*18}" rx="58" ry="20" fill="${f}" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>`).join('')).join('')}${badge('200€',c,320,70,58)}</svg>`,
 wheel:c=>`<svg viewBox="0 0 400 300">${shadow}<foreignObject x="70" y="10" width="270" height="270"><div xmlns="http://www.w3.org/1999/xhtml" style="width:270px;height:270px">${P.wheel()}</div></foreignObject>${badge('10%',c,330,60,50)}</svg>`,
 ball:c=>`<svg viewBox="0 0 400 300">${shadow}<circle cx="160" cy="170" r="100" fill="#fff"/><path d="M160 125l34 25-13 40h-42l-13-40z" fill="#111"/><path d="M160 70v55M194 150l60-18M181 190l35 50M139 190l-35 50M126 150l-60-18" stroke="#111" stroke-width="6"/><circle cx="160" cy="170" r="100" fill="none" stroke="#222" stroke-width="5"/><path d="M90 110a100 100 0 0 1 60-38" stroke="#fff" stroke-width="10" fill="none" opacity=".6"/><g transform="rotate(8 310 190)"><rect x="250" y="130" width="120" height="120" rx="10" fill="#fff"/><rect x="250" y="130" width="120" height="34" rx="10" fill="#ff7a00"/><text x="310" y="154" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="#111">BILHETE</text><text x="310" y="212" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38" fill="#111">10€</text></g>${badge('GRÁTIS',c,320,60,48)}</svg>`,
 trophy:c=>`<svg viewBox="0 0 400 300">${shadow}<path d="M130 50h140v60a70 70 0 0 1-140 0z" fill="#f0b429"/><path d="M130 70h-36a36 36 0 0 0 40 50M270 70h36a36 36 0 0 1-40 50" stroke="#f0b429" stroke-width="12" fill="none"/><rect x="186" y="176" width="28" height="44" fill="#c9952a"/><rect x="140" y="220" width="120" height="44" rx="8" fill="#3a2a14"/><path d="M150 60h30v70a40 40 0 0 1-30-38z" fill="#fff6"/>${badge('100%',c,320,70,52)}</svg>`,
 odds:c=>`<svg viewBox="0 0 400 300">${shadow}<rect x="30" y="80" width="150" height="150" rx="16" fill="#222"/><text x="105" y="130" text-anchor="middle" font-family="Inter" font-size="18" fill="#aaa">Antes</text><text x="105" y="190" text-anchor="middle" font-family="Inter" font-weight="800" font-size="52" fill="#888">2,10</text><path d="M50 172h110" stroke="#ef4444" stroke-width="6"/><path d="M190 155h30l-10-10M220 155l-10 10" stroke="#fff" stroke-width="5" fill="none"/><rect x="230" y="60" width="150" height="190" rx="16" fill="${c}"/><text x="305" y="110" text-anchor="middle" font-family="Inter" font-weight="700" font-size="18" fill="#111">Agora</text><text x="305" y="180" text-anchor="middle" font-family="Inter" font-weight="800" font-size="60" fill="#111">3,50</text><text x="305" y="220" text-anchor="middle" font-family="Inter" font-size="15" fill="#111">Vitória da casa</text></svg>`,
 chart:c=>`<svg viewBox="0 0 400 300">${shadow}<rect x="40" y="40" width="300" height="220" rx="16" fill="#04102a" stroke="#22d3ee55"/>${[1,2,3].map(i=>`<line x1="56" x2="324" y1="${60+i*48}" y2="${60+i*48}" stroke="#ffffff18"/>`).join('')}<path d="M60 230L110 200L150 214L200 160L240 176L290 110L320 90" stroke="${c}" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M60 230L110 200L150 214L200 160L240 176L290 110L320 90V244H60z" fill="${c}" fill-opacity=".18"/>${badge('+30%',c,330,62,50)}</svg>`,
 share:c=>`<svg viewBox="0 0 400 300">${shadow}<g transform="rotate(-6 200 160)"><rect x="60" y="50" width="280" height="200" rx="14" fill="#f8f5e9" stroke="#c9b98a" stroke-width="3"/><rect x="74" y="64" width="252" height="172" rx="8" fill="none" stroke="#c9b98a" stroke-dasharray="6 4"/><text x="200" y="104" text-anchor="middle" font-family="Source Serif 4,serif" font-weight="700" font-size="22" fill="#33302a">CERTIFICADO</text><text x="200" y="160" text-anchor="middle" font-family="Inter" font-weight="800" font-size="44" fill="#111">1 AÇÃO</text><text x="200" y="196" text-anchor="middle" font-family="Inter" font-size="15" fill="#555">Empresa europeia à escolha</text><circle cx="290" cy="212" r="18" fill="${c}"/></g>${badge('GRÁTIS',c,335,58,46)}</svg>`,
 candles:c=>`<div class="fxbox" style="height:100%;display:flex;flex-direction:column"><div class="pr"><span>EUR/USD · ao vivo</span><span class="bid"></span></div><div style="flex:1;min-height:0">${P.fxSvg()}</div></div>`
};
const V=[
 {k:'casino',lab:'Casino',o:[
  {id:'free-spins',lab:'Rodadas grátis',c:'#e5b53a',head:'<em>50 rodadas</em> grátis',sub:'Nas slots mais jogadas, sem depósito mínimo.',cta:'Reclamar rodadas',art:'slots'},
  {id:'bonus',lab:'Bónus 100%',c:'#1fa36b',head:'Bónus de <em>100% até 200€</em>',sub:'No primeiro depósito, com mais de 1 500 jogos.',cta:'Reclamar bónus',art:'chips'},
  {id:'cashback',lab:'Cashback 10%',c:'#ef4444',head:'<em>10% de cashback</em> todas as semanas',sub:'Na roleta e no blackjack ao vivo.',cta:'Jogar roleta',art:'wheel'}]},
 {k:'betting',lab:'Apostas',o:[
  {id:'free-bet',lab:'Aposta grátis',c:'#ff7a00',head:'Aposta grátis de <em>10€</em>',sub:'Na primeira aposta em qualquer jogo da Liga.',cta:'Apostar agora',art:'ball'},
  {id:'bonus',lab:'Bónus 100%',c:'#22c55e',head:'Bónus de <em>100% até 100€</em>',sub:'No primeiro depósito, em apostas desportivas.',cta:'Reclamar bónus',art:'trophy'},
  {id:'odds',lab:'Odds aumentadas',c:'#60a5fa',head:'Odds <em>aumentadas</em> no clássico',sub:'De 2,10 para 3,50 na vitória da equipa da casa.',cta:'Ver odds',art:'odds'}]},
 {k:'forex',lab:'Forex',o:[
  {id:'bonus',lab:'Bónus 30%',c:'#22d3ee',head:'<em>Bónus de 30%</em> no primeiro depósito',sub:'Até 500€ extra para negociar.',cta:'Abrir conta',art:'chart'},
  {id:'acao',lab:'Ação grátis',c:'#a3e635',head:'Abra conta e receba <em>1 ação grátis</em>',sub:'De uma empresa europeia à sua escolha.',cta:'Receber ação',art:'share'},
  {id:'spreads',lab:'Spreads 0,6',c:'#f472b6',head:'EUR/USD com <em>spreads desde 0,6 pips</em>',sub:'Conta demo grátis com 10 000€ virtuais.',cta:'Abrir conta demo',art:'candles'}]}
];
let vi=0,oi=0;
const link=()=>{const v=V[vi],o=v.o[oi];return `../registo.html?marca=${v.k}&formato=${FMT}&oferta=${encodeURIComponent(o.lab)}&dispositivo=${mob?'mobile':'desktop'}`};

document.body.innerHTML=`<header class="bar">
  <div class="t"><a href="../index.html">← Todos os formatos</a>Configurador de ofertas</div>
  <div class="seg" role="group" aria-label="Dispositivo"><a class="sb" aria-pressed="${!mob}" href="?">Desktop</a><a class="sb" aria-pressed="${mob}" href="?d=mobile">Mobile</a></div>
 </header>
 <div class="info"><b>Configurador de ofertas</b> · Funciona como o configurador de um carro: em vez da versão, o leitor escolhe o produto (Casino, Apostas ou Forex) e, em vez da cor, o tipo de oferta. Cada oferta tem imagem, texto e link de registo próprios. Layout inspirado na demo de configurador (versões e cores). Abre no topo do site e sai com o scroll.</div>
 <main class="stage${mob?' mob':''}"><div class="phone"><div class="vp" id="vp"></div></div></main>`;
const vp=$('vp');
vp.innerHTML=`<section class="cfg" id="cfg">
  <a class="hit" id="hit" href="#" aria-label="Ir para o registo"></a>
  <span class="adl">Publicidade</span>
  <div class="cin">
   <div class="lft">
    <h2 class="ttl" id="ttl"></h2><p class="sbt" id="hd"></p>
    <div class="sws" id="sws" role="radiogroup" aria-label="Oferta"></div><div class="lbl">Escolha a oferta: <b id="ofl"></b></div>
    <div class="tabs" role="radiogroup" aria-label="Produto">${V.map((v,i)=>`<button role="radio" data-v="${i}">${v.lab}</button>`).join('')}</div><div class="lbl">Escolha o produto</div>
    <p class="fine"><span id="sub"></span> <span id="lg"></span></p>
   </div>
   <div class="stg" id="stg"></div>
   <div class="lgo" id="logo"></div>
   <a class="cta" id="cta" href="#"></a>
  </div>
  <button class="go" id="go" aria-label="Ir para o site"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M4 7l5 5 5-5" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>
 </section>`+P.siteHTML('',null);
const setVh=()=>vp.style.setProperty('--vh',vp.clientHeight+'px');setVh();new ResizeObserver(setVh).observe(vp);

function renderV(){
  const v=V[vi],cfg=$('cfg');
  cfg.className='cfg '+v.k;
  vp.querySelectorAll('.tabs button').forEach((b,i)=>b.setAttribute('aria-checked',i===vi));
  $('logo').innerHTML=P.bLogo(P.BR[v.k]);
  $('ttl').textContent=P.BR[v.k].full;
  $('lg').textContent=P.BR[v.k].legal;
  $('stg').innerHTML=v.o.map((o,i)=>`<div class="art" data-o="${i}">${ART[o.art](o.c)}</div>`).join('');
  $('sws').innerHTML=v.o.map((o,i)=>`<button role="radio" data-o="${i}" style="--sc:${o.c}" aria-label="${o.lab}" title="${o.lab}"><span class="th">${ART[o.art==='candles'?'chart':o.art](o.c)}</span></button>`).join('');
  P.drawFx();
  renderO(true);
}
function renderO(){
  const v=V[vi],o=v.o[oi],cfg=$('cfg');
  cfg.style.setProperty('--oc',o.c);
  $('hd').innerHTML=o.head;$('sub').textContent=o.sub;$('cta').textContent=o.cta;$('ofl').textContent=o.lab;
  $('cta').href=$('hit').href=link();
  vp.querySelectorAll('.art').forEach(a=>a.classList.toggle('on',+a.dataset.o===oi));
  vp.querySelectorAll('#sws button').forEach(b=>b.setAttribute('aria-checked',+b.dataset.o===oi));
}
vp.addEventListener('click',e=>{
  const t=e.target.closest('.tabs button'),s=e.target.closest('#sws button');
  if(t){vi=+t.dataset.v;oi=0;renderV();return}
  if(s){oi=+s.dataset.o;renderO();return}
  if(e.target.closest('#go')){vp.style.scrollBehavior='smooth';vp.scrollTo({top:$('cfg').offsetHeight})}
});
vp.addEventListener('pointerover',e=>{if(mob)return;const s=e.target.closest('#sws button'),t=e.target.closest('.tabs button');
  if(s&&+s.dataset.o!==oi){oi=+s.dataset.o;renderO()}
  if(t&&+t.dataset.v!==vi){vi=+t.dataset.v;oi=0;renderV()}});
renderV();setInterval(P.tickFx,900);
}
