// ===== 화면/조작 =====
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SAVE='shadow-throne-v1';
const META={wins:0,runs:0,sound:1,maxAsc:{W:0,M:0,D:0},bestFloor:0};
let SAVED=null;
try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');if(s){if(s.meta)Object.assign(META,s.meta);SAVED=s.run||null}}catch(e){}
function save(){try{localStorage.setItem(SAVE,JSON.stringify({meta:META,run:RUN&&!RUN.over?RUN:null}))}catch(e){}}
const UI={busy:false,sel:null,scr:'title'};
const BOSS={1:'velas',2:'malik',3:'noktar'};
const NODE={F:['sword','#c8c0b0','전투'],L:['orc','#c83a2a','엘리트'],Q:['quest','#5a4a8a','이벤트'],R:['camp','#ff7a1a','휴식'],S:['potion','#e8b830','상점'],T:['chest','#c88a2a','보물']};
const ICON={sum:'skull',atk:['sword','#ff5a3a'],aoe:['fire','#ff7a1a'],hit:['bow','#ff8a3a'],def:['shield','#7a8a9a'],heal:['heart','#3ac84a'],buf:['banner','#d8a020'],frz:['ice','#7ad8ff'],kill:['skull','#b05aff']};

// ---- 소리 ----
let AC=null;
function tone(f,d,type='sine',v=.12,f2,delay=0){if(!META.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+delay;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function snd(k){switch(k){case'play':tone(300,.18,'triangle',.08,700);break;case'hit':tone(150,.16,'square',.07,50);break;case'die':tone(220,.3,'sawtooth',.06,40);break;
 case'arm':tone(900,.12,'triangle',.06,600);break;case'heal':tone(500,.25,'sine',.08,900);break;case'sum':tone(260,.12,'triangle',.07,420);break;
 case'turn':tone(660,.4,'sine',.08);tone(990,.4,'sine',.05,null,.08);break;case'win':[523,659,784,1046].forEach((f,i)=>tone(f,.3,'triangle',.08,null,i*.12));break;
 case'lose':[392,330,262,196].forEach((f,i)=>tone(f,.4,'sine',.08,null,i*.18));break;case'click':tone(800,.05,'square',.03);break;case'frz':tone(1400,.25,'sine',.05,700);break;case'spell':tone(500,.3,'sawtooth',.05,1200);break}}

// ---- 공통 ----
function show(id){$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));UI.scr=id;hidePrev()}
function toast(t,ms=1400){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),ms)}
function sizes(){const W=innerWidth,H=innerHeight;const r=document.documentElement.style;
 const mw=Math.min((W-30)/7.5,H*.115,112),hw=Math.min(H*.115,W*.22,112),cw=Math.min(H*.2/1.4*1.15,W/5.2,150);
 r.setProperty('--mw',mw+'px');r.setProperty('--hw',hw+'px');r.setProperty('--cw',cw+'px');if(G&&UI.scr==='fight')layoutHand()}
