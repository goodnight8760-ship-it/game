// ===== 주문별 이펙트 =====
const SFX={w_strike:'slash',w_provoke:'slash',w_execute:'execute',w_slam:'shieldslam',w_whirl:'whirl',w_quake:'quake',w_defend:'armor',w_iron:'armor',w_rally:'rally',w_frenzy:'rage',w_will:'blood',
 m_missile:'arcane',m_frost:'frost',m_lance:'frost',m_barrier:'frostarmor',m_mirror:'mirror',m_ring:'flamering',m_intel:'draw',m_fireball:'fireball',m_poly:'poly',m_blizz:'blizzard',m_meteor:'meteor',
 d_raise:'grave',d_drain:'drain',d_ritual:'dark',d_bless:'dark',d_explode:'corpse',d_touch:'death',d_harvest:'harvest',d_plague:'plague',d_legion:'grave'};
let FXK=null;
const rnd=(a,b)=>a+Math.random()*(b-a);
function part(x,y,cls,c,kf,ms,size){const d=fxEl(cls,x,y,c);if(size){d.style.width=d.style.height=size+'px'}d.animate(kf,{duration:ms,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'});setTimeout(()=>d.remove(),ms);return d}
const T=(dx,dy,s,r=0)=>`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${s}) rotate(${r}deg)`;
function boardBox(s){const el=$(s==='E'?'#eb':'#pb');return el?el.getBoundingClientRect():null}
// 불
function embers(x,y,n,big){for(let i=0;i<n;i++){const a=rnd(0,6.28),r=rnd(30,big?150:90),c=Math.random()<.5?'#ffd24a':'#ff6a1a';
 part(x,y,'fember',c,[{transform:T(0,0,1),opacity:1},{transform:T(Math.cos(a)*r,Math.sin(a)*r-rnd(20,60),.2),opacity:0}],rnd(500,900),rnd(5,10))}}
function smoke(x,y,n,c='#3a3030'){for(let i=0;i<n;i++)part(x+rnd(-30,30),y+rnd(-10,20),'fsmoke',c,[{transform:T(0,0,.4),opacity:.7},{transform:T(rnd(-30,30),rnd(-90,-50),1.6),opacity:0}],rnd(700,1100),rnd(40,70))}
function fireBoom(x,y,big){flash(x,y,'#fff6c0',big?200:130,300);flash(x,y,'#ff7a1a',big?320:200,560);ring(x,y,'#ff9a2a',big?280:180,520);embers(x,y,big?26:14,big);smoke(x,y,big?7:4);if(big)quake(9)}
// 얼음
function iceBoom(x,y,big){flash(x,y,'#ffffff',big?170:120,280);flash(x,y,'#8ae6ff',big?240:170,480);ring(x,y,'#bff2ff',big?220:160,500);
 const n=big?10:7;for(let i=0;i<n;i++){const a=i/n*360+rnd(-12,12);const d=fxEl('fspike',x,y,'#bff2ff');d.style.setProperty('--a',a+'deg');
  d.animate([{transform:`translate(-50%,-100%) rotate(${a}deg) scaleY(0)`,opacity:1},{transform:`translate(-50%,-100%) rotate(${a}deg) scaleY(1)`,opacity:1,offset:.35},{transform:`translate(-50%,-100%) rotate(${a}deg) scaleY(1.05)`,opacity:0}],{duration:700,easing:'ease-out',fill:'forwards'});setTimeout(()=>d.remove(),700)}
 for(let i=0;i<12;i++)part(x,y,'fsnow','#fff',[{transform:T(0,0,1),opacity:1},{transform:T(rnd(-90,90),rnd(-90,90),.3),opacity:0}],rnd(500,900),rnd(4,8))}
// 독/암흑/신성/기타
function poisonBoom(x,y,big){flash(x,y,'#b8ff6a',big?200:140,420);for(let i=0;i<(big?9:6);i++)part(x+rnd(-20,20),y+rnd(-20,20),'fpuff','#6adf3a',[{transform:T(0,0,.3),opacity:.85},{transform:T(rnd(-60,60),rnd(-60,20),1.4),opacity:0}],rnd(600,1000),rnd(40,70));
 for(let i=0;i<8;i++)part(x,y,'fember','#c8ff6a',[{transform:T(0,0,1),opacity:1},{transform:T(rnd(-50,50),rnd(-100,-30),.2),opacity:0}],rnd(500,800),rnd(5,9))}
function shadowBoom(x,y,big){flash(x,y,'#e0b0ff',big?190:130,300);flash(x,y,'#6a1aaa',big?280:190,560);ring(x,y,'#b05aff',big?240:170,560);
 for(let i=0;i<14;i++){const a=rnd(0,6.28),r=rnd(60,120);part(x+Math.cos(a)*r,y+Math.sin(a)*r,'fember',Math.random()<.5?'#7aff6a':'#b05aff',[{transform:T(0,0,1),opacity:0},{transform:T(-Math.cos(a)*r*.6,-Math.sin(a)*r*.6,1),opacity:1,offset:.5},{transform:T(-Math.cos(a)*r,-Math.sin(a)*r,.2),opacity:0}],600,7)}}
function arcBoom(x,y){flash(x,y,'#fff',120,260);flash(x,y,'#c07aff',190,440);ring(x,y,'#d8a8ff',150,420);for(let i=0;i<10;i++)part(x,y,'fstar','#e8c8ff',[{transform:T(0,0,1,0),opacity:1},{transform:T(rnd(-80,80),rnd(-80,80),.2,180),opacity:0}],rnd(400,700),12)}
function rockBoom(x,y){flash(x,y,'#ffe0a0',140,300);smoke(x,y+10,5,'#8a7050');for(let i=0;i<10;i++)part(x,y,'fshard','#8a6a40',[{transform:T(0,0,1.6),opacity:1},{transform:T(rnd(-80,80),rnd(-110,-30)+60,.6,rnd(-300,300)),opacity:0}],rnd(500,800))}
function holyBeam(el,c='#fff2a0'){if(!el)return;const[x,y]=center(el);const d=fxEl('fbeam',x,0,c);d.style.height=y+'px';d.animate([{opacity:0,transform:'translateX(-50%) scaleX(.2)'},{opacity:1,transform:'translateX(-50%) scaleX(1)',offset:.3},{opacity:0,transform:'translateX(-50%) scaleX(.6)'}],{duration:700});setTimeout(()=>d.remove(),700);flash(x,y,c,200,600);rise(el,c,12)}
function rise(el,c,n=10){if(!el)return;const r=el.getBoundingClientRect();for(let i=0;i<n;i++){const x=r.left+rnd(.1,.9)*r.width,y=r.bottom-rnd(0,.3)*r.height;part(x,y,'fember',c,[{transform:T(0,0,1),opacity:0},{transform:T(0,-30,1),opacity:1,offset:.3},{transform:T(rnd(-10,10),-rnd(70,120),.3),opacity:0}],rnd(700,1100),rnd(6,10))}}
function bubble(el,c){if(!el)return;const[x,y]=center(el);const r=el.getBoundingClientRect();const d=fxEl('fbubble',x,y,c);d.style.width=d.style.height=r.width*1.5+'px';
 d.animate([{transform:'translate(-50%,-50%) scale(.5)',opacity:0},{transform:'translate(-50%,-50%) scale(1.05)',opacity:1,offset:.35},{transform:'translate(-50%,-50%) scale(1)',opacity:.9,offset:.7},{transform:'translate(-50%,-50%) scale(1.15)',opacity:0}],{duration:900});setTimeout(()=>d.remove(),900)}
function poof(el,c='#ffb0e0'){if(!el)return;const[x,y]=center(el);flash(x,y,'#fff',150,300);for(let i=0;i<10;i++)part(x+rnd(-15,15),y+rnd(-15,15),'fpuff',c,[{transform:T(0,0,.3),opacity:.95},{transform:T(rnd(-60,60),rnd(-60,40),1.5),opacity:0}],rnd(600,900),rnd(45,70));for(let i=0;i<8;i++)part(x,y,'fstar','#fff',[{transform:T(0,0,1),opacity:1},{transform:T(rnd(-80,80),rnd(-80,80),.2,200),opacity:0}],600,12)}
function bigSlash(el,c='#fff',x2){if(!el)return;const[x,y]=center(el);const d=fxEl('fbslash',x,y,c);const r=rnd(-30,-15)+(x2?90:0);d.style.transform=`translate(-50%,-50%) rotate(${r}deg)`;
 d.animate([{clipPath:'inset(0 100% 0 0)',opacity:1},{clipPath:'inset(0 0 0 0)',opacity:1,offset:.35},{clipPath:'inset(0 0 0 100%)',opacity:0}],{duration:420,easing:'ease-out',fill:'forwards'});setTimeout(()=>d.remove(),420);flash(x,y,c,160,320)}
// 발사체
const PROJ={fire:{core:'ffireball',trail:['#ffd24a','#ff7a1a','#ff3a1a'],smoke:1,ms:480,size:56},ice:{core:'ficebolt',trail:['#ffffff','#bff2ff','#6ac8ff'],ms:420,size:44,rot:1},
 arcane:{core:'farcane',trail:['#ffffff','#e0b8ff','#a05aff'],ms:300,size:30},shadow:{core:'fshadow',trail:['#c08aff','#7aff6a','#3a1a5a'],smoke:1,ms:460,size:46},
 life:{core:'farcane',trail:['#c8ffb0','#6aff6a'],ms:420,size:24},steel:{core:'fsteel',trail:['#ffffff','#c8d8e8'],ms:360,size:48,rot:1},meteor:{core:'ffireball',trail:['#ffd24a','#ff7a1a','#ff3a1a'],smoke:1,ms:520,size:80}};
async function proj(kind,from,to,opt={}){const P=PROJ[kind];const[x1,y1]=Array.isArray(from)?from:center(from);const[x2,y2]=Array.isArray(to)?to:center(to);
 const o=fxEl('fproj '+P.core,x1,y1,P.trail[1]);o.style.width=o.style.height=P.size+'px';const curve=opt.straight?0:rnd(-90,90);const mx=(x1+x2)/2+curve,my=(y1+y2)/2-(opt.straight?0:Math.abs(x2-x1)*.15+50);const t0=performance.now();const ms=opt.ms||P.ms;
 await new Promise(res=>{let px=x1,py=y1;function step(now){const t=Math.min(1,(now-t0)/ms),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;const u=1-e;const x=u*u*x1+2*u*e*mx+e*e*x2,y=u*u*y1+2*u*e*my+e*e*y2;
  const ang=Math.atan2(y-py,x-px)*57.3;o.style.left=x+'px';o.style.top=y+'px';o.style.transform=`translate(-50%,-50%) rotate(${P.rot?ang:(now/2)%360}deg)`;
  for(let k=0;k<2;k++){const c=P.trail[Math.floor(Math.random()*P.trail.length)];part(x+rnd(-6,6),y+rnd(-6,6),'ftrail',c,[{transform:T(0,0,1),opacity:.95},{transform:T(rnd(-14,14),rnd(-14,14),.1),opacity:0}],rnd(260,460),P.size*.55)}
  if(P.smoke&&Math.random()<.35)part(x,y,'fsmoke','#3a3030',[{transform:T(0,0,.3),opacity:.5},{transform:T(rnd(-20,20),rnd(-40,-10),1.2),opacity:0}],700,P.size*.8);
  px=x;py=y;if(t<1)requestAnimationFrame(step);else res()}requestAnimationFrame(step)});o.remove();return[x2,y2]}
// 광역 연출
function flameWall(s){const b=boardBox(s);if(!b)return;const n=Math.max(10,Math.round(b.width/40));const y=b.top+b.height*.85;
 flash(b.left+b.width/2,b.top+b.height/2,'#ff6a1a',Math.max(b.width,300),700);
 for(let i=0;i<n;i++){const x=b.left+(i+.5)/n*b.width;setTimeout(()=>{const f=fxEl('fflame',x,y,'#ff7a1a');f.style.height=b.height*rnd(.9,1.3)+'px';f.animate([{transform:'translate(-50%,-100%) scaleY(0)',opacity:0},{transform:'translate(-50%,-100%) scaleY(1.1)',opacity:1,offset:.3},{transform:'translate(-50%,-100%) scaleY(.9)',opacity:.9,offset:.7},{transform:'translate(-50%,-100%) scaleY(.3)',opacity:0}],{duration:850,easing:'ease-out'});setTimeout(()=>f.remove(),850);embers(x,y-b.height*.4,3)},i*28)}}
function snowstorm(s){const b=boardBox(s);if(!b)return;const ov=fxEl('ftint',b.left+b.width/2,b.top+b.height/2,'#9adfff');ov.style.width=b.width+40+'px';ov.style.height=b.height+60+'px';
 ov.animate([{opacity:0},{opacity:.55,offset:.3},{opacity:.4,offset:.7},{opacity:0}],{duration:1100});setTimeout(()=>ov.remove(),1100);
 for(let i=0;i<70;i++){const x=b.left+rnd(-.1,1)*b.width,y=b.top-rnd(10,60);setTimeout(()=>part(x,y,'fsnow','#fff',[{transform:T(0,0,1),opacity:0},{transform:T(30,b.height*.4,1),opacity:1,offset:.3},{transform:T(rnd(80,140),b.height+40,.6),opacity:0}],rnd(700,1000),rnd(4,9)),rnd(0,500))}
 for(let i=0;i<6;i++)setTimeout(()=>{const w=fxEl('fwind',b.left+rnd(.1,.9)*b.width,b.top+rnd(.1,.9)*b.height,'#ffffff');w.animate([{transform:'translate(-80%,-50%) scaleX(.2)',opacity:0},{transform:'translate(-30%,-50%) scaleX(1)',opacity:.8,offset:.4},{transform:'translate(30%,-50%) scaleX(.4)',opacity:0}],{duration:600});setTimeout(()=>w.remove(),600)},i*90)}
function cloudCover(s,c){const b=boardBox(s);if(!b)return;for(let i=0;i<12;i++){const x=b.left+rnd(0,1)*b.width,y=b.top+rnd(.1,.9)*b.height;setTimeout(()=>part(x,y,'fpuff',c,[{transform:T(-30,0,.3),opacity:0},{transform:T(0,-5,1.4),opacity:.75,offset:.4},{transform:T(30,-20,1.8),opacity:0}],rnd(900,1300),rnd(80,130)),rnd(0,300))}}
function redSky(){const d=document.createElement('div');d.className='fsky';document.body.appendChild(d);d.animate([{opacity:0},{opacity:1,offset:.3},{opacity:.8,offset:.7},{opacity:0}],{duration:1400});setTimeout(()=>d.remove(),1400)}
function spinBlades(){const t=$('.table');if(!t)return;const r=t.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const sz=Math.min(r.width,r.height)*1.05;
 for(let k=0;k<2;k++){const d=fxEl('fwhirl',x,y,'#e8eef8');d.style.width=d.style.height=sz*(1-k*.25)+'px';d.animate([{transform:'translate(-50%,-50%) rotate(0) scale(.4)',opacity:0},{transform:'translate(-50%,-50%) rotate(300deg) scale(1)',opacity:1,offset:.3},{transform:`translate(-50%,-50%) rotate(${k?-900:900}deg) scale(1.05)`,opacity:0}],{duration:900,easing:'ease-out'});setTimeout(()=>d.remove(),900)}}
function groundCrack(s){const b=boardBox(s);if(!b)return;quake(12);const y=b.top+b.height*.8;for(let i=0;i<8;i++){const x=b.left+(i+.5)/8*b.width;setTimeout(()=>{smoke(x,y,2,'#8a7050');rockBoom(x,y)},i*40)}
 const c=fxEl('fcrack',b.left+b.width/2,y,'#2a1a0a');c.style.width=b.width+'px';c.animate([{clipPath:'inset(0 50% 0 50%)',opacity:1},{clipPath:'inset(0 0 0 0)',opacity:1,offset:.4},{opacity:0}],{duration:900,fill:'forwards'});setTimeout(()=>c.remove(),900)}
function bannerWave(s,c){const b=boardBox(s);if(!b)return;const d=fxEl('ftint',b.left+b.width/2,b.top+b.height/2,c);d.style.width=b.width+'px';d.style.height=b.height+'px';d.animate([{opacity:0},{opacity:.5,offset:.3},{opacity:0}],{duration:800});setTimeout(()=>d.remove(),800);
 for(let i=0;i<20;i++){const x=b.left+rnd(0,1)*b.width;part(x,b.bottom,'fember',c,[{transform:T(0,0,1),opacity:0},{transform:T(0,-b.height*.4,1),opacity:1,offset:.4},{transform:T(rnd(-10,10),-b.height*.9,.3),opacity:0}],rnd(700,1000),rnd(6,10))}}
function graveMist(s){const b=boardBox(s);if(!b)return;cloudCover(s,'#4aff8a');for(let i=0;i<16;i++)part(b.left+rnd(0,1)*b.width,b.bottom,'fember','#8affb0',[{transform:T(0,0,1),opacity:0},{transform:T(0,-40,1),opacity:1,offset:.3},{transform:T(rnd(-20,20),-rnd(90,140),.2),opacity:0}],rnd(800,1200),rnd(6,10))}
// 주문 시작 연출 (카드 공개 후)
async function castVfx(id,to){const k=SFX[id]||'generic';FXK=k;const hp=uidEl('hP');const tEl=to?uidEl(to):null;const tgt=to?G.all[to]:null;
 switch(k){
  case'fireball':{const[x,y]=await proj('fire',hp,tEl);fireBoom(x,y,true);break}
  case'frost':{const[x,y]=await proj('ice',hp,tEl);iceBoom(x,y,true);break}
  case'slash':bigSlash(tEl,'#ffffff');sparks(tEl,10,'#ffe9a0');await sleep(220);break;
  case'execute':bigSlash(tEl,'#ff3a3a');setTimeout(()=>bigSlash(tEl,'#ff3a3a',1),120);await sleep(300);shadowBoom(...center(tEl),false);break;
  case'shieldslam':{const[x,y]=await proj('steel',hp,tEl);flash(x,y,'#d8e8ff',220,380);ring(x,y,'#ffffff',200);quake(7);break}
  case'rage':rise(tEl,'#ff4a2a',14);flash(...center(tEl),'#ff3a1a',180,500);ring(...center(tEl),'#ff6a3a',170);await sleep(250);break;
  case'dark':{const[x,y]=await proj('shadow',hp,tEl);shadowBoom(x,y,false);rise(tEl,'#8aff6a',10);break}
  case'drain':{const[x,y]=await proj('shadow',hp,tEl);shadowBoom(x,y,false);FXK='shadowhit';break}
  case'death':holyBeam(tEl,'#7a2aaa');shadowBoom(...center(tEl),true);await sleep(250);break;
  case'corpse':{const[x,y]=center(tEl);poisonBoom(x,y,true);ring(x,y,'#8aff4a',260);quake(8);await sleep(250);break}
  case'poly':poof(tEl);await sleep(250);break;
  case'whirl':spinBlades();await sleep(300);break;
  case'quake':groundCrack('E');await sleep(300);break;
  case'flamering':flameWall('E');await sleep(380);break;
  case'blizzard':snowstorm('E');await sleep(420);break;
  case'meteor':redSky();await sleep(250);break;
  case'plague':cloudCover('E','#6adf3a');cloudCover('E','#3a8a2a');await sleep(350);break;
  case'arcane':{const[x,y]=center(hp);flash(x,y,'#c07aff',200,500);ring(x,y,'#d8a8ff',180);await sleep(150);break}
  case'harvest':{const[x,y]=center(hp);flash(x,y,'#7a2aaa',200,500);await sleep(150);break}
  case'armor':bubble(hp,'#d8e8ff');await sleep(200);break;
  case'frostarmor':bubble(hp,'#8ae6ff');iceBoom(...center(hp),false);await sleep(200);break;
  case'rally':bannerWave('P','#ffd24a');await sleep(250);break;
  case'blood':{const[x,y]=center(hp);flash(x,y,'#ff2a3a',190,500);for(let i=0;i<10;i++)part(x,y,'fember','#c0101a',[{transform:T(0,0,1),opacity:1},{transform:T(rnd(-60,60),rnd(-20,60),.3),opacity:0}],700,9);break}
  case'draw':rise(hp,'#8ac8ff',12);break;
  case'mirror':{const b=boardBox('P');if(b)flash(b.left+b.width/2,b.top+b.height/2,'#b48aff',Math.min(b.width,500),600);break}
  case'grave':graveMist('P');await sleep(250);break;
  default:{const c=elemOf(id);if(tEl){await missile(hp,tEl,c,400)}else castWave(c)}}}
// 피해 시 속성 타격
async function hitVfx(uid,n){const el=uidEl(uid);if(!el)return false;const[x,y]=center(el);const hp=uidEl('hP');const big=n>=5;
 switch(FXK){
  case'fireball':case'flamering':fireBoom(x,y,false);return true;
  case'meteor':{const[a,b]=await proj('meteor',[x+rnd(180,320),-80],el,{straight:1,ms:380});fireBoom(a,b,true);return true}
  case'frost':case'blizzard':case'frostarmor':iceBoom(x,y,false);return true;
  case'arcane':{const[a,b]=await proj('arcane',hp,el);arcBoom(a,b);return true}
  case'harvest':{const[a,b]=await proj('shadow',hp,el);shadowBoom(a,b,big);return true}
  case'plague':case'corpse':poisonBoom(x,y,big);return true;
  case'whirl':case'slash':bigSlash(el,'#ffffff');sparks(el,6,'#ffe9a0');return true;
  case'quake':rockBoom(x,y);return true;
  case'dark':case'death':case'drain':case'shadowhit':shadowBoom(x,y,big);return true;
  case'enemyfire':fireBoom(x,y,big);return true;
  case'enemyfrost':iceBoom(x,y,false);return true;
  case'enemyshadow':shadowBoom(x,y,big);return true}
 return false}
// 적 주문 탄
async function enemyBolt(from,to,c){const f=uidEl(from),t=uidEl(to);if(!f||!t)return;
 if(c==='#8ae0ff'){FXK='enemyfrost';const[x,y]=await proj('ice',f,t);iceBoom(x,y,false)}
 else if(c==='#b05aff'){FXK='enemyshadow';const[x,y]=await proj('shadow',f,t);shadowBoom(x,y,true)}
 else{FXK='enemyfire';await proj('fire',f,t);FXK='enemyfire'}}
function cloudCoverAt(r){for(let i=0;i<6;i++)part(r.left+rnd(.1,.9)*r.width,r.bottom-rnd(0,.2)*r.height,'fpuff','#4aff8a',[{transform:T(0,0,.3),opacity:.8},{transform:T(rnd(-20,20),-rnd(30,60),1.3),opacity:0}],rnd(700,1000),rnd(40,60))}
