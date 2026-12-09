// ===== 전투 엔진 (화면과 분리) =====
let G=null,RUN=null,UID=1;
const MAXB=7,MAXH=10;
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const V=(u,a,b)=>u?b:a;
const foe=s=>s==='P'?'E':'P';
const has=r=>RUN&&RUN.relics.includes(r);
function fx(e){if(G)G.fx.push(e)}
function upOf(d,u){return u?(d.up||(d.t==='m'?{a:1,h:1}:{})):{}}
function canUp(c){const d=CARDS[c.id];return d&&d.cls!=='X'&&!c.u}
function costOf(c){const d=CARDS[c.id];const up=upOf(d,c.u);return Math.max(0,d.cost+(up.c||0))}
function txOf(d,u){let s=d.tx||'';return s.replace(/\{([^|{}]*)\|([^{}]*)\}/g,(_,a,b)=>u?'<i class=up>'+b+'</i>':a)}
function asc(n){return RUN&&RUN.asc>=n}

function mkMin(id,u,s){const d=CARDS[id],up=upOf(d,u);const a=d.atk+(up.a||0),h=d.hp+(up.h||0);
 return{uid:'m'+UID++,id,u:!!u,s,d,atk:a,hp:h,mh:h,kw:new Set(d.kw||[]),sick:true,att:0,frz:0,shield:(d.kw||[]).includes('shield'),xdr:[]}}
function auraOf(d,u){return typeof d.aura==='function'?d.aura(u):(d.aura||0)}
function atkOf(m){if(m.hero)return 0;let a=m.atk;for(const o of G[m.s].board)if(o!==m&&o.d.aura)a+=auraOf(o.d,o.u);if(m.s==='P'&&has('r_dheart'))a++;return Math.max(0,a)}
function spPow(s){let n=0;for(const o of G[s].board)if(o.d.sp)n+=o.d.sp;if(s==='P'&&has('r_ember'))n++;if(s==='P'&&has('r_orb'))n++;return n}
const spd=n=>n+spPow('P');
const chars=s=>[G[s].hero,...G[s].board];
const allMins=()=>[...G.P.board,...G.E.board];

function summon(s,id,u,idx){const b=G[s].board;if(b.length>=MAXB)return null;const m=mkMin(id,u,s);
 if(s==='E'&&G.eMod){m.atk+=G.eMod.a;m.hp+=G.eMod.h;m.mh+=G.eMod.h}
 if(s==='P'){if(has('r_banner')){m.hp++;m.mh++}if(has('r_feather')&&!G.feather&&CARDS[id].cls!=='T'){G.feather=1;m.shield=true}}
 if(idx==null||idx>b.length)idx=b.length;b.splice(Math.max(0,idx),0,m);G.all[m.uid]=m;fx({t:'sum',uid:m.uid,s});return m}
function dmg(t,n,src){if(!t||n<=0||t.dead)return 0;
 if(t.hero){const a=Math.min(t.armor,n);t.armor-=a;t.hp-=n-a;fx({t:'dmg',uid:t.uid,n,arm:a});if(t.s==='P')G.taken+=n-a;else G.dealt+=n}
 else{if(t.shield){t.shield=false;fx({t:'pop',uid:t.uid});return 0}
  t.hp-=n;fx({t:'dmg',uid:t.uid,n});if(t.s==='E')G.dealt+=n;
  if(src&&src.kw&&src.kw.has('poison'))t.hp=Math.min(t.hp,0)}
 if(src&&src.kw){if(src.kw.has('life'))heal(G[src.s].hero,n);if(src.kw.has('frzAtk')&&t.hp>0)frz(t)}
 if(!t.hero){if(t.hp>0&&t.d.onDmg)t.d.onDmg(t,t.u);for(const o of G[t.s].board)if(o!==t&&o.hp>0&&o.d.onAllyDmg)o.d.onAllyDmg(o,o.u,t)}
 return n}
