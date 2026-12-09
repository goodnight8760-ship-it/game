// ===== 카드 데이터 =====
const CARDS={};
const CLS={N:{n:'공용',c:'#7a6a55'},W:{n:'전사',c:'#a8322b'},M:{n:'마법사',c:'#2f5fc4'},D:{n:'강령술사',c:'#5b3a8c'},T:{n:'토큰',c:'#555'},X:{n:'저주',c:'#3a2a2a'},E:{n:'적',c:'#444'}};
const RAR={C:{n:'일반',c:'#d8d8d8'},R:{n:'희귀',c:'#3d8bff'},E:{n:'영웅',c:'#b05cff'},L:{n:'전설',c:'#ffae1a'}};
const KW={taunt:['도발','적은 도발 하수인을 먼저 공격해야 합니다.'],charge:['돌진','소환된 턴에 바로 공격할 수 있습니다.'],rush:['속공','소환된 턴에 하수인을 공격할 수 있습니다.'],shield:['천상의 보호막','처음 받는 피해를 한 번 막습니다.'],poison:['독성','이 하수인에게 피해를 입은 하수인은 죽습니다.'],life:['생명력 흡수','이 하수인이 준 피해만큼 내 영웅이 회복합니다.'],wind:['질풍','한 턴에 두 번 공격할 수 있습니다.'],frzAtk:['빙결 공격','이 하수인에게 피해를 입은 대상은 빙결됩니다.']};
const KWX={'전투의 함성':'손에서 낼 때 발동합니다.','죽음의 메아리':'하수인이 죽을 때 발동합니다.','빙결':'빙결된 캐릭터는 다음 공격 기회를 잃습니다.','주문 공격력':'내 주문의 피해량이 증가합니다.','방어도':'체력보다 먼저 피해를 흡수합니다. 전투가 끝나면 사라집니다.'};
function C(id,n,cost,cls,r,art,col,o){CARDS[id]=Object.assign({id,n,cost,cls,r,art,col,t:o.atk!=null?'m':'s'},o)}
// 공용
C('n_shield','방패 수습병',1,'N','C','shield','#8a7a5a',{atk:0,hp:4,kw:['taunt'],tx:'<b>도발</b>'});
C('n_scout','늪지 정찰병',1,'N','C','fish','#2f8a6a',{atk:2,hp:1,tx:''});
C('n_archer','숲의 궁수',2,'N','C','bow','#4a7a3a',{atk:2,hp:1,tgt:'any',tx:'<b>전투의 함성:</b> 피해 {1|2}',bc:(m,u,t)=>t&&dmg(t,V(u,1,2),null)});
C('n_merc','오크 용병',2,'N','C','orc','#6a7a3a',{atk:3,hp:2,tx:''});
C('n_bomber','고블린 폭탄병',2,'N','C','bomb','#a04a2a',{atk:2,hp:1,tx:'<b>죽음의 메아리:</b> 적 영웅에게 피해 {2|3}',dr:(m,u)=>dmg(G[foe(m.s)].hero,V(u,2,3),null)});
C('n_spider','독송곳니 거미',2,'N','C','spider','#5a7a2a',{atk:1,hp:3,kw:['poison'],tx:'<b>독성</b>'});
C('n_bat','핏빛 박쥐',2,'N','C','bat','#9a2a3a',{atk:2,hp:2,kw:['life'],tx:'<b>생명력 흡수</b>'});
C('n_tinker','고블린 땜장이',2,'N','C','goblin','#b8962a',{atk:2,hp:1,tx:'<b>죽음의 메아리:</b> 카드를 1장 뽑습니다.',dr:(m,u)=>m.s==='P'&&draw(1)});
C('n_dawn','새벽빛 수호자',3,'N','R','priest','#e0b84a',{atk:2,hp:3,kw:['shield'],tx:'<b>천상의 보호막</b>'});
C('n_wolfrider','늑대 기수',3,'N','C','wolf','#7a6a5a',{atk:3,hp:1,kw:['charge'],tx:'<b>돌진</b>'});
C('n_pilgrim','순례 사제',3,'N','C','priest','#c9c2b0',{atk:2,hp:3,tx:'<b>전투의 함성:</b> 내 영웅의 체력을 {4|6} 회복합니다.',bc:(m,u)=>heal(G[m.s].hero,V(u,4,6))});
C('n_drummer','전쟁 북잡이',3,'N','R','banner','#a8322b',{atk:2,hp:3,aura:1,tx:'다른 아군 하수인의 공격력 +1'});
C('n_scholar','노움 학자',3,'N','C','book','#3a7aa8',{atk:2,hp:3,tx:'<b>전투의 함성:</b> 카드를 1장 뽑습니다.',bc:(m,u)=>m.s==='P'&&draw(1)});
C('n_wolf','피에 굶주린 늑대',3,'N','C','wolf','#8a2a2a',{atk:3,hp:2,kw:['rush'],tx:'<b>속공</b>'});
C('n_ogre','언덕 오우거',4,'N','C','ogre','#a08050',{atk:4,hp:5,tx:''});
C('n_rifle','철갑 소총수',4,'N','C','bow','#6a6a7a',{atk:3,hp:3,tgt:'any',tx:'<b>전투의 함성:</b> 피해 {2|3}',bc:(m,u,t)=>t&&dmg(t,V(u,2,3),null)});
C('n_stormbat','폭풍날개 박쥐',4,'N','R','bat','#3a6aa8',{atk:2,hp:5,kw:['wind'],tx:'<b>질풍</b>'});
C('n_fireel','불꽃 정령',5,'N','C','fire','#d8602a',{atk:4,hp:4,tgt:'any',tx:'<b>전투의 함성:</b> 피해 {3|4}',bc:(m,u,t)=>t&&dmg(t,V(u,3,4),null)});
C('n_guard','왕성 근위병',5,'N','C','knight','#7a8aa8',{atk:4,hp:6,kw:['taunt'],tx:'<b>도발</b>'});
C('n_hunter','괴수 사냥꾼',5,'N','R','axe','#7a5a3a',{atk:4,hp:3,up:{c:-1},tgt:'em',f:t=>atkOf(t)>=4,tx:'<b>전투의 함성:</b> 공격력이 4 이상인 적 하수인 하나를 처치합니다.',bc:(m,u,t)=>t&&kill(t)});
C('n_abom','역병 덩어리',5,'N','E','golem','#6a8a3a',{atk:4,hp:4,kw:['taunt'],tx:'<b>도발</b>. <b>죽음의 메아리:</b> 모든 하수인에게 피해 2',dr:(m,u)=>{for(const x of allMins())dmg(x,2,null)}});
C('n_knight','은빛 기사단장',6,'N','R','knight','#d8d8e8',{atk:4,hp:5,kw:['taunt','shield'],tx:'<b>도발</b>, <b>천상의 보호막</b>'});
C('n_ancient','고대 수호목',6,'N','E','tree','#3a7a3a',{atk:4,hp:7,kw:['taunt'],tx:'<b>도발</b>. 내 턴 종료 시 내 영웅의 체력을 {2|3} 회복합니다.',eot:(m,u)=>heal(G[m.s].hero,V(u,2,3))});
C('n_golem','산맥 골렘',7,'N','C','golem','#8a8070',{atk:7,hp:7,kw:['taunt'],tx:'<b>도발</b>'});
C('n_fenrik','늑대 군주 펜릭',7,'N','L','wolf','#c8d0e0',{atk:6,hp:6,tx:'<b>전투의 함성:</b> 3/2 <b>속공</b> 늑대를 2마리 소환합니다.',bc:(m,u)=>{summon(m.s,'t_wolf',u,G[m.s].board.indexOf(m)+1);summon(m.s,'t_wolf',u,G[m.s].board.indexOf(m))}});
C('n_dragon','황혼의 용 아스카르',9,'N','L','dragon','#7a3ab8',{atk:8,hp:8,tx:'<b>전투의 함성:</b> 다른 모든 하수인에게 피해 {3|4}',bc:(m,u)=>{for(const x of allMins())if(x!==m)dmg(x,V(u,3,4),null)}});
// 전사
C('w_strike','강타',1,'W','C','sword','#a8322b',{tgt:'any',tx:'피해 {2|3}',fx:(u,t)=>dmg(t,spd(V(u,2,3)),null)});
C('w_defend','방어 태세',1,'W','C','shield','#a8322b',{tx:'<b>방어도</b> {5|8}을 얻습니다.',fx:u=>arm('P',V(u,5,8))});
C('w_whirl','휘몰아치기',1,'W','C','axe','#a8322b',{up:{c:-1},tx:'모든 하수인에게 피해 1',fx:u=>{const n=spd(1);for(const x of allMins())dmg(x,n,null)}});
C('w_provoke','자극',1,'W','C','sword','#c0502b',{tgt:'m',tx:'하수인에게 피해 1, 공격력 +{2|3}',fx:(u,t)=>{dmg(t,spd(1),null);if(t.hp>0)buff(t,V(u,2,3),0)}});
C('w_will','결사의 의지',0,'W','C','drop','#8a1a1a',{tx:'체력을 {3|2} 잃고 카드를 2장 뽑습니다.',fx:u=>{loseHp(V(u,3,2));draw(2)}});
C('w_iron','강철 피부',2,'W','C','shield','#8a8a9a',{tx:'<b>방어도</b> {4|6}을 얻고 카드를 1장 뽑습니다.',fx:u=>{arm('P',V(u,4,6));draw(1)}});
C('w_berserk','분노한 광전사',3,'W','C','orc','#a8322b',{atk:2,hp:4,tx:'피해를 받을 때마다 공격력 +{1|2}',onDmg:(m,u)=>buff(m,V(u,1,2),0)});
C('w_bulwark','철벽 수호자',3,'W','C','knight','#8a6a4a',{atk:2,hp:5,kw:['taunt'],tx:'<b>도발</b>'});
C('w_armorer','갑옷 장인',2,'W','R','hammer','#8a7a6a',{atk:1,hp:4,tx:'아군 하수인이 피해를 받을 때마다 <b>방어도</b> +{1|2}',onAllyDmg:(m,u)=>arm(m.s,V(u,1,2))});
C('w_charger','돌격 대장',4,'W','C','axe','#a8322b',{atk:4,hp:3,kw:['charge'],tx:'<b>돌진</b>'});
C('w_execute','처형',2,'W','R','axe','#6a1a1a',{up:{c:-1},tgt:'em',f:t=>t.hp<t.mh,tx:'피해를 입은 적 하수인 하나를 처치합니다.',fx:(u,t)=>kill(t)});
C('w_slam','방패 강타',1,'W','R','shield','#a8322b',{tgt:'em',tx:'{|방어도 3을 얻고, }내 방어도만큼 하수인에게 피해를 줍니다.',fx:(u,t)=>{if(u)arm('P',3);dmg(t,spd(G.P.hero.armor),null)}});
C('w_rally','전투의 함성',3,'W','R','banner','#a8322b',{tx:'모든 아군 하수인에게 +1/+{1|2}',fx:u=>{for(const x of G.P.board)buff(x,1,V(u,1,2))}});
C('w_frenzy','피의 광란',2,'W','E','drop','#c01a1a',{tgt:'fm',tx:'아군 하수인에게 공격력 +{3|4}와 <b>질풍</b>을 부여합니다.',fx:(u,t)=>{buff(t,V(u,3,4),0);t.kw.add('wind')}});
C('w_quake','대지 분쇄',4,'W','R','hammer','#7a5a3a',{tx:'모든 적 하수인에게 피해 {2|3}',fx:u=>{const n=spd(V(u,2,3));for(const x of [...G.E.board])dmg(x,n,null)}});
C('w_warlord','산악 전쟁군주',5,'W','R','knight','#a8322b',{atk:5,hp:5,tx:'<b>전투의 함성:</b> <b>방어도</b> 5를 얻습니다.',bc:m=>arm(m.s,5)});
C('w_brutus','검투사 대장 브루',6,'W','E','orc','#c8602b',{atk:5,hp:6,kw:['wind'],tx:'<b>질풍</b>'});
C('w_kardum','전쟁의 화신 카르둠',8,'W','L','orc','#e0a030',{atk:7,hp:8,up:{c:-1},kw:['taunt'],tx:'<b>도발</b>. <b>전투의 함성:</b> <b>방어도</b> 10을 얻고 다른 아군 하수인에게 +2/+2',bc:m=>{arm(m.s,10);for(const x of G[m.s].board)if(x!==m)buff(x,2,2)}});
// 마법사
C('m_missile','마력 화살',1,'M','C','arcane','#2f5fc4',{tx:'무작위 적에게 피해 1을 {3|4}번 줍니다.',fx:u=>{const n=V(u,3,4)+spPow('P');for(let i=0;i<n;i++){const ts=chars('E').filter(x=>x.hp>0);if(!ts.length)break;dmg(pick(ts),1,null)}}});
C('m_frost','서리 화살',2,'M','C','ice','#4a9ad8',{tgt:'enemy',tx:'피해 {3|4}, 대상을 <b>빙결</b>시킵니다.',fx:(u,t)=>{dmg(t,spd(V(u,3,4)),null);frz(t)}});
C('m_barrier','냉기 보호막',1,'M','C','ice','#7ac8e8',{tx:'<b>방어도</b> {5|8}을 얻습니다.',fx:u=>arm('P',V(u,5,8))});
C('m_lance','얼음창',1,'M','C','ice','#9ae0ff',{tgt:'enemy',tx:'대상을 <b>빙결</b>시킵니다. 이미 빙결된 대상이면 피해 {4|6}',fx:(u,t)=>{if(t.frz)dmg(t,spd(V(u,4,6)),null);else frz(t)}});
C('m_appr','견습 마법사',2,'M','C','mage','#2f5fc4',{atk:2,hp:2,sp:1,tx:'<b>주문 공격력 +1</b>'});
C('m_wyrm','마나 비룡',1,'M','C','dragon','#3a7ad8',{atk:1,hp:3,tx:'내가 주문을 시전할 때마다 공격력 +{1|2}',onSpell:(m,u)=>buff(m,V(u,1,2),0)});
C('m_mirror','환영 분신',1,'M','C','mirror','#8ab0e8',{tx:'0/{2|3} <b>도발</b> 분신을 2마리 소환합니다.',fx:u=>{summon('P','t_mirror',u);summon('P','t_mirror',u)}});
C('m_ring','불꽃 고리',2,'M','C','fire','#e0602a',{tx:'모든 적 하수인에게 피해 {1|2}',fx:u=>{const n=spd(V(u,1,2));for(const x of [...G.E.board])dmg(x,n,null)}});
C('m_intel','지혜의 섬광',3,'M','C','book','#2f5fc4',{up:{c:-1},tx:'카드를 2장 뽑습니다.',fx:u=>draw(2)});
C('m_fireball','화염구',4,'M','R','fire','#e04a1a',{tgt:'any',tx:'피해 {6|8}',fx:(u,t)=>dmg(t,spd(V(u,6,8)),null)});
C('m_poly','변이',4,'M','R','sheep','#c8a8e8',{up:{c:-1},tgt:'em',tx:'적 하수인 하나를 1/1 양으로 변신시킵니다.',fx:(u,t)=>transform(t,'t_sheep')});
C('m_water','물의 정령',4,'M','R','elem','#3a8ad8',{atk:3,hp:6,kw:['frzAtk'],tx:'<b>빙결 공격</b>'});
C('m_blizz','눈보라',5,'M','R','storm','#8ad0f0',{tx:'모든 적 하수인에게 피해 {2|3}, <b>빙결</b>시킵니다.',fx:u=>{const n=spd(V(u,2,3));for(const x of [...G.E.board]){dmg(x,n,null);frz(x)}}});
C('m_sage','시간의 현자',4,'M','E','mage','#8a5ad8',{atk:3,hp:5,sp:2,tx:'<b>주문 공격력 +2</b>'});
C('m_meteor','유성우',6,'M','R','meteor','#e0502a',{tx:'모든 적 하수인에게 피해 {4|5}',fx:u=>{const n=spd(V(u,4,5));for(const x of [...G.E.board])dmg(x,n,null)}});
C('m_flord','화염 군주',6,'M','E','fire','#ff3a1a',{atk:5,hp:6,tx:'내가 주문을 시전할 때마다 무작위 적에게 피해 {2|3}',onSpell:(m,u)=>{const ts=chars(foe(m.s)).filter(x=>x.hp>0);if(ts.length)dmg(pick(ts),V(u,2,3),null)}});
C('m_elora','대마법사 엘로라',7,'M','L','mage','#e0c040',{atk:5,hp:7,up:{c:-1},tx:'내 턴 종료 시 무작위 적에게 피해 2를 3번 줍니다.',eot:(m,u)=>{for(let i=0;i<3;i++){const ts=chars(foe(m.s)).filter(x=>x.hp>0);if(ts.length)dmg(pick(ts),2,null)}}});
// 강령술사
C('d_raise','뼈의 부름',1,'D','C','skull','#5b3a8c',{tx:'{1/1|2/1} 해골을 2마리 소환합니다.',fx:u=>{summon('P','t_skel',u);summon('P','t_skel',u)}});
C('d_drain','영혼 흡수',2,'D','C','ghost','#7a4ab8',{tgt:'any',tx:'피해 {3|4}, 내 영웅의 체력을 {3|4} 회복합니다.',fx:(u,t)=>{dmg(t,spd(V(u,3,4)),null);heal(G.P.hero,V(u,3,4))}});
C('d_rat','역병 쥐',1,'D','C','rat','#6a8a3a',{atk:1,hp:1,tx:'<b>죽음의 메아리:</b> 무작위 적에게 피해 {1|2}',dr:(m,u)=>{const ts=chars(foe(m.s)).filter(x=>x.hp>0);if(ts.length)dmg(pick(ts),V(u,1,2),null)}});
C('d_ghoul','굶주린 구울',2,'D','C','skull','#4a7a4a',{atk:2,hp:2,tx:'<b>죽음의 메아리:</b> {1/1|2/1} 해골을 소환합니다.',dr:(m,u)=>summon(m.s,'t_skel',u,m.pos)});
C('d_ritual','암흑 의식',0,'D','C','book','#3a1a5a',{tgt:'fm',tx:'아군 하수인 하나를 처치하고 카드를 {2|3}장 뽑습니다.',fx:(u,t)=>{kill(t);draw(V(u,2,3))}});
C('d_bless','망자의 축복',1,'D','C','drop','#6a2a8a',{tgt:'fm',tx:'아군 하수인에게 +{2|3}/+{2|3}과 "<b>죽음의 메아리:</b> 1/1 해골 소환"을 부여합니다.',fx:(u,t)=>{buff(t,V(u,2,3),V(u,2,3));t.xdr.push('skel')}});
C('d_banshee','울부짖는 망령',3,'D','C','ghost','#9a8ad8',{atk:3,hp:2,tx:'<b>죽음의 메아리:</b> 적 영웅에게 피해 {3|4}',dr:(m,u)=>dmg(G[foe(m.s)].hero,V(u,3,4),null)});
C('d_explode','시체 폭발',2,'D','R','skull','#8a3a3a',{tgt:'fm',tx:'아군 하수인 하나를 처치하고 모든 적 하수인에게 피해 {3|4}',fx:(u,t)=>{kill(t);reap();const n=spd(V(u,3,4));for(const x of [...G.E.board])dmg(x,n,null)}});
C('d_collector','시체 수집가',3,'D','R','skull','#5a5a3a',{atk:2,hp:4,tx:'다른 아군 하수인이 죽을 때마다 +{1|2}/+1',onAllyDie:(m,u)=>buff(m,V(u,1,2),1)});
C('d_golem','뼈 골렘',4,'D','R','golem','#d8ccb0',{atk:3,hp:5,kw:['taunt'],tx:'<b>도발</b>. <b>죽음의 메아리:</b> {1/1|2/1} 해골을 2마리 소환합니다.',dr:(m,u)=>{summon(m.s,'t_skel',u,m.pos);summon(m.s,'t_skel',u,m.pos)}});
C('d_vamp','흡혈귀 귀족',4,'D','R','vampire','#8a1a3a',{atk:4,hp:4,kw:['life'],tx:'<b>생명력 흡수</b>'});
C('d_touch','죽음의 손길',4,'D','R','skull','#2a1a3a',{up:{c:-1},tgt:'em',tx:'적 하수인 하나를 처치합니다.',fx:(u,t)=>kill(t)});
C('d_harvest','영혼 수확',2,'D','C','ghost','#5b3a8c',{tx:'무작위 적 하수인에게 피해 {4|5}, 1/1 해골을 소환합니다.',fx:u=>{const ts=G.E.board.filter(x=>x.hp>0);if(ts.length)dmg(pick(ts),spd(V(u,4,5)),null);summon('P','t_skel',false)}});
C('d_plague','역병 구름',4,'D','E','storm','#6a8a2a',{tx:'모든 적 캐릭터에게 피해 {2|3}',fx:u=>{const n=spd(V(u,2,3));for(const x of chars('E'))dmg(x,n,null)}});
C('d_legion','망자의 군단',5,'D','E','skull','#4a2a6a',{tx:'2/2 해골 전사를 {3|4}마리 소환합니다.',fx:u=>{for(let i=0;i<V(u,3,4);i++)summon('P','t_skel2',false)}});
C('d_bardon','뼈의 군주 바르돈',7,'D','L','crown','#c8b8e0',{atk:5,hp:6,tx:'<b>전투의 함성:</b> 이번 전투에서 죽은 아군 하수인 {3|4}기를 되살립니다.',bc:(m,u)=>{const g=G.grave[m.s].slice(-V(u,3,4));for(const x of g)summon(m.s,x.id,x.u)}});
// 토큰/저주
C('t_skel','해골',1,'T','C','skull','#d8d0c0',{atk:1,hp:1,up:{a:1,h:0},tx:''});
C('t_skel2','해골 전사',2,'T','C','skull','#b8b0a0',{atk:2,hp:2,tx:''});
C('t_mirror','분신',0,'T','C','mirror','#8ab0e8',{atk:0,hp:2,up:{a:0,h:1},kw:['taunt'],tx:'<b>도발</b>'});
C('t_sheep','양',1,'T','C','sheep','#e8e8e8',{atk:1,hp:1,tx:''});
C('t_wolf','늑대',3,'T','C','wolf','#8a7a6a',{atk:3,hp:2,up:{a:0,h:1},kw:['rush'],tx:'<b>속공</b>'});
C('x_wound','부상',0,'X','C','drop','#4a1a1a',{unplay:1,tx:'사용할 수 없습니다.'});
C('x_dread','공포',0,'X','C','eye','#2a1a3a',{unplay:1,tx:'사용할 수 없습니다. 손에 있으면 내 턴 종료 시 체력을 2 잃습니다.',hand:()=>loseHp(2)});
// 적 하수인
function EM(id,n,art,col,a,h,o={}){C(id,n,0,'E','C',art,col,Object.assign({atk:a,hp:h,tx:o.tx||''},o))}
EM('e_gob','고블린 졸개','goblin','#5a8a3a',2,1);
EM('e_gobarch','고블린 투척병','goblin','#8a6a2a',1,2,{tx:'턴 종료 시 적 영웅에게 피해 1',eot:m=>dmg(G[foe(m.s)].hero,1,null)});
EM('e_wolf','굶주린 늑대','wolf','#6a6a6a',2,2,{kw:['rush'],tx:'<b>속공</b>'});
EM('e_alpha','우두머리 늑대','wolf','#3a3a3a',3,3,{aura:1,tx:'다른 아군 하수인의 공격력 +1'});
EM('e_fish','늪 아귀','fish','#2f8a7a',1,2);
EM('e_fishwar','아귀 전사','fish','#1f6a5a',2,3,{kw:['taunt'],tx:'<b>도발</b>'});
EM('e_bandit','산적','axe','#7a5a3a',3,2);
EM('e_xbow','석궁병','bow','#6a5a4a',2,3,{tx:'턴 종료 시 적 영웅에게 피해 1',eot:m=>dmg(G[foe(m.s)].hero,1,null)});
EM('e_spling','새끼 거미','spider','#3a3a2a',1,1,{kw:['poison'],tx:'<b>독성</b>'});
EM('e_egg','거미 알주머니','spider','#c8c0a0',0,3,{tx:'<b>죽음의 메아리:</b> 새끼 거미 2마리 소환',dr:m=>{summon(m.s,'e_spling',0,m.pos);summon(m.s,'e_spling',0,m.pos)}});
EM('e_orc','오크 전사','orc','#5a7a2a',3,3);
EM('e_grunt','오크 광전사','orc','#8a3a2a',4,3,{kw:['charge'],tx:'<b>돌진</b>'});
EM('e_treant','뒤틀린 수목정령','tree','#4a3a5a',3,5,{kw:['taunt'],tx:'<b>도발</b>'});
EM('e_knight','타락한 종자','knight','#3a3a4a',2,4,{kw:['shield'],tx:'<b>천상의 보호막</b>'});
EM('e_skel','해골 전사','skull','#d8d0c0',3,2);
EM('e_skarch','해골 궁수','bow','#c8c0b0',2,3,{tx:'턴 종료 시 적 영웅에게 피해 2',eot:m=>dmg(G[foe(m.s)].hero,2,null)});
EM('e_ghoul','구울','skull','#5a7a4a',3,3,{tx:'<b>죽음의 메아리:</b> 해골 전사 소환',dr:m=>summon(m.s,'e_skel',0,m.pos)});
EM('e_abom','살덩이 골렘','golem','#a07a7a',4,7,{kw:['taunt'],tx:'<b>도발</b>'});
EM('e_banshee','밴시','ghost','#b0a0e0',3,3,{kw:['life'],tx:'<b>생명력 흡수</b>'});
EM('e_cult','역병 숭배자','priest','#5a7a2a',2,4,{tx:'턴 종료 시 적 하수인 모두에게 피해 1',eot:m=>{for(const x of [...G[foe(m.s)].board])dmg(x,1,null)}});
EM('e_horse','죽음의 군마','wolf','#1a1a2a',5,4,{kw:['charge'],tx:'<b>돌진</b>'});
EM('e_whelp','새끼 용','dragon','#c8702a',3,3);
EM('e_drake','비룡','dragon','#3a8a3a',5,4,{kw:['rush'],tx:'<b>속공</b>'});
EM('e_dguard','용족 수호자','knight','#a87a2a',4,7,{kw:['taunt'],tx:'<b>도발</b>'});
EM('e_imp','불꽃 임프','imp','#e05a1a',3,2,{tx:'<b>죽음의 메아리:</b> 적 영웅에게 피해 2',dr:m=>dmg(G[foe(m.s)].hero,2,null)});
EM('e_obsid','흑요석 파수꾼','golem','#2a2a3a',6,8,{kw:['taunt'],tx:'<b>도발</b>'});
EM('e_tentacle','공허 촉수','eye','#5a2a8a',2,2,{tx:'턴 종료 시 +1/+1',eot:m=>buff(m,1,1)});
EM('e_vwatch','공허 감시자','eye','#3a1a5a',5,6,{kw:['taunt'],tx:'<b>도발</b>'});

