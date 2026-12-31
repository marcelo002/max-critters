/* Critter Detective: a critter plays hide-and-seek around the world. Max finds clues in each country, works out where it
   flew next and which critter it is, and finds it at the last stop.
   index.html calls critterDetective(ctx) once and uses make(level), lines(), book() and parent(). One round is one case.
   Levels 1 to 3: every clue points to one country. Level 4 and up: a clue fits several countries and only all of them together
   leave one, one clue is in a locked suitcase, and each suspect has a number. From level 5 the ticket price is a clue too.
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
const HID=[['blue','hat'],['blue','scarf'],['orange','hat'],['orange','glasses'],['green','glasses'],['green','scarf'],
 /* only from level 4 */['blue','glasses'],['orange','scarf'],['green','hat']];
const WHO={blue:['It is blue.','It is the same color as the sea.','🔵'],orange:['It is orange.','It is the same color as a carrot.','🟠'],green:['It is green.','It is the same color as grass.','🟢'],
 hat:['It wears a hat.','It wears something on its head.','🎩'],glasses:['It wears glasses.','It wears something that helps it see.','👓'],scarf:['It wears a scarf.','It wears something around its neck.','🧣']};
/* level 4 and up: more clues about who, some about the number on the card. text | picture | test on the number */
const NUM={even:['Its number is even.',n=>n%2===0],odd:['Its number is odd.',n=>n%2===1],big:['Its number is bigger than 50.',n=>n>50],small:['Its number is smaller than 50.',n=>n<50],
 by5:['You say its number when you count by 5.',n=>n%5===0],by3:['You can divide its number by 3.',n=>n%3===0,5],by4:['You can divide its number by 4.',n=>n%4===0,5],
 up:['The first digit of its number is smaller than the second.',n=>Math.floor(n/10)<n%10,5],sum:['The two digits of its number add up to more than 10.',n=>Math.floor(n/10)+n%10>10,5],by7:['You can divide its number by 7.',n=>n%7===0,6]};
const NOT={'!blue':'It is not the color of the sea.','!orange':'It is not the color of a carrot.','!green':'It is not the color of grass.','!hat':'It has nothing on its head.','!glasses':'It does not wear glasses.','!scarf':'It has nothing around its neck.'};
/* does hider h, with number n, fit clue t? */
const fitN=(h,n,t)=>NUM[t]?NUM[t][1](n):t[0]==='!'?!fits(h,t.slice(1)):fits(h,t);
const id=h=>ctx.base+h,fits=(h,t)=>HID[h].includes(t);
/* badges: cases solved and name */
const BDG=[[1,'Rookie','🔰'],[5,'Detective','🔍'],[15,'Inspector','🎖️'],[30,'Chief Detective','🏆']];
const badge=n=>BDG.filter(b=>n>=b[0]).pop();
const LV=[{n:2,ch:3,su:3},{n:3,ch:3,su:4},{n:3,ch:4,su:4},
 /* wc: where clues in each country, bud: chance that one more is about the ticket price, m: how hard the math is */
 {n:5,ch:6,su:8,wc:2,bud:0,m:1},{n:5,ch:7,su:8,wc:2,bud:.5,m:2},{n:6,ch:8,su:8,wc:2,bud:1,m:3},{n:6,ch:8,su:8,wc:2,bud:1,m:4}],START=4,MAX=LV.length;
function det(){const D=ctx.S.det=ctx.S.det||{};D.n=D.n|0;D.f=D.f||{};D.rec=D.rec||[];
 /* the first three levels were too easy, so everyone starts at level 4 once */
 if((D.v|0)<2){const st=ctx.gs('gd');if(st.lvl<START){st.lvl=START;st.hist=[]}st.place={l:1,done:1};if(D.cur&&D.cur.l<START)delete D.cur;D.v=2;ctx.save()}
 return D}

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
function newCase(l){if(LV[l-1].wc)return hardCase(l);const D=det(),V=LV[l-1],open=ctx.open(),old=D.rec.slice(-Math.floor(open.length*.5)),fresh=shuffle(open.filter(k=>!old.includes(k))),route=[...fresh,...shuffle(old.filter(k=>open.includes(k)))].slice(0,V.n);
 /* hiders he does not have yet come more often */
 const w=HID.slice(0,6).map((_,h)=>(h===D.lh?0:ctx.S.owned[id(h)]?1:3));let r=Math.random()*w.reduce((a,b)=>a+b),who=0;for(;who<5;who++){r-=w[who];if(r<0)break}
 const[c,g]=HID[who],sc=HID.findIndex((x,h)=>h!==who&&x[0]===c),sg=HID.findIndex((x,h)=>h!==who&&x[1]===g),rest=[0,1,2,3,4,5].filter(h=>![who,sc,sg].includes(h));
 const tr=shuffle([c,g]);
 /* level 1 has one clue about who it is, so nobody else may share that */
 const sus=V.su===3?shuffle([who,...shuffle([0,1,2,3,4,5].filter(h=>h!==who&&!fits(h,tr[0]))).slice(0,2)]):shuffle([who,sc,sg,pick(rest)]);
 const legs=route.slice(1).map((k,i)=>({o:options(k,route[i],V.ch,l,route),c:shuffle([...twoClues(k,l),'who']),p:shuffle([0,1,2,3,4,5]).slice(0,3),t:tr[i]}));
 return{l,route,who,sus,legs,i:0,ph:'call',got:[],x:[],bad:[],slip:0,hs:shuffle([0,1,2,3,4]).slice(0,V.su)}}

