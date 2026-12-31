/* Critter Detective: a critter plays hide-and-seek around the world. Max finds clues in each country, works out where it
   flew next and which critter it is, and finds it at the last stop.
   index.html calls critterDetective(ctx) once and uses make(level), lines(), book() and parent(). One round is one case.
   The case is plain data in S.det.cur and is saved after every step, so a case that is left can be picked up again. */
window.critterDetective=ctx=>{
const {esc,MON,GI,GLM,GCT,PROPS,pick,shuffle,gThe,gNm,gCap,gFlag}=ctx,cap=k=>gCap(gThe(k));
/* country | picture | what it wants there | where the country is. Every clue fits only one of the 48 countries, or the others are in VS */
const DCL=Object.fromEntries(`us|🏛️|It wants to visit the White House.|It went to the country between Canada and Mexico.
br|🥁|It wants to dance samba at Carnival.|It went to the biggest country in South America.
ca|🍁|It wants to eat maple syrup.|It went to the biggest country in North America.
mx|🌮|It wants to eat tacos.|It went to the country just south of the United States.
fr|🥖|It wants to buy a long bread called a baguette.|It went to the country between Spain and Germany.
it|🍕|It wants to eat pizza where pizza was invented.|It went to a country that looks like a tall boot.
jp|🍣|It wants to eat sushi.|It went to a country made of islands in the east of Asia.
eg|🐪|It wants to see giant old pyramids.|It went to the country where the Nile River meets the sea.
gb|🕰️|It wants to hear Big Ben ring.|It went to a country made of four parts, and one is Scotland.
es|💃|It wants to dance flamenco.|It went to the country between Portugal and France.
pt|💬|It wants to speak Portuguese in Europe.|It went to a country with only one neighbor, and that is Spain.
de|🐻|It wants to eat gummy bears where they were invented.|It went to the country just south of Denmark.
gr|🏅|It wants to see where the first Olympic Games were held.|It went to a country with thousands of islands in the Mediterranean Sea.
nl|🌷|It wants to see tulips and windmills.|It went to a country where a lot of the land is lower than the sea.
ie|🍀|It wants to find a leprechaun.|It went to the island next to Great Britain.
ch|🧀|It wants to eat chocolate and cheese in the snowy mountains.|It went to the country between France and Austria.
ar|🎶|It wants to dance the tango.|It went to the second biggest country in South America.
pe|🦙|It wants to walk with llamas to an old stone city.|It went to the country between Ecuador and Chile.
cl|🗿|It wants to see the giant stone heads on Easter Island.|It went to a long, thin country next to the Pacific Ocean.
co|💎|It wants to find a green gem called an emerald.|It went to the country where South America meets Central America.
cu|🚗|It wants to ride in a colorful old car.|It went to the biggest island in the Caribbean Sea.
jm|🎵|It wants to hear reggae music.|It went to the island just south of Cuba.
cr|🦥|It wants to see sloths in the rainforest.|It went to the country between Nicaragua and Panama.
ec|🐢|It wants to see giant tortoises on the Galápagos Islands.|It went to a country named after the equator.
cn|🐼|It wants to see giant pandas in the forest.|It went to a very big country just south of Mongolia.
in|🐅|It wants to visit the country with the most wild tigers.|It went to the country with the most people.
kr|🌶️|It wants to eat a spicy food called kimchi.|It went to the country just south of North Korea.
th|🐘|It wants to visit a country where the elephant is the national animal.|It went to a country shaped like an elephant's head.
vn|🍜|It wants to eat a noodle soup called pho.|It went to a country shaped like a long letter S.
np|🏔️|It wants to climb Mount Everest.|It went to the country between India and China.
tr|🎈|It wants to fly in a hot air balloon over pointy rocks.|It went to a country that is partly in Asia and partly in Europe.
ae|🏙️|It wants to see the tallest building in the world.|It went to a desert country next to Saudi Arabia and Oman.
ke|🏃|It wants to run with the best marathon runners.|It went to the country just north of Tanzania.
ma|🍵|It wants to drink sweet mint tea.|It went to the African country closest to Spain.
ng|🎬|It wants to watch a Nollywood movie.|It went to the African country with the most people.
gh|🍫|It wants to see where cocoa beans for chocolate grow.|It went to a country in West Africa, next to Ivory Coast.
et|☕|It wants to see where the first coffee plants grew.|It went to a country in East Africa that has no ocean.
mg|🌴|It wants to see wild lemurs.|It went to a huge island in the Indian Ocean.
za|🐧|It wants to see penguins on a beach in Africa.|It went to the country at the very bottom of Africa.
tz|⛰️|It wants to climb the tallest mountain in Africa.|It went to the country just south of Kenya.
au|🦘|It wants to see kangaroos and koalas.|It went to the biggest country in Oceania.
nz|🥝|It wants to see a kiwi, a bird that cannot fly.|It went to a country with a North Island and a South Island.
fj|🏉|It wants to play rugby on a warm island.|It went to a country made of more than 300 islands in the Pacific Ocean.
is|🌋|It wants to see volcanoes on a cold island.|It went to an island close to the Arctic Circle.
no|🚢|It wants to sail between tall cliffs called fjords.|It went to the country just west of Sweden.
se|🍓|It wants to eat meatballs with sweet berry jam.|It went to the country between Norway and Finland.
dk|🧱|It wants to see where LEGO bricks were invented.|It went to the country just north of Germany.
fi|♨️|It wants to sit in a hot sauna.|It went to the country between Sweden and Russia.`.split('\n').map(x=>{const[k,e,want,at]=x.split('|');return[k,{e,want,at}]}));
/* countries that must not be offered together, because a clue could fit both */
const VS={np:'cn',ke:'et',gh:'ng ec br co cr',is:'jp nz',no:'nz is cl',cr:'co ec br pe',fj:'nz',jm:'cu'};
/* the "want" clue and the postcard say the same thing here */
const SAME='eg gb pe cl nl ae tz';
/* the hiders: 6 critters made of 3 colors and 3 things to wear, so a color clue and a "wears" clue always leave one */
const HID=[['blue','hat'],['blue','scarf'],['orange','hat'],['orange','glasses'],['green','glasses'],['green','scarf']];
const WHO={blue:['It is blue.','It is the same color as the sea.','🔵'],orange:['It is orange.','It is the same color as a carrot.','🟠'],green:['It is green.','It is the same color as grass.','🟢'],
 hat:['It wears a hat.','It wears something on its head.','🎩'],glasses:['It wears glasses.','It wears something that helps it see.','👓'],scarf:['It wears a scarf.','It wears something around its neck.','🧣']};
const id=h=>ctx.base+h,fits=(h,t)=>HID[h].includes(t);
/* badges: cases solved and name */
const BDG=[[1,'Rookie','🔰'],[5,'Detective','🔍'],[15,'Inspector','🎖️'],[30,'Chief Detective','🏆']];
const badge=n=>BDG.filter(b=>n>=b[0]).pop();
const LV=[{n:2,ch:3,su:3},{n:3,ch:3,su:4},{n:3,ch:4,su:4}],MAX=LV.length;
function det(){const D=ctx.S.det=ctx.S.det||{};D.n=D.n|0;D.f=D.f||{};D.rec=D.rec||[];return D}

/* ---- making a case ---- */
const clash=(a,b)=>(VS[a]||'').split(' ').includes(b)||(VS[b]||'').split(' ').includes(a);
/* countries to choose from, spread out so that their name tags do not cover each other */
function options(k,here,n,l,skip){const pool=ctx.open().filter(x=>x!==k&&x!==here&&!skip.includes(x)&&!clash(k,x)),P=window.WORLD.pos;let best=null,bs=-1e9;
 for(let t=0;t<200;t++){const s=[k,...shuffle(pool).slice(0,n-1)],v=ctx.fit([here,...s],100,80,430),z=Math.min(820/v[2],420/v[3]);let q=Math.random()*6;
  for(let i=0;i<s.length;i++){const a=P[s[i]],h=P[here];if(Math.abs(a.x-h.x)*z<120&&a.y>h.y-4&&(a.y-h.y)*z<110)q-=40;for(let j=0;j<i;j++){const b=P[s[j]];if(Math.abs(a.x-b.x)*z<190&&Math.abs(a.y-b.y)*z<66)q-=100}}
  if(l>1)q+=5*s.filter(x=>x!==k&&GI[x].ct===GI[k].ct).length;if(q>bs){bs=q;best=s}}
 return shuffle(best)}
/* the text of a clue about country k */
const TXT={want:k=>DCL[k].want,at:k=>DCL[k].at,cap:k=>`It bought a ticket to ${GI[k].cap}.`.replace('..','.'),flag:k=>`The flag there is ${GI[k].flag}.`,wave:()=>'It was waving this flag.',post:k=>`It has a postcard of ${GLM[k].n}.`};
function twoClues(k,l){const post=GLM[k]?['post']:[];if(l===1)return['want',pick(SAME.includes(k)?['wave']:['wave',...post])];
 if(l===2){const a=pick(['want','at']);return[a,pick(['want','at','flag',...post].filter(x=>x!==a&&!(SAME.includes(k)&&['want','post'].includes(x)&&['want','post'].includes(a))))]}
 const a=pick(['at','cap']);return[a,pick(['at','cap','flag','flag',...post].filter(x=>x!==a))]}
function newCase(l){const D=det(),V=LV[l-1],open=ctx.open(),old=D.rec.slice(-Math.floor(open.length*.5)),fresh=shuffle(open.filter(k=>!old.includes(k))),route=[...fresh,...shuffle(old.filter(k=>open.includes(k)))].slice(0,V.n);
 /* hiders he does not have yet come more often */
 const w=HID.map((_,h)=>(h===D.lh?0:ctx.S.owned[id(h)]?1:3));let r=Math.random()*w.reduce((a,b)=>a+b),who=0;for(;who<5;who++){r-=w[who];if(r<0)break}
 const[c,g]=HID[who],sc=HID.findIndex((x,h)=>h!==who&&x[0]===c),sg=HID.findIndex((x,h)=>h!==who&&x[1]===g),rest=[0,1,2,3,4,5].filter(h=>![who,sc,sg].includes(h));
 const tr=shuffle([c,g]);
 /* level 1 has one clue about who it is, so nobody else may share that */
 const sus=V.su===3?shuffle([who,...shuffle([0,1,2,3,4,5].filter(h=>h!==who&&!fits(h,tr[0]))).slice(0,2)]):shuffle([who,sc,sg,pick(rest)]);
 const legs=route.slice(1).map((k,i)=>({o:options(k,route[i],V.ch,l,route),c:shuffle([...twoClues(k,l),'who']),p:shuffle([0,1,2,3,4,5]).slice(0,3),t:tr[i]}));
 return{l,route,who,sus,legs,i:0,ph:'call',got:[],x:[],bad:[],slip:0,hs:shuffle([0,1,2,3,4]).slice(0,V.su)}}
/* a saved case is only used when everything in it still exists */
const okCase=C=>C&&C.route&&LV[C.l-1]&&C.route.every(k=>DCL[k]&&window.WORLD.pos[k])&&C.legs.length===C.route.length-1;

/* ---- drawings ---- */
const svg=(s,b='0 0 120 120')=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const PLACE=[['Market','<path d="M16 52h88v58H16z" fill="#c98a55"/><path d="M16 78h88v32H16z" fill="#a8683a"/><g><path d="M8 26h21v28a10 10 0 0 1-21 0z" fill="#e2525c"/><path d="M29 26h21v28a10 10 0 0 1-21 0z" fill="#fff6e2"/><path d="M50 26h20v28a10 10 0 0 1-20 0z" fill="#e2525c"/><path d="M70 26h21v28a10 10 0 0 1-21 0z" fill="#fff6e2"/><path d="M91 26h21v28a10 10 0 0 1-21 0z" fill="#e2525c"/></g><circle cx="34" cy="76" r="8" fill="#ff9e58"/><circle cx="50" cy="76" r="8" fill="#ff9e58"/><circle cx="72" cy="76" r="8" fill="#8ac926"/><circle cx="88" cy="76" r="8" fill="#8ac926"/>'],
 ['Airport','<path d="M10 66h100v44H10z" fill="#e8edf8"/><path d="M10 66h100v9H10z" fill="#5b8fd6"/><path d="M20 82h16v14H20zM42 82h16v14H42z" fill="#9ad8f5"/><path d="M80 24h16v44H80z" fill="#c3cde6"/><path d="M70 12h36l-5 20H75z" fill="#27406f"/><path d="M75 16h26l-2 9H77z" fill="#bfe8f8"/><path d="M64 82h16v28H64z" fill="#27406f"/><path d="M12 38l26-8 14-14 8 1-8 15 12-3 5-7 5 1-3 11-40 13-18-3z" fill="#fff" stroke="#9fb0d2" stroke-width="2"/>'],
 ['Train station','<path d="M12 50h96v60H12z" fill="#d9705a"/><path d="M4 52 60 14l56 38z" fill="#7a3a4a"/><circle cx="60" cy="40" r="11" fill="#fff" stroke="#ffc93c" stroke-width="4"/><path d="M60 40v-7M60 40l5 3" stroke="#16204f" stroke-width="3" stroke-linecap="round"/><path d="M44 110V82a16 16 0 0 1 32 0v28z" fill="#4a2434"/><path d="M20 66h15v18H20zM85 66h15v18H85z" fill="#ffe39a"/>'],
 ['Library','<path d="M12 98h96v12H12z" fill="#c9bfae"/><path d="M8 46 60 16l52 30z" fill="#efe6d6" stroke="#b9a98c" stroke-width="3"/><path d="M14 46h92v8H14z" fill="#d8ccb6"/><g fill="#fff8ea" stroke="#b9a98c" stroke-width="2"><path d="M20 54h12v44H20zM42 54h12v44H42zM66 54h12v44H66zM88 54h12v44H88z"/></g><path d="M48 28q6-3 12 1 6-4 12-1v12q-6-3-12 1-6-4-12-1z" fill="#5b8fd6"/>'],
 ['Café','<path d="M14 44h92v66H14z" fill="#8bbf8a"/><path d="M8 30h104l-7 22H15z" fill="#fff"/><path d="M8 30h17l-2 22h-8zM42 30h17v22H43zM76 30h17l-3 22H77z" fill="#3f9b56"/><path d="M24 62h32v28H24z" fill="#ffe9b8"/><path d="M68 62h26v48H68z" fill="#5d3b2a"/><circle cx="88" cy="88" r="3" fill="#ffd23f"/><path d="M32 70h14v8a7 7 0 0 1-14 0zM46 71h3a3 3 0 0 1 0 6h-3" fill="#c98a55"/>'],
 ['Park','<ellipse cx="60" cy="106" rx="54" ry="10" fill="#6cc96a"/><path d="M28 104V66h9v38z" fill="#7a5236"/><circle cx="32" cy="46" r="27" fill="#3f955a"/><circle cx="24" cy="36" r="12" fill="#7ccb84"/><path d="M58 82h50v8H58zM58 70h50v7H58z" fill="#c98a55"/><path d="M64 90v16M102 90v16" stroke="#5d6a86" stroke-width="5"/><circle cx="84" cy="30" r="15" fill="#ff6b6b"/><path d="M84 45q-5 10 0 22" stroke="#fff" stroke-width="2.500" fill="none"/>']];
const COV=[3,12,40,5,6];
/* the place Max is in: its landmark, or green hills with its flag */
const back=k=>GLM[k]?ctx.land(k):`<svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="240" height="180" fill="#8fd3ff"/><circle cx="198" cy="34" r="17" fill="#ffe066"/><g fill="#fff" opacity=".9"><ellipse cx="48" cy="38" rx="24" ry="8"/><ellipse cx="62" cy="33" rx="15" ry="9"/><ellipse cx="146" cy="26" rx="19" ry="6"/></g><path d="M0 118Q50 74 110 108T240 92v88H0z" fill="#7bc77a"/><path d="M0 138Q70 104 140 130T240 122v58H0z" fill="#5fb562"/><path d="M118 126V46" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><image href="${window.WORLD.flags[k]}" x="120" y="47" width="52" height="39"/></svg>`;
const PAW='<g fill="#7a4a34"><ellipse cx="50" cy="66" rx="20" ry="17"/><ellipse cx="22" cy="44" rx="9" ry="12"/><ellipse cx="41" cy="28" rx="9" ry="12"/><ellipse cx="62" cy="28" rx="9" ry="12"/><ellipse cx="80" cy="44" rx="9" ry="12"/></g>';

/* ---- playing ---- */
function make(l){const D=det(),C=okCase(D.cur)?D.cur:(D.cur=newCase(l)),R0={place:'geo',txt:'Detective case',tag:`${C.route.length} countries`,hold:1,k:C.route[0]};let line='';R0.say=()=>line;
 R0.mount=(el,api)=>{let lock=false;const alive=()=>ctx.R()===R0&&el.isConnected,wait=(ms,f)=>setTimeout(()=>{if(alive())f()},ms);
  R0.lvl=C.l;
  const speak=(t,force)=>{line=t;ctx.say(ctx.spoken(t),force)},save=()=>ctx.save(),here=()=>C.route[C.i],next=()=>C.route[C.i+1],leg=()=>C.legs[C.i],last=()=>C.i===C.route.length-1;
  const trait=t=>WHO[t][C.l>2?1:0],whoT=()=>[...C.legs.slice(0,C.i).map(g=>g.t),...(!last()&&C.got.some(j=>leg().c[j]==='who')?[leg().t]:[])];
  const left=()=>C.sus.filter(h=>!C.x.includes(h)),todo=()=>left().some(h=>whoT().some(t=>!fits(h,t)));
  const wText=c=>c==='who'?trait(leg().t):TXT[c](next()),pics=C.l<3;
  const pic=c=>c==='who'?(C.l>2?'👀':WHO[leg().t][2]):c==='wave'?gFlag(next(),''):c==='post'&&pics?ctx.land(next()):{want:pics?DCL[next()].e:'💬',at:'🧭',cap:'🎫',flag:'🚩',post:'🖼️'}[c];
  /* notebook: the clues for this flight, then everything known about who it is */
  function book(){const w=[];if(C.ph!=='find'&&C.ph!=='call'&&!last()){C.got.forEach(j=>{const c=leg().c[j];if(c!=='who')w.push([pic(c),wText(c)])});if(C.ex)w.push([{want:pics?DCL[next()].e:'💬',at:'🧭',cap:'🎫'}[C.ex],TXT[C.ex](next())])}
   const h=whoT().map(t=>[C.l>2?'👀':WHO[t][2],trait(t)]),row=(x,c)=>`<button class="dcl ${c}"><i>${x[0]}</i><span>${esc(x[1])}</span></button>`;
   return `<div class="dnb"><b>My notebook${C.ph==='map'?'<button class="dlk">📔 Look it up</button>':''}</b>${w.length?`<small>Where did it go?</small>${w.map(x=>row(x,'')).join('')}`:''}${h.length?`<small>Who is it?</small>${h.map(x=>row(x,'w')).join('')}`:''}${w.length||h.length?'':'<p>Your clues will go here.</p>'}</div>`}
  const card=h=>`<button class="dsu${C.x.includes(h)?' x':''}" data-h="${h}" aria-label="${MON[id(h)].name}${C.x.includes(h)?', crossed off':''}">${ctx.plain(id(h))}<b>${MON[id(h)].name}</b></button>`;
  const susp=()=>`<div class="dsr"><span>Who is hiding?</span>${C.sus.map(card).join('')}</div>`;
  const msg=(t,c)=>{const m=el.querySelector('#msg');if(m){m.textContent=t;m.style.color=c||''}};
  function frame(stage){const t={call:'A new case!',clue:`Look for clues in <b>${esc(gThe(here()))}</b>`,map:'Where did it go next?',find:`It is hiding in <b>${esc(gThe(here()))}</b>! Find it.`}[C.ph];
   el.innerHTML=`<div class="det ${C.ph}"><div class="dhd"><button class="ptspk" aria-label="Hear it">🔊</button><span class="dti">${t}</span><span class="dst">${C.route.map((k,i)=>i<=C.i?`<i>${gFlag(k,'')}</i>`:'<i>?</i>').join('')}</span></div><div class="dmd"><div class="gst">${stage||''}</div>${book()}</div><div id="msg"></div>${susp()}</div>`;
   el.querySelector('.ptspk').onclick=()=>{ctx.ac();speak(line,true)};wire()}
  function wire(){el.querySelectorAll('.dcl').forEach(b=>b.onclick=()=>{ctx.ac();ctx.say(ctx.spoken(b.querySelector('span').textContent),true)});
   el.querySelectorAll('.dsu').forEach(b=>b.onclick=()=>{ctx.ac();cross(+b.dataset.h,b)});const k=el.querySelector('.dlk');if(k)k.onclick=()=>{ctx.ac();ctx.SFX.tap();look()}}
  function redraw(){const n=el.querySelector('.dnb'),s=el.querySelector('.dsr');n.outerHTML=book();s.outerHTML=susp();wire();el.querySelector('.dsr').classList.toggle('go',todo())}
  /* crossing off: only a critter that does not fit a clue can go */
  function cross(h,b){if(C.x.includes(h)||lock||C.ph==='find')return;const t=whoT();if(!t.length){ctx.SFX.tap();msg('First, find a clue about who it is.');return}
   if(t.every(x=>fits(h,x))){ctx.SFX.bad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');msg(`${MON[id(h)].name} fits the clue. Keep it!`,'#c2410c');ctx.say('This one fits the clue. Keep it!');return}
   C.x.push(h);save();ctx.SFX.good();redraw();
   if(!todo()){const n=left().length;msg(n===1?'Only one is left. You know who it is!':`${n} are left.`,'#2f9e44');ctx.say(n===1?'Only one is left. You know who it is!':'Good thinking!');ready()}else msg('Good! Who else does not fit?','#2f9e44')}

  /* 1: the call */
  function call(){const n=det().n,nb=BDG.find(b=>b[0]>n),bd=badge(n);
   frame(`<div class="dbk">${back(here())}</div><div class="dcall"><div class="dq">${C.sus.map(h=>`<i>${ctx.plain(id(h))}</i>`).join('')}</div><p>A mystery critter is hiding somewhere in the world!</p><p>It was last seen in <b>${esc(gThe(here()))}</b>.</p><button class="big" id="dGo">Take the case ▶</button><small>${bd?`${bd[2]} ${bd[1]} · `:''}${n} case${n===1?'':'s'} solved${nb?` · next badge at ${nb[0]}`:''}</small></div>`);
   const t=`A mystery critter is hiding somewhere in the world! It was last seen in ${gThe(here())}.`;line=t;wait(400,()=>{if(C.ph==='call')speak(t)});
   el.querySelector('#dGo').onclick=()=>{ctx.ac();ctx.SFX.tap();C.ph='clue';save();draw()}}

  /* 2: three places to search */
  const wit=()=>{const o=ctx.owned().filter(i=>i<ctx.base||i>=ctx.base+6),s=o.length>2?o:[0,12,24];C.wt=C.wt&&C.wt.length===3?C.wt:shuffle(s).slice(0,3);return C.wt};
  function clue(){const W=wit(),L=leg();
   frame(`<div class="dbk">${back(here())}</div><div class="dbub" hidden></div><div class="dpl">${L.p.map((p,j)=>`<button data-j="${j}" class="${C.got.includes(j)?'ok':''}"><span class="dwt">${ctx.plain(W[j])}</span><span class="dbd">${svg(PLACE[p][1])}</span><b>${C.got.includes(j)?'✓ ':''}${PLACE[p][0]}</b></button>`).join('')}</div><button class="big dmp" hidden>Open the map ▶</button>`);
   line=`Look for clues in ${gThe(here())}.`;if(!C.got.length)wait(350,()=>{if(!C.got.length)speak(line)});msg(C.got.length<3?'Tap a place to search it.':'');
   el.querySelectorAll('.dpl button').forEach(b=>b.onclick=()=>{if(lock)return;ctx.ac();const j=+b.dataset.j,c=L.c[j],nw=!C.got.includes(j);if(nw){C.got.push(j);save();b.classList.add('ok');b.querySelector('b').textContent='✓ '+PLACE[L.p[j]][0];ctx.SFX.good();redraw()}else ctx.SFX.tap();
    el.querySelectorAll('.dpl button').forEach(x=>x.classList.toggle('up',x===b));const q=el.querySelector('.dbub');q.hidden=false;q.style.setProperty('--x',(j*2+1)/6*100+'%');q.innerHTML=`<i>${pic(c)}</i><span>${esc(wText(c))}</span>`;q.style.animation='none';void q.offsetWidth;q.style.animation='';
    speak(wText(c));if(nw)tell(c);ready()});
   el.querySelector('.dmp').onclick=()=>{ctx.ac();ctx.SFX.tap();C.ph='map';save();draw()};redraw();ready()}
  const tell=c=>msg(c==='who'?'Who does not fit this clue? Cross them off!':todo()?'Who does not fit the clue? Cross them off!':C.got.length<3?'A clue! Now search another place.':'You have all the clues!');
  function ready(){if(C.ph!=='clue')return;const b=el.querySelector('.dmp'),ok=C.got.length===3&&!todo();if(b)b.hidden=!ok;if(C.got.length===3&&todo())msg('Who does not fit the clue? Cross them off!')}

  /* 3: the map */
  function map(){frame();const st=el.querySelector('.gst'),L=leg();let G2=null;
   const pins=D=>{const B=[];L.o.forEach(k=>{const[x,y]=D.C(k),e=document.createElement('button');e.className='dpin'+(C.bad.includes(k)?' off':'')+(C.bad.length>1&&k===next()?' help':'');e.dataset.k=k;e.innerHTML=(pics?gFlag(k,''):'')+`<b>${esc(gCap(gNm(k)))}</b>`;st.appendChild(e);const w=e.offsetWidth,h=e.offsetHeight;
     /* the tag goes above its country, or to the nearest free spot when another tag is there */
     const cx=q=>Math.max(6,Math.min(D.W-w-6,q)),spots=[[cx(x-w/2),y-h-13,'up'],[cx(x-w/2),y+13,'dn'],[x+14,y-h/2,''],[x-w-14,y-h/2,'']];for(const dy of[1,-1,2,-2,3,-3])for(const dx of[0,1,-1])spots.push([cx(x-w/2+dx*(w+8)),y-h/2+dy*(h+5),'']);
     const free=([p,q])=>p>=2&&p+w<=D.W-2&&q>=2&&q+h<=D.H-2&&!B.some(o=>p<o[0]+o[2]+3&&p+w+3>o[0]&&q<o[1]+o[3]+3&&q+h+3>o[1]),[a,b,way]=spots.find(free)||spots[0],dn=way==='dn';if(!way)e.classList.add('na');
     B.push([a,b,w,h]);e.style.left=a+'px';e.style.top=b+'px';e.style.setProperty('--t',Math.max(16,Math.min(w-16,x-a))+'px');if(dn)e.classList.add('dn');e.onclick=()=>{ctx.ac();choose(k,e)}})};
   G2=ctx.stage(st,{view:ctx.fit([here(),...L.o],100,80,430),home:here(),over:pins});C.route.slice(0,C.i+1).forEach(k=>{const p=ctx.path(k);if(p)p.classList.add('hl')});
   line='Where did it go next?';wait(300,()=>speak(line));msg(C.bad.length?`No paw prints in ${gThe(C.bad[C.bad.length-1])}. Here is one more clue.`:'Read your clues, then tap a country.');
   const choose=(k,e)=>{if(lock||C.bad.includes(k))return;
    if(k===next()){lock=true;ctx.mark(k,!C.bad.length);st.querySelectorAll('.dpin').forEach(p=>p.remove());msg('');
     G2.fly(k,()=>{if(!alive())return;const D=G2.D,[x,y]=D.C(k),p=document.createElement('div');p.className='dpaw';p.innerHTML=[0,1,2].map(()=>svg(PAW,'0 0 100 90')).join('');p.style.left=x+'px';p.style.top=y+'px';st.appendChild(p);
      C.i++;C.ph=last()?'find':'clue';C.got=[];C.bad=[];delete C.ex;delete C.wt;save();const t=last()?'Paw prints! It is hiding here!':'Paw prints! It was here!';msg(t,'#2f9e44');speak(t);ctx.SFX.good();wait(2300,()=>{lock=false;draw()})});return}
    C.bad.push(k);C.slip++;ctx.miss(`${gNm(next())} (case)`,gNm(k));e.classList.add('off');ctx.SFX.bad();if(!C.ex)C.ex=['want','at','cap'].find(c=>!L.c.includes(c)&&!(c==='want'&&L.c.includes('post')&&SAME.includes(next())))||'cap';save();redraw();
    const t=`No paw prints in ${gThe(k)}.`,one=C.bad.length===1;msg(t+(one?' Here is one more clue.':' Look at the glowing one!'),'#c2410c');speak(one?`${t} Here is one more clue. ${TXT[C.ex](next())}`:t);
    if(C.bad.length>1)st.querySelector(`.dpin[data-k="${next()}"]`).classList.add('help')};
   R0.go=()=>choose(next(),st.querySelector(`.dpin[data-k="${next()}"]`))}
  /* the almanac: a page for each country on the map */
  function look(){const o=document.createElement('div'),L=leg();o.className='dalm';o.innerHTML=`<div>${L.o.map(k=>`<section>${gFlag(k,'')}<div><b>${esc(cap(k))}</b><span>${GCT[GI[k].ct][0]} · capital: ${esc(GI[k].cap)}</span><p>${esc(GI[k].fact)}</p></div>${GLM[k]?`<figure>${ctx.land(k)}<small>${esc(gCap(GLM[k].n))}</small></figure>`:''}</section>`).join('')}<button class="big">Close</button></div>`;el.querySelector('.det').appendChild(o);o.querySelector('.big').onclick=()=>{ctx.SFX.tap();o.remove()};o.onclick=e=>{if(e.target===o)o.remove()}}

  /* 4: the critters hide, and Max finds the right one */
  function find(){const S5=C.hs;frame(`<div class="dbk">${back(here())}</div><div class="dhs">${[0,1,2,3,4].map(s=>{const j=S5.indexOf(s),h=C.sus[j],p=COV[s];return `<button data-s="${s}" ${j>=0?`data-h="${h}"`:''} style="--d:${(s*1.7%2.6).toFixed(1)}s" aria-label="${PROPS[p][0]}">${j>=0?`<span class="dhc">${ctx.plain(id(h))}</span>`:''}<span class="dcv">${svg(PROPS[p][1])}</span></button>`}).join('')}</div>`);
   line=`It is hiding in ${gThe(here())}! Find the critter that fits all your clues!`;wait(300,()=>speak(line));msg(whoT().map(trait).join(' '));
   el.querySelectorAll('.dhs button').forEach(b=>b.onclick=()=>{if(lock)return;ctx.ac();if(b.dataset.h==null){ctx.SFX.tap();b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig');msg('Nobody is hiding here.');return}
    const h=+b.dataset.h;if(h===C.who){lock=true;b.classList.add('out');ctx.SFX.fanfare();ctx.confetti(40);const t=`You found me! I'm ${MON[id(h)].name}!`;msg(t,'#2f9e44');speak(t);wait(2600,done);return}
    if(b.classList.contains('shy'))return;C.slip++;save();ctx.SFX.bad();b.classList.add('shy');const bad=whoT().find(t=>!fits(h,t));msg('Not me! Look at your clues.','#c2410c');ctx.say('Not me! Look at your clues.');const cl=[...el.querySelectorAll('.dcl.w')][whoT().indexOf(bad)];if(cl)cl.classList.add('hit');
    if(el.querySelectorAll('.dhs .shy').length>1)el.querySelector(`.dhs [data-h="${C.who}"]`).classList.add('help')});
   R0.go=()=>el.querySelector(`.dhs [data-h="${C.who}"]`).click()}

  /* 5: solved */
  function done(){const D=det(),S=ctx.S,i=id(C.who),had=S.owned[i]|0,stars=C.slip===0?3:C.slip<=2?2:1,was=badge(D.n);S.owned[i]=had+1;D.n++;D.f[C.who]=(D.f[C.who]|0)+1;D.lh=C.who;D.rec=[...D.rec,...C.route].slice(-60);D.low=stars===1?(D.low|0)+1:0;delete D.cur;
   const bd=badge(D.n),nb=BDG.find(b=>b[0]>D.n),up=bd!==was,n=had+1,m=MON[i],copy=!had?'New critter! It joined your collection.':n===3?'It is now Shiny!':n===6?'It is now Golden!':n<3?`Copy ${n} of 3 to Shiny`:n<6?`Copy ${n} of 6 to Golden`:'It is already Golden!';
   R0.coins=5+5*stars;
   el.innerHTML=`<div class="det won"><div class="panel"><div id="msg"></div><h2>Case solved!</h2><div class="dwn"><div class="dbig">${ctx.art(i,n>=6?2:n>=3?1:0)}</div><div><b class="dnm">${m.name}</b><div class="dcp">${copy}</div><div class="hstars">${'⭐'.repeat(stars)}<span>${'⭐'.repeat(3-stars)}</span></div><div class="dst">${C.route.map(k=>`<i>${gFlag(k,'')}</i>`).join('<em>›</em>')}</div>
    <p>${up?`<b>${bd[2]} You are ${bd[1]==='Inspector'?'an':'a'} ${bd[1]} now!</b>`:`${bd[2]} ${bd[1]} · ${D.n} cases solved${nb?` · next badge at ${nb[0]}`:''}`}</p>${stars<3?'<p class="small">Fly the right way every time for 3 stars.</p>':''}</div></div><div class="row"><button class="big alt" id="dEnd">Done</button><button class="big" id="dNext">Next case ▶</button></div></div></div>`;
   api.setMiss(3-stars);api.win();line=`${m.name}. ${m.fact}`;if(up)wait(500,()=>ctx.confetti(60));
   wait(1700,()=>ctx.say(up?`You are ${bd[1]==='Inspector'?'an':'a'} ${bd[1]} now!`:!had?`${m.name} joined your collection!`:n===3?`${m.name} is now Shiny!`:n===6?`${m.name} is now Golden!`:line));
   el.querySelector('#dNext').onclick=()=>{ctx.ac();ctx.SFX.tap();if(R0.next)R0.next()};el.querySelector('#dEnd').onclick=()=>{ctx.ac();ctx.SFX.tap();ctx.leave()}}
  function draw(){({call,clue,map,find})[C.ph]()}
  R0.C=C;draw()};
 return R0}

/* every line the game can say, for tools/voice */
function lines(){const L=['A mystery critter is hiding somewhere in the world!','Where did it go next?','Paw prints! It was here!','Paw prints! It is hiding here!','Find the critter that fits all your clues!','Not me! Look at your clues.','This one fits the clue. Keep it!','Only one is left. You know who it is!','Good thinking!','Here is one more clue.','It was waving this flag.'];
 Object.keys(DCL).forEach(k=>{L.push(`It was last seen in ${gThe(k)}.`,`Look for clues in ${gThe(k)}.`,`No paw prints in ${gThe(k)}.`,`It is hiding in ${gThe(k)}!`,TXT.want(k),TXT.at(k),TXT.cap(k),TXT.flag(k));if(GLM[k])L.push(TXT.post(k))});
 Object.values(WHO).forEach(w=>L.push(w[0],w[1]));BDG.forEach(b=>L.push(`You are ${b[1]==='Inspector'?'an':'a'} ${b[1]} now!`));
 HID.forEach((_,h)=>{const n=MON[id(h)].name;L.push(`You found me! I'm ${n}!`,`${n} joined your collection!`)});return L}
/* the hiders and badges in the Critter Book */
function book(card){const D=det();return `<h3 style="grid-column:1/-1;margin:6px 0 0">Hide-and-seek critters ${HID.filter((_,h)=>ctx.S.owned[id(h)]).length}/6</h3>`+HID.map((_,h)=>card(MON[id(h)],'Critter Detective')).join('')}
function badges(){const n=det().n;return `<h3 style="grid-column:1/-1;margin:6px 0 0">Detective badges · ${n} case${n===1?'':'s'} solved</h3>`+BDG.map(b=>`<div class="hbadge" style="--r:#2b5f8a"><div class="hbi">${n>=b[0]?b[2]:'⚪'}</div><b>${b[1]}</b><span class="small">${b[0]} case${b[0]>1?'s':''}</span></div>`).join('')}
return{make,lines,book,badges,det,newCase,DCL,LV,HID,MAX,fits,TXT,clash,WHO}};