// ===== 영웅 =====
const HEROES={
 W:{n:'브란 아이언하트',cls:'전사',art:'knight',col:'#a8322b',hp:72,relic:'r_blood',pw:{n:'방패 올리기',tx:'방어도 2를 얻습니다.'},desc:'튼튼한 방어도와 도발, 피해를 받을수록 강해지는 하수인으로 버티며 싸웁니다.',
  deck:['w_strike','w_strike','w_defend','w_defend','n_shield','n_scout','n_scout','n_archer','w_whirl','w_berserk','w_charger','w_iron']},
 M:{n:'세레나 스타폴',cls:'마법사',art:'mage',col:'#2f5fc4',hp:66,relic:'r_orb',pw:{n:'화염 작렬',tx:'피해 1을 줍니다.',tgt:'any'},desc:'강력한 주문과 빙결로 전장을 통제합니다. 체력이 낮아 운영이 중요합니다.',
  deck:['m_missile','m_missile','m_frost','m_frost','m_barrier','m_appr','m_appr','m_wyrm','n_scout','m_mirror','m_fireball','m_ring']},
 D:{n:'모르벤',cls:'강령술사',art:'skull',col:'#5b3a8c',hp:66,relic:'r_urn',pw:{n:'망자 소환',tx:'1/1 해골을 소환합니다.'},desc:'해골과 죽음의 메아리로 끊임없이 군대를 일으키고, 아군의 희생을 힘으로 바꿉니다.',
  deck:['d_raise','d_raise','d_drain','d_drain','d_ghoul','d_ghoul','d_rat','d_rat','n_scout','n_shield','d_ritual','d_banshee']}
};