function heal(t,n){if(!t||n<=0||t.hp<=0)return;const v=Math.min(n,t.mh-t.hp);if(v<=0)return;t.hp+=v;fx({t:'heal',uid:t.uid,n:v})}
function loseHp(n){const h=G.P.hero;h.hp-=n;fx({t:'dmg',uid:h.uid,n,arm:0});G.taken+=n}
function arm(s,n){G[s].hero.armor+=n;fx({t:'arm',uid:G[s].hero.uid,n})}
function buff(m,a,h){m.atk+=a;m.hp+=h;m.mh+=h;fx({t:'buff',uid:m.uid,a,h})}
function kill(m){if(m&&!m.hero){m.hp=0;m.killed=1}}
function frz(t){if(!t)return;t.frz=(G.cur===t.s)?2:1;fx({t:'frz',uid:t.uid})}
function transform(m,id){const b=G[m.s].board,i=b.indexOf(m);if(i<0)return;const n=mkMin(id,false,m.s);n.uid=m.uid;n.sick=m.sick;b[i]=n;G.all[n.uid]=n;fx({t:'poly',uid:m.uid})}
function draw(n){const P=G.P;for(let i=0;i<n;i++){if(!P.draw.length){if(!P.disc.length)return;P.draw=shuffle(P.disc);P.disc=[];fx({t:'shuf'})}
 const c=P.draw.pop();if(P.hand.length>=MAXH){P.disc.push(c);fx({t:'burn',id:c.id})}else{P.hand.push(c);fx({t:'draw',uid:c.uid})}}}

function reap(){for(let k=0;k<30;k++){const dead=[];for(const s of['P','E'])for(const m of G[s].board)if(m.hp<=0)dead.push(m);
 if(!dead.length)break;
 for(const m of dead){const b=G[m.s].board,i=b.indexOf(m);b.splice(i,1);m.dead=1;m.pos=i;fx({t:'die',uid:m.uid});
  if(CARDS[m.id].cls!=='T'&&CARDS[m.id].cls!=='E')G.grave[m.s].push({id:m.id,u:m.u});
  if(m.s==='P'&&m.card)G.P.disc.push(m.card);
  if(m.s==='E'){G.kills++;if(has('r_chalice'))heal(G.P.hero,1)}
  if(m.s==='P'&&has('r_ring')){const ts=chars('E').filter(x=>x.hp>0);if(ts.length)dmg(pick(ts),1,null)}}
 for(const m of dead){if(m.d.dr)m.d.dr(m,m.u);for(const x of m.xdr)if(x==='skel')summon(m.s,'t_skel',false,m.pos);
  for(const o of G[m.s].board)if(o.d.onAllyDie&&o.hp>0)o.d.onAllyDie(o,o.u,m)}}
 checkEnd()}
function checkEnd(){if(G.over)return;const E=G.E;
 if(E.hero.hp<=0){G.over='win';return}
 if(G.P.hero.hp<=0){G.over='lose';return}
 if(E.def.ph2&&!G.ph2&&E.hero.hp<=E.hero.mh*.5){G.ph2=1;E.pat=E.def.ph2.pat;E.loop=E.def.ph2.loop||0;E.step=0;E.esc=0;fx({t:'banner',txt:E.def.ph2.msg,c:'#ff5a5a'});planIntent()}}

function canAtk(m){if(m.hero||m.frz||atkOf(m)<=0)return false;if(m.att>=(m.kw.has('wind')?2:1))return false;
 if(m.sick&&!m.kw.has('charge')&&!m.kw.has('rush'))return false;return validAtk(m).length>0}
function validAtk(m){const o=G[foe(m.s)];const tn=o.board.filter(x=>x.kw.has('taunt'));let ts=tn.length?tn:[...o.board,o.hero];
 if(m.sick&&!m.kw.has('charge'))ts=ts.filter(x=>!x.hero);return ts}
function attack(a,t){a.att++;fx({t:'atk',uid:a.uid,to:t.uid});const da=atkOf(a),dt=t.hero?0:atkOf(t);
 dmg(t,da,a);if(dt>0)dmg(a,dt,t);reap()}

function cardTargets(d,s='P'){const me=G[s],op=G[foe(s)];let ts=[];
 switch(d.tgt){case'any':ts=[me.hero,...me.board,op.hero,...op.board];break;case'enemy':ts=[op.hero,...op.board];break;
  case'em':ts=[...op.board];break;case'fm':ts=[...me.board];break;case'm':ts=[...me.board,...op.board];break}
 return d.f?ts.filter(d.f):ts}
function canPlay(c){const d=CARDS[c.id];if(d.unplay||G.over||G.cur!=='P')return false;if(costOf(c)>G.mana)return false;
 if(d.t==='m')return G.P.board.length<MAXB;if(d.tgt)return cardTargets(d).length>0;return true}