addEventListener('resize',sizes);sizes();
function relicIcon(id){const r=RELICS[id];return`<button class="rb" data-rel="${id}" aria-label="${r.n}">${art(r.art,r.col)}</button>`}
function topBar(el){const H=HEROES[RUN.hero];const hp=G&&UI.scr==='fight'?G.P.hero.hp:RUN.hp;
 el.innerHTML=`<span class="it">${art('heart','#d82a2a')}<b class="num">${Math.max(0,hp)}/${RUN.maxHp}</b></span><span class="it">${art('coin','#e8b830')}<b class="num">${RUN.gold}</b></span>
 <span class="it">${RUN.act}막 ${RUN.floor}층${RUN.asc?' · 각성 '+RUN.asc:''}</span><span class="rel">${RUN.relics.map(relicIcon).join('')}</span>
 <button class="tbtn" data-act="deck">덱 ${RUN.deck.length}</button><button class="tbtn" data-act="menu">설정</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='deck')openDeck();else if(a==='menu')openMenu();else if(a==='close')closeModal()});
// 유물 툴팁
let tipEl=null;
function tip(html,x,y){hideTip();tipEl=document.createElement('div');tipEl.className='tip';tipEl.innerHTML=html;document.body.appendChild(tipEl);
 const r=tipEl.getBoundingClientRect();tipEl.style.left=Math.max(6,Math.min(innerWidth-r.width-6,x-r.width/2))+'px';tipEl.style.top=(y+r.height+14>innerHeight?y-r.height-10:y+14)+'px'}
function hideTip(){if(tipEl){tipEl.remove();tipEl=null}}
document.addEventListener('pointerover',e=>{const r=e.target.closest('[data-rel]');if(r){const R=RELICS[r.dataset.rel];const b=r.getBoundingClientRect();tip(`<b>${R.n}</b><br>${R.tx}`,b.left+b.width/2,b.bottom)}else if(tipEl&&!e.target.closest('.tip'))hideTip()});
document.addEventListener('pointerdown',e=>{const r=e.target.closest('[data-rel]');if(r){const R=RELICS[r.dataset.rel];const b=r.getBoundingClientRect();tip(`<b>${R.n}</b><br>${R.tx}`,b.left+b.width/2,b.bottom);setTimeout(hideTip,2200)}},true);

// ---- 카드 그리기 ----
const CREST=`<svg class="crest" viewBox="0 0 120 50" aria-hidden="true"><path d="M60 40 Q40 10 6 6 Q22 18 18 26 Q30 22 34 32 Q40 26 46 36Z M60 40 Q80 10 114 6 Q98 18 102 26 Q90 22 86 32 Q80 26 74 36Z" fill="#f4c24a" stroke="#5a3a08" stroke-width="2"/><path d="M60 40 Q44 16 14 9 Q30 20 26 25" fill="none" stroke="#fff3b0" stroke-width="1.5" opacity=".8"/><path d="M60 40 Q76 16 106 9 Q90 20 94 25" fill="none" stroke="#fff3b0" stroke-width="1.5" opacity=".8"/><circle cx="60" cy="34" r="9" fill="#ff7a1a" stroke="#5a3a08" stroke-width="2"/><circle cx="57" cy="31" r="3" fill="#fff" opacity=".8"/></svg>`;
function cardHTML(c,o={}){const d=CARDS[c.id],up=upOf(d,c.u);const base=d.cost,cost=o.cost!=null?o.cost:costOf(c);
 const a=d.t==='m'?d.atk+(up.a||0):0,h=d.t==='m'?d.hp+(up.h||0):0;const tx=txOf(d,c.u);
 return`<div class="card ${d.t} r${d.r} ${c.u?'u':''} ${o.cls||''}" ${o.data||''} style="--cc:${d.col};--rc:${RAR[d.r].c};--kc:${d.cls==='N'||!CLS[d.cls]||'TXE'.includes(d.cls)?'#8a6a3e':CLS[d.cls].c}"><div class="cf"></div><div class="crn"></div>
 <div class="cart">${portrait(d.art,d.col)}${d.t==='s'?'<div class="rune"></div>':''}<div class="spk"></div></div>${d.r==='L'?CREST:''}
 <div class="cname"><span>${d.n}${c.u?'+':''}</span></div>
 <div class="ctext"><span>${tx||'<span class="fl">'+(d.t==='m'?'하수인':'주문')+'</span>'}</span></div>${['E','T','X'].includes(d.cls)?'':'<div class="cgem"></div>'}
 <div class="ccls">${CLS[d.cls].n}</div><div class="cmana ${cost<base?'lo':cost>base?'hi':''}"><b>${d.unplay?'-':cost}</b></div>
 ${d.t==='m'?`<div class="catk"><b>${a}</b></div><div class="chp"><b>${h}</b></div>`:''}<div class="foil"></div></div>`}
function kwList(d,m){const out=[];const ks=new Set([...(d.kw||[]),...(m?[...m.kw]:[])]);for(const k of ks)if(KW[k])out.push(KW[k]);
 for(const k in KWX)if((d.tx||'').includes(k))out.push([k,KWX[k]]);if(d.pw)out.push(['영웅 능력',d.pw]);return out}
function showPrev(c,m){const p=$('#prev');const d=CARDS[c.id];let extra='';
 if(m){const st=[];if(m.frz)st.push(['빙결됨','다음 공격 기회를 잃습니다.']);if(m.sick&&m.s==='P'&&!m.kw.has('charge'))st.push(['소환 후유증','이번 턴에는 공격할 수 없습니다.']);if(m.xdr.length)st.push(['죽음의 메아리','1/1 해골 소환 (축복)']);
  extra=st.map(k=>`<div class="kw"><b>${k[0]}</b>${k[1]}</div>`).join('')}
 p.innerHTML=`${cardHTML(c,{cls:'pv'})}<div class="kws">${kwList(d,m).map(k=>`<div class="kw"><b>${k[0]}</b>${k[1]}</div>`).join('')}${extra}</div>`;
 const nar=innerWidth<=760;const w=nar?Math.min(innerWidth*.34,150):210;p.querySelector('.card').style.setProperty('--w',w+'px');p.querySelector('.kws').style.display=nar&&!UI.sel?'flex':nar?'none':'flex';
 if(!nar){p.style.left='14px';p.style.top=Math.max(50,innerHeight*.22)+'px'}else{p.style.left='6px';p.style.top=Math.round(innerHeight*.2)+'px'}
 p.classList.add('on')}
function hidePrev(){$('#prev').classList.remove('on')}

document.addEventListener('pointermove',e=>{const c=e.target.closest('.choice .card,.grid .card,.castshow .card');if(!c)return;const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 c.style.transform=`perspective(700px) rotateY(${x*16}deg) rotateX(${-y*16}deg) translateY(-6px)`;c.style.setProperty('--mx',(x+.5)*100+'%');c.style.setProperty('--my',(y+.5)*100+'%')});
document.addEventListener('pointerout',e=>{const c=e.target.closest('.choice .card,.grid .card');if(c&&!c.contains(e.relatedTarget)){c.style.transform='';c.style.removeProperty('--mx')}});
// ---- 전투 그리기 ----
const uidEl=u=>document.querySelector(`[data-uid="${u}"]`);
function heroHTML(h,def,name){const col=def.col;return`<div class="hero ${h.s==='E'?'eh':'ph'}" data-uid="${h.uid}" style="--cc:${col}"><div class="hart">${portrait(def.art,col,Object.keys(HEROES).find(k=>HEROES[k]===def))}</div>
 ${h.armor>0?`<div class="harm">${h.armor}</div>`:''}<div class="hhp">${Math.max(0,h.hp)}</div><div class="hname">${name}</div></div>`}
function intentHTML(){if(!G.intent)return'';const chips=G.intent.map(a=>{const[k,t]=intentText(a);let ic=ICON[k],num='';
  if(k==='sum'){const d=CARDS[a[1]];ic=[d.art,d.col];num=''}else if(['atk','aoe','hit','def','heal','frz'].includes(k))num=a[1];else if(k==='buf')num='+'+a[1]+'/+'+a[2];
  return`<div class="ich ${k}" title="${t}">${art(ic[0],ic[1])}<b>${num}</b></div>`}).join('');
 return`<div class="lab">다음 행동</div><div class="chips">${chips}</div><div class="itx">${G.intent.map(a=>intentText(a)[1]).join(' · ')}</div>`}
function updMin(el,m){const d=m.d;const a=atkOf(m);const up=upOf(d,m.u);const ba=d.atk+(up.a||0),bh=d.hp+(up.h||0);
 const can=m.s==='P'&&G.cur==='P'&&!UI.busy&&canAtk(m);
 el.className=`min r${d.r} ${m.kw.has('taunt')?'taunt':''} ${m.shield?'sh':''} ${m.frz?'fz':''} ${can?'can':''} ${UI.sel&&UI.sel.m===m?'sel':''} ${m.s==='P'&&m.sick&&!m.kw.has('charge')&&!m.kw.has('rush')?'zz':''}`;
 el.style.setProperty('--cc',d.col);
 const bad=[];if(m.kw.has('poison'))bad.push(art('drop','#4ac83a'));if(m.kw.has('life'))bad.push(art('heart','#e83a5a'));if(m.kw.has('wind'))bad.push(art('storm','#bfe8ff'));
 if(d.dr||m.xdr.length)bad.push(art('skull','#b05aff'));if(d.eot||d.onSpell||d.onDmg||d.onAllyDmg||d.onAllyDie)bad.push(art('bolt','#ffe14a'));if(d.aura||d.sp)bad.push(art('arcane','#6a9aff'));
 el.innerHTML=`${m.kw.has('taunt')?'<div class="mtaunt"></div>':''}<div class="mart">${portrait(d.art,d.col)}<div class="foil"></div></div>${d.r==='L'?CREST:''}<div class="mbad">${bad.slice(0,3).join('')}</div><div class="matk ${a>ba?'bf':''}">${a}</div><div class="mhp ${m.hp<m.mh?'hurt':m.mh>bh?'bf':''}">${m.hp}</div>`}
function renderBoard(s){const box=$(s==='P'?'#pb':'#eb');const b=G[s].board;let ref=box.firstElementChild;
 for(const m of b){let el=box.querySelector(`:scope>[data-uid="${m.uid}"]`);if(!el){el=document.createElement('div');el.dataset.uid=m.uid}
  updMin(el,m);while(ref&&ref!==el&&ref.dataset.dying)ref=ref.nextElementSibling;
  if(ref!==el)box.insertBefore(el,ref);else ref=ref.nextElementSibling}
 for(const el of [...box.children])if(!el.dataset.dying&&!b.some(m=>m.uid===el.dataset.uid))el.remove()}
function renderFight(){if(!G)return;topBar($('#topF'));
 const E=G.E;$('#erow').innerHTML=heroHTML(E.hero,E.def,E.def.n)+`<div class="intent">${intentHTML()}</div>`;
 renderBoard('E');renderBoard('P');
 const H=HEROES[RUN.hero],pc=hpCost(),pwArt={W:['shield','#a8322b'],M:['fire','#ff7a1a'],D:['skull','#9a7ad8']}[RUN.hero];
 const ok=canPower()&&!UI.busy;const anyPlay=G.P.hand.some(canPlay)||G.P.board.some(canAtk)||canPower();
 $('#prow').innerHTML=`<div class="pl"><div class="pile" title="뽑을 카드">${G.P.draw.length}</div>${heroHTML(G.P.hero,H,H.n)}
  <button class="pw ${ok?'ok':''} ${G.hpUsed?'used':''}" id="pwBtn" aria-label="영웅 능력: ${H.pw.n}" title="${H.pw.n} — ${H.pw.tx}">${IMG[pwArt[0]]?`<i class="pwi" style="background-image:url(${IMG[pwArt[0]]})"></i>`:art(pwArt[0],pwArt[1])}<span class="pc">${pc}</span><span class="pwn">${H.pw.n}</span></button></div>
  <div class="pr"><div class="mana"><span class="gem"></span>${G.mana}/${G.maxMana}<span class="gems">${Array.from({length:10},(_,i)=>`<i class="${i<G.mana?'f':''}"></i>`).join('')}</span></div>
  <button id="endBtn" class="${!anyPlay&&G.cur==='P'?'go':''}" ${UI.busy||G.cur!=='P'||G.over?'disabled':''}>${G.cur==='P'?'턴 종료':'적의 턴'}</button><div class="pile dis" title="버린 카드">${G.P.disc.length}</div></div>`;
 renderHand();markTargets()}
function renderHand(){const h=$('#hand');h.innerHTML=G.P.hand.map(c=>cardHTML(c,{data:`data-cid="${c.uid}"`,cls:(canPlay(c)&&!UI.busy?'ok':'no')+(UI.sel&&UI.sel.c===c?' sel':'')})).join('');layoutHand()}
function layoutHand(){const els=[...$('#hand').children];const n=els.length;if(!n)return;const W=innerWidth;const cw=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cw'));
 const span=Math.min(W*.94,n*cw*.92);const step=n>1?(span-cw)/(n-1):0;const x0=W/2-span/2;
 els.forEach((el,i)=>{const k=i-(n-1)/2;const sel=el.classList.contains('sel');el.style.left=(x0+i*step)+'px';el.style.zIndex=i+1;
  el.style.transform=sel?`translateY(-${cw*.55}px) scale(1.12)`:`translateY(${Math.abs(k)*k*0+Math.abs(k)*3}px) rotate(${k*Math.min(4,24/n)}deg)`})}
function markTargets(){$$('.tgt').forEach(e=>e.classList.remove('tgt'));const s=UI.sel;if(!s)return;let ts=[];
 if(s.kind==='card'&&needTarget(s.c))ts=cardTargets(CARDS[s.c.id]);else if(s.kind==='min')ts=validAtk(s.m);else if(s.kind==='power')ts=chars('P').concat(chars('E'));
 for(const t of ts){const el=uidEl(t.uid);if(el)el.classList.add('tgt')}}
function isTarget(t){const s=UI.sel;if(!s||!t)return false;if(s.kind==='card')return cardTargets(CARDS[s.c.id]).includes(t);if(s.kind==='min')return validAtk(s.m).includes(t);if(s.kind==='power')return true;return false}

// ---- 효과 재생 ----
function center(el){const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
function floatNum(uid,txt,cls){const el=uidEl(uid);if(!el)return;const[x,y]=center(el);const d=document.createElement('div');d.className='fnum '+cls;d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';$('#fxl').appendChild(d);
 d.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1.15)',opacity:1,offset:.2},{transform:'translate(-50%,-110%) scale(1)',opacity:1,offset:.7},{transform:'translate(-50%,-150%) scale(.9)',opacity:0}],{duration:1000});setTimeout(()=>d.remove(),1000)}
async function orb(fromEl,toEl,c,ms=300){if(!fromEl||!toEl)return;const[x1,y1]=center(fromEl),[x2,y2]=center(toEl);const o=document.createElement('div');o.className='orb';o.style.setProperty('--c',c);o.style.left=x1+'px';o.style.top=y1+'px';$('#fxl').appendChild(o);
 o.animate([{transform:'translate(0,0)'},{transform:`translate(${x2-x1}px,${y2-y1}px)`}],{duration:ms,easing:'ease-in'});await sleep(ms);o.remove();
 const b=document.createElement('div');b.className='burst';b.style.setProperty('--c',c);b.style.left=x2+'px';b.style.top=y2+'px';$('#fxl').appendChild(b);b.animate([{transform:'scale(.2)',opacity:1},{transform:'scale(1.3)',opacity:0}],{duration:380});setTimeout(()=>b.remove(),380)}
function sparks(el,n,c){const[x,y]=center(el);for(let i=0;i<n;i++){const d=document.createElement('div');d.className='spark';d.style.left=x+'px';d.style.top=y+'px';d.style.setProperty('--c',c);$('#fxl').appendChild(d);
 const a=Math.random()*6.28,r=40+Math.random()*70;d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(.2)`,opacity:0}],{duration:500+Math.random()*400,easing:'cubic-bezier(.2,.7,.3,1)'});setTimeout(()=>d.remove(),950)}}