// ===== 유물 =====
const RELICS={
 r_blood:{n:'끓는 피',art:'drop',col:'#c01a1a',r:'S',tx:'전투에서 승리하면 체력을 6 회복합니다.'},
 r_orb:{n:'별빛 구슬',art:'arcane',col:'#3a6ad8',r:'S',tx:'주문 공격력 +1'},
 r_urn:{n:'영혼 항아리',art:'skull',col:'#5b3a8c',r:'S',tx:'전투 시작 시 1/1 해골을 소환합니다.'},
 r_crystal:{n:'마나 수정',art:'ice',col:'#3a8ad8',r:'C',tx:'전투의 첫 턴에 마나 +1'},
 r_buckler:{n:'낡은 버클러',art:'shield',col:'#8a6a3a',r:'C',tx:'전투 시작 시 방어도 8을 얻습니다.'},
 r_banner:{n:'전쟁 깃발',art:'banner',col:'#a8322b',r:'C',tx:'내 하수인이 소환될 때 체력 +1'},
 r_chalice:{n:'피의 성배',art:'potion',col:'#8a1a2a',r:'C',tx:'적 하수인이 죽을 때마다 체력을 1 회복합니다.'},
 r_scale:{n:'용의 비늘',art:'dragon',col:'#2a8a5a',r:'C',tx:'획득 시 최대 체력 +10'},
 r_ring:{n:'망자의 반지',art:'skull',col:'#6a5a8a',r:'C',tx:'내 하수인이 죽을 때마다 무작위 적에게 피해 1'},
 r_coin:{n:'행운의 금화',art:'crown',col:'#e0b030',r:'C',tx:'골드 획득량 +30%'},
 r_feather:{n:'천상의 깃털',art:'priest',col:'#f0e0a0',r:'C',tx:'매 전투에서 처음 내는 하수인이 천상의 보호막을 얻습니다.'},
 r_amulet:{n:'수호 부적',art:'shield',col:'#4a8ab8',r:'C',tx:'내 턴 시작 시 방어도 2를 얻습니다.'},
 r_scroll:{n:'지혜의 두루마리',art:'book',col:'#c8a860',r:'R',tx:'전투 시작 시 카드를 2장 더 뽑습니다.'},
 r_ember:{n:'불꽃 정수',art:'fire',col:'#e0602a',r:'R',tx:'주문 공격력 +1'},
 r_badge:{n:'영웅의 휘장',art:'crown',col:'#c0c0d0',r:'R',tx:'영웅 능력의 비용이 1이 됩니다.'},
 r_mark:{n:'사냥꾼의 표식',art:'bow',col:'#8a3a2a',r:'R',tx:'엘리트·보스 전투 시작 시 적 영웅에게 피해 10'},
 r_totem:{n:'늑대 토템',art:'wolf',col:'#7a6a5a',r:'R',tx:'전투 시작 시 3/2 속공 늑대를 소환합니다.'},
 r_scales:{n:'상인의 저울',art:'potion',col:'#d0a040',r:'R',tx:'상점 가격 -25%'},
 r_bedroll:{n:'여행자의 침낭',art:'tree',col:'#6a8a3a',r:'R',tx:'휴식 시 체력을 15 더 회복합니다.'},
 r_hourglass:{n:'시간의 모래시계',art:'arcane',col:'#d8b860',r:'R',tx:'4번째 턴부터 매 턴 카드를 1장 더 뽑습니다.'},
 r_vcrown:{n:'공허의 왕관',art:'crown',col:'#5a2a8a',r:'B',tx:'매 턴 마나 +1. 휴식으로 체력을 회복할 수 없습니다.'},
 r_dheart:{n:'용의 심장',art:'dragon',col:'#c02a2a',r:'B',tx:'내 하수인의 공격력 +1. 전투 시작 시 체력을 3 잃습니다.'},
 r_tome:{n:'고대의 서',art:'book',col:'#7a3ab8',r:'B',tx:'매 턴 카드를 1장 더 뽑습니다. 카드 보상 선택지가 2개로 줄어듭니다.'},
 r_giant:{n:'거인의 심장',art:'golem',col:'#a05a3a',r:'B',tx:'획득 시 최대 체력 +25. 덱에 부상 2장이 추가됩니다.'}
};