function needTarget(c){const d=CARDS[c.id];return d.tgt&&cardTargets(d).length>0}
function playCard(c,t,idx){const d=CARDS[c.id];G.mana-=costOf(c);const h=G.P.hand;h.splice(h.indexOf(c),1);G.played++;
 if(d.t==='m'){const m=summon('P',c.id,c.u,idx);if(!m)return;m.card=c;if(d.bc)d.bc(m,c.u,t||null)}
 else{fx({t:'cast',id:c.id,u:c.u,to:t?t.uid:null,s:'P'});d.fx(c.u,t||null);G.P.disc.push(c);
  for(const o of [...G.P.board])if(o.d.onSpell&&o.hp>0)o.d.onSpell(o,o.u)}
 reap()}
function hpCost(){return has('r_badge')?1:2}
function canPower(){return G.cur==='P'&&!G.over&&!G.hpUsed&&G.mana>=hpCost()&&(RUN.hero!=='D'||G.P.board.length<MAXB)}
function usePower(t){G.mana-=hpCost();G.hpUsed=true;fx({t:'power',s:'P',to:t?t.uid:null});
 if(RUN.hero==='W')arm('P',2);else if(RUN.hero==='M')dmg(t,1,null);else summon('P','t_skel',false);reap()}

function startFight(eid,kind){const ed=ENEMIES[eid];UID+=1;
 G={fx:[],turn:0,mana:0,maxMana:0,cur:'P',over:null,grave:{P:[],E:[]},kind,eid,kills:0,taken:0,dealt:0,played:0,hpUsed:false,feather:0,
  eMod:{a:(asc(9)&&kind!=='n')?1:0,h:asc(6)?1:0}};
 G.P={id:'P',hero:{uid:'hP',hero:true,s:'P',hp:RUN.hp,mh:RUN.maxHp,armor:0},board:[],draw:shuffle(RUN.deck.map(c=>({id:c.id,u:c.u,uid:'c'+UID++}))),hand:[],disc:[]};
 let hp=ed.hp;if(kind==='n'&&asc(2))hp*=1.1;if(kind==='e'&&asc(1))hp*=1.2;if(kind==='b'&&asc(3))hp*=1.15;if(eid==='noktar'&&asc(10))hp*=1.25;
 if(kind==='n'&&RUN.actFights===0)hp*=.85;hp=Math.round(hp);
 G.E={id:'E',hero:{uid:'hE',hero:true,s:'E',hp,mh:hp,armor:0},board:[],pat:ed.pat,loop:ed.loop||0,step:0,esc:0,def:ed};G.all={hP:G.P.hero,hE:G.E.hero};
 G.startMana=2+(has('r_crystal')?1:0);
 if(has('r_buckler'))arm('P',8);
 if(has('r_dheart'))loseHp(3);
 if(has('r_urn'))summon('P','t_skel',false);
 if(has('r_totem'))summon('P','t_wolf',false);
 if(has('r_mark')&&kind!=='n')dmg(G.E.hero,10,null);
 for(const m of G.P.board)m.sick=false;
 draw(3+(has('r_scroll')?2:0));
 pTurn()}
function pTurn(){G.cur='P';G.turn++;G.maxMana=Math.min(10,G.turn===1?G.startMana:G.maxMana+1);G.mana=G.maxMana+(has('r_vcrown')?1:0);G.hpUsed=false;
 for(const m of G.P.board){m.sick=false;m.att=0}
 if(has('r_amulet'))arm('P',2);
 for(const m of [...G.P.board])if(m.d.sot&&m.hp>0)m.d.sot(m,m.u);
 draw(2+(has('r_tome')?1:0)+(has('r_hourglass')&&G.turn>=4?1:0));
 planIntent();reap()}
function pEnd(){for(const m of [...G.P.board])if(m.d.eot&&m.hp>0)m.d.eot(m,m.u);
 for(const c of G.P.hand){const d=CARDS[c.id];if(d.hand)d.hand()}
 reap();for(const x of chars('P'))if(x.frz)x.frz--}
function planIntent(){const E=G.E,p=E.pat;let i=E.step,esc=0;
 if(i>=p.length){const L=p.length-E.loop;esc=1+Math.floor((i-p.length)/L);i=E.loop+(i-p.length)%L}
 const add=esc*(1+E.def.act)+(asc(8)?2:0);
 G.intent=p[i].map(a=>['d','a','r'].includes(a[0])?[a[0],a[1]+(a[0]==='d'?add:Math.floor(add/2))]:a)}