/* ---- level 4 and up: clues that only work together ---- */
/* colors on each flag: surely there | too small to count either way (r red, w white, u blue, g green, y yellow, k black, o orange) */
const FC=Object.fromEntries(`us rwu,br gyu w,ca rw,mx grw oyu,fr uwr,it gwr,jp wr,eg rkw yo,gb rwu,es ry owu,pt rg ywuo,de rk yo,gr uw,nl urw,ie gwo,ch rw,ar uw oy,pe rw,cl rwu,co yur,cu urw,jm ygk,cr urw,ec yur ogwk,cn ry o,in gowu,kr wkru,th ruw,vn ry o,np ruw,tr rw,ae rgwk,ke krgw,ma rg,ng gw,gh rgyk o,et gryu o,mg wrg,za gruwky o,tz kguy,au uwr,nz urw,fj urw ygok,is urw,no ruw,se uy o,dk rw,fi wu`.split(',').map(x=>{const[k,a,b='']=x.split(' ');return[k,[a,b]]}));
const CN={r:'red',w:'white',u:'blue',g:'green',y:'yellow',k:'black',o:'orange'},has=(l,k,m='')=>l.split(' ').includes(k)?true:m.split(' ').includes(k)?null:false;
/* each test says true, false, or null when a child could argue about it. null countries are never offered with that clue */
const GEO={star:['There is a star on its flag.','🚩',k=>has('us br cn vn cl cu gh ma au nz et tr',k,'np')],cross:['There is a cross on its flag.','🚩',k=>has('gb ch gr no se dk fi is',k,'au nz fj jm es pt')],
 isl:['It is an island, or a group of islands.','🏝️',k=>has('jp gb ie cu jm mg nz fj is',k,'au dk gr ec')],eq:['The equator goes through it.','🌐',k=>has('br co ec ke',k)],sou:['It is south of the equator.','🌐',k=>has('ar pe cl mg za tz au nz fj',k,'br co ec ke')],
 spa:['People speak Spanish there.','💬',k=>has('mx es ar pe cl co cu cr ec',k,'us ma')],dry:['It does not touch the ocean.','⛰️',k=>has('ch np et',k)]};
const DIR={n:['north',0,-1],s:['south',0,1],e:['east',1,0],w:['west',-1,0]};
/* one where clue: family | text | picture | does country k fit, when the last stop is h */
function WC(c){const[a,b]=c.split(':');
 if(a==='ct'||a==='nct')return{f:'ct',t:`It is ${a==='nct'?'not ':''}in ${GCT[b][0]}.`,e:'🌍',ok:k=>(k==='tr'&&'as eu'.includes(b))||(k==='eg'&&b==='as')?null:(GI[k].ct===b)===(a==='ct')};
 if(a==='dir'){const[n,x,y]=DIR[b];return{f:'dir',t:`It is farther ${n} than where you are now.`,e:'🧭',ok:(k,h)=>{const P=window.WORLD.pos,dx=P[k].x-P[h].x,d=dx*x+(P[k].y-P[h].y)*y;return x&&Math.abs(dx)>430?null:d>35?true:d<-8?false:null}}}
 if(a==='fl'||a==='nfl')return{f:'fl',t:a==='fl'?`There is ${CN[b]} on its flag.`:`There is no ${CN[b]} on its flag.`,e:'🚩',ok:k=>FC[k][0].includes(b)?a==='fl':FC[k][1].includes(b)?null:a==='nfl'};
 if(a==='cap')return{f:'cap',t:`Its capital city starts with the letter ${b}.`,e:'🏛️',ok:k=>k==='za'?null:GI[k].cap[0]===b};
 if(a==='len')return{f:'len',t:`Its name has ${b} letters.`,e:'🔤',ok:k=>/^\p{L}+$/u.test(gNm(k))?gNm(k).length===+b:null};
 if(a==='bud')return{f:'bud',t:`It had only ${b} coins for its ticket.`,e:'🪙'};
 const g=GEO[a];return{f:a==='star'||a==='cross'?'fl':'geo',t:g[0],e:g[1],ok:g[2]}}
const ALL=(()=>{const K=Object.keys(DCL),L=[...Object.keys(GCT).map(x=>[4,'ct:'+x]),...Object.keys(DIR).map(x=>[4,'dir:'+x]),...'ruwgyko'.split('').map(x=>[4,'fl:'+x]),...'rwugy'.split('').map(x=>[5,'nfl:'+x]),...Object.keys(GEO).map(x=>[4,x]),...['eu','as','af'].map(x=>[6,'nct:'+x])];
 const cs=[...new Set(K.map(k=>GI[k].cap[0]))].filter(c=>K.filter(k=>k!=='za'&&GI[k].cap[0]===c).length>1),ls=[...new Set(K.map(gNm).filter(n=>/^\p{L}+$/u.test(n)).map(n=>n.length))].filter(n=>K.filter(k=>gNm(k).length===n&&/^\p{L}+$/u.test(gNm(k))).length>1);
 return[...L,...cs.map(c=>[5,'cap:'+c]),...ls.map(n=>[5,'len:'+n])]})();