// ===== 적 =====
// 행동: ['s',id] 소환, ['d',n] 영웅 피해, ['a',n] 하수인 전체 피해, ['r',n] 무작위 하수인 피해, ['ar',n] 방어도, ['h',n] 회복, ['b',a,h] 강화, ['f',n] 빙결, ['x'] 가장 강한 하수인 처치
const ENEMIES={
 // 1막
 gob:{n:'고블린 약탈단',art:'goblin',col:'#5a8a3a',hp:24,act:1,k:'n',pat:[[['s','e_gob']],[['d',3],['s','e_gob']],[['s','e_gobarch']],[['d',5]],[['s','e_gob'],['s','e_gob']]],loop:1},
 wolves:{n:'굶주린 늑대 무리',art:'wolf',col:'#6a6a6a',hp:22,act:1,k:'n',pat:[[['s','e_wolf']],[['s','e_wolf']],[['s','e_alpha']],[['d',4]],[['s','e_wolf'],['b',1,0]]],loop:1},
 fish:{n:'늪 아귀족',art:'fish',col:'#2f8a7a',hp:26,act:1,k:'n',pat:[[['s','e_fish'],['s','e_fish']],[['b',1,1]],[['s','e_fishwar']],[['d',3],['s','e_fish']],[['b',1,1],['ar',4]]],loop:1},
 bandit:{n:'산적 두목',art:'axe',col:'#7a5a3a',hp:30,act:1,k:'n',pat:[[['s','e_bandit']],[['ar',5]],[['s','e_xbow']],[['d',5]],[['s','e_bandit'],['s','e_bandit']]],loop:1},
 spider:{n:'거대 독거미',art:'spider',col:'#4a5a2a',hp:28,act:1,k:'n',pat:[[['s','e_egg']],[['s','e_spling'],['s','e_spling']],[['r',3]],[['s','e_egg'],['d',3]],[['a',1],['s','e_spling']]],loop:1},
 grak:{n:'오크 전쟁군주 그락',art:'orc',col:'#6a8a2a',hp:50,act:1,k:'e',pat:[[['s','e_orc']],[['s','e_orc'],['ar',6]],[['d',7]],[['b',1,1],['s','e_grunt']],[['d',5],['s','e_orc']]],loop:1},
 aknis:{n:'거미 여왕 아크니스',art:'spider',col:'#6a2a8a',hp:46,act:1,k:'e',pat:[[['s','e_egg'],['s','e_egg']],[['s','e_spling'],['s','e_spling'],['s','e_spling']],[['r',4],['d',3]],[['d',6]],[['b',1,1],['s','e_egg']]],loop:1},
 valen:{n:'타락한 기사 발렌',art:'knight',col:'#3a3a4a',hp:54,act:1,k:'e',pat:[[['ar',10],['s','e_knight']],[['s','e_bandit'],['s','e_bandit']],[['d',8]],[['h',10],['s','e_xbow']],[['s','e_knight'],['d',4]]],loop:1},
 velas:{n:'숲의 타락자 벨라스',art:'tree',col:'#5a3a6a',hp:105,act:1,k:'b',pat:[[['s','e_treant']],[['a',2],['s','e_fish']],[['d',7]],[['s','e_treant'],['b',1,1]],[['h',10],['s','e_wolf'],['s','e_wolf']],[['d',10]]],loop:0,
  ph2:{msg:'벨라스가 분노합니다!',pat:[[['s','e_treant'],['s','e_treant']],[['a',3],['d',5]],[['b',2,2]],[['d',12]]],loop:0}},
 // 2막
 skels:{n:'해골 군단',art:'skull',col:'#c8c0b0',hp:40,act:2,k:'n',pat:[[['s','e_skel'],['s','e_skel']],[['s','e_skarch']],[['d',6]],[['s','e_skel'],['b',1,0]],[['a',2]]],loop:1},
 ghouls:{n:'구울 무리',art:'skull',col:'#4a7a4a',hp:42,act:2,k:'n',pat:[[['s','e_ghoul']],[['s','e_ghoul'],['s','e_ghoul']],[['d',5]],[['b',2,1]],[['s','e_abom']]],loop:1},
 cult:{n:'역병 숭배단',art:'priest',col:'#5a7a2a',hp:38,act:2,k:'n',pat:[[['s','e_cult']],[['a',2]],[['s','e_skel'],['h',8]],[['d',7]],[['s','e_cult']]],loop:1},
 wail:{n:'통곡하는 밴시',art:'ghost',col:'#b0a0e0',hp:36,act:2,k:'n',pat:[[['d',6]],[['s','e_banshee']],[['r',5],['f',1]],[['d',8]],[['s','e_banshee'],['h',6]]],loop:0},
 flesh:{n:'살덩이 공방',art:'golem',col:'#a07a7a',hp:44,act:2,k:'n',pat:[[['s','e_abom']],[['ar',8]],[['d',6],['s','e_ghoul']],[['a',2]],[['s','e_abom'],['b',1,1]]],loop:1},
 morkai:{n:'죽음의 기사 모르카이',art:'knight',col:'#1a1a2a',hp:84,act:2,k:'e',pat:[[['s','e_horse']],[['d',8],['f',1]],[['s','e_skel'],['s','e_skel'],['s','e_skel']],[['b',2,2]],[['d',10],['h',10]]],loop:0},
 colossus:{n:'뼈의 거상',art:'golem',col:'#d8ccb0',hp:100,act:2,k:'e',pat:[[['ar',15]],[['s','e_abom']],[['a',3]],[['d',12]],[['s','e_skel'],['s','e_skel'],['ar',8]]],loop:0},
 sila:{n:'밴시 여왕 실라',art:'ghost',col:'#7a5ab8',hp:86,act:2,k:'e',pat:[[['s','e_banshee'],['s','e_banshee']],[['r',6]],[['d',9]],[['f',2],['d',5]],[['h',15],['b',1,1]]],loop:0},
 malik:{n:'역병 군주 말리크',art:'skull',col:'#6a3a8a',hp:160,act:2,k:'b',pat:[[['s','e_cult'],['s','e_skel']],[['a',3]],[['d',10]],[['s','e_abom'],['ar',10]],[['b',2,1],['d',6]],[['s','e_ghoul'],['s','e_ghoul']]],loop:0,
  ph2:{msg:'말리크가 역병을 퍼뜨립니다!',pat:[[['a',3],['d',6]],[['s','e_abom'],['s','e_abom']],[['d',14]],[['h',15],['b',2,2]]],loop:0}},
 // 3막
 dguard:{n:'용족 수호대',art:'dragon',col:'#a87a2a',hp:56,act:3,k:'n',pat:[[['s','e_dguard']],[['s','e_whelp'],['s','e_whelp']],[['d',8]],[['b',2,1]],[['s','e_drake']]],loop:1},
 fire:{n:'불의 정령술사',art:'fire',col:'#e05a1a',hp:50,act:3,k:'n',pat:[[['s','e_imp'],['s','e_imp']],[['a',3]],[['d',9]],[['s','e_imp'],['b',1,1]],[['d',6],['a',2]]],loop:0},
 obsid:{n:'흑요석 골렘',art:'golem',col:'#2a2a3a',hp:66,act:3,k:'n',pat:[[['ar',12]],[['d',10]],[['s','e_obsid']],[['a',3],['ar',8]],[['d',14]]],loop:1},
 riders:{n:'비룡 기수대',art:'dragon',col:'#3a8a3a',hp:56,act:3,k:'n',pat:[[['s','e_drake']],[['d',7]],[['s','e_whelp'],['s','e_whelp']],[['b',2,2]],[['d',10],['s','e_drake']]],loop:0},
 voidc:{n:'공허 숭배자',art:'cultist',col:'#5a2a8a',hp:52,act:3,k:'n',pat:[[['s','e_tentacle'],['s','e_tentacle']],[['b',1,1]],[['r',6],['d',4]],[['s','e_vwatch']],[['a',3]]],loop:0},
 zark:{n:'비룡 군주 자르크',art:'dragon',col:'#c02a2a',hp:130,act:3,k:'e',pat:[[['s','e_drake'],['s','e_drake']],[['d',12]],[['b',2,2],['ar',10]],[['a',4]],[['s','e_drake'],['d',8]]],loop:0},
 siren:{n:'용의 대모 시렌',art:'dragon',col:'#2a6ac0',hp:140,act:3,k:'e',pat:[[['s','e_whelp'],['s','e_whelp'],['s','e_whelp']],[['f',2],['d',8]],[['b',2,2]],[['a',4],['h',15]],[['d',14]]],loop:0},
 noktar:{n:'공허의 군주 녹타르',art:'eye',col:'#3a1a6a',hp:270,act:3,k:'b',pat:[[['s','e_vwatch']],[['d',10],['s','e_tentacle'],['s','e_tentacle']],[['a',4]],[['b',2,2],['ar',15]],[['d',15]],[['x'],['s','e_tentacle']]],loop:0,
  ph2:{msg:'녹타르가 진정한 모습을 드러냅니다!',pat:[[['a',4],['d',8]],[['s','e_vwatch'],['s','e_vwatch']],[['d',18]],[['h',20],['b',3,3]],[['x'],['f',3],['d',10]]],loop:0}}
};
const ACTS=[null,{n:'1막 · 잿빛 숲 국경',col:'#3a5a2a'},{n:'2막 · 역병의 폐허',col:'#3a2a4a'},{n:'3막 · 용의 첨탑',col:'#5a2a1a'}];

