/* POC de formatos: código partilhado. Cada página em formatos/ define window.FORMATO. */
{
const $=i=>document.getElementById(i);
const FN={topscroll:'TopScroll',skin:'Skin',midscroll:'MidScroll',interscroller:'Interscroller',sticky:'Sticky','seamless-switching-skin':'Seamless Switching Skin'};
const BASE=window.POC_BASE||'';
const S={name:'Jornal <i>Meridiano</i>',c:'#0b4f8a',hf:'"Source Serif 4",Georgia,serif',lf:'"Source Serif 4",Georgia,serif',bf:'"Source Serif 4",Georgia,serif',
  nav:['Última hora','País','Mundo','Política','Economia','Cultura','Opinião','Ciência'],
  kick:'País',title:'Linha ferroviária de alta velocidade avança com novo calendário de obras',
  dek:'O governo apresentou o faseamento da obra e garante a primeira ligação a funcionar dentro de quatro anos.',author:'Inês Carvalho',
  img:'linear-gradient(160deg,#f6b26b,#c55a3a 40%,#3a2d4f)',cap:'Estaleiro da primeira fase, ao fim do dia.',
  h2:'O que muda para quem viaja',
  p:['O novo calendário foi apresentado esta manhã e divide a construção em três fases, com a primeira a ligar as duas maiores cidades do país.','Segundo o ministério, os concursos para a segunda fase serão lançados no início do próximo ano, depois de concluídas as avaliações ambientais.','As autarquias atravessadas pelo traçado pedem garantias sobre as estações intermédias, que consideram essenciais para o desenvolvimento regional.','Os especialistas ouvidos pelo jornal sublinham que o calendário é exigente, mas exequível, desde que não haja atrasos nas expropriações.','Para os passageiros, a promessa é reduzir para metade o tempo de viagem entre as duas cidades, tornando o comboio competitivo face ao avião.','A oposição questiona o custo total da obra e pede que o parlamento acompanhe a execução trimestralmente.','O financiamento europeu cobre uma parte significativa do investimento, mas está dependente do cumprimento das metas intermédias.','O debate sobre o tema regressa ao parlamento na próxima semana.'],
  most:['Alta velocidade: as datas de cada fase','Tempo: frio intenso chega no fim de semana','Saúde: urgências com reforço de equipas no Natal','Cultura: museu nacional reabre após obras','Opinião: o país que queremos em 2030'],
  cards:[['Mundo','Cimeira europeia termina com acordo sobre energia'],['Ciência','Equipa portuguesa descobre nova espécie marinha'],['Cultura','Festival de cinema anuncia programa completo']],
  thumb:['#3a5f8f','#2e7d6b','#8f5a3a']};
const BR={
 casino:{k:'casino',name:'LUMEN',full:'Lumen Casino',hash:'registo-casino',
  head:'Bónus de boas-vindas <em>100% até 200€</em>',sub:'+ 50 rodadas grátis no primeiro depósito',short:'<em>100% até 200€</em> + 50 rodadas',cta:'Registar e reclamar bónus',
  legal:'18+ · Jogue com responsabilidade · Aplicam-se termos e condições · Marca fictícia'},
 betting:{k:'betting',name:'ARENA',full:'Arena Bet',hash:'registo-betting',head:'Primeira aposta <em>sem risco até 10€</em>',sub:'Odds aumentadas em todos os jogos da Liga',short:'Aposta grátis <em>10€</em>',cta:'Apostar agora',legal:'18+ · Aposte com responsabilidade · Aplicam-se termos e condições · Marca fictícia'},
 forex:{k:'forex',name:'AXION',full:'Axion Markets',hash:'registo-forex',
  head:'Negoceie EUR/USD com <em>spreads desde 0,6 pips</em>',sub:'Mais de 60 pares de divisas. Conta demo grátis com 10 000€ virtuais.',short:'Spreads desde <em>0,6 pips</em>',cta:'Abrir conta demo grátis',
  legal:'Os CFD são instrumentos complexos com elevado risco de perda rápida de dinheiro devido à alavancagem. Pondere se pode correr esse risco. Marca fictícia.'}
};


/* ---------- visuals ---------- */
let wid=0;
function wheel(){
  const n=37,r=96,order=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
  let s='';
  for(let i=0;i<n;i++){
    const a0=i/n*Math.PI*2-Math.PI/2,a1=(i+1)/n*Math.PI*2-Math.PI/2;
    const col=i===0?'#0a8a3a':(i%2?'#c4202b':'#161616');
    s+=`<path d="M0 0L${(r*Math.cos(a0)).toFixed(2)} ${(r*Math.sin(a0)).toFixed(2)}A${r} ${r} 0 0 1 ${(r*Math.cos(a1)).toFixed(2)} ${(r*Math.sin(a1)).toFixed(2)}Z" fill="${col}" stroke="#e5b53a" stroke-width=".6"/>`;
    const am=(a0+a1)/2,tr=84;
    s+=`<text x="${(tr*Math.cos(am)).toFixed(1)}" y="${(tr*Math.sin(am)).toFixed(1)}" fill="#fff" font-size="7" font-family="Inter" text-anchor="middle" dominant-baseline="central" transform="rotate(${(am*180/Math.PI+90).toFixed(1)} ${(tr*Math.cos(am)).toFixed(1)} ${(tr*Math.sin(am)).toFixed(1)})">${order[i]}</text>`;
  }
  let sp='';for(let i=0;i<8;i++){const a=i/8*Math.PI*2;sp+=`<line x1="0" y1="0" x2="${(46*Math.cos(a)).toFixed(1)}" y2="${(46*Math.sin(a)).toFixed(1)}" stroke="#e5b53a" stroke-width="3"/>`}
  return `<svg class="wheel" viewBox="-125 -125 250 250" role="img" aria-label="Roleta"><ellipse cx="6" cy="14" rx="118" ry="112" fill="#0005"/><circle r="120" fill="#5a3410"/><circle r="114" fill="#7a4a18"/><circle r="104" fill="#e5b53a"/><g class="spin">${s}<circle r="66" fill="#0b3d2e" stroke="#e5b53a" stroke-width="3"/><circle r="58" fill="#8a5a1c"/>${sp}<circle r="14" fill="#f4cf63"/></g><g class="ball"><circle cx="0" cy="-72" r="6" fill="#fff"/><circle cx="-2" cy="-74" r="2" fill="#fff" opacity=".9"/></g><path d="M-104 -22A106 106 0 0 1 -22 -104" stroke="#fff" stroke-opacity=".25" stroke-width="5" fill="none"/></svg>`;
}
function bLogo(b){
  if(b.k==='betting')return `<div class="blogo" style="font-family:Inter;font-weight:800;letter-spacing:1px;color:#fff"><svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="12" fill="#ff7a00"/><path d="M7 17L13 6L19 17Z" fill="#111"/></svg>${b.name}<span style="font-weight:400;letter-spacing:0;font-size:14px;color:#ffb36b">bet</span></div>`;
  return b.k==='casino'
   ?`<div class="blogo"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M13 1L25 13L13 25L1 13Z" fill="#e5b53a"/><path d="M13 6L20 13L13 20L6 13Z" fill="#0b3d2e"/></svg>${b.name}<span style="font-family:Inter;font-weight:400;letter-spacing:0;font-size:14px;color:#fff">casino</span></div>`
   :`<div class="blogo"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M2 22L10 6L14 14L18 9L24 22" fill="none" stroke="#22d3ee" stroke-width="3" stroke-linejoin="round"/></svg>${b.name}<span style="font-weight:400;letter-spacing:0;font-size:14px;color:#9fe7f5">markets</span></div>`;
}
/* forex price series */
let cs=[];{let p=1.0812;for(let i=0;i<46;i++){const o=p;p=+(p+(Math.random()-.47)*.0009).toFixed(5);cs.push({o,c:p,h:Math.max(o,p)+Math.random()*.0004,l:Math.min(o,p)-Math.random()*.0004})}}
const pairs=[['EUR/USD',1.0842],['GBP/USD',1.2718],['USD/JPY',151.32]];
function fxSvg(){return `<svg class="fxc" viewBox="0 0 400 200" preserveAspectRatio="none" role="img" aria-label="Gráfico EUR/USD ao vivo"></svg>`}
function drawFx(){
  const lo=Math.min(...cs.map(d=>d.l)),hi=Math.max(...cs.map(d=>d.h)),w=400/cs.length,y=v=>190-(v-lo)/(hi-lo)*180;
  let g='';for(let i=1;i<4;i++)g+=`<line x1="0" x2="400" y1="${i*50}" y2="${i*50}" stroke="#ffffff1a"/>`;
  cs.forEach((d,i)=>{const up=d.c>=d.o,col=up?'#22c55e':'#ef4444',x=i*w;
    g+=`<line x1="${x+w/2}" x2="${x+w/2}" y1="${y(d.h)}" y2="${y(d.l)}" stroke="${col}" stroke-width="1.2" vector-effect="non-scaling-stroke"/><rect x="${x+w*.18}" width="${w*.64}" y="${Math.min(y(d.o),y(d.c))}" height="${Math.max(1.5,Math.abs(y(d.o)-y(d.c)))}" fill="${col}"/>`});
  const last=cs[cs.length-1].c;
  g+=`<line x1="0" x2="400" y1="${y(last)}" y2="${y(last)}" stroke="#22d3ee" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;
  document.querySelectorAll('.fxc').forEach(s=>s.innerHTML=g);
  const bid=last.toFixed(5).replace('.',','),ask=(last+.00006).toFixed(5).replace('.',',');
  document.querySelectorAll('.bid').forEach(e=>e.textContent=bid);
  document.querySelectorAll('.ask').forEach(e=>e.textContent=ask);
  document.querySelectorAll('.tick').forEach(t=>t.innerHTML=pairs.map(([n,v])=>{const dn=Math.random()<.45;return `<span>${n} <b class="${dn?'dn':''}">${v.toFixed(n.includes('JPY')?2:4).replace('.',',')}</b></span>`}).join(''));
}
function tickFx(){
  const o=cs[cs.length-1].c,c=+(o+(Math.random()-.48)*.0008).toFixed(5);
  cs.push({o,c,h:Math.max(o,c)+Math.random()*.0003,l:Math.min(o,c)-Math.random()*.0003});cs.shift();
  pairs.forEach(p=>p[1]=p[1]*(1+(Math.random()-.5)*.0004));
  if(document.querySelector('.fxc'))drawFx();
}
function vis(b){return b.k==='casino'?wheel():fxSvg()}


const q=new URLSearchParams(location.search);
let st={brand:q.get('marca')==='forex'?'forex':'casino',dev:q.get('d')==='mobile'?'mob':'desk'};
const L=(b,f)=>`${BASE}registo.html?marca=${b.k}&formato=${f}&dispositivo=${st.dev==='mob'?'mobile':'desktop'}`;
/* ---------- ad builders ---------- */
const hit=(b,f,lab)=>`<a class="hit" href="${L(b,f)}" data-fmt="${f}" aria-label="${lab||b.cta+' – '+b.full}"></a>`;
function adTop(b){
  return `<section class="ad ts ${b.k}" data-fmt="topscroll">${hit(b,'topscroll')}<span class="adl">Publicidade</span>
  <div class="cnt"><div>${bLogo(b)}<h2 class="hd">${b.head}</h2><p style="font-size:18px;margin:0 0 20px">${b.sub}</p><span class="btn">${b.cta}</span><p class="lg">${b.legal}</p></div>
  <div class="vis">${b.k==='casino'?wheel():`<div class="fxbox fxv"><div class="pr"><span>EUR/USD · ao vivo</span><span class="bid"></span></div><div class="fg">${fxSvg()}</div><div class="tick" style="margin-top:8px;flex-wrap:wrap"></div></div>`}</div></div>
  <button class="go" data-go>Ir para o site ↓</button></section>`;
}
function adSkin(b){
  return `<div class="skin ad ${b.k}" data-fmt="skin">
   <a class="top" href="${L(b,'skin')}" data-fmt="skin">${bLogo(b)}<span class="hd">${b.short}</span><span class="btn">Registar</span></a>
   <a class="side l" href="${L(b,'skin')}" data-fmt="skin"><span class="hd">${b.k==='casino'?'50 rodadas <em>grátis</em>':'Spreads desde <em>0,6 pips</em>'}</span><span class="lg">${b.legal}</span></a>
   <a class="side r" href="${L(b,'skin')}" data-fmt="skin"><span style="width:150px;height:150px;display:block">${b.k==='casino'?wheel():`<span class="fxbox" style="display:block;height:150px;padding:6px">${fxSvg()}</span>`}</span><span class="btn" style="font-size:14px;padding:10px 14px">Registar</span></a>
  </div>`;
}
function adMid(b){
  const inner=b.k==='casino'
   ?`<div class="live"><div class="reels" aria-live="polite"><div class="reel s7">7</div><div class="reel">♦</div><div class="reel">★</div></div><button class="btn spinb" data-spin>Rodar grátis</button><div class="win" hidden>Três setes! <a class="btn" style="margin-top:8px;display:inline-block" href="${L(b,'midscroll')}" data-fmt="midscroll">Reclamar 50 rodadas</a></div></div>`
   :`<div class="fxbox live"><div class="pr"><span>EUR/USD</span><span style="color:#22c55e;font-size:13px">● ao vivo</span></div><div class="ch">${fxSvg()}</div><div class="bs"><a class="s" href="${L(b,'midscroll')}" data-fmt="midscroll">Vender<b class="bid"></b></a><a class="b" href="${L(b,'midscroll')}" data-fmt="midscroll">Comprar<b class="ask"></b></a></div></div>`;
  return `<div class="lab">Publicidade</div><section class="ad ms ${b.k}" data-fmt="midscroll"><div class="px"></div>${hit(b,'midscroll')}
   <div class="cnt"><div>${bLogo(b)}<h3 class="hd">${b.head}</h3><p style="margin:0 0 14px">${b.sub}</p><span class="btn">${b.cta}</span><p class="lg">${b.legal}</p></div>${inner}</div></section>`;
}
function adIS(b){
  return `<div class="isw"><div class="lab">Publicidade · continue a deslizar</div><section class="ad is ${b.k}" data-fmt="interscroller">
   <div class="in ${b.k}">${hit(b,'interscroller')}<div class="cnt">${bLogo(b)}<div class="vis">${b.k==='casino'?wheel():`<div class="fxbox" style="height:100%">${fxSvg()}</div>`}</div><h3 class="hd">${b.head}</h3><p style="margin:0;max-width:460px">${b.sub}</p><span class="btn">${b.cta}</span><p class="lg" style="max-width:460px">${b.legal}</p></div></div>
  </section><div class="lab">Fim da publicidade</div></div>`;
}
function adSticky(b){
  return `<section class="ad an ${b.k}" data-fmt="sticky">${hit(b,'sticky')}<div class="cnt"><span class="mini">${b.k==='casino'?wheel():`<span class="fxbox" style="display:block;height:100%;padding:3px">${fxSvg()}</span>`}</span><div><div class="hd"><span class="hl">${b.head}</span><span class="hs">${b.short}</span></div><div class="lg">${b.k==='casino'?b.legal:'<span class="tick"></span>'}</div></div><span class="btn">${b.k==='casino'?'Registar':'Abrir conta'}</span></div><button class="cl" data-close aria-label="Fechar anúncio">×</button></section>`;
}


const SYM=['7','♦','★','♣','♥','BAR'];
function spin(btn){
  const box=btn.closest('.live'),rs=[...box.querySelectorAll('.reel')];btn.disabled=true;
  rs.forEach((r,i)=>{let n=0;const iv=setInterval(()=>{const s=SYM[(Math.random()*SYM.length)|0];r.textContent=s;r.className='reel'+(s==='7'?' s7':'');r.style.fontSize=s==='BAR'?'24px':'';
    if(++n>12+i*7){clearInterval(iv);r.textContent='7';r.className='reel s7';r.style.fontSize='';if(i===2){btn.hidden=true;box.querySelector('.win').hidden=false}}},80)});
}


function landing(k){
  const b=BR[k],q=new URLSearchParams(location.search),l={fmt:q.get('formato')||'direto',dev:q.get('dispositivo')==='mobile'?'mob':'desk'};
  const url=`https://registo.${b.full.toLowerCase().replace(/\s/g,'')}.example/?utm_source=jornal-meridiano&utm_medium=display&utm_campaign=alto-impacto-q1&utm_content=${l.fmt}-${l.dev==='mob'?'mobile':'desktop'}`;
  const casino=k!=='forex',bet=k==='betting',of=new URLSearchParams(location.search).get('oferta');
  document.getElementById('app').innerHTML=`<div class="land ${k}">
   <div class="top">${bLogo(b)}<a class="back" href="${FN[l.fmt]?'formatos/'+l.fmt+'.html'+(l.dev==='mob'?'?d=mobile':''):'index.html'}">← Voltar ao site</a></div>
   <div class="grid"><div>
     <h1 class="hd">${bet?'Primeira aposta <em>sem risco até 10€</em>':casino?'Bem-vindo à mesa. <em>100% até 200€</em> no primeiro depósito':'Abra conta em 3 minutos e negoceie <em>com spreads desde 0,6 pips</em>'}</h1>
     <p style="font-size:18px;max-width:520px">${of?`<b>Oferta escolhida: ${of.replace(/[<>&"']/g,'')}.</b> `:''}${bet?'Odds aumentadas na Liga, cash out e apostas ao vivo em mais de 30 modalidades.':casino?'Mais 50 rodadas grátis, levantamentos rápidos e mais de 1 500 jogos de casino ao vivo e slots.':'Conta demo grátis com 10 000€ virtuais, plataforma web e móvel e mais de 60 pares de divisas.'}</p>
     <ol class="steps">${(casino?['1 · Registe-se','2 · Faça o primeiro depósito','3 · Receba o bónus']:['1 · Dados básicos','2 · Verificação de identidade','3 · Comece em demo ou real']).map(x=>`<li>${x}</li>`).join('')}</ol>
     ${bet?'':casino?wheelSmall():`<div class="fxbox" style="max-width:480px"><div class="pr"><span>EUR/USD</span><span class="bid"></span></div><div style="height:140px">${fxSvg()}</div></div>`}
   </div>
   <form id="rf" novalidate>
     <h2>${casino?'Criar conta':'Abrir conta'}</h2>
     <label for="fNome">Nome completo<input id="fNome" autocomplete="name" required></label>
     <label for="fEmail">Email<input id="fEmail" type="email" autocomplete="email" required></label>
     <label for="fTel">Telemóvel<input id="fTel" type="tel" autocomplete="tel" placeholder="+351"></label>
     ${casino?'<label for="fNasc">Data de nascimento<input id="fNasc" type="date" required></label>':'<label for="fExp">Experiência a negociar<select id="fExp"><option>Nenhuma, quero começar em demo</option><option>Menos de 1 ano</option><option>1 a 3 anos</option><option>Mais de 3 anos</option></select></label>'}
     <label class="ck" for="fTer"><input id="fTer" type="checkbox" required>${casino?'Confirmo que tenho 18 anos ou mais e aceito os termos e condições.':'Li e compreendo o aviso de risco e aceito os termos e condições.'}</label>
     <button type="submit">${bet?'Registar e apostar':casino?'Registar e reclamar bónus':'Abrir conta demo'}</button>
     <div id="fMsg" aria-live="polite"></div>
   </form></div>
   <div class="src"><div><b>Origem do clique (atribuição)</b><br>Formato: ${FN[l.fmt]||'Acesso direto'} · Site: Jornal Meridiano · Dispositivo: ${l.dev==='mob'?'mobile':'desktop'}<br>URL de destino em produção, exemplo: <code>${url}</code></div></div>
   <p class="rw">${b.legal}${casino?'':' Em produção, incluir a percentagem de contas de clientes não profissionais que perdem dinheiro, conforme exigido ao broker.'}</p>
  </div>`;
  if(!casino)drawFx();
  $('rf').addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=$('fMsg');
    const $=i=>document.getElementById(i);if(!$('fNome').value.trim()||!$('fEmail').value.includes('@')||!$('fTer').checked){m.innerHTML='<div class="ok" style="background:#fdecec;color:#8a1c1c">Preencha nome, email e aceite os termos.</div>';return}
    m.innerHTML='<div class="ok">Registo simulado com sucesso. Nenhum dado foi enviado: isto é uma demonstração.</div>';f.reset()});
}
function wheelSmall(){return `<div style="width:min(260px,70%);aspect-ratio:1">${wheel()}</div>`}


/* ---------- default site + format page ---------- */
const INFO={
 topscroll:['TopScroll','Abre acima do site a toda a largura e ocupa a maior parte do ecrã. Sai com o scroll natural.'],
 skin:['Skin (wallpaper)','Moldura fixa à volta do site, com banda de topo e laterais clicáveis. Só desktop.'],
 midscroll:['MidScroll','Formato grande dentro do artigo, com fundo parallax e elemento interativo.'],
 interscroller:['Interscroller','Janela no meio do artigo que revela um criativo de ecrã inteiro fixo durante o scroll.'],
 sticky:['Sticky (âncora)','Barra fixa no fundo do ecrã, sempre visível, com botão de fechar.']
};
function siteHTML(f,b){
  const has=x=>f===x;
  const date=new Date().toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const paras=S.p.map((t,i)=>{let h=`<p>${t}</p>`;if(i===1&&has('midscroll'))h+=adMid(b);if(i===3)h+=`<h2>${S.h2}</h2>`;if(i===4&&has('interscroller'))h+=adIS(b);return h}).join('');
  return `<div class="site" style="--c:${S.c};--hf:${S.hf};--lf:${S.lf};--bf:${S.bf};--ma:center">
   <div class="util"><span>${date}</span><span>Entrar · <b>Assinar</b></span></div>
   <div class="mast"><div class="logo">${S.name}</div></div>
   <nav class="nav">${S.nav.map(n=>`<a href="#" onclick="return false">${n}</a>`).join('')}</nav>
   <div class="wrap"><article>
     <div class="kick">${S.kick}</div><h1>${S.title}</h1><p class="dek">${S.dek}</p>
     <div class="byl">Por ${S.author} · há 2 horas · 4 min de leitura</div>
     <figure class="hero" style="background:${S.img}"><figcaption>${S.cap}</figcaption></figure>
     ${paras}</article>
     <aside class="side"><h3>Mais lidas</h3><ol>${S.most.map(m=>`<li>${m}</li>`).join('')}</ol>
     <div class="nl"><b>Newsletter da manhã</b>As notícias que importam, todos os dias às 7h.<span>Subscrever</span></div></aside>
   </div>
   <section class="more"><h3>Mais notícias</h3><div class="cards">${S.cards.map((c,i)=>`<div><i style="background:linear-gradient(${120+i*40}deg,${S.thumb[i]},#0006)"></i><small>${c[0]}</small>${c[1]}</div>`).join('')}</div></section>
   <div class="demo">Publicação, notícias e marcas fictícias, criadas para demonstração de formatos.</div>
   <footer class="foot"><div><b>Jornal Meridiano</b>Edição digital</div><div><b>Secções</b>${S.nav.slice(0,4).join(' · ')}</div><div><b>Empresa</b>Estatuto editorial · Publicidade · Contactos</div><div><b>Legal</b>Privacidade · Cookies · Termos</div></footer>
  </div>`;
}
let vp;
function setVh(){vp.style.setProperty('--vh',vp.clientHeight+'px')}
let raf=0;
function onScroll(){
  if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
    const top=vp.getBoundingClientRect().top;
    vp.querySelectorAll('.is').forEach(w=>{const rt=w.getBoundingClientRect().top-top;w.querySelector('.in').style.transform=`translateY(${-rt}px)`});
    vp.querySelectorAll('.ms .px').forEach(p=>{const rt=p.parentNode.getBoundingClientRect().top-top;p.style.transform=`translateY(${rt*-.25}px)`});
    const ts=vp.querySelector('.ts .cnt');if(ts){const y=vp.scrollTop;ts.style.transform=`translateY(${y*.4}px)`;ts.style.opacity=Math.max(0,1-y/(vp.clientHeight*.7))}
  });
}
function formatPage(f){
  const b=BR[st.brand],mob=st.dev==='mob',skin=f==='skin'&&!mob;
  const qs=(p)=>{const u=new URLSearchParams({marca:p.brand,...(p.dev==='mob'?{d:'mobile'}:{})});return '?'+u};
  document.body.innerHTML=`<header class="bar">
    <div class="t"><a href="${BASE}index.html">← Todos os formatos</a>${INFO[f][0]}</div>
    <div class="seg" role="group" aria-label="Marca"><a class="sb" aria-pressed="${st.brand==='casino'}" href="${qs({...st,brand:'casino'})}">Casino</a><a class="sb" aria-pressed="${st.brand==='forex'}" href="${qs({...st,brand:'forex'})}">Forex</a></div>
    <div class="seg" role="group" aria-label="Dispositivo"><a class="sb" aria-pressed="${!mob}" href="${qs({...st,dev:'desk'})}">Desktop</a><a class="sb" aria-pressed="${mob}" href="${qs({...st,dev:'mob'})}">Mobile</a></div>
  </header>
  <div class="info"><b>${INFO[f][0]}</b> · ${INFO[f][1]}${f==='skin'&&mob?' <b>Em mobile este formato não é servido.</b>':''} <span class="st">Rascunho: aguarda specs do fornecedor.</span></div>
  <main class="stage${mob?' mob':''}"><div class="phone"><div class="vp${skin?' withskin':''}" id="vp"></div></div></main>`;
  vp=$('vp');
  vp.innerHTML=(skin?adSkin(b):'')+(f==='topscroll'?adTop(b):'')+siteHTML(f,b)+(f==='sticky'?adSticky(b):'');
  setVh();
  vp.addEventListener('scroll',onScroll,{passive:true});
  const ro=new ResizeObserver(()=>{setVh();onScroll()});ro.observe(vp);
  vp.addEventListener('click',e=>{
    const go=e.target.closest('[data-go]');if(go){vp.scrollTo({top:vp.querySelector('.ts').offsetHeight,behavior:'smooth'});return}
    const cl=e.target.closest('[data-close]');if(cl){cl.closest('.an').remove();return}
    const sp=e.target.closest('[data-spin]');if(sp)spin(sp);
  });
  if(b.k==='forex'){drawFx();setInterval(tickFx,900)}
  onScroll();
}
function landingPage(){
  const m=new URLSearchParams(location.search).get('marca'),k=m==='forex'||m==='betting'?m:'casino';
  landing(k);
  if(k==='forex')setInterval(tickFx,900);
}
window.POC={siteHTML,wheel,bLogo,fxSvg,drawFx,tickFx,BR,st};
if(window.FORMATO)formatPage(window.FORMATO);
else if(window.PAGINA==='registo')landingPage();
}