const BUD=[40,50,60,70,80,90],ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
/* a ticket price from lo to hi, written as a problem */
function price(m,lo,hi){for(;;){let t,n;if(m<=2){const a=ri(11,Math.max(12,hi-9)),b=ri(6,45);t=`${a} + ${b}`;n=a+b}else if(m===3){const a=ri(3,12),b=ri(3,9);t=`${a} × ${b}`;n=a*b}else{const a=ri(3,9),b=ri(3,9),c=ri(2,15),q=Math.random()<.5;t=`${a} × ${b} ${q?'+':'−'} ${c}`;n=a*b+(q?c:-c)}if(n>=lo&&n<=hi)return{t,n}}}
/* the lock on the suitcase */
function mathLock(m){const f=pick([[()=>{const a=ri(23,68),b=ri(14,99-a);return[`${a} + ${b}`,a+b]},()=>{const a=ri(41,98),b=ri(13,a-12);return[`${a} − ${b}`,a-b]},()=>{const a=ri(3,9),b=ri(3,9);return[`${a} × ${b}`,a*b]}],
  [()=>{const a=ri(4,9),b=ri(4,12);return[`${a} × ${b}`,a*b]},()=>{const a=ri(3,9),b=ri(3,9);return[`${a*b} ÷ ${a}`,b]},()=>{const a=ri(3,9),b=ri(3,9),c=ri(3,19);return[`${a} × ${b} + ${c}`,a*b+c]}],
  [()=>{const a=ri(4,9),b=ri(4,12);return[`${a} × ? = ${a*b}`,b]},()=>{const a=ri(4,9),b=ri(4,9),c=ri(3,15);return[`${a} × ${b} − ${c}`,a*b-c]},()=>{const a=ri(3,9),b=ri(3,9),c=ri(6,30);return[`${a*b} ÷ ${a} + ${c}`,b+c]}],
  [()=>{const a=ri(3,9),b=ri(4,12),c=ri(2,15);return[`? × ${a} + ${c} = ${a*b+c}`,b]},()=>{const a=ri(2,9),b=ri(2,6),c=ri(3,9);return[`(${a} + ${b}) × ${c}`,(a+b)*c]},()=>{const a=ri(12,25),b=ri(3,6);return[`${a} × ${b}`,a*b]}]][m-1]),[t,a]=f();return{t,a}}
/* one flight: clue a and clue b each fit several of the countries. Without a price clue only k fits both; with one, others fit both but cost too much */
function hardLeg(k,here,l,skip,used){const V=LV[l-1],bud=Math.random()<V.bud,pool=Object.keys(DCL).filter(x=>x!==k&&x!==here&&!skip.includes(x)),P=window.WORLD.pos,mine=ALL.filter(c=>c[0]<=l).map(c=>[c[1],WC(c[1])]).filter(c=>c[1].ok(k,here)===true);
 let best=null,bs=-1e9,found=0;const need=l>5?2:1;
 for(let t=0;t<500&&found<14;t++){const f=shuffle([...new Set(mine.map(c=>c[1].f))]).slice(0,2);if(f.length<2)break;const[a,b]=f.map(q=>pick(mine.filter(c=>c[1].f===q)));
  const g={tt:[],tf:[],ft:[],ff:[]};pool.forEach(x=>{const u=a[1].ok(x,here),v=b[1].ok(x,here);if(u!==null&&v!==null)g[(u?'t':'f')+(v?'t':'f')].push(x)});
  const nb=bud?Math.min(2,g.tt.length):0;if((bud&&!nb)||g.tf.length<need||g.ft.length<need)continue;
  const fill=V.ch-1-nb-2*need;let any=0;
  for(let i=0;i<12;i++){const tf=shuffle(g.tf),ft=shuffle(g.ft),tt=shuffle(g.tt).slice(0,nb),more=shuffle([...tf.slice(need,need+2),...ft.slice(need,need+2),...shuffle(g.ff).slice(0,4)]).slice(0,fill);if(more.length<fill)break;any=1;
   const o=[k,...tt,...tf.slice(0,need),...ft.slice(0,need),...more],v=ctx.fit([here,...o],100,80,430),z=Math.min(820/v[2],420/v[3]);let q=Math.random()*20-12*[a,b].filter(c=>used.includes(c[0])).length;
   for(let i=0;i<o.length;i++)for(let j=0;j<i;j++){const A=P[o[i]],B=P[o[j]];if(Math.abs(A.x-B.x)*z<120&&Math.abs(A.y-B.y)*z<50)q-=8}
   if(q>bs){bs=q;best={o,tt,ch:[tf[0],ft[0]],w:[a[0],b[0]]}}}
  found+=any}
 if(!best)return null;
 const L={o:shuffle(best.o),w:best.w};
 if(bud){const B=pick(V.m>2?BUD.slice(0,3):BUD),seen=new Set();L.w.push('bud:'+B);L.pr={};L.o.forEach(x=>{const low=x===k||best.ch.includes(x)||(!best.tt.includes(x)&&Math.random()<.5);let p;do p=price(V.m,low?Math.max(10,B-30):B+2,low?B-1:B+36);while(seen.has(p.n));seen.add(p.n);L.pr[x]=p})}
 return L}