// ---- 강화 이펙트 ----
const ELEM={fire:'#ff7a1a',meteor:'#ff6a1a',imp:'#ff7a1a',bomb:'#ffa040',ice:'#8ae6ff',storm:'#bfe8ff',elem:'#5ac8ff',arcane:'#c07aff',mirror:'#b48aff',mage:'#9a7aff',book:'#8ab0ff',eye:'#d05aff',cultist:'#c05aff',skull:'#7aff6a',ghost:'#8affe0',drop:'#ff3a4a',rat:'#8aff4a',priest:'#ffe88a',heart:'#ff8aa0',bolt:'#ffe14a',sword:'#fff0b0',shield:'#d8e8ff',hammer:'#ffc84a',banner:'#ff5a3a',sheep:'#ffffff',tree:'#8aff6a',crown:'#b0ff8a'};
function elemOf(id){const d=CARDS[id];return d?(ELEM[d.art]||d.col):'#ffd27a'}
function fxEl(cls,x,y,c){const d=document.createElement('div');d.className=cls;d.style.left=x+'px';d.style.top=y+'px';if(c)d.style.setProperty('--c',c);$('#fxl').appendChild(d);return d}
function ring(x,y,c,sz=160,ms=520){const d=fxEl('fring',x,y,c);d.style.width=d.style.height=sz+'px';d.animate([{transform:'translate(-50%,-50%) scale(.15)',opacity:1},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:ms,easing:'cubic-bezier(.2,.8,.3,1)'});setTimeout(()=>d.remove(),ms)}
function flash(x,y,c,sz=150,ms=360){const d=fxEl('fflash',x,y,c);d.style.width=d.style.height=sz+'px';d.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(-50%,-50%) scale(1.2)',opacity:0}],{duration:ms,easing:'ease-out'});setTimeout(()=>d.remove(),ms)}
function slash(x,y,c,sz=130){const d=fxEl('fslash',x,y,c);d.style.width=d.style.height=sz+'px';const r=Math.random()*40-20;
 d.innerHTML=`<svg viewBox="0 0 100 100" style="transform:rotate(${r}deg)"><g fill="none" stroke-linecap="round"><path d="M14 30 L86 62" pathLength="1"/><path d="M8 48 L92 50" pathLength="1"/><path d="M18 70 L82 34" pathLength="1"/></g></svg>`;
 d.querySelectorAll('path').forEach((pa,i)=>pa.animate([{strokeDashoffset:1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.45},{strokeDashoffset:0,opacity:0}],{duration:420,delay:i*45,fill:'both',easing:'ease-out'}));setTimeout(()=>d.remove(),600)}
function shards(x,y,c,n=14){for(let i=0;i<n;i++){const d=fxEl('fshard',x,y,c);const a=Math.random()*6.28,r=50+Math.random()*90,rot=Math.random()*720-360;
 d.animate([{transform:'translate(-50%,-50%) rotate(0) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r+30}px)) rotate(${rot}deg) scale(.3)`,opacity:0}],{duration:600+Math.random()*300,easing:'cubic-bezier(.2,.7,.4,1)'});setTimeout(()=>d.remove(),950)}}
function quake(px=6){const t=$('.table');if(!t)return;t.animate([{transform:'none'},{transform:`translate(${-px}px,${px/2}px)`},{transform:`translate(${px}px,${-px/2}px)`},{transform:`translate(${-px/2}px,0)`},{transform:'none'}],{duration:300})}
function impact(el,c,big){if(!el)return;const[x,y]=center(el);flash(x,y,'#fff',big?190:140);flash(x,y,c,big?240:170,460);ring(x,y,c,big?230:170);slash(x,y,c,big?150:120);sparks(el,big?18:11,c);if(big)quake(7)}
async function missile(fromEl,toEl,c,ms=380){if(!fromEl||!toEl)return;const[x1,y1]=center(fromEl),[x2,y2]=center(toEl);const o=fxEl('fmis',x1,y1,c);
 const mx=(x1+x2)/2+(Math.random()*80-40),my=Math.min(y1,y2)-60;const t0=performance.now();
 await new Promise(res=>{function step(now){const t=Math.min(1,(now-t0)/ms),e=t*t;const x=(1-e)*(1-e)*x1+2*(1-e)*e*mx+e*e*x2,y=(1-e)*(1-e)*y1+2*(1-e)*e*my+e*e*y2;o.style.left=x+'px';o.style.top=y+'px';
  if(Math.random()<.85){const p=fxEl('ftrail',x,y,c);p.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:.9},{transform:`translate(calc(-50% + ${Math.random()*16-8}px),calc(-50% + ${Math.random()*16-8}px)) scale(.1)`,opacity:0}],{duration:380});setTimeout(()=>p.remove(),380)}
  if(t<1)requestAnimationFrame(step);else res()}requestAnimationFrame(step)});o.remove();
 flash(x2,y2,'#fff',150);flash(x2,y2,c,220,480);ring(x2,y2,c,210);sparks(toEl,16,c)}
function castWave(c){const t=$('.table');if(!t)return;const r=t.getBoundingClientRect();const d=fxEl('fwave',r.left+r.width/2,r.top+r.height/2,c);d.style.width=r.width+'px';d.style.height=r.height+'px';
 d.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.6)'},{opacity:1,offset:.3},{opacity:0,transform:'translate(-50%,-50%) scale(1.15)'}],{duration:600,easing:'ease-out'});setTimeout(()=>d.remove(),600);ring(r.left+r.width/2,r.top+r.height/2,c,Math.min(r.width,700),650)}
let FXC='#ffd27a';
function shake(el){if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
async function banner(t,c='#ffe9b8',ms=1100){const d=document.createElement('div');d.className='banner';d.style.color=c;d.textContent=t;document.body.appendChild(d);
 d.animate([{opacity:0,transform:'scaleY(.3)'},{opacity:1,transform:'scaleY(1)',offset:.15},{opacity:1,offset:.8},{opacity:0}],{duration:ms});await sleep(ms);d.remove()}
async function playFx(){while(G&&G.fx.length){const e=G.fx.shift();
 switch(e.t){
  case'sum':{renderBoard(e.s);const el=uidEl(e.uid);if(el&&FXK==='grave'){const r=el.getBoundingClientRect();cloudCoverAt(r)}if(el){const m=G.all[e.uid];sparks(el,m&&m.d.r==='L'?26:m&&m.d.r==='E'?16:9,m&&m.d.r==='L'?'#ffc84a':m&&m.d.r==='E'?'#c87aff':'#ffe9b8')}if(el){const m=G.all[e.uid];const big=m&&(m.d.cost>=5||m.d.r==='L');el.animate([{transform:'translateY(-70px) scale(1.5)',opacity:0,filter:'brightness(2)'},{transform:'translateY(0) scale(1.08)',opacity:1,filter:'brightness(1.4)',offset:.6},{transform:'scale(.96)',offset:.8},{transform:'scale(1)',filter:'none'}],{duration:420,easing:'cubic-bezier(.5,0,.6,1.4)'});
   setTimeout(()=>{const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.bottom-r.height*.12;ring(x,y,big?'#ffd27a':'#e8d8b0',big?260:170,560);const dd=fxEl('fdust',x,y);dd.animate([{transform:'translate(-50%,-50%) scaleX(.3)',opacity:.8},{transform:'translate(-50%,-50%) scaleX(1.4)',opacity:0}],{duration:520});setTimeout(()=>dd.remove(),520);if(big){quake(8);flash(x,r.top+r.height/2,'#ffe9a0',260,500)}},250)}snd('sum');await sleep(260);break}
  case'atk':{FXK=null;const a=uidEl(e.uid),b=uidEl(e.to);if(a&&b){const[x1,y1]=center(a),[x2,y2]=center(b);a.style.zIndex=20;const m=G.all[e.uid];const big=m&&atkOf(m)>=5;FXC='#ffd27a';
   a.animate([{transform:'none',filter:'none'},{transform:`translate(${(x1-x2)*.08}px,${(y1-y2)*.08}px) scale(1.12)`,filter:'brightness(1.5) drop-shadow(0 0 12px #ffd27a)',offset:.35},{transform:`translate(${(x2-x1)*.82}px,${(y2-y1)*.82}px) scale(1.15)`,filter:'brightness(1.3)',offset:.62},{transform:'none',filter:'none'}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'});
   await sleep(240);const[tx,ty]=[x1+(x2-x1)*.4,y1+(y2-y1)*.4];for(let i=0;i<6;i++){setTimeout(()=>{const k=.4+i*.07;const p=fxEl('ftrail',x1+(x2-x1)*k,y1+(y2-y1)*k,'#ffd27a');p.animate([{opacity:.8,transform:'translate(-50%,-50%) scale(1.2)'},{opacity:0,transform:'translate(-50%,-50%) scale(.2)'}],{duration:300});setTimeout(()=>p.remove(),300)},i*16)}
   await sleep(140);snd('hit');impact(b,'#ffc84a',big);shake(b);await sleep(260);a.style.zIndex=''}break}
  case'dmg':{const hv=FXK?await hitVfx(e.uid,e.n):false;floatNum(e.uid,'-'+e.n,'dmg');const el=uidEl(e.uid);shake(el);if(el&&!hv){const[x,y]=center(el);flash(x,y,FXC,e.n>=5?170:120,320);if(e.n>=5)ring(x,y,FXC,150)}updStats(e.uid);if(e.uid==='hP'&&e.n>=6)shake($('.table'));snd('hit');await sleep(60);break}
  case'heal':rise(uidEl(e.uid),'#9aff7a',10);floatNum(e.uid,'+'+e.n,'heal');updStats(e.uid);snd('heal');await sleep(60);break;
  case'arm':floatNum(e.uid,'방어도 +'+e.n,'arm');updStats(e.uid);snd('arm');await sleep(80);break;
  case'buff':{const el=uidEl(e.uid);rise(el,'#ffd24a',8);if(el){const[x,y]=center(el);ring(x,y,'#ffd24a',120,420)}}floatNum(e.uid,(e.a?'+'+e.a:'+0')+'/'+(e.h?'+'+e.h:'+0'),'buf');updStats(e.uid);await sleep(50);break;
  case'pop':floatNum(e.uid,'막음!','arm');updStats(e.uid);snd('arm');await sleep(80);break;
  case'frz':{updStats(e.uid);snd('frz');const el=uidEl(e.uid);if(el)iceBoom(...center(el),false);if(el)el.animate([{filter:'brightness(2) hue-rotate(160deg)'},{filter:'none'}],{duration:400});await sleep(120);break}
  case'poly':poof(uidEl(e.uid));await sleep(150);renderBoard('E');renderBoard('P');floatNum(e.uid,'변이!','buf');await sleep(200);break;
  case'die':{const el=uidEl(e.uid);if(el&&!el.dataset.dying){el.dataset.dying=1;snd('die');{const[x,y]=center(el);const m=G.all[e.uid];const c=m?m.d.col:'#888';shards(x,y,c,16);flash(x,y,'#fff',120,260);ring(x,y,'#ffffffaa',150,460)}el.animate([{opacity:1,transform:'scale(1)',filter:'none'},{opacity:0,transform:'scale(.6) rotate(-8deg)',filter:'grayscale(1) brightness(.4)'}],{duration:420,fill:'forwards'});setTimeout(()=>el.remove(),420)}await sleep(200);break}
  case'cast':{if(e.s==='P'){const d=document.createElement('div');d.className='castshow';d.innerHTML=cardHTML({id:e.id,u:e.u});document.body.appendChild(d);snd('spell');
   d.animate([{opacity:0,transform:'translate(-50%,-40%) scale(.6)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.25},{opacity:1,offset:.75},{opacity:0,transform:'translate(-50%,-60%) scale(.9)'}],{duration:700});await sleep(520);setTimeout(()=>d.remove(),200);
   const c=elemOf(e.id);FXC=c;const hp=uidEl('hP');if(hp){const[x,y]=center(hp);flash(x,y,c,180,420);ring(x,y,c,160,480)}
   await castVfx(e.id,e.to)}break}
  case'bolt':FXC=e.c;await enemyBolt(e.from,e.to,e.c);break;
  case'nova':{FXC='#ff6a3a';FXK='enemyfire';flameWall('P');const b=$('#pb').getBoundingClientRect();const n=document.createElement('div');n.className='nova';n.style.top=b.top+'px';n.style.height=b.height+'px';document.body.appendChild(n);n.animate([{opacity:0},{opacity:1},{opacity:0}],{duration:450});setTimeout(()=>n.remove(),450);await sleep(200);break}
  case'power':{FXK=RUN.hero==='M'?'fireball':null;const p=$('#pwBtn');if(p){const[x,y]=center(p);flash(x,y,'#ffe9a0',140);ring(x,y,'#ffd27a',150)}if(p&&e.to){const c=RUN.hero==='M'?'#ff7a1a':'#ffd27a';FXC=c;await missile(p,uidEl(e.to),c,340)}if(p)p.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:300});await sleep(120);break}
  case'burn':toast(CARDS[e.id].n+' — 손패가 가득 차 버려졌습니다');break;
  case'shuf':toast('버린 카드 더미를 섞어 덱을 채웁니다',1000);break;
  case'banner':await banner(e.txt,e.c,1500);break;
  case'eturn':FXK=null;renderFight();await banner('적의 턴','#ff9a6a',800);break}}FXK=null}
function updStats(uid){if(!G)return;const o=G.all[uid];const el=uidEl(uid);if(!o||!el)return;
 if(o.hero){const hp=el.querySelector('.hhp');if(hp)hp.textContent=Math.max(0,o.hp);let ar=el.querySelector('.harm');if(o.armor>0){if(!ar){ar=document.createElement('div');ar.className='harm';el.appendChild(ar)}ar.textContent=o.armor}else if(ar)ar.remove();if(uid==='hP')topBar($('#topF'))}
 else if(!el.dataset.dying)updMin(el,o)}

// ---- 조작 ----
let DR=null;
function clearSel(){UI.sel=null;hidePrev();$('#arrow').innerHTML='';if(G)renderFight()}
function drawArrow(x1,y1,x2,y2,ok){const c=ok?'#ffdf5a':'#ff5a3a';const d=`M${x1} ${y1} Q${(x1+x2)/2} ${Math.min(y1,y2)-60} ${x2} ${y2}`;$('#arrow').innerHTML=`<defs><marker id="ah" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5Z" fill="${c}"/></marker><filter id="ag" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter></defs><path d="${d}" stroke="${c}" stroke-width="16" fill="none" opacity=".45" filter="url(#ag)"/><path class="adash" d="${d}" stroke="${c}" stroke-width="9" fill="none" stroke-dasharray="14 8" stroke-linecap="round" marker-end="url(#ah)"/><path d="${d}" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="14 8" stroke-linecap="round" opacity=".7" class="adash"/>`}
function targetAt(x,y){const el=document.elementFromPoint(x,y);const u=el&&el.closest('[data-uid]');return u?G.all[u.dataset.uid]:null}
function boardIndexAt(x){const els=[...$('#pb').children].filter(e=>!e.dataset.dying);let i=0;for(const e of els){const[cx]=center(e);if(x>cx)i++}return i}
function whyNot(c){const d=CARDS[c.id];if(d.unplay)return'사용할 수 없는 카드입니다';if(costOf(c)>G.mana)return'마나가 부족합니다';if(d.t==='m'&&G.P.board.length>=MAXB)return'전장이 가득 찼습니다';if(d.tgt&&!cardTargets(d).length)return'올바른 대상이 없습니다';return''}
const fightEl=$('#fight');
fightEl.addEventListener('pointerdown',e=>{if(!G||UI.busy||G.over||G.cur!=='P')return;hideTip();
 const cEl=e.target.closest('#hand .card'),uEl=e.target.closest('[data-uid]'),pw=e.target.closest('#pwBtn'),eb=e.target.closest('#endBtn');
 if(eb)return;
 // 선택된 상태에서 대상 클릭
 if(UI.sel&&uEl){const t=G.all[uEl.dataset.uid];if(isTarget(t)){e.preventDefault();act(UI.sel,t);return}}
 if(cEl){const c=G.P.hand.find(x=>x.uid===cEl.dataset.cid);if(!c)return;showPrev(c);
  if(!canPlay(c)){toast(whyNot(c));shake(cEl);UI.sel=null;renderHand();return}
  const was=UI.sel&&UI.sel.c===c;UI.sel={kind:'card',c};DR={kind:'card',c,x0:e.clientX,y0:e.clientY,moved:false,was,el:cEl};renderHand();markTargets();
  try{fightEl.setPointerCapture(e.pointerId)}catch(_){}return}
 if(pw){if(!canPower()){toast(G.hpUsed?'이번 턴에 이미 사용했습니다':'마나가 부족합니다');return}const H=HEROES[RUN.hero];
  if(H.pw.tgt){UI.sel={kind:'power'};DR={kind:'power',x0:e.clientX,y0:e.clientY,moved:false,el:pw};renderHand();markTargets();try{fightEl.setPointerCapture(e.pointerId)}catch(_){}}else act({kind:'power'},null);return}
 if(UI.sel&&UI.sel.kind==='card'&&!needTarget(UI.sel.c)&&e.target.closest('.table')&&!(uEl&&G.all[uEl.dataset.uid]&&G.all[uEl.dataset.uid].s==='P'&&canAtk(G.all[uEl.dataset.uid]))){act(UI.sel,null,CARDS[UI.sel.c.id].t==='m'?boardIndexAt(e.clientX):null);return}
 if(uEl){const m=G.all[uEl.dataset.uid];if(m&&!m.hero){showPrev({id:m.id,u:m.u},m);if(m.s==='P'&&canAtk(m)){UI.sel={kind:'min',m};DR={kind:'min',m,x0:e.clientX,y0:e.clientY,moved:false,el:uEl};renderBoard('P');markTargets();try{fightEl.setPointerCapture(e.pointerId)}catch(_){}}else{UI.sel=null;markTargets()}return}
  if(m&&m.hero&&m.s==='E'){UI.sel=null;markTargets();hidePrev();return}}
 // 빈 곳: 대상 없는 카드는 전장을 눌러 사용
 if(UI.sel&&UI.sel.kind==='card'&&!needTarget(UI.sel.c)&&e.target.closest('.table')){act(UI.sel,null,CARDS[UI.sel.c.id].t==='m'?boardIndexAt(e.clientX):null);return}
 clearSel()});
fightEl.addEventListener('pointermove',e=>{if(!DR)return;const dx=e.clientX-DR.x0,dy=e.clientY-DR.y0;if(!DR.moved&&Math.hypot(dx,dy)<12)return;DR.moved=true;
 const tgtMode=DR.kind!=='card'||needTarget(DR.c);
 if(tgtMode){const src=DR.kind==='card'?uidEl('hP'):DR.el;const[x1,y1]=center(src);const t=targetAt(e.clientX,e.clientY);const ok=t&&isTarget(t);
  $$('.aim').forEach(x=>{if(!ok||x.dataset.uid!==t.uid)x.classList.remove('aim')});if(ok){const te=uidEl(t.uid);if(te&&!te.classList.contains('aim'))te.classList.add('aim')}
  drawArrow(x1,y1,e.clientX,e.clientY,ok);hidePrev()}
 else{DR.el.classList.add('drag');DR.el.style.transform=`translate(${dx}px,${dy}px) scale(1.05)`;hidePrev()}});
fightEl.addEventListener('pointerup',e=>{if(!DR)return;const d=DR;DR=null;$('#arrow').innerHTML='';$$('.aim').forEach(x=>x.classList.remove('aim'));
 if(!d.moved){if(d.kind==='card'&&d.was&&!needTarget(d.c)){act(UI.sel,null,null)}return}
 if(d.kind==='card'&&!needTarget(d.c)){const handTop=$('#hand').getBoundingClientRect().top;
  if(e.clientY<handTop-10){act({kind:'card',c:d.c},null,CARDS[d.c.id].t==='m'?boardIndexAt(e.clientX):null)}else{UI.sel=null;renderHand()}return}
 const t=targetAt(e.clientX,e.clientY);if(t&&isTarget(t))act(UI.sel||{kind:d.kind,c:d.c,m:d.m},t);else if(d.kind==='card'&&CARDS[d.c.id].t==='m'&&e.clientY<$('#hand').getBoundingClientRect().top-10)act({kind:'card',c:d.c},null,boardIndexAt(e.clientX));else{markTargets()}});
fightEl.addEventListener('pointercancel',()=>{DR=null;$('#arrow').innerHTML='';clearSel()});
fightEl.addEventListener('click',e=>{if(e.target.closest('#endBtn'))endTurn()});
document.addEventListener('keydown',e=>{if(UI.scr!=='fight')return;if(e.key==='Escape')clearSel();if((e.key==='e'||e.key==='E'||e.key==='Enter')&&!UI.busy&&G&&G.cur==='P')endTurn()});
fightEl.addEventListener('pointerover',e=>{if(DR||matchMedia('(hover:none)').matches)return;const c=e.target.closest('#hand .card'),u=e.target.closest('.min');
 if(c){const x=G.P.hand.find(k=>k.uid===c.dataset.cid);if(x)showPrev(x)}else if(u){const m=G.all[u.dataset.uid];if(m&&!m.hero)showPrev({id:m.id,u:m.u},m)}else if(!UI.sel)hidePrev()});
async function act(s,t,idx){if(UI.busy)return;UI.busy=true;UI.sel=null;hidePrev();$('#arrow').innerHTML='';$$('.tgt').forEach(e=>e.classList.remove('tgt'));
 if(s.kind==='card'){if(!canPlay(s.c)){UI.busy=false;renderFight();return}snd('play');const ce=$(`#hand [data-cid="${s.c.uid}"]`);if(ce)ce.remove();playCard(s.c,t,idx)}
 else if(s.kind==='min'){if(!canAtk(s.m)||!validAtk(s.m).includes(t)){UI.busy=false;renderFight();return}attack(s.m,t)}
 else if(s.kind==='power'){usePower(t)}
 renderBoard('P');await playFx();UI.busy=false;renderFight();if(G.over)await endFight()}
async function endTurn(){if(UI.busy||!G||G.cur!=='P'||G.over)return;UI.busy=true;UI.sel=null;hidePrev();renderFight();
 pEnd();await playFx();if(G.over){await endFight();return}
 const it=eTurn();for(let k=0;k<80;k++){const r=it.next();await playFx();renderFight();if(G.over)break;if(r.done)break;await sleep(260)}
 if(G.over){UI.busy=false;await endFight();return}
 snd('turn');renderFight();await banner('내 턴','#ffe9b8',700);await playFx();UI.busy=false;renderFight()}

// ---- 원정 흐름 ----
async function beginFight(eid,kind){startFight(eid,kind);UI.sel=null;show('fight');sizes();renderFight();UI.busy=true;
 await banner(ENEMIES[eid].n,kind==='b'?'#ff7a6a':kind==='e'?'#ffb86a':'#ffe9b8',kind==='n'?900:1400);await playFx();UI.busy=false;renderFight()}
async function endFight(){const win=G.over==='win';await sleep(400);
 if(win){snd('win');await banner('승리!','#ffe07a',1100);RUN.hp=Math.min(RUN.maxHp,Math.max(1,G.P.hero.hp));if(has('r_blood'))RUN.hp=Math.min(RUN.maxHp,RUN.hp+6);
  RUN.stats.kills+=G.kills;RUN.stats.fights++;RUN.stats.dmg+=G.dealt;RUN.actFights++;const kind=G.kind;if(kind==='e')RUN.stats.elites++;RUN.pending=null;G=null;rewards(kind)}
 else{snd('lose');await banner('패배…','#ff6a5a',1400);RUN.hp=0;RUN.stats.kills+=G.kills;G=null;gameOver(false)}}
function enterNode(n){snd('click');if(n.boss){RUN.pos={r:RUN.map.R,c:0,boss:1}}else{RUN.pos={r:n.r,c:n.c};RUN.path.push(n.r+':'+n.c)}RUN.floor++;
 META.bestFloor=Math.max(META.bestFloor,(RUN.act-1)*12+RUN.floor);
 const t=n.boss?'B':n.t;let eid=null;if(t==='F')eid=pickEnemy('n');else if(t==='L')eid=pickEnemy('e');else if(t==='B')eid=BOSS[RUN.act];
 RUN.pending={t,eid};save();runPending()}
function runPending(){const p=RUN.pending;if(!p){renderMap();return}
 if(p.t==='F')beginFight(p.eid,'n');else if(p.t==='L')beginFight(p.eid,'e');else if(p.t==='B')beginFight(p.eid,'b');
 else if(p.t==='Q')eventRoom();else if(p.t==='R')restRoom();else if(p.t==='S')shopRoom();else if(p.t==='T')treasureRoom()}
function done(){RUN.pending=null;save();renderMap()}

// ---- 지도 ----
// ---- 전략 지도 ----
const NLB={F:'전투',L:'정예',Q:'미지',R:'야영',S:'상인',T:'보물'};
function mapRng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function mapTerrain(m,W,H,X,Y,by){const act=RUN.act||1;let seed=act*7919;for(const row of m.nodes)for(const n of row)if(n)seed=(seed*31+n.r*7+n.c*13+n.next.length)>>>0;
 const R=mapRng(seed);const pts=[];for(const row of m.nodes)for(const n of row)if(n)pts.push([X(n.r,n.c),Y(n.r)]);pts.push([W/2,by]);
 const free=(x,y,d)=>pts.every(([a,b])=>(a-x)**2+(b-y)**2>d*d);
 const pal=[null,{t:'#3e5a2a',t2:'#58783a',ink:'#2a1e10'},{t:'#5a4a56',t2:'#7a6a70',ink:'#2a1a20'},{t:'#6a3a22',t2:'#8a5a32',ink:'#2a1008'}][act];
 let g='';
 // 격자 + 등고선 느낌
 for(let x=40;x<W;x+=60)g+=`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#7a5a3a" stroke-width=".6" opacity=".18"/>`;
 for(let y=40;y<H;y+=60)g+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#7a5a3a" stroke-width=".6" opacity=".18"/>`;
 // 강
 const ry=Y(Math.floor(m.R*.35+R()*m.R*.3))+40;let rv=`M-10 ${ry}`;for(let x=0;x<=W+60;x+=W/4)rv+=` Q${x+W/8} ${ry+(R()-.5)*90} ${x+W/4} ${ry+(R()-.5)*50}`;
 g+=`<path d="${rv}" fill="none" stroke="#3a5a7a" stroke-width="16" opacity=".35" stroke-linecap="round"/><path d="${rv}" fill="none" stroke="#6a9ac0" stroke-width="8" opacity=".55"/><path d="${rv}" fill="none" stroke="#c8e0f0" stroke-width="1.5" opacity=".6" stroke-dasharray="10 14"/>`;
 // 산
 for(let i=0,k=0;i<60&&k<(act===3?16:9);i++){const x=R()*W,y=40+R()*(H-80);if(!free(x,y,48))continue;k++;const s=14+R()*14;
  g+=`<g transform="translate(${x} ${y})"><path d="M${-s*1.2} 0 L0 ${-s*1.4} L${s*1.2} 0Z" fill="${act===3?'#7a4a32':'#9a8a72'}" stroke="${pal.ink}" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 ${-s*1.4} L${s*1.2} 0 L${s*.2} 0 Q${s*.1} ${-s*.6} 0 ${-s*1.4}Z" fill="#0003"/>${act===3&&k%3===0?`<path d="M${-s*.25} ${-s*1.25} L0 ${-s*1.6} L${s*.25} ${-s*1.25}Z" fill="#ff6a2a"/>`:`<path d="M${-s*.35} ${-s*.95} L0 ${-s*1.4} L${s*.35} ${-s*.95} L${s*.12} ${-s*1.05} L0 ${-s*.9}Z" fill="#f4eee0"/>`}</g>`}
 // 숲
 for(let i=0,k=0;i<260&&k<70;i++){const x=R()*W,y=30+R()*(H-60);if(!free(x,y,34))continue;k++;const n=2+Math.floor(R()*3);
  for(let j=0;j<n;j++){const tx=x+(R()-.5)*22,ty=y+(R()-.5)*14,s=6+R()*4;
   g+=act===2?`<path d="M${tx} ${ty} V${ty-s*1.8} M${tx} ${ty-s} l${-s*.6} ${-s*.6} M${tx} ${ty-s*1.3} l${s*.5} ${-s*.5}" stroke="${pal.ink}" stroke-width="1.4" fill="none" opacity=".75"/>`
    :`<path d="M${tx-s*.7} ${ty} L${tx} ${ty-s*2} L${tx+s*.7} ${ty}Z" fill="${j%2?pal.t:pal.t2}" stroke="${pal.ink}" stroke-width="1.1" stroke-linejoin="round"/><line x1="${tx}" y1="${ty}" x2="${tx}" y2="${ty+3}" stroke="${pal.ink}" stroke-width="1.3"/>`}}
 // 폐허/마을
 for(let i=0,k=0;i<80&&k<4;i++){const x=R()*W,y=60+R()*(H-120);if(!free(x,y,44))continue;k++;
  g+=`<g transform="translate(${x} ${y})" stroke="${pal.ink}" stroke-width="1.3" fill="#c8b490"><rect x="-9" y="-8" width="10" height="8"/><path d="M-10 -8 L-4 -14 L2 -8Z" fill="#9a4a2a"/><rect x="3" y="-6" width="8" height="6"/><path d="M2 -6 L7 -11 L12 -6Z" fill="#9a4a2a"/></g>`}
 // 나침반
 const cx=W-46,cy=H-46;g+=`<g transform="translate(${cx} ${cy})" opacity=".8"><circle r="30" fill="none" stroke="${pal.ink}" stroke-width="1.2"/><circle r="24" fill="none" stroke="${pal.ink}" stroke-width=".6"/><path d="M0 -34 L6 -6 L0 0 L-6 -6Z" fill="#8a1a10"/><path d="M0 34 L6 6 L0 0 L-6 6Z" fill="${pal.ink}"/><path d="M-34 0 L-6 -6 L0 0 L-6 6Z M34 0 L6 -6 L0 0 L6 6Z" fill="#6a5a40"/><text y="-38" text-anchor="middle" font-size="11" font-weight="800" fill="#8a1a10" font-family="serif">N</text></g>`;
 return g}
function renderMap(){show('map');topBar($('#topM'));const m=RUN.map;const W=Math.min(innerWidth-16,620),cw=W/m.Cn,rh=92,H=(m.R+1)*rh+150;
 const X=(r,c)=>cw*(c+.5)+(((r*7+c*13)%7)-3)*3,Y=r=>H-60-r*rh;const by=Y(m.R)-14;
 const av=availNodes();const avk=new Set(av.map(n=>n.boss?'B':n.r+':'+n.c));const path=new Set(RUN.path);
 const curR=RUN.pos?RUN.pos.r:-1;const fogR=curR+4;
 let rd='',rdU='',nd='';
 for(const row of m.nodes)for(const n of row){if(!n)continue;const targets=n.r===m.R-1?[[W/2,by]]:n.next.map(c=>[X(n.r+1,c),Y(n.r+1)]);
  for(const[x2,y2]of targets){const x1=X(n.r,n.c),y1=Y(n.r);const used=path.has(n.r+':'+n.c)&&(n.r===m.R-1?RUN.pos&&RUN.pos.boss:path.has((n.r+1)+':'+Math.round((x2-cw*.5)/cw)));
   const mx=(x1+x2)/2+((n.r*5+n.c*3)%5-2)*5,my=(y1+y2)/2;const d=`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
   const live=RUN.pos&&!RUN.pos.boss&&n.r===RUN.pos.r&&n.c===RUN.pos.c||(!RUN.pos&&false);
   rd+=`<path d="${d}" stroke="#6a4a2a" stroke-width="7" opacity="${n.r>=fogR?.12:.28}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#d8bc8a" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round" opacity="${n.r>=fogR?.3:.9}"/>`;
   if(used)rdU+=`<path d="${d}" stroke="#9a1a10" stroke-width="3.5" fill="none" stroke-dasharray="9 6" stroke-linecap="round" class="march"/>`;
   else if(live)rdU+=`<path d="${d}" stroke="#e8a83a" stroke-width="3" fill="none" stroke-dasharray="6 6" stroke-linecap="round" class="march"/>`}
  const k=n.r+':'+n.c,ic=NODE[n.t];const fog=n.r>=fogR&&!avk.has(k);
  const cls=`nd ${n.t} ${path.has(k)?'done':''} ${avk.has(k)?'av':''} ${fog?'fog':''} ${RUN.pos&&RUN.pos.r===n.r&&RUN.pos.c===n.c&&!RUN.pos.boss?'cur':''}`;
  nd+=`<button class="${cls}" style="left:${X(n.r,n.c)}px;top:${Y(n.r)}px" data-node="${k}" ${avk.has(k)?'':'tabindex="-1"'} aria-label="${ic[2]}">${art(ic[0],ic[1])}<span class="lb">${fog?'?':NLB[n.t]}</span></button>`}
 if(!RUN.pos)for(const n of av)rdU+=`<circle cx="${X(n.r,n.c)}" cy="${Y(n.r)}" r="30" fill="none" stroke="#e8a83a" stroke-width="2" stroke-dasharray="4 5" class="march"/>`;
 const bd=ENEMIES[BOSS[RUN.act]];
 nd+=`<button class="nd boss ${avk.has('B')?'av':''}" style="left:${W/2}px;top:${by}px" data-node="B" aria-label="보스">${art(bd.art,bd.col)}<span class="lb">보스 · ${bd.n}</span></button><div class="mcart" style="top:${by-118}px"><b>${ACTS[RUN.act].n}</b><span>작전 지도</span></div>`;
 // 현재 위치: 군기 말
 let army='';const ap=RUN.pos&&!RUN.pos.boss?[X(RUN.pos.r,RUN.pos.c),Y(RUN.pos.r)]:null;
 if(ap)army=`<div class="army" style="left:${ap[0]}px;top:${ap[1]}px"><svg viewBox="0 0 40 60"><line x1="8" y1="58" x2="8" y2="4" stroke="#2a1606" stroke-width="3"/><path d="M9 5 L36 10 L30 17 L36 24 L9 22Z" fill="#b8241a" stroke="#2a0a04" stroke-width="1.5"/><path d="M16 10 l5 -3 l5 3 l-5 9Z" fill="#f0c050"/><ellipse cx="8" cy="57" rx="7" ry="3" fill="#0006"/></svg></div>`;
 const fogY=fogR<m.R?Y(fogR)+46:-1;
 const fogEl=fogY>0?`<div class="mfog" style="height:${fogY}px"></div>`:'';
 $('#mapin').style.width=W+'px';$('#mapin').style.height=H+'px';
 $('#mapin').innerHTML=`<svg class="ln" width="${W}" height="${H}"><g class="terr">${mapTerrain(m,W,H,X,Y,by)}</g>${rd}${rdU}</svg>${fogEl}${nd}${army}`;
 $('#leg').innerHTML=Object.entries(NODE).map(([k,v])=>`<span>${art(v[0],v[1])}${NLB[k]}</span>`).join('');
 const cur=RUN.pos?Y(RUN.pos.r):H;$('#mapw').scrollTop=Math.max(0,cur-$('#mapw').clientHeight*.65);save()}
$('#mapin').addEventListener('click',e=>{const b=e.target.closest('[data-node]');if(!b||!b.classList.contains('av'))return;const k=b.dataset.node;
 if(k==='B')enterNode({boss:1});else{const[r,c]=k.split(':').map(Number);enterNode(RUN.map.nodes[r][c])}});

// ---- 보상 ----
function rewards(kind){const room=$('#roomw');show('room');topBar($('#topR'));
 const g=goldGain(kind==='b'?80+RUN.act*15:kind==='e'?rint(28,38)+RUN.act*6:rint(12,20)+RUN.act*4);
 let rel=null;if(kind==='e')rel=gainRandomRelic();
 const w=kind==='b'?{R:55,E:35,L:10}:kind==='e'?{C:40,R:43,E:14,L:3}:{C:64,R:30,E:6};const cards=rollCards(has('r_tome')?2:3,w);
 const brel=kind==='b'&&RUN.act<3?shuffle(relicPool(['B'])).slice(0,3):[];
 let picked=false,bpicked=!brel.length;
 room.innerHTML=`<h2 class="h1">승리!</h2><div class="panel" style="display:flex;flex-direction:column;gap:10px;align-items:center;width:min(100%,720px)">
  <div class="relrow">${art('coin','#e8b830').replace('class="art ','style="width:40px;height:40px" class="art ')}<b class="num" style="font-size:20px;color:#ffd86a">+${g} 골드</b></div>
  ${rel?`<div class="relrow">${relicIcon(rel)}<div><b class="t" style="color:#ffd86a">${RELICS[rel].n}</b><br><span style="font-size:13px">${RELICS[rel].tx}</span></div></div>`:''}
  ${brel.length?`<div class="t" style="margin-top:6px">보스의 유물 하나를 고르세요</div><div class="row" id="brel">${brel.map(r=>`<button class="panel relrow" data-br="${r}" style="padding:10px;max-width:300px">${relicIcon(r)}<div><b class="t" style="color:#ffd86a">${RELICS[r].n}</b><br><span style="font-size:13px">${RELICS[r].tx}</span></div></button>`).join('')}</div>`:''}
  <div class="t" style="margin-top:6px">덱에 추가할 카드를 고르세요</div><div class="row choice" id="cch">${cards.map((c,i)=>cardHTML({id:c,u:false},{data:`data-pick="${i}"`})).join('')}</div>
  <div class="row"><button class="btn" id="skip">카드 건너뛰기</button><button class="btn pri" id="cont" ${bpicked?'':'disabled'}>계속</button></div></div>`;
 room.querySelectorAll('[data-pick]').forEach(el=>el.onclick=()=>{if(picked)return;picked=true;snd('play');RUN.deck.push({id:cards[+el.dataset.pick],u:false});el.classList.add('pick');room.querySelectorAll('[data-pick]').forEach(x=>{if(x!==el)x.style.opacity=.3});$('#skip').disabled=true;topBar($('#topR'));save()});
 room.querySelectorAll('[data-br]').forEach(el=>el.onclick=()=>{if(bpicked)return;bpicked=true;gainRelic(el.dataset.br);el.style.borderColor='#ffe07a';room.querySelectorAll('[data-br]').forEach(x=>{if(x!==el)x.style.opacity=.3});$('#cont').disabled=false;topBar($('#topR'));save()});
 $('#skip').onclick=()=>{picked=true;$('#skip').disabled=true;room.querySelectorAll('[data-pick]').forEach(x=>x.style.opacity=.3)};
 $('#cont').onclick=()=>{if(kind==='b')nextAct();else done()};save()}
function nextAct(){if(RUN.act>=3){gameOver(true);return}RUN.act++;RUN.map=genMap();RUN.pos=null;RUN.path=[];RUN.actFights=0;RUN.floor=0;RUN.pending=null;
 const heal=Math.round((RUN.maxHp-RUN.hp)*(asc(5)?.5:.75));RUN.hp+=heal;save();renderMap();banner(ACTS[RUN.act].n,'#ffe9b8',1800);if(heal)setTimeout(()=>toast('막을 넘어 체력을 '+heal+' 회복했습니다',2000),400)}

// ---- 방 ----
function room(html){show('room');topBar($('#topR'));$('#roomw').innerHTML=html}
function big(a,c,s=140){return portrait(a,c).replace('class="art ',`style="width:${s}px;height:${s}px" class="art `)}
function restRoom(){const amt=has('r_vcrown')?0:Math.round(RUN.maxHp*(asc(5)?.2:.3))+(has('r_bedroll')?15:0);
 room(`${big('camp','#ff7a1a',150)}<h2 class="h1">모닥불</h2><p class="sub">따뜻한 불 곁에서 잠시 쉬어 갑니다.</p>
 <div class="row"><button class="btn pri" id="rHeal" ${amt?'':'disabled'}>휴식 — 체력 ${amt} 회복</button><button class="btn" id="rUp">단련 — 카드 1장 강화</button></div>`);
 $('#rHeal').onclick=()=>{RUN.hp=Math.min(RUN.maxHp,RUN.hp+amt);snd('heal');done()};
 $('#rUp').onclick=()=>openPick('upgrade',{cancel:true,onDone:ok=>{if(ok)done()}})}
function treasureRoom(){room(`${big('chest','#c88a2a',150)}<h2 class="h1">보물 상자</h2><p class="sub">낡은 상자가 길가에 놓여 있다.</p><button class="btn pri" id="tOpen">연다</button>`);
 $('#tOpen').onclick=()=>{const r=gainRandomRelic();const g=goldGain(rint(25,40));snd('win');
  $('#roomw').innerHTML=`${big('chest','#ffd86a',150)}<h2 class="h1">보물을 얻었다!</h2>${r?`<div class="panel relrow">${relicIcon(r)}<div><b class="t" style="color:#ffd86a">${RELICS[r].n}</b><br><span style="font-size:13px">${RELICS[r].tx}</span></div></div>`:''}<div class="price">${art('coin','#e8b830')}+${g}</div><button class="btn pri" id="tCont">계속</button>`;
  topBar($('#topR'));$('#tCont').onclick=done;save()}}
function eventRoom(){const recent=RUN.evs||[];let pool=EVENTS.filter(e=>!recent.includes(e.id));if(!pool.length)pool=EVENTS;const ev=pick(pool);RUN.evs=[...recent,ev.id].slice(-4);
 room(`${big(ev.art,ev.col,140)}<h2 class="h1">${ev.n}</h2><p class="sub" style="font-size:16px">${ev.txt}</p><div style="display:flex;flex-direction:column;gap:10px;width:min(100%,460px)" id="evo">
 ${ev.opts.map((o,i)=>`<button class="btn" data-o="${i}" ${o.need&&!o.need()?'disabled':''} style="text-align:left">${o.l}${o.d?`<br><span style="font:500 13px 'Noto Sans KR';color:#e8c8a0">${o.d}</span>`:''}</button>`).join('')}</div>`);
 $$('#evo [data-o]').forEach(b=>b.onclick=()=>{const r=ev.opts[+b.dataset.o].fn();snd('click');$('#evo').innerHTML=`<p class="sub" style="font-size:16px">${r}</p><button class="btn pri" id="eCont">계속</button>`;topBar($('#topR'));save();$('#eCont').onclick=()=>{if(RUN.hp<=0){gameOver(false);return}done()}})}
function shopRoom(){const mul=has('r_scales')?.75:1;const P={C:50,R:78,E:115,L:165};
 const items=rollCards(5,{C:45,R:38,E:14,L:3}).map(id=>({id,p:Math.round(P[CARDS[id].r]*mul*(.9+Math.random()*.2))}));
 const rels=shuffle(relicPool(['C','R'])).slice(0,2).map(id=>({id,p:Math.round((RELICS[id].r==='R'?190:145)*mul)}));
 const draw=()=>{room(`<h2 class="h1">떠돌이 상점</h2><p class="sub">"무엇이든 있지. 금화만 있다면."</p>
  <div class="grid" style="max-width:820px">${items.map((it,i)=>`<div class="shopi ${it.sold?'sold':''}">${cardHTML({id:it.id,u:false},{data:`data-buy="${i}"`})}<div class="price ${RUN.gold<it.p?'no':''}">${art('coin','#e8b830')}${it.p}</div></div>`).join('')}</div>
  <div class="row">${rels.map((r,i)=>`<button class="panel relrow ${r.sold?'sold':''}" data-rbuy="${i}" style="padding:10px;max-width:320px">${relicIcon(r.id)}<div><b class="t" style="color:#ffd86a">${RELICS[r.id].n}</b><br><span style="font-size:13px">${RELICS[r.id].tx}</span><div class="price ${RUN.gold<r.p?'no':''}">${art('coin','#e8b830')}${r.p}</div></div></button>`).join('')}
  <button class="panel relrow" id="sRem" style="padding:10px;max-width:300px" ${RUN.remDone?'disabled':''}>${big('drop','#8a1a1a',48)}<div><b class="t" style="color:#ffd86a">카드 제거</b><br><span style="font-size:13px">덱에서 카드 1장을 없앱니다.</span><div class="price ${RUN.gold<RUN.removeCost?'no':''}">${art('coin','#e8b830')}${RUN.removeCost}</div></div></button></div>
  <button class="btn pri" id="sLeave">떠나기</button>`);
  $$('[data-buy]').forEach(el=>el.onclick=()=>{const it=items[+el.dataset.buy];if(it.sold)return;if(RUN.gold<it.p){toast('골드가 부족합니다');return}RUN.gold-=it.p;it.sold=1;RUN.deck.push({id:it.id,u:false});snd('arm');save();draw()});
  $$('[data-rbuy]').forEach(el=>el.onclick=()=>{const r=rels[+el.dataset.rbuy];if(r.sold)return;if(RUN.gold<r.p){toast('골드가 부족합니다');return}RUN.gold-=r.p;r.sold=1;gainRelic(r.id);snd('arm');save();draw()});
  $('#sRem').onclick=()=>{if(RUN.remDone)return;if(RUN.gold<RUN.removeCost){toast('골드가 부족합니다');return}openPick('remove',{cancel:true,onDone:ok=>{if(ok){RUN.gold-=RUN.removeCost;RUN.removeCost+=25;RUN.remDone=1;save()}draw()}})};
  $('#sLeave').onclick=()=>{RUN.remDone=0;done()}};
 draw()}

// ---- 모달: 덱/선택/설정 ----
function modal(html){$('#modalp').innerHTML=html;$('#modal').classList.add('on')}
function closeModal(){$('#modal').classList.remove('on')}
function sortedDeck(list){return[...list].sort((a,b)=>costOf(a)-costOf(b)||CARDS[a.id].n.localeCompare(CARDS[b.id].n))}
function openDeck(){const cur=G&&UI.scr==='fight';const sec=(t,l)=>l.length?`<div class="t" style="align-self:flex-start">${t} (${l.length})</div><div class="grid">${sortedDeck(l).map(c=>cardHTML(c)).join('')}</div>`:'';
 modal(`<h2 class="h1" style="font-size:26px">${cur?'이번 전투의 카드':'내 덱'}</h2>${cur?sec('뽑을 카드',G.P.draw)+sec('버린 카드',G.P.disc):sec('덱',RUN.deck)}<button class="btn" data-act="close">닫기</button>`)}
function openPick(mode,o={}){const list=RUN.deck.map((c,i)=>({c,i})).filter(x=>mode==='upgrade'?canUp(x.c):true);
 if(!list.length){toast(mode==='upgrade'?'강화할 카드가 없습니다':'카드가 없습니다');o.onDone&&o.onDone(false);return}
 const title=mode==='upgrade'?'강화할 카드를 고르세요':'제거할 카드를 고르세요';
 const render=sel=>{modal(`<h2 class="h1" style="font-size:26px">${title}</h2>
  ${sel!=null?`<div class="row choice" style="align-items:center">${cardHTML(RUN.deck[sel])}${mode==='upgrade'?`<span class="t" style="font-size:30px;color:#ffd86a">→</span>${cardHTML({id:RUN.deck[sel].id,u:true})}`:''}</div>
  <div class="row"><button class="btn" id="pkBack">다시 고르기</button><button class="btn pri" id="pkOk">${mode==='upgrade'?'강화':'제거'}</button></div>`:
  `<div class="grid">${list.map(x=>cardHTML(x.c,{data:`data-i="${x.i}"`})).join('')}</div>${o.cancel?'<button class="btn" id="pkCancel">취소</button>':''}`}`);
  if(sel==null){$$('#modalp [data-i]').forEach(el=>el.onclick=()=>render(+el.dataset.i));if(o.cancel)$('#pkCancel').onclick=()=>{closeModal();o.onDone&&o.onDone(false)}}
  else{$('#pkBack').onclick=()=>render(null);$('#pkOk').onclick=()=>{if(mode==='upgrade'){RUN.deck[sel].u=true;snd('arm')}else{RUN.deck.splice(sel,1);snd('die')}closeModal();save();if(UI.scr==='room')topBar($('#topR'));o.onDone&&o.onDone(true)}}};
 render(null)}
function openMenu(){modal(`<h2 class="h1" style="font-size:26px">설정</h2><button class="btn" id="mSnd">소리: ${META.sound?'켜짐':'꺼짐'}</button><button class="btn" id="mHelp">게임 방법</button><button class="btn" id="mQuit" style="border-color:#c8322a">원정 포기</button><button class="btn pri" data-act="close">닫기</button>`);
 $('#mSnd').onclick=()=>{META.sound=META.sound?0:1;save();openMenu()};$('#mHelp').onclick=openHelp;
 $('#mQuit').onclick=()=>{modal(`<h2 class="h1" style="font-size:24px">정말 포기할까요?</h2><p class="sub">이번 원정의 진행 상황이 사라집니다.</p><div class="row"><button class="btn" data-act="close">계속하기</button><button class="btn" id="mQ2" style="border-color:#c8322a">포기</button></div>`);$('#mQ2').onclick=()=>{closeModal();G=null;gameOver(false)}}}
function openHelp(){modal(`<h2 class="h1" style="font-size:26px">게임 방법</h2><div class="panel" style="max-width:640px;font-size:14.5px;line-height:1.65;text-align:left">
 <p><b class="t" style="color:#ffd86a">원정</b> — 갈림길 지도를 따라 위로 올라갑니다. 3막의 보스를 모두 쓰러뜨리면 승리합니다. 체력은 전투가 끝나도 이어집니다.</p>
 <p><b class="t" style="color:#ffd86a">전투</b> — 매 턴 마나가 1씩 늘고(최대 10) 카드를 2장 뽑습니다. 하수인을 내고, 하수인으로 적 하수인이나 적 영웅을 공격하세요. 적 영웅의 체력을 0으로 만들면 승리합니다.</p>
 <p><b class="t" style="color:#ffd86a">적의 다음 행동</b> — 적 영웅 옆에 다음 턴에 할 행동이 표시됩니다. 큰 공격이 오면 방어도를 쌓고, 소환이 예고되면 미리 전장을 정리하세요.</p>
 <p><b class="t" style="color:#ffd86a">조작</b> — 카드를 위로 끌거나 한 번 눌러 고른 뒤 전장·대상을 누릅니다. 초록빛 하수인은 공격할 수 있습니다. 눌러서 고르고 대상을 누르거나, 끌어서 대상에 놓으세요. 키보드 E로 턴을 마칩니다.</p>
 <p><b class="t" style="color:#ffd86a">덱 관리</b> — 쓴 카드와 죽은 하수인 카드는 버린 카드 더미로 가고, 덱이 비면 다시 섞입니다. 상점에서 약한 카드를 제거하고, 모닥불에서 카드를 강화하세요.</p>
 <p><b class="t" style="color:#ffd86a">각성</b> — 원정에 성공하면 그 영웅의 다음 각성 단계가 열립니다. 단계가 오를수록 적이 강해집니다.</p></div><button class="btn pri" data-act="close">닫기</button>`)}

// ---- 시작/종료 ----
function gameOver(win){RUN.over=1;META.runs++;const H=HEROES[RUN.hero];let unlock='';
 if(win){META.wins++;const n=Math.min(10,RUN.asc+1);if(n>(META.maxAsc[RUN.hero]||0)){META.maxAsc[RUN.hero]=n;unlock=`<p class="sub" style="color:#ffd86a">${H.cls} 각성 ${n} 단계가 열렸습니다!</p>`}}
 const mins=Math.round((Date.now()-RUN.stats.start)/60000);SAVED=null;save();
 room(`${big(win?'crown':'skull',win?'#e8b830':'#8a2a2a',150)}<h2 class="h1">${win?'그림자 왕좌를 정복했다!':'원정 실패'}</h2>
 <p class="sub">${win?'공허의 군주가 쓰러지고, 왕좌에 새벽이 찾아왔다.':ACTS[RUN.act].n+' '+RUN.floor+'층에서 쓰러졌다.'}</p>${unlock}
 <div class="panel" style="display:grid;grid-template-columns:auto auto;gap:6px 22px;font-size:15px"><span>영웅</span><b>${H.n} (${H.cls})</b><span>각성</span><b>${RUN.asc}</b><span>승리한 전투</span><b>${RUN.stats.fights}</b><span>쓰러뜨린 엘리트</span><b>${RUN.stats.elites}</b><span>처치한 하수인</span><b>${RUN.stats.kills}</b><span>덱 크기</span><b>${RUN.deck.length}장</b><span>플레이 시간</span><b>${mins}분</b></div>
 <button class="btn pri" id="goT">타이틀로</button>`);$('#goT').onclick=titleScreen;$('#topR').innerHTML=''}
function titleScreen(){G=null;show('title');$('#bCont').style.display=SAVED?'':'none';
 const mx=Math.max(META.maxAsc.W||0,META.maxAsc.M||0,META.maxAsc.D||0);$('#metaTx').textContent=META.runs?`원정 ${META.runs}회 · 승리 ${META.wins}회${mx?' · 최고 각성 '+mx:''}`:'세 막의 적을 물리치고 그림자 왕좌에 오르세요.'}
let selHero='W',selAsc=0;
function heroScreen(){show('heroSel');const h=$('#heroes');
 h.innerHTML=Object.entries(HEROES).map(([k,H])=>`<button class="hc ${k===selHero?'on':''}" data-h="${k}" style="--cc:${H.col}"><div class="hero" style="--cc:${H.col}"><div class="hart">${portrait(H.art,H.col,k)}</div></div>
  <div><h3>${H.n}</h3><div class="cl">${H.cls} · 체력 ${H.hp}</div><p>${H.desc}</p><div class="st">영웅 능력 <b>${H.pw.n}</b>: ${H.pw.tx}<br>시작 유물 <b>${RELICS[H.relic].n}</b>: ${RELICS[H.relic].tx}</div></div></button>`).join('');
 $$('#heroes [data-h]').forEach(b=>b.onclick=()=>{selHero=b.dataset.h;selAsc=Math.min(selAsc,META.maxAsc[selHero]||0);snd('click');heroScreen()});updAsc()}
function updAsc(){const mx=META.maxAsc[selHero]||0;$('#ascN').textContent=selAsc;$('#ascM').disabled=selAsc<=0;$('#ascP').disabled=selAsc>=mx;
 $('#ascL').innerHTML=selAsc?ASC.slice(1,selAsc+1).map((t,i)=>`${i+1}. ${t}`).join('<br>'):(mx?'각성 단계를 올리면 적이 더 강해집니다.':'원정에 성공하면 각성 단계가 열립니다.')}
$('#ascM').onclick=()=>{selAsc=Math.max(0,selAsc-1);updAsc()};$('#ascP').onclick=()=>{selAsc=Math.min(META.maxAsc[selHero]||0,selAsc+1);updAsc()};
$('#bNew').onclick=()=>{snd('click');if(SAVED){modal(`<h2 class="h1" style="font-size:24px">새 원정을 시작할까요?</h2><p class="sub">진행 중인 원정이 사라집니다.</p><div class="row"><button class="btn" data-act="close">취소</button><button class="btn pri" id="nOk">새로 시작</button></div>`);$('#nOk').onclick=()=>{closeModal();heroScreen()}}else heroScreen()};
$('#bCont').onclick=()=>{if(!SAVED)return;RUN=SAVED;RUN.path=RUN.path||[];snd('click');if(RUN.pending)runPending();else renderMap()};
$('#bHelp').onclick=openHelp;$('#bBack').onclick=titleScreen;
$('#bStart').onclick=()=>{newRun(selHero,selAsc);RUN.path=[];SAVED=RUN;save();snd('turn');renderMap();banner(ACTS[1].n,'#ffe9b8',1600)};
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'&&!$('#pkOk')&&!$('#pkCancel')&&!$('#mQ2')&&!$('#nOk'))closeModal()});
titleScreen();