function doAct(a){const P=G.P,E=G.E;
 switch(a[0]){
  case's':summon('E',a[1],false);break;
  case'd':fx({t:'bolt',from:'hE',to:'hP',c:'#ff5a3a'});dmg(P.hero,a[1],null);break;
  case'a':fx({t:'nova',s:'P'});for(const m of [...P.board])dmg(m,a[1],null);break;
  case'r':{const ts=P.board.filter(x=>x.hp>0);const t=ts.length?pick(ts):P.hero;fx({t:'bolt',from:'hE',to:t.uid,c:'#ff8a3a'});dmg(t,a[1],null);break}
  case'ar':arm('E',a[1]);break;
  case'h':heal(E.hero,a[1]);break;
  case'b':for(const m of E.board)buff(m,a[1],a[2]);break;
  case'f':{const ts=[...P.board].sort((x,y)=>atkOf(y)-atkOf(x)).slice(0,a[1]);for(const t of ts){fx({t:'bolt',from:'hE',to:t.uid,c:'#8ae0ff'});frz(t)}break}
  case'x':{const ts=[...P.board].sort((x,y)=>atkOf(y)+y.hp-atkOf(x)-x.hp);if(ts[0]){fx({t:'bolt',from:'hE',to:ts[0].uid,c:'#b05aff'});kill(ts[0])}break}}}
function aiTarget(m){const ts=validAtk(m);if(!ts.length)return null;const P=G.P,A=atkOf(m);
 const face=ts.find(x=>x.hero),mins=ts.filter(x=>!x.hero);
 if(face){const tot=G.E.board.filter(canAtk).reduce((s,x)=>s+atkOf(x)*((x.kw.has('wind')?2:1)-x.att),0);if(tot>=P.hero.hp+P.hero.armor)return face}
 let best=null,bv=-1e9;
 for(const t of mins){const ta=atkOf(t);const kills=!t.shield&&(A>=t.hp||m.kw.has('poison'));const dies=ta>=m.hp&&!m.shield;let v=0;
  if(kills)v+=ta*2+t.hp+(t.kw.has('taunt')?1:0)+CARDS[t.id].cost*.5+(t.d.eot||t.d.onSpell||t.d.sp||t.d.aura?3:0);else v+=Math.min(A,t.hp)*.4-(t.shield?2:0);
  if(dies)v-=(A*2+m.hp)*.7;if(v>bv){bv=v;best=t}}
 if(!face)return best;
 const aggro=.3+G.E.def.act*.12;
 if(best&&bv>A*2*(1-aggro))return best;return face}
function* eTurn(){G.cur='E';const E=G.E;
 for(const m of E.board){m.sick=false;m.att=0}
 for(const m of [...E.board])if(m.d.sot&&m.hp>0)m.d.sot(m,m.u);reap();
 fx({t:'eturn'});yield;
 for(const a of G.intent){if(G.over)return;doAct(a);reap();yield}
 for(let k=0;k<40&&!G.over;k++){const m=E.board.find(canAtk);if(!m)break;const t=aiTarget(m);if(!t){m.att=9;continue}attack(m,t);yield}
 if(G.over)return;
 for(const m of [...E.board])if(m.d.eot&&m.hp>0)m.d.eot(m,m.u);reap();for(const x of chars('E'))if(x.frz)x.frz--;
 E.step++;if(G.over)return;yield;pTurn()}
function intentText(a){switch(a[0]){case's':{const d=CARDS[a[1]];return['sum',d.n+' '+(d.atk+(G.eMod?G.eMod.a:0))+'/'+(d.hp+(G.eMod?G.eMod.h:0))+' 소환']}
 case'd':return['atk',a[1]+' 피해'];case'a':return['aoe','하수인 전체 '+a[1]+' 피해'];case'r':return['hit','하수인 하나에 '+a[1]+' 피해'];
 case'ar':return['def','방어도 '+a[1]];case'h':return['heal','체력 '+a[1]+' 회복'];case'b':return['buf','하수인 전체 +'+a[1]+'/+'+a[2]];
 case'f':return['frz','하수인 '+a[1]+'기 빙결'];case'x':return['kill','가장 강한 하수인 처치']}}