/* who is hiding: numbers for the cards, and one clue for each flight. Every clue takes at least one critter away and only the last one leaves one */
function hardWho(l,D){const V=LV[l-1],N=V.n-1,w=HID.map((_,h)=>h===D.lh?0:ctx.S.owned[id(h)]?1:3);let r=Math.random()*w.reduce((a,b)=>a+b),who=0;for(;who<HID.length-1;who++){r-=w[who];if(r<0)break}
 const keys=[...Object.keys(WHO),...Object.keys(NOT),...Object.keys(NUM).filter(k=>(NUM[k][2]|0)<=l)];
 for(;;){const sus=shuffle([who,...shuffle(HID.map((_,h)=>h).filter(h=>h!==who)).slice(0,V.su-1)]),ns=shuffle(Array.from({length:89},(_,i)=>i+11).filter(n=>n!==50)).slice(0,V.su),num={};sus.forEach((h,i)=>num[h]=ns[i]);
  let left=sus,ts=[];for(const t of shuffle(keys.filter(t=>fitN(who,num[who],t)))){const n=left.filter(h=>fitN(h,num[h],t));if(n.length===left.length)continue;if(ts.length<N-1?n.length<N-ts.length:n.length!==1)continue;ts.push(t);left=n;if(ts.length===N)break}
  if(ts.length===N&&ts.some(t=>NUM[t])&&ts.some(t=>!NUM[t]))return{who,sus,num,ts}}}
