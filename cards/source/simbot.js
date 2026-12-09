function botTarget(c){const d=CARDS[c.id];const ts=cardTargets(d);if(!ts.length)return null;
 const en=ts.filter(t=>t.s==='E'),fr=ts.filter(t=>t.s==='P');
 if(d.tgt==='fm'){if(['d_ritual','d_explode'].includes(c.id))return fr.sort((a,b)=>(atkOf(a)+a.hp)-(atkOf(b)+b.hp))[0];return fr.sort((a,b)=>atkOf(b)-atkOf(a))[0]}
 if(c.id==='w_provoke')return fr.length?fr.sort((a,b)=>b.hp-a.hp)[0]:en[0];
 const em=en.filter(t=>!t.hero).sort((a,b)=>atkOf(b)-atkOf(a));
 if(c.id==='m_lance'){const f=en.find(t=>t.frz);if(f)return f}
 const m=/피해 \{?(\d+)/.exec(d.tx||'');const dv=m?+m[1]+spPow('P'):0;
 if(dv){const k=em.filter(t=>t.hp<=dv&&!t.shield);if(k.length)return k[0];if(em.length&&atkOf(em[0])>=4)return em[0];return en.find(t=>t.hero)||em[0]}
 if(em.length)return em[0];
 return en.find(t=>t.hero)||em[0]||ts[0]}
function botTurn(){let g=0;
 while(g++<20&&!G.over){const ps=G.P.hand.filter(canPlay).sort((a,b)=>costOf(b)-costOf(a));if(!ps.length)break;const c=ps[0];
  playCard(c,needTarget(c)?botTarget(c):null);G.fx.length=0}
 if(!G.over&&canPower()){const t=RUN.hero==='M'?(G.E.board[0]||G.E.hero):null;usePower(t)}
 for(let k=0;k<20&&!G.over;k++){const m=G.P.board.find(canAtk);if(!m)break;const ts=validAtk(m);
  let t=ts.find(x=>x.hero);const mins=ts.filter(x=>!x.hero);
  const good=mins.filter(x=>atkOf(m)>=x.hp&&atkOf(x)<m.hp&&!x.shield).sort((a,b)=>atkOf(b)-atkOf(a))[0];
  if(!t)t=good||mins.sort((a,b)=>a.hp-b.hp)[0];else if(good&&atkOf(good)>=3)t=good;attack(m,t);G.fx.length=0}
 G.fx.length=0}
function simFight(eid,kind){startFight(eid,kind);let turns=0;
 while(!G.over&&turns<60){botTurn();if(G.over)break;pEnd();for(const _ of eTurn()){if(G.over)break}G.fx.length=0;turns++}
 return{win:G.over==='win',turns,hp:G.P.hero.hp}}
function simRuns(hero,N,a){const out={act1:0,act2:0,act3:0,win:0,turns:0,fights:0,lost:{}};
 for(let i=0;i<N;i++){newRun(hero,a);let alive=true;
  for(let act=1;act<=3&&alive;act++){RUN.act=act;RUN.actFights=0;
   const seq=['n','n','n','e','n','n','e','n','b'];
   for(const k of seq){const eid=pickEnemy(k);const r=simFight(eid,k);out.turns+=r.turns;out.fights++;
    if(!r.win){alive=false;out.lost[eid]=(out.lost[eid]||0)+1;break}
    RUN.hp=Math.max(1,G.P.hero.hp);RUN.actFights++;if(has('r_blood'))RUN.hp=Math.min(RUN.maxHp,RUN.hp+6);
    const w=k==='b'?{R:50,E:40,L:10}:k==='e'?{C:40,R:45,E:13,L:2}:{C:65,R:30,E:5};const ch=rollCards(3,w);
    RUN.deck.push({id:ch.sort((x,y)=>'CREL'.indexOf(CARDS[y].r)-'CREL'.indexOf(CARDS[x].r))[0],u:false});
    if(k==='e')gainRandomRelic();
    // 휴식 2번 정도
    if(k==='e'||Math.random()<.2){if(RUN.hp<RUN.maxHp*.6)RUN.hp=Math.min(RUN.maxHp,RUN.hp+Math.round(RUN.maxHp*.3));else{const c=RUN.deck.find(x=>canUp(x));if(c)c.u=true}}}
   if(alive){out['act'+act]++;RUN.hp=Math.min(RUN.maxHp,RUN.hp+Math.round((RUN.maxHp-RUN.hp)*.75))}}
  if(alive)out.win++}
 out.avgTurns=(out.turns/out.fights).toFixed(1);delete out.turns;return out}