// ===== 원정(런) =====
function goldGain(n){n=Math.round(n*(has('r_coin')?1.3:1)*(asc(10)?.75:1));RUN.gold+=n;return n}
function cardPool(){return Object.values(CARDS).filter(d=>(d.cls===RUN.hero||d.cls==='N')&&d.id!=='n_scout'&&d.id!=='n_shield')}
function rollCards(n,w){const pool=cardPool(),out=[];let g=0;
 while(out.length<n&&g++<200){let r=Math.random()*100,rr='C';for(const k of['L','E','R','C']){if(r<(w[k]||0)){rr=k;break}r-=w[k]||0}
  const opts=pool.filter(d=>d.r===rr&&!out.includes(d.id));if(!opts.length)continue;
  const cl=opts.filter(d=>d.cls===RUN.hero);out.push(pick(cl.length&&Math.random()<.65?cl:opts).id)}return out}
function gainRelic(id){if(!id||RUN.relics.includes(id))return;RUN.relics.push(id);
 if(id==='r_scale'){RUN.maxHp+=10;RUN.hp+=10}if(id==='r_giant'){RUN.maxHp+=25;RUN.hp+=25;RUN.deck.push({id:'x_wound',u:false},{id:'x_wound',u:false})}}
function relicPool(rs){return Object.keys(RELICS).filter(k=>rs.includes(RELICS[k].r)&&!RUN.relics.includes(k))}
function gainRandomRelic(){const p=relicPool(Math.random()<.7?['C']:['R']);const r=p.length?pick(p):pick(relicPool(['C','R'])||[null]);if(r)gainRelic(r);return r}
function newRun(hero,a){const H=HEROES[hero];let hp=H.hp;if(a>=4)hp=Math.round(hp*.9);
 RUN={v:1,hero,asc:a,hp,maxHp:hp,gold:99,deck:H.deck.map(id=>({id,u:false})),relics:[],act:1,map:null,pos:null,floor:0,actFights:0,removeCost:75,seen:[],stats:{kills:0,fights:0,elites:0,dmg:0,start:Date.now()}};
 if(a>=7)RUN.deck.push({id:'x_wound',u:false});gainRelic(H.relic);RUN.map=genMap()}
function genMap(){const R=11,Cn=7,nodes=[];for(let r=0;r<R;r++)nodes.push([]);
 const edges=new Set();const starts=new Set();
 for(let p=0;p<6;p++){let c=p<2?(p===0?rint(0,2):rint(4,6)):rint(0,Cn-1);starts.add(c);
  for(let r=0;r<R;r++){if(!nodes[r][c])nodes[r][c]={r,c,next:new Set()};if(r===R-1)break;
   let nc,tries=0;do{nc=Math.max(0,Math.min(Cn-1,c+rint(-1,1)));tries++}while(tries<10&&((nc===c-1&&edges.has(r+':'+(c-1)+'>'+c))||(nc===c+1&&edges.has(r+':'+(c+1)+'>'+c))));
   edges.add(r+':'+c+'>'+nc);nodes[r][c].next.add(nc);c=nc}}
 const W={F:45,Q:22,L:14,R:10,S:9};
 for(let r=0;r<R;r++)for(const n of nodes[r]){if(!n)continue;n.next=[...n.next];
  if(r===0)n.t='F';else if(r===5)n.t='T';else if(r===R-1)n.t='R';
  else{let t,g=0;do{let x=Math.random()*100;t='F';for(const k in W){if(x<W[k]){t=k;break}x-=W[k]}g++;
    if(t==='L'&&r<3)t='F';if(t==='R'&&(r<4||r===R-2))t='F';if(t==='S'&&r<2)t='Q';
    const par=r>0?nodes[r-1].filter(p=>p&&p.next.includes(n.c)):[];if(['L','R','S'].includes(t)&&par.some(p=>p.t===t))t=null}while(!t&&g<10);n.t=t||'F'}}
 return{R,Cn,nodes:nodes.map(row=>row.map(n=>n?{r:n.r,c:n.c,t:n.t,next:n.next}:null))}}
function availNodes(){const m=RUN.map;if(!RUN.pos)return m.nodes[0].filter(Boolean);if(RUN.pos.r>=m.R-1)return[{boss:1}];
 const n=m.nodes[RUN.pos.r][RUN.pos.c];return n.next.map(c=>m.nodes[RUN.pos.r+1][c])}
function pickEnemy(kind){const pool=Object.keys(ENEMIES).filter(k=>ENEMIES[k].act===RUN.act&&ENEMIES[k].k===kind);
 let opts=pool.filter(k=>!RUN.seen.slice(-3).includes(k));if(!opts.length)opts=pool;const e=pick(opts);RUN.seen.push(e);return e}