// ===== 각성 =====
const ASC=['각성 없음','엘리트 체력 +20%','일반 적 체력 +10%','보스 체력 +15%','시작 체력 -10%','휴식·막 회복량 감소','적 하수인 체력 +1','시작 덱에 부상 1장','적 직접 피해 +2','엘리트·보스 하수인 공격력 +1','최종 보스 체력 +25%, 골드 -25%'];

// ===== 이벤트 =====
const EVENTS=[
 {id:'shrine',n:'버려진 성소',art:'priest',col:'#c8b080',txt:'이끼 낀 성소에 희미한 빛이 감돈다. 제단 위에 녹슨 성배가 놓여 있다.',
  opts:[{l:'기도한다',d:'최대 체력 +6',fn:()=>{RUN.maxHp+=6;RUN.hp+=6;return '따스한 빛이 몸을 감싼다. 최대 체력이 6 늘었다.'}},
        {l:'성배를 챙긴다',d:'체력 10 잃음, 무작위 유물',fn:()=>{RUN.hp=Math.max(1,RUN.hp-10);const r=gainRandomRelic();return '저주가 몸을 파고들지만… '+(r?RELICS[r].n+'을(를) 얻었다.':'아무것도 없었다.')}},
        {l:'떠난다',d:'',fn:()=>'조용히 발걸음을 돌렸다.'}]},
 {id:'peddler',n:'떠돌이 상인',art:'goblin',col:'#b8962a',txt:'"쉿, 손님. 짐이 무거우신가? 조금만 내면 덜어드리지."',
  opts:[{l:'카드 제거 (50 골드)',d:'덱에서 카드 1장 제거',need:()=>RUN.gold>=50,fn:()=>{RUN.gold-=50;openPick('remove');return '상인이 카드를 받아 품에 넣었다.'}},
        {l:'떠난다',d:'',fn:()=>'"다음에 또 보자고."'}]},
 {id:'gamble',n:'고블린 도박꾼',art:'goblin',col:'#5a8a3a',txt:'"한 판 하자고! 이기면 두 배, 지면… 뭐, 다 잃는 거지!"',
  opts:[{l:'50 골드를 건다',d:'50% 확률로 +50, 실패 시 -50',need:()=>RUN.gold>=50,fn:()=>{if(Math.random()<.5){RUN.gold+=50;return '이겼다! 고블린이 이를 갈며 금화를 내민다.'}RUN.gold-=50;return '졌다. 고블린이 깔깔 웃으며 사라졌다.'}},
        {l:'떠난다',d:'',fn:()=>'"겁쟁이 같으니!"'}]},
 {id:'armory',n:'저주받은 무기고',art:'sword',col:'#5a2a2a',txt:'검붉은 기운이 서린 무기들이 벽에 걸려 있다. 하나를 집으면 무언가 따라올 것 같다.',
  opts:[{l:'무기를 집는다',d:'희귀 이상 카드 1장, 공포 저주 획득',fn:()=>{const c=rollCards(1,{R:60,E:35,L:5})[0];RUN.deck.push({id:c,u:false});RUN.deck.push({id:'x_dread',u:false});return CARDS[c].n+'을(를) 얻었다. 그리고 등 뒤에서 무언가가 속삭인다…'}},
        {l:'떠난다',d:'',fn:()=>'현명한 선택이다.'}]},
 {id:'spring',n:'달빛 샘',art:'elem',col:'#3a8ad8',txt:'맑은 샘물에 달빛이 비친다. 마시면 상처가 아물 것 같고, 무기를 담그면 날이 설 것 같다.',
  opts:[{l:'물을 마신다',d:'체력 20 회복',fn:()=>{RUN.hp=Math.min(RUN.maxHp,RUN.hp+20);return '상처가 아물었다.'}},
        {l:'카드를 담근다',d:'카드 1장 강화',fn:()=>{openPick('upgrade');return '샘물이 빛을 머금었다.'}}]},
 {id:'nest',n:'용의 둥지',art:'dragon',col:'#c8702a',txt:'잠든 비룡 곁에 금화가 산처럼 쌓여 있다. 조심스럽게 손을 뻗으면…',
  opts:[{l:'금화를 훔친다',d:'골드 +80, 체력 8 잃음',fn:()=>{RUN.gold+=80;RUN.hp=Math.max(1,RUN.hp-8);return '꼬리에 얻어맞았지만 금화를 챙겼다!'}},
        {l:'떠난다',d:'',fn:()=>'살금살금 빠져나왔다.'}]},
 {id:'mentor',n:'노병의 가르침',art:'knight',col:'#8a7a5a',txt:'모닥불 곁 늙은 병사가 손짓한다. "젊은이, 검 쥐는 법부터 다시 배우게."',
  opts:[{l:'가르침을 받는다',d:'무작위 카드 2장 강화',fn:()=>{const c=shuffle(RUN.deck.filter(x=>!x.u&&canUp(x))).slice(0,2);c.forEach(x=>x.u=true);return c.length?c.map(x=>CARDS[x.id].n).join(', ')+'이(가) 강화되었다.':'더 배울 것이 없다.'}},
        {l:'떠난다',d:'',fn:()=>'"다음에 보세."'}]}
];