function hardCase(l){const D=det(),V=LV[l-1],K=Object.keys(DCL),old=D.rec.slice(-24);
 for(;;){const route=[...shuffle(K.filter(k=>!old.includes(k))),...shuffle(old)].slice(0,V.n),used=[],legs=[];
  for(let i=1;i<route.length;i++){const L=hardLeg(route[i],route[i-1],l,route,used);if(!L)break;used.push(...L.w);legs.push(L)}
  if(legs.length<V.n-1)continue;
  const W=hardWho(l,D);
  legs.forEach((L,i)=>{L.c=shuffle([...L.w,'who']);delete L.w;L.t=W.ts[i];L.p=shuffle([0,1,2,3,4,5]).slice(0,L.c.length);L.lk=ri(0,L.c.length-1);L.q=mathLock(V.m)});
  return{l,route,who:W.who,sus:W.sus,num:W.num,legs,i:0,ph:'call',got:[],x:[],bad:[],slip:0,hh:shuffle([W.who,...shuffle(W.sus.filter(h=>h!==W.who)).slice(0,4)])}}}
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
function make(){const D=det(),l=ctx.gs('gd').lvl,C=okCase(D.cur)?D.cur:(D.cur=newCase(l)),R0={place:'geo',txt:'Detective case',tag:`${C.route.length} countries`,hold:1,k:C.route[0]};let line='';R0.say=()=>line;
 R0.mount=(el,api)=>{let lock=false;const alive=()=>ctx.R()===R0&&el.isConnected,wait=(ms,f)=>setTimeout(()=>{if(alive())f()},ms);
  R0.lvl=C.l;
  const speak=(t,force)=>{line=t;ctx.say(ctx.spoken(t),force)},save=()=>ctx.save(),here=()=>C.route[C.i],next=()=>C.route[C.i+1],leg=()=>C.legs[C.i],last=()=>C.i===C.route.length-1;
  const hard=!!C.num,f1=(h,t)=>hard?fitN(h,C.num[h],t):fits(h,t),trait=t=>NUM[t]?NUM[t][0]:NOT[t]||WHO[t][C.l>2?1:0],whoT=()=>[...C.legs.slice(0,C.i).map(g=>g.t),...(!last()&&C.got.some(j=>leg().c[j]==='who')?[leg().t]:[])];
  const left=()=>C.sus.filter(h=>!C.x.includes(h)),todo=()=>left().some(h=>whoT().some(t=>!f1(h,t)));
  const wText=c=>c==='who'?trait(leg().t):TXT[c]?TXT[c](next()):WC(c).t,pics=C.l<3;
  const wPic=t=>NUM[t]?'🔢':C.l>2?'👀':WHO[t][2],pic=c=>c==='who'?wPic(leg().t):!TXT[c]?WC(c).e:c==='wave'?gFlag(next(),''):c==='post'&&pics?ctx.land(next()):{want:pics?DCL[next()].e:'💬',at:'🧭',cap:'🎫',flag:'🚩',post:'🖼️'}[c];
  /* notebook: the clues for this flight, then everything known about who it is */
  function book(){const w=[];if(C.ph!=='find'&&C.ph!=='call'&&!last()){C.got.forEach(j=>{const c=leg().c[j];if(c!=='who')w.push([pic(c),wText(c)])});if(C.ex)w.push([{want:pics?DCL[next()].e:'💬',at:'🧭',cap:'🎫'}[C.ex],TXT[C.ex](next())])}
   const h=whoT().map(t=>[wPic(t),trait(t)]),row=(x,c)=>`<button class="dcl ${c}"><i>${x[0]}</i><span>${esc(x[1])}</span></button>`;
   return `<div class="dnb"><b>My notebook${C.ph==='map'?'<button class="dlk">📔 Look it up</button>':''}</b>${w.length?`<small>Where did it go?</small>${w.map(x=>row(x,'')).join('')}`:''}${h.length?`<small>Who is it?</small>${h.map(x=>row(x,'w')).join('')}`:''}${w.length||h.length?'':'<p>Your clues will go here.</p>'}</div>`}
  const card=h=>`<button class="dsu${C.x.includes(h)?' x':''}" data-h="${h}" aria-label="${MON[id(h)].name}${C.x.includes(h)?', crossed off':''}">${ctx.plain(id(h))}${hard?`<em>${C.num[h]}</em>`:''}<b>${MON[id(h)].name}</b></button>`;
  const susp=()=>`<div class="dsr${hard?' h8':''}"><span>Who is hiding?</span>${C.sus.map(card).join('')}</div>`;
  const msg=(t,c)=>{const m=el.querySelector('#msg');if(m){m.textContent=t;m.style.color=c||''}};
  function frame(stage){const t={call:'A new case!',clue:`Look for clues in <b>${esc(gThe(here()))}</b>`,map:'Where did it go next?',find:`It is hiding in <b>${esc(gThe(here()))}</b>! Find it.`}[C.ph];
   el.innerHTML=`<div class="det ${C.ph}"><div class="dhd"><button class="ptspk" aria-label="Hear it">🔊</button><span class="dti">${t}</span><span class="dst">${C.route.map((k,i)=>i<=C.i?`<i>${gFlag(k,'')}</i>`:'<i>?</i>').join('')}</span></div><div class="dmd"><div class="gst">${stage||''}</div>${book()}</div><div id="msg"></div>${susp()}</div>`;
   el.querySelector('.ptspk').onclick=()=>{ctx.ac();speak(line,true)};wire()}
  function wire(){el.querySelectorAll('.dcl').forEach(b=>b.onclick=()=>{ctx.ac();ctx.say(ctx.spoken(b.querySelector('span').textContent),true)});
   el.querySelectorAll('.dsu').forEach(b=>b.onclick=()=>{ctx.ac();cross(+b.dataset.h,b)});const k=el.querySelector('.dlk');if(k)k.onclick=()=>{ctx.ac();ctx.SFX.tap();look()}}
  function redraw(){const n=el.querySelector('.dnb'),s=el.querySelector('.dsr');n.outerHTML=book();s.outerHTML=susp();wire();el.querySelector('.dsr').classList.toggle('go',!hard&&todo())}
  /* crossing off: only a critter that does not fit a clue can go */
  function cross(h,b){if(C.x.includes(h)||lock||C.ph==='find')return;const t=whoT();if(!t.length){ctx.SFX.tap();msg('First, find a clue about who it is.');return}
   if(t.every(x=>f1(h,x))){if(hard){C.slip++;save()}ctx.SFX.bad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');msg(`${MON[id(h)].name} fits the clue. Keep it!`,'#c2410c');ctx.say('This one fits the clue. Keep it!');return}
   C.x.push(h);save();ctx.SFX.good();redraw();
   if(!todo()){const n=left().length;msg(n===1?'Only one is left. You know who it is!':`${n} are left.`,'#2f9e44');ctx.say(n===1?'Only one is left. You know who it is!':'Good thinking!');ready()}else msg(hard?'Good! Check the others too.':'Good! Who else does not fit?','#2f9e44')}

  /* 1: the call */
  function call(){const n=det().n,nb=BDG.find(b=>b[0]>n),bd=badge(n);
   frame(`<div class="dbk">${back(here())}</div><div class="dcall"><div class="dq">${C.sus.map(h=>`<i>${ctx.plain(id(h))}</i>`).join('')}</div><p>A mystery critter is hiding somewhere in the world!</p><p>It was last seen in <b>${esc(gThe(here()))}</b>.</p><button class="big" id="dGo">Take the case ▶</button><small>${bd?`${bd[2]} ${bd[1]} · `:''}${n} case${n===1?'':'s'} solved${nb?` · next badge at ${nb[0]}`:''}</small></div>`);
   const t=`A mystery critter is hiding somewhere in the world! It was last seen in ${gThe(here())}.`;line=t;wait(400,()=>{if(C.ph==='call')speak(t)});
   el.querySelector('#dGo').onclick=()=>{ctx.ac();ctx.SFX.tap();C.ph='clue';save();draw()}}

  /* 2: three places to search */
  const wit=()=>{const o=ctx.owned().filter(i=>i<ctx.base||i>=ctx.base+HID.length),n=leg().c.length,s=o.length>=n?o:[0,12,24,36];C.wt=C.wt&&C.wt.length===n?C.wt:shuffle(s).slice(0,n);return C.wt};
  function clue(){const W=wit(),L=leg(),shut=j=>hard&&j===L.lk&&!C.got.includes(j);
   frame(`<div class="dbk">${back(here())}</div><div class="dbub" hidden></div><div class="dpl" style="--n:${L.p.length}">${L.p.map((p,j)=>`<button data-j="${j}" class="${C.got.includes(j)?'ok':''}"><span class="dwt">${ctx.plain(W[j])}</span><span class="dbd">${svg(PLACE[p][1])}</span><b>${C.got.includes(j)?'✓ ':shut(j)?'🔒 ':''}${PLACE[p][0]}</b></button>`).join('')}</div><button class="big dmp" hidden>Open the map ▶</button>`);
   line=`Look for clues in ${gThe(here())}.`;if(!C.got.length)wait(350,()=>{if(!C.got.length)speak(line)});msg(C.got.length<L.c.length?'Tap a place to search it.':'');
   const open=b=>{const j=+b.dataset.j,c=L.c[j],nw=!C.got.includes(j);if(nw){C.got.push(j);save();b.classList.add('ok');b.querySelector('b').textContent='✓ '+PLACE[L.p[j]][0];ctx.SFX.good();redraw()}else ctx.SFX.tap();
    el.querySelectorAll('.dpl button').forEach(x=>x.classList.toggle('up',x===b));const q=el.querySelector('.dbub');q.hidden=false;q.style.setProperty('--x',(j*2+1)/6*100+'%');q.innerHTML=`<i>${pic(c)}</i><span>${esc(wText(c))}</span>`;q.style.animation='none';void q.offsetWidth;q.style.animation='';
    speak(wText(c));if(nw)tell(c);ready()};
   el.querySelectorAll('.dpl button').forEach(b=>b.onclick=()=>{if(lock)return;ctx.ac();if(shut(+b.dataset.j)){ctx.SFX.tap();suitcase(L.q,()=>open(b))}else open(b)});
   el.querySelector('.dmp').onclick=()=>{ctx.ac();if(hard&&todo()){ctx.SFX.bad();msg('Some critters do not fit your clues. Cross them off first!','#c2410c');return}ctx.SFX.tap();C.ph='map';save();draw()};redraw();ready()}
  const tell=c=>msg(c==='who'?'Who does not fit this clue? Cross them off!':!hard&&todo()?'Who does not fit the clue? Cross them off!':C.got.length<leg().c.length?'A clue! Now search another place.':'You have all the clues!');
  function ready(){if(C.ph!=='clue')return;const b=el.querySelector('.dmp'),all=C.got.length===leg().c.length,ok=all&&(hard||!todo());if(b)b.hidden=!ok;if(!hard&&all&&todo())msg('Who does not fit the clue? Cross them off!')}

  /* the locked suitcase: a problem opens it. After two misses there are three answers to choose from */
  function suitcase(q,then){const o=document.createElement('div');o.className='dalm dsc';let v='',n=0;
   o.innerHTML=`<div><div class="dsl">${svg('<path d="M42 34V22a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v12" fill="none" stroke="#5d3b2a" stroke-width="7"/><rect x="8" y="32" width="104" height="72" rx="12" fill="#c9794a"/><path d="M26 32h10v72H26zM84 32h10v72H84z" fill="#8f4f2c"/><rect x="42" y="54" width="36" height="30" rx="6" fill="#ffd23f"/><circle cx="60" cy="66" r="5" fill="#5d3b2a"/><path d="M57 68h6l2 9H55z" fill="#5d3b2a"/>','0 0 120 112')}<b>The suitcase is locked!</b><p>Solve this to open it.</p></div><div class="dsp"><div class="dsq">${q.t}</div><output>&nbsp;</output><div class="dky"></div><button class="dcx">Back</button></div></div>`;
   el.querySelector('.det').appendChild(o);const out=o.querySelector('output'),ky=o.querySelector('.dky'),show=()=>{out.textContent=v||'\u00a0'};ctx.say('The suitcase is locked! Solve this to open it.');
   const go=(x,b)=>{if(x===q.a){lock=true;out.className='yes';out.textContent=x;ctx.SFX.good();setTimeout(()=>{lock=false;if(!alive()||!o.isConnected)return;o.remove();then()},650);return}
    n++;C.slip++;save();ctx.miss(q.t,String(x));ctx.SFX.bad();v='';out.className='';void out.offsetWidth;out.className='no';out.textContent=x;if(b)b.disabled=true;if(n===2)three()};
   const three=()=>{const s=new Set([q.a]);while(s.size<3)s.add(Math.max(1,q.a+pick([-10,-3,-2,-1,1,2,3,10])));ky.className='dky k3';ky.innerHTML=shuffle([...s]).map(x=>`<button>${x}</button>`).join('');ky.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!lock){ctx.ac();go(+b.textContent,b)}})};
   ky.innerHTML=[1,2,3,4,5,6,7,8,9,'⌫',0,'OK'].map(x=>`<button${x==='OK'?' class="ok"':''}>${x}</button>`).join('');ky.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(lock)return;ctx.ac();const x=b.textContent;if(x==='OK'){if(v)go(+v);return}ctx.SFX.tap();out.className='';v=x==='⌫'?v.slice(0,-1):v.length<3?v+x:v;show()});
   o.querySelector('.dcx').onclick=()=>{if(!lock){ctx.SFX.tap();o.remove()}}}

  /* 3: the map */
  function map(){frame();const st=el.querySelector('.gst'),L=leg();let G2=null;
   const pins=D=>{const B=[];L.o.forEach(k=>{const[x,y]=D.C(k),e=document.createElement('button');e.className='dpin'+(C.bad.includes(k)?' off':'')+(C.bad.length>(hard?2:1)&&k===next()?' help':'');e.dataset.k=k;e.innerHTML=(pics?gFlag(k,''):'')+`<b>${esc(gCap(gNm(k)))}</b>${L.pr?`<small>🪙 ${L.pr[k].t}</small>`:''}`;if(L.pr)e.classList.add('pr');st.appendChild(e);const w=e.offsetWidth,h=e.offsetHeight;
     /* the tag goes above its country, or to the nearest free spot when another tag is there */
     const cx=q=>Math.max(6,Math.min(D.W-w-6,q)),spots=[[cx(x-w/2),y-h-13,'up'],[cx(x-w/2),y+13,'dn'],[x+14,y-h/2,''],[x-w-14,y-h/2,'']];for(const dy of[1,-1,2,-2,3,-3])for(const dx of[0,1,-1])spots.push([cx(x-w/2+dx*(w+8)),y-h/2+dy*(h+5),'']);
     if(hard){const g=[];for(let q=4;q+h<D.H;q+=14)for(let p=6;p+w<D.W;p+=20)g.push([p,q,'']);g.sort((a,b)=>Math.hypot(a[0]+w/2-x,a[1]+h/2-y)-Math.hypot(b[0]+w/2-x,b[1]+h/2-y));spots.push(...g)}
     const free=([p,q])=>p>=2&&p+w<=D.W-2&&q>=2&&q+h<=D.H-2&&!B.some(o=>p<o[0]+o[2]+3&&p+w+3>o[0]&&q<o[1]+o[3]+3&&q+h+3>o[1]),[a,b,way]=spots.find(free)||spots[0],dn=way==='dn';if(!way)e.classList.add('na');
     B.push([a,b,w,h]);e.style.left=a+'px';e.style.top=b+'px';e.style.setProperty('--t',Math.max(16,Math.min(w-16,x-a))+'px');if(dn)e.classList.add('dn');e.onclick=()=>{ctx.ac();choose(k,e)}})};
   G2=ctx.stage(st,{view:ctx.fit([here(),...L.o],100,80,430),home:here(),over:pins});C.route.slice(0,C.i+1).forEach(k=>{const p=ctx.path(k);if(p)p.classList.add('hl')});
   line='Where did it go next?';wait(300,()=>speak(line));msg(C.bad.length?`No paw prints in ${gThe(C.bad[C.bad.length-1])}. ${hard?'Check all your clues.':'Here is one more clue.'}`:hard?'Which country fits all your clues?':'Read your clues, then tap a country.');
   const choose=(k,e)=>{if(lock||C.bad.includes(k))return;
    if(k===next()){lock=true;if(ctx.open().includes(k))ctx.mark(k,!C.bad.length);st.querySelectorAll('.dpin').forEach(p=>p.remove());msg('');
     G2.fly(k,()=>{if(!alive())return;const D=G2.D,[x,y]=D.C(k),p=document.createElement('div');p.className='dpaw';p.innerHTML=[0,1,2].map(()=>svg(PAW,'0 0 100 90')).join('');p.style.left=x+'px';p.style.top=y+'px';st.appendChild(p);
      C.i++;C.ph=last()?'find':'clue';C.got=[];C.bad=[];delete C.ex;delete C.wt;save();const t=last()?'Paw prints! It is hiding here!':'Paw prints! It was here!';msg(t,'#2f9e44');speak(t);ctx.SFX.good();wait(2300,()=>{lock=false;draw()})});return}
    C.bad.push(k);C.slip++;ctx.miss(`${gNm(next())} (case)`,gNm(k));e.classList.add('off');ctx.SFX.bad();if(hard){hardMiss(k);return}if(!C.ex)C.ex=['want','at','cap'].find(c=>!L.c.includes(c)&&!(c==='want'&&L.c.includes('post')&&SAME.includes(next())))||'cap';save();redraw();
    const t=`No paw prints in ${gThe(k)}.`,one=C.bad.length===1;msg(t+(one?' Here is one more clue.':' Look at the glowing one!'),'#c2410c');speak(one?`${t} Here is one more clue. ${TXT[C.ex](next())}`:t);
    if(C.bad.length>1)st.querySelector(`.dpin[data-k="${next()}"]`).classList.add('help')};
   /* show which clue the country does not fit, then one more clue, then the answer glows */
   const hardMiss=k=>{const n=C.bad.length,w=L.c.filter(c=>c!=='who'),c=w.find(c=>c.startsWith('bud')?L.pr[k].n>+c.split(':')[1]:WC(c).ok(k,here())===false);if(n===2)C.ex=pick(['want','at']);save();redraw();
    const got=C.got.map(j=>L.c[j]).filter(c=>c!=='who'),b=el.querySelectorAll('.dcl')[got.indexOf(c)];if(b){b.classList.add('hit');b.scrollIntoView({block:'nearest'})}
    const t=`No paw prints in ${gThe(k)}.`;msg(t+(n===1?' It does not fit the pink clue.':n===2?' Here is one more clue.':' Look at the glowing one!'),'#c2410c');speak(n===1?`${t} It does not fit this clue. ${wText(c)}`:n===2?`${t} Here is one more clue. ${TXT[C.ex](next())}`:t);
    if(n>2)st.querySelector(`.dpin[data-k="${next()}"]`).classList.add('help')};
   R0.go=()=>choose(next(),st.querySelector(`.dpin[data-k="${next()}"]`))}
  /* the almanac: a page for each country on the map */
  function look(){const o=document.createElement('div'),L=leg();o.className='dalm'+(hard?' two':'');o.innerHTML=`<div>${L.o.map(k=>`<section>${gFlag(k,'')}<div><b>${esc(cap(k))}</b><span>${GCT[GI[k].ct][0]} · capital: ${esc(GI[k].cap)}</span><p>${esc(GI[k].fact)}</p></div>${GLM[k]&&!hard?`<figure>${ctx.land(k)}<small>${esc(gCap(GLM[k].n))}</small></figure>`:''}</section>`).join('')}<button class="big">Close</button></div>`;el.querySelector('.det').appendChild(o);o.querySelector('.big').onclick=()=>{ctx.SFX.tap();o.remove()};o.onclick=e=>{if(e.target===o)o.remove()}}

  /* 4: the critters hide, and Max finds the right one */
  function find(){const S5=C.hs;frame(`<div class="dbk">${back(here())}</div><div class="dhs">${[0,1,2,3,4].map(s=>{const j=hard?s:S5.indexOf(s),h=hard?C.hh[s]:C.sus[j],p=COV[s];return `<button data-s="${s}" ${j>=0?`data-h="${h}"`:''} style="--d:${(s*1.7%2.6).toFixed(1)}s" aria-label="${PROPS[p][0]}">${j>=0?`<span class="dhc">${ctx.plain(id(h))}</span>`:''}<span class="dcv">${svg(PROPS[p][1])}</span></button>`}).join('')}</div>`);
   line=`It is hiding in ${gThe(here())}! Find the critter that fits all your clues!`;wait(300,()=>speak(line));msg(hard?'Look at your notebook. Who fits all the clues?':whoT().map(trait).join(' '));
   el.querySelectorAll('.dhs button').forEach(b=>b.onclick=()=>{if(lock)return;ctx.ac();if(b.dataset.h==null){ctx.SFX.tap();b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig');msg('Nobody is hiding here.');return}
    const h=+b.dataset.h;if(h===C.who){lock=true;b.classList.add('out');ctx.SFX.fanfare();ctx.confetti(40);const t=`You found me! I'm ${MON[id(h)].name}!`;msg(t,'#2f9e44');speak(t);wait(2600,done);return}
    if(b.classList.contains('shy'))return;C.slip++;save();ctx.SFX.bad();b.classList.add('shy');const bad=whoT().find(t=>!f1(h,t));msg('Not me! Look at your clues.','#c2410c');ctx.say('Not me! Look at your clues.');const cl=[...el.querySelectorAll('.dcl.w')][whoT().indexOf(bad)];if(cl)cl.classList.add('hit');
    if(el.querySelectorAll('.dhs .shy').length>1)el.querySelector(`.dhs [data-h="${C.who}"]`).classList.add('help')});
   R0.go=()=>el.querySelector(`.dhs [data-h="${C.who}"]`).click()}

  /* 5: solved */
  function done(){const D=det(),S=ctx.S,i=id(C.who),had=S.owned[i]|0,stars=C.slip<=(hard?1:0)?3:C.slip<=(hard?4:2)?2:1,was=badge(D.n);S.owned[i]=had+1;D.n++;D.f[C.who]=(D.f[C.who]|0)+1;D.lh=C.who;D.rec=[...D.rec,...C.route].slice(-60);D.low=stars===1?(D.low|0)+1:0;delete D.cur;
   const bd=badge(D.n),nb=BDG.find(b=>b[0]>D.n),up=bd!==was,n=had+1,m=MON[i],copy=!had?'New critter! It joined your collection.':n===3?'It is now Shiny!':n===6?'It is now Golden!':n<3?`Copy ${n} of 3 to Shiny`:n<6?`Copy ${n} of 6 to Golden`:'It is already Golden!';
   R0.coins=hard?10+10*stars:5+5*stars;
   el.innerHTML=`<div class="det won"><div class="panel"><div id="msg"></div><h2>Case solved!</h2><div class="dwn"><div class="dbig">${ctx.art(i,n>=6?2:n>=3?1:0)}</div><div><b class="dnm">${m.name}</b><div class="dcp">${copy}</div><div class="hstars">${'⭐'.repeat(stars)}<span>${'⭐'.repeat(3-stars)}</span></div><div class="dst">${C.route.map(k=>`<i>${gFlag(k,'')}</i>`).join('<em>›</em>')}</div>
    <p>${up?`<b>${bd[2]} You are ${bd[1]==='Inspector'?'an':'a'} ${bd[1]} now!</b>`:`${bd[2]} ${bd[1]} · ${D.n} cases solved${nb?` · next badge at ${nb[0]}`:''}`}</p>${stars<3?`<p class="small">${hard?'Make no more than one mistake for 3 stars.':'Fly the right way every time for 3 stars.'}</p>`:''}</div></div><div class="row"><button class="big alt" id="dEnd">Done</button><button class="big" id="dNext">Next case ▶</button></div></div></div>`;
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
 Object.values(NUM).forEach(n=>L.push(n[0]));L.push(...Object.values(NOT),...ALL.map(c=>WC(c[1]).t),...BUD.map(b=>WC('bud:'+b).t),'The suitcase is locked! Solve this to open it.','It does not fit this clue.');
 HID.forEach((_,h)=>{const n=MON[id(h)].name;L.push(`You found me! I'm ${n}!`,`${n} joined your collection!`)});return L}
/* the hiders and badges in the Critter Book */
function book(card){const D=det();return `<h3 style="grid-column:1/-1;margin:6px 0 0">Hide-and-seek critters ${HID.filter((_,h)=>ctx.S.owned[id(h)]).length}/${HID.length}</h3>`+HID.map((_,h)=>card(MON[id(h)],h>5?'Detective level 4':'Critter Detective')).join('')}
function badges(){const n=det().n;return `<h3 style="grid-column:1/-1;margin:6px 0 0">Detective badges · ${n} case${n===1?'':'s'} solved</h3>`+BDG.map(b=>`<div class="hbadge" style="--r:#2b5f8a"><div class="hbi">${n>=b[0]?b[2]:'⚪'}</div><b>${b[1]}</b><span class="small">${b[0]} case${b[0]>1?'s':''}</span></div>`).join('')}
return{make,lines,book,badges,det,newCase,DCL,LV,HID,MAX,START,fits,fitN,WC,NUM,TXT,clash,WHO}};
