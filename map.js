/* The critter map: the screen behind Play. It shows four lands; opening one shows all its games on one screen.
   Lands start gray and get their color back as levels are mastered.
   index.html calls critterMap(ctx) once, then draw() each time the screen opens, and leave() from the home screen.
   A new math, reading, Português or World game gets a stop by itself; add a drawing for its key in PROP. */
window.critterMap=ctx=>{
const esc=ctx.esc,$=s=>document.querySelector(s),RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const LANDS=[
 {k:'math',n:'Math',c:'#e8743b',g:'#86cf68',g2:'#a5de85',e:'#4a9150',path:'#c9a46a',order:'jump miss wp bal sym pat coin ten time eo tgt'},
 {k:'read',n:'Reading',c:'#4057c8',g:'#4fa67c',g2:'#6fbd8d',e:'#256b58',path:'#c9a46a',order:'spell story word sent match rid'},
 {k:'pt',n:'Português',c:'#2f9e44',g:'#f3d38c',g2:'#fbe5b3',e:'#c79a55',path:'#c98a55',order:'pt pl pm ps pe pn pb pk pc pf'},
 {k:'geo',n:'World',c:'#1d9bb0',g:'#a9cf6d',g2:'#c5e08e',e:'#d9bd78',path:'#c9a46a',order:'geo gf gw gc gl gu gp gd'}];
/* hubs open the Português and World screens; games open straight away */
const HUBS={pt:{key:'pt',name:'My Words',icon:'⭐',bg:'#2f9e44',hub:1},geo:{key:'geo',name:'My Trips',icon:'✈️',bg:'#7a55c9',hub:1}};
/* "Fale Comigo" has no levels to master, so it fills up with phrases said */
const SAY=15;
/* ---- drawings: each stands on (0,0) ---- */
const rep=(a,f)=>a.map(f).join('');
const tree=(x,y,s,a='#3f955a',b='#7ccb84')=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="34" ry="8" fill="#0002"/><path d="M-7 0h14v-34h-14z" fill="#7a5236"/><circle cy="-62" r="36" fill="${a}"/><circle cx="-11" cy="-74" r="15" fill="${b}"/></g>`;
const pine=(x,y,s,a='#256b58',b='#1d5a4a')=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="32" ry="7" fill="#0002"/><path d="M-6 0h12v-20h-12z" fill="#5d3b2a"/><path d="M0-118-26-66h12L-36-38h12L-44-12h88L24-38h12L14-66h12z" fill="${a}"/><path d="M0-118 26-66H14L36-38H24L44-12H8z" fill="${b}"/></g>`;
const palm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="34" ry="8" fill="#0002"/><path d="M-7 0Q-12-60 14-112" stroke="#9a6b3f" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M14-114q-50-40-78 8 44-16 78-8zM14-114q46-46 80 0-44-14-80 0zM14-114q-46-4-54 48 24-34 54-48zM14-114q48-2 52 48-20-34-52-48zM14-114q-8-40 14-54 12 28-14 54z" fill="#3aa05a"/><circle cx="8" cy="-106" r="7" fill="#7a4a24"/><circle cx="21" cy="-104" r="7" fill="#8f5a30"/></g>`;
const flower=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="${c}"><circle cx="-6" r="6"/><circle cx="6" r="6"/><circle cy="-6" r="6"/><circle cy="6" r="6"/><circle r="4" fill="#ffd23f"/></g>`;
const flag=(x,y,c)=>`<path d="M${x} ${y}v-34" stroke="#7a4a34" stroke-width="5"/><path d="M${x} ${y-34}l30 9-30 11z" fill="${c}"/>`;
const PROP={
 jump:`<ellipse cy="-28" rx="104" ry="40" fill="#d9c58e"/><ellipse cy="-30" rx="94" ry="33" fill="#2b9fb3"/><ellipse cy="-36" rx="80" ry="22" fill="#58c9c8"/><path d="M-52-34l30-6a30 11 0 1 0 0 6zM28-46l24-5a24 9 0 1 0 0 5z" fill="#4c9f4f"/><path d="M88-24q-6-50 6-88M100-20q0-40 14-66" stroke="#2f7a45" stroke-width="6" fill="none"/><rect x="87" y="-126" width="13" height="38" rx="6" fill="#7c4a26"/>`,
 miss:`<path d="M-112 0H112" stroke="#7e6248" stroke-width="9"/>${rep([-100,-60,-20,20,60,100],x=>`<path d="M${x-7}-5h14v14h-14z" fill="#5d4330"/>`)}<path d="M-20-20V-78h84v58z" fill="#e5484d"/><path d="M-28-78h100v-13H-28z" fill="#b32f39"/><path d="M-8-66h26v24H-8zM28-66h26v24H28z" fill="#bfe8f8"/><path d="M-88-20v-38h68v38z" fill="#2f9fd0"/><path d="M-76-58v-30h20v30z" fill="#27336f"/><circle cx="-60" cy="-106" r="13" fill="#fff"/><circle cx="-42" cy="-126" r="17" fill="#fff"/>${rep([-70,-36,4,44],x=>`<circle cx="${x}" cy="-14" r="15" fill="#27336f"/><circle cx="${x}" cy="-14" r="6" fill="#ffc93c"/>`)}`,
 wp:tree(-58,-12,1.15)+tree(52,-14,1.25,'#4ba765','#8fd889')+rep([[-74,-82],[-46,-62],[-54,-104],[38,-90],[66,-74],[56,-116]],([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#e5484d"/>`)+`<path d="M-22-8l6-30h32l6 30z" fill="#c98a55"/><circle cx="-7" cy="-40" r="9" fill="#e5484d"/><circle cx="9" cy="-40" r="9" fill="#e5484d"/>`,
 bal:`<path d="M-76 0v-112h9V0zM67 0v-112h9V0z" fill="#7a4a34"/><path d="M-84-52H84V0H-84z" fill="#a8683a"/><path d="M-84-52H84v10H-84z" fill="#c98a55"/>${rep([0,1,2,3,4,5],i=>`<path d="M${i*30-90}-138h30v34a15 13 0 0 1-30 0z" fill="${i%2?'#fff6e2':'#e2525c'}"/>`)}${rep([-58,-36,-14],x=>`<circle cx="${x}" cy="-62" r="12" fill="#ff9e58"/>`)}${rep([18,40,60],x=>`<circle cx="${x}" cy="-62" r="12" fill="#8ac926"/>`)}`,
 sym:`<path d="M-108 0-94-78-54-86-40-136 22-146 46-92 90-84 108 0z" fill="#b2506a"/><path d="M-94-78-54-86-40-136 22-146 46-92 90-84 94-64 40-70 16-120-30-112-48-66-98-58z" fill="#d9788a"/><path d="M-34 0v-48a34 34 0 0 1 68 0V0z" fill="#4a1f3a"/><path d="M-8-46v-20h16v20h20v14H8v18H-8v-18h-20v-14z" fill="#ffd23f"/>`,
 pat:`<ellipse cy="-24" rx="106" ry="38" fill="#1c8fc4"/><ellipse cy="-30" rx="90" ry="24" fill="#4cc2e6"/><path d="M-60-26v-64M-60-52q-26-4-26-34M-60-62q24-4 24-36" stroke="#ff7f9f" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M52-26v-50M52-42q22-2 22-30M52-50q-20-2-20-26" stroke="#ff9e58" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-22-64q18-22 40 0l16-12v26l-16-12q-22 20-40-2z" fill="#ffc93c"/><circle cx="-8" cy="-66" r="4" fill="#16204f"/>`,
 coin:`<ellipse cy="-14" rx="110" ry="28" fill="#f3d38c"/><path d="M-46-14-30-128" stroke="#fff" stroke-width="8"/><path d="M-104-88Q-84-146-28-138q56 4 62 70z" fill="#ff6b6b"/><path d="M-66-80q4-50 38-58 24 14 22 62z" fill="#fff6e2"/><path d="M14-16v-34h76v34z" fill="#8f5a30"/><path d="M14-50a38 28 0 0 1 76 0z" fill="#a8683a"/><path d="M45-56h14v20H45z" fill="#ffc93c"/><circle cx="4" cy="-14" r="10" fill="#ffc93c"/><circle cx="100" cy="-12" r="10" fill="#ffc93c"/>`,
 ten:`<path d="M-90 0v-78l40 24v-24l40 24v-24l40 24V0z" fill="#e08a55"/><path d="M30 0v-146h38V0z" fill="#a84f2a"/><path d="M30-130h38v14H30zM30-98h38v14H30z" fill="#ffe9b8"/><circle cx="54" cy="-162" r="17" fill="#fff"/><circle cx="82" cy="-172" r="12" fill="#fff"/><path d="M-76-34h22v18h-22zM-38-34h22v18h-22zM0-34h22v18H0z" fill="#ffe39a"/><path d="M68 0v-40h34V0z" fill="#c9642f"/>`,
 time:`<path d="M-30 0v-128h60V0z" fill="#a86a90"/><path d="M-40-126 0-176l40 50z" fill="#5d3a78"/><circle cy="-94" r="25" fill="#fff" stroke="#ffc93c" stroke-width="6"/><path d="M0-94v-15M0-94l11 7" stroke="#16204f" stroke-width="5" stroke-linecap="round"/><path d="M-12 0v-30a12 12 0 0 1 24 0V0z" fill="#5d3a78"/><path d="M-96 0v-50h58V0zM38 0v-60h58V0z" fill="#c98aa6"/><path d="M-104-48l37-32 37 32zM30-58l37-32 37 32z" fill="#7d4568"/><path d="M-78-36h20v18h-20zM58-44h20v18H58z" fill="#ffe39a"/>`,
 eo:`<path d="M-112 0-44-118-8-62 32-150 112 0z" fill="#8fb4d8"/><path d="M32-150 112 0H50L34-60z" fill="#7199c2"/><path d="m-44-118 26 40-16 10-14-12-20 14-6-8zM32-150l32 60-20 12-16-14-22 16-6-10z" fill="#fff"/>`+pine(-86,2,.55)+pine(92,4,.6),
 tgt:`<path d="M-66 0h132l-16-22H-50z" fill="#6a64a0"/><path d="M-26-24q-14-80 26-140 40 60 26 140z" fill="#f4f6ff"/><path d="M0-164q-20 28-25 58h50Q20-136 0-164z" fill="#d94f70"/><circle cy="-82" r="14" fill="#4cc9f0" stroke="#27336f" stroke-width="6"/><path d="M-26-60-56-24h30zM26-60l30 36H26z" fill="#d94f70"/><path d="M74 0v-104M74-70h-20M74-36h-26" stroke="#27336f" stroke-width="7"/>`,
 spell:`<path d="M-40-8Q-66-20-56-44-70-66-46-84-40-116 0-120q40 4 46 36 24 18 10 40 10 24-16 36z" fill="#ffc93c"/><path d="M-56-44H56M-46-84H46" stroke="#d9930f" stroke-width="8"/><path d="M-14-8v-16a14 14 0 0 1 28 0v16z" fill="#7a4a24"/><g transform="translate(74 -104)"><ellipse rx="19" ry="14" fill="#ffd23f"/><path d="M-5-13v26M6-13v26" stroke="#16204f" stroke-width="6"/><ellipse cx="-4" cy="-18" rx="8" ry="12" fill="#e8fbff"/></g>`+flower(-82,-14,'#ff7bac')+flower(82,-12,'#fff'),
 story:`<path d="M-104 0-46-108 12 0z" fill="#ff9e58"/><path d="M-46-108 12 0h-24z" fill="#e2714f"/><path d="M-64 0l18-66L-28 0z" fill="#6b2f2a"/><path d="M34-6l60 14M94-6 34 8" stroke="#7a4a34" stroke-width="12" stroke-linecap="round"/><path d="M64 0q-34-14-16-46 6 10 10 8-4-26 14-44 0 24 14 34 16 34-22 48z" fill="#ff8c42"/><path d="M64-2q-18-10-6-28 10 0 10-14 18 28-4 42z" fill="#ffd23f"/>`,
 word:`<path d="M-90 0v-66h74V0zM-90-70v-50h50v50z" fill="#ffc93c"/><path d="M-90 0v-66h74V0" fill="none"/><path d="M-76-52h18v18h-18zM-48-52h18v18h-18zM-76-108h20v20h-20z" fill="#fff6e2"/><path d="M22 0v-150M46 0v-150M22-12l24-28-24-28 24-28-24-28 24-26M-46-150H108M34-172l-80 22M34-172l74 22" stroke="#e8743b" stroke-width="7" fill="none"/><path d="M92-150v42" stroke="#27336f" stroke-width="4"/><path d="M74-108h36v30H74z" fill="#4cc9f0"/>`,
 sent:`<path d="M-44-6v-22h22v22zM22-6v-22h22v22z" fill="#5d6a86"/><path d="M-54-26v-62h108v62z" fill="#4cc9f0"/><path d="M-32-78h64v32h-64z" fill="#fff6e2"/><path d="M-22-68h44M-22-57h28" stroke="#27336f" stroke-width="5"/><path d="M-40-94v-46h80v46z" fill="#7fd8f0"/><circle cx="-17" cy="-118" r="10" fill="#fff"/><circle cx="17" cy="-118" r="10" fill="#fff"/><circle cx="-15" cy="-117" r="5" fill="#16204f"/><circle cx="19" cy="-117" r="5" fill="#16204f"/><path d="M0-140v-20" stroke="#5d6a86" stroke-width="6"/><circle cy="-164" r="9" fill="#ff6b6b"/><path d="M-54-74l-34 22M54-74l32-28" stroke="#5d6a86" stroke-width="13" stroke-linecap="round"/><path d="M80-128l26 26" stroke="#ffc93c" stroke-width="11"/>`,
 match:`<path d="M0-94-44 0M0-94 44 0" stroke="#46308a" stroke-width="10"/><circle cy="-94" r="66" fill="none" stroke="#ffe39a" stroke-width="8"/>${rep([0,1,2,3,4,5,6,7],i=>`<g transform="rotate(${i*45} 0 -94)"><path d="M0-94v-66" stroke="#ffe39a" stroke-width="4"/><circle cy="-160" r="13" fill="${['#ff6b6b','#4cc9f0','#8ac926','#ffc93c'][i%4]}"/></g>`)}<path d="M66 0v-46h44V0z" fill="#fff6e2"/><path d="M58-46l30-34 30 34z" fill="#ff6b6b"/>`,
 rid:`<path d="M-80 0v-84h160V0z" fill="#6f7db2"/><path d="M-96 0v-116h40V0zM56 0v-116h40V0zM-22-84v-54h44v54z" fill="#8593c8"/><path d="M-102-114l26-44 26 44zM50-114l26-44 26 44zM-28-136 0-180l28 44z" fill="#a3508a"/><path d="M-20 0v-34a20 20 0 0 1 40 0V0z" fill="#3a2a55"/><path d="M-82-88h12v20h-12zM70-88h12v20H70zM-6-122H6v20H-6z" fill="#ffd98a"/>`,
 pl:palm(-46,0,1.1)+`<path d="M22-4q-22-56 24-72 48 14 26 72z" fill="#ff9fb8"/><path d="M46-74v68M30-66l8 60M64-66l-8 60" stroke="#e0708f" stroke-width="5"/>`,
 pm:`<path d="M-90 0v-96M90 0v-96" stroke="#9a6b3f" stroke-width="12" stroke-linecap="round"/><path d="M-90-84Q0 10 90-84 0-36-90-84z" fill="#4cc9f0"/><path d="M-50-56Q0-20 50-56L40-46Q0-8-40-46z" fill="#ffc93c"/>`,
 ps:`<path d="M-104 0Q-84-84-52-86-28-84-8-24 6-150 40-150 78-140 106 0z" fill="#4f9f63"/><path d="M40-150Q78-140 106 0H60Q66-90 40-150z" fill="#3b8350"/><path d="M-52-86 40-150" stroke="#27336f" stroke-width="4"/><path d="M-22-112h34v20h-34z" fill="#e5484d"/><path d="M-18-108H8v9h-26z" fill="#dff3ff"/>`,
 pe:rep([[-92,'#ff7bac'],[-30,'#ffc93c'],[32,'#4cc9f0']],([x,c])=>`<path d="M${x} 0v-78h58V0z" fill="${c}"/><path d="M${x-5}-78h68l-10-22H${x+5}z" fill="#b8493f"/><path d="M${x+8}-64h16v20H${x+8}zM${x+34}-64h16v20H${x+34}z" fill="#fff"/><path d="M${x+20} 0v-32h18V0z" fill="#7a4a34"/>`),
 pn:`<path d="M-84-28H84Q74 4 44 4H-50Q-76 2-84-28z" fill="#e8743b"/><path d="M-84-28H84l-3 10H-81z" fill="#fff6e2"/><path d="M0-28v-124" stroke="#7a4a34" stroke-width="8"/><path d="M8-148q66 40 66 108H8z" fill="#fff"/><path d="M-8-128q-52 34-54 88h54z" fill="#4057c8"/>`,
 pb:rep([[-54,-92,'#ff6b6b'],[0,-124,'#ffc93c'],[54,-94,'#4cc9f0']],([x,y,c])=>`<path d="M${x} ${y+30}Q${x/2}-30 0 0" stroke="#7a4a34" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="${y}" rx="30" ry="36" fill="${c}"/><ellipse cx="${x-10}" cy="${y-12}" rx="7" ry="11" fill="#fff" opacity=".6"/>`),
 pk:rep([[-78,46,'#ff6b6b','1'],[-26,82,'#ffc93c','2'],[26,118,'#4cc9f0','3']],([x,h,c,n])=>`<path d="M${x} 0v-${h}h52V0z" fill="${c}"/><text x="${x+26}" y="${20-h/2}" font-size="38" font-weight="800" fill="#fff" text-anchor="middle">${n}</text>`),
 pc:`<path d="M-90-40H60" stroke="#9a6b3f" stroke-width="12" stroke-linecap="round"/><path d="M-60 0v-40" stroke="#9a6b3f" stroke-width="12"/><path d="M-34-40q-22-70 24-86 50-2 44 50L20-40z" fill="#16204f"/><path d="M-4-118q34 0 32 34-26 22-40-4z" fill="#fff"/><circle cx="8" cy="-100" r="6" fill="#16204f"/><path d="M26-112q62-10 68 40-28-20-66-12z" fill="#ff8c42"/><path d="M-24-44l-18 34h18l12-30z" fill="#e5484d"/>`,
 pf:`<path d="M-88 0v-84H-6V0z" fill="#fff6e2"/><path d="M-98-82l50-44 52 44z" fill="#c2410c"/><path d="M-60 0v-42h26V0z" fill="#2b8fd0"/><path d="M60-164 96-120 60-66 28-120z" fill="#8ac926"/><path d="M60-164v98M28-120h68" stroke="#fff" stroke-width="4"/><path d="M60-66q-20 26 4 40t-6 28" stroke="#d94f70" stroke-width="5" fill="none"/>`,
 gf:rep([[-74,'#e5484d',96],[-26,'#ffc93c',122],[24,'#2b8fd0',104]],([x,c,h])=>`<path d="M${x} 0v-${h}" stroke="#7a4a34" stroke-width="7"/><path d="M${x} -${h}q24-12 48 0v32q-24-12-48 0z" fill="${c}"/><path d="M${x} -${h-11}q24-12 48 0v10q-24-12-48 0z" fill="#fff"/>`),
 gw:`<path d="M-34 0h68l-12-20h-44z" fill="#a8683a"/><circle cy="-78" r="56" fill="#3b9fe0"/><path d="M-44-104q20-28 40-20 4 20-14 26-4 20-20 16zM10-78q30-18 42 0-2 34-24 38-24-14-18-38zM-30-50q18-4 20 14-14 8-20-14z" fill="#7cc75e"/><path d="M34-134a66 66 0 0 1-60 118" fill="none" stroke="#ffc93c" stroke-width="7"/>`,
 gc:`<path d="M-90 0v-54H90V0z" fill="#f1ead8"/><path d="M-44-54a44 48 0 0 1 88 0z" fill="#d8cdb0"/><path d="M0-102v-24" stroke="#7a4a34" stroke-width="5"/><path d="M0-126l24 8-24 8z" fill="#e5484d"/>${rep([-74,-46,-18,10,38,66],x=>`<path d="M${x}-46h10V-4h-10z" fill="#cbbf9f"/>`)}`,
 gl:`<path d="M-50 0Q-12-60-7-164H7Q12-60 50 0H28Q14-36 0-36T-28 0z" fill="#a8683a"/><path d="M-34-46h68v10h-68zM-19-92h38v9h-38z" fill="#7a4a34"/>`};
Object.assign(PROP,{
 pt:`<path d="M-84-8V-104Q-42-122 0-100 42-122 84-104V-8Q42-26 0-4-42-26-84-8z" fill="#2f9e44"/><path d="M-74-18V-98Q-38-112 0-90V-14Q-38-32-74-18z" fill="#fffaf0"/><path d="M74-18V-98Q38-112 0-90V-14Q38-32 74-18z" fill="#f1e6cd"/><path d="M-60-80q22-6 46 4M-60-62q22-6 46 4M-60-44q22-6 46 4" stroke="#b9ad90" stroke-width="5" fill="none"/><path d="m38-92 8 17 18 2-13 13 3 18-16-9-16 9 3-18-13-13 18-2z" fill="#ffc93c"/>`,
 geo:`<path d="M-96-10H96" stroke="#5d6a86" stroke-width="14" stroke-linecap="round"/><path d="M-70-10H70" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/><path d="M-84-62q-12-34-22-46h20l30 30h84q40 0 54 20-10 16-54 16h-78q-28 0-34-20z" fill="#f4f6ff"/><path d="M-6-62 -44-8h22l54-54z" fill="#d94f70"/><path d="M-2-78-34-116h20l44 38z" fill="#e8743b"/><path d="M50-72h18l6 10H50z" fill="#4cc9f0"/>`});
/* Country Clues: a footprint trail to a magnifying glass; Flag Painter: an easel */
Object.assign(PROP,{
 gd:`<path d="M-86 0v-84h110V0z" fill="#d9b98a"/><path d="M-96-82-31-128 34-82z" fill="#2b5f8a"/><path d="M-50 0v-46h34V0z" fill="#5d3b2a"/><path d="M-76-66h22v20h-22zM-10-66h22v20h-22z" fill="#ffe39a"/><circle cx="-31" cy="-98" r="10" fill="#ffc93c"/><path d="M76-34 104-4" stroke="#7a4a34" stroke-width="13" stroke-linecap="round"/><circle cx="58" cy="-58" r="34" fill="#ffc93c"/><circle cx="58" cy="-58" r="25" fill="#bfe8f8"/><g fill="#7a4a34"><ellipse cx="58" cy="-52" rx="9" ry="7"/><circle cx="46" cy="-62" r="4"/><circle cx="54" cy="-69" r="4"/><circle cx="64" cy="-69" r="4"/><circle cx="71" cy="-62" r="4"/></g>`,
 gu:`<path d="M34-52 74-8" stroke="#7a4a34" stroke-width="17" stroke-linecap="round"/><circle cy="-92" r="54" fill="#ffc93c"/><circle cy="-92" r="42" fill="#bfe8f8"/><path d="M-16-104a17 17 0 1 1 25 15q-9 5-9 15" stroke="#c25a12" stroke-width="11" fill="none" stroke-linecap="round"/><circle cy="-60" r="6.5" fill="#c25a12"/><g fill="#8a5a33"><ellipse cx="-88" cy="-10" rx="7" ry="11"/><ellipse cx="-68" cy="-26" rx="7" ry="11"/><ellipse cx="-92" cy="-48" rx="7" ry="11"/></g>`,
 gp:`<path d="M-42 0-14-140M42 0 14-140M0-20v-120" stroke="#7a4a34" stroke-width="10" stroke-linecap="round"/><path d="M-62-134H62v80H-62z" fill="#fffaf0"/><path d="M-54-126h36v64h-36z" fill="#2468b8"/><path d="M-18-126h36v64h-36z" fill="#fff"/><path d="M18-126h36v64H18z" fill="#e5484d"/><path d="M-70-54H70v11H-70z" fill="#a8683a"/><path d="M84-8v-54" stroke="#c98a55" stroke-width="8" stroke-linecap="round"/><path d="M76-62h16l-3-24-6-8-5 8z" fill="#ffc93c"/><path d="M-98-4v-26h28v26z" fill="#4cc9f0"/>`});
const FALL=['gl','gc','gf','gw'];
/* the gray twin of a drawing: every color becomes a pale gray of the same lightness */
const gray=s=>s.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi,(m,h)=>{if(h.length===3)h=[...h].map(c=>c+c).join('');const[r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)),l=.3*r+.59*g+.11*b,v=112+l*.5;return'#'+[v,v+2,v+9].map(n=>Math.min(255,Math.round(n)).toString(16).padStart(2,'0')).join('')});
const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const blob=(x,y,r)=>{let d='';for(let i=0;i<36;i++){const a=i/36*Math.PI*2,q=r*(1+.05*Math.sin(a*5+x)+.035*Math.sin(a*9+y));d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*.95*Math.sin(a)).toFixed(1)}return d+'z'};

/* ---- lands and their games, from the game lists ---- */
const lists={math:ctx.GAMES.filter(g=>g.kind==='math'),read:ctx.GAMES.filter(g=>g.kind==='read'),pt:[HUBS.pt,...ctx.PTG],geo:[HUBS.geo,...ctx.GEOG]};
LANDS.forEach((l,i)=>{const o=l.order.split(' '),rank=g=>{const n=o.indexOf(g.key);return n<0?99:n};l.i=i;
 l.stops=lists[l.k].slice().sort((a,b)=>rank(a)-rank(b)).map((g,j)=>({g,k:g.key,l,j}))});
const ALL=LANDS.flatMap(l=>l.stops);
/* places every game of a land inside w x h: the rows and columns that keep things biggest, joined by a snaking path.
   In drawing units a stop is CW wide, UP tall with its drawing, and has a label under it that never gets shorter than 48 px. */
const CW=222,UP=252,LB=70;
const layout=(l,w,h)=>{const n=l.stops.length,pad=26;let best=null;for(let c=1;c<=n;c++){const r=Math.ceil(n/c),v=(h-pad)/r,k=v/(UP+LB),s=Math.min((w-pad)/(c*CW),k*LB<48?(v-48)/UP:k);if(!best||s>best.s)best={s,c,r}}
 let{s,c,r}=best;s=Math.min(s,1.25);const W=w/s,H=h/s,p=pad/s/2,cw=(W-2*p)/c,ch=(H-2*p)/r,lb=Math.max(LB,48/s),z=Math.max(0,Math.min(46,(ch-UP-lb)/2)),P=[];
 for(let i=0;i<n;i++){const row=Math.floor(i/c),q=i%c,m=row===r-1?n-row*c:c,col=row%2?m-1-q:q,off=row===r-1?(c-m)/2*(m>1?c/(m+1)*.6+.4:1):0;
  P.push({x:p+(col+.5+off)*cw,y:p+row*ch+ch/2+(148-lb)/2+(m>1?(q%2?-z:z):0)})}
 const at=i=>P[Math.max(0,Math.min(n-1,i))],k=.18,bez=i=>{const a=at(i-1),b=at(i),d=at(i+1),e=at(i+2);return[b,{x:b.x+(d.x-a.x)*k,y:b.y+(d.y-a.y)*k},{x:d.x-(e.x-b.x)*k,y:d.y-(e.y-b.y)*k},d]};
 const on=t=>{if(n<2)return P[0];const i=Math.min(n-2,Math.max(0,Math.floor(t))),u=t-i,v=1-u,[a,b,d,e]=bez(i),f=q=>v*v*v*a[q]+3*v*v*u*b[q]+3*v*u*u*d[q]+u*u*u*e[q];return{x:f('x'),y:f('y')}};
 return{s,W,H,cw,ch,P,on,max:Math.max(cw,ch)*.62}};
/* an island coast: a wavy rounded box */
const coast=(W,H)=>{let d='';const a=W/2-12,b=H/2-14;for(let i=0;i<120;i++){const t=i/120*Math.PI*2,c=Math.cos(t),s=Math.sin(t),q=Math.pow(Math.pow(Math.abs(c),9)+Math.pow(Math.abs(s),9),-1/9),w=1-.012*(1+Math.sin(t*13))-.008*(1+Math.sin(t*22+1));d+=(i?'L':'M')+(W/2+a*q*c*w).toFixed(0)+' '+(H/2+b*q*s*w).toFixed(0)}return d+'z'};
const critter=(id,x,y)=>`<g transform="translate(${(x-37).toFixed(0)} ${(y-68).toFixed(0)}) scale(.62)">${ctx.critter(id).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
const landArt=(l,L)=>{const sea=l.k==='geo',rnd=seeded(77+l.i*31),f=n=>n.toFixed(0),it=[],{W,H,P,on}=L;let s='';
 if(sea){const rx=Math.min(L.cw*.49,190),ry=Math.min(L.ch*.47,150,rx*.85);s+=P.map(({x,y})=>`<ellipse cx="${f(x)}" cy="${f(y-14)}" rx="${f(rx)}" ry="${f(ry)}" fill="#1f78b4"/><ellipse cx="${f(x)}" cy="${f(y-28)}" rx="${f(rx)}" ry="${f(ry)}" fill="${l.e}"/><ellipse cx="${f(x)}" cy="${f(y-36)}" rx="${f(rx-14)}" ry="${f(ry-13)}" fill="${l.g}"/><ellipse cx="${f(x-rx*.2)}" cy="${f(y-76)}" rx="${f(rx*.55)}" ry="${f(ry*.35)}" fill="${l.g2}"/>`).join('')}
 else{const d=coast(W,H-10);s+=`<path d="${d}" fill="${l.e}" transform="translate(0 13)"/><path d="${d}" fill="${l.g}"/>`;
  for(let n=0;n<W*H/60000;n++)s+=`<ellipse cx="${f(150+rnd()*(W-300))}" cy="${f(90+rnd()*(H-180))}" rx="${f(60+rnd()*60)}" ry="${f(22+rnd()*20)}" fill="${l.g2}" opacity=".6"/>`}
 const tr=[];let p='';for(let u=0;u<=P.length-1+1e-6;u+=.05){const q=on(u);tr.push(q);p+=(p?'L':'M')+q.x.toFixed(1)+' '+q.y.toFixed(1)}
 const dash=sea?' stroke-dasharray="3 52"':'';s+=`<path d="${p}" fill="none" stroke="${l.path}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"${dash}/><path d="${p}" fill="none" stroke="#f6e3b4" stroke-width="${sea?30:28}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
 l.stops.forEach(({k},j)=>it.push([P[j].y-48,`<g transform="translate(${f(P[j].x)} ${f(P[j].y-48)})">${PROP[k]||PROP[sea?FALL[j%FALL.length]:l.stops[0].k]}</g>`]));
 if(!sea){const own=ctx.owned().sort((a,b)=>ctx.MON[b].rar-ctx.MON[a].rar||a-b).filter((_,i)=>i%3===l.i%3).slice(0,3),max=W*H/26000;let n=0,tries=0;
  while(n<max&&tries++<1500){const x=60+rnd()*(W-120),y=110+rnd()*(H-160);
   if(P.some(q=>Math.abs(q.x-x)<116&&y>q.y-190&&y<q.y+130)||tr.some(q=>Math.hypot(q.x-x,q.y-y)<50)||it.some(o=>o[2]&&Math.hypot(o[2]-x,(o[0]-y)*1.4)<62))continue;
   const z=.55+rnd()*.3;if(n%4===1&&own.length)it.push([y,critter(own.shift(),x,y),x]);
   else it.push([y,l.k==='math'?(rnd()<.45?tree(x,y,z):flower(x,y,'#fff')+flower(x+22,y+10,'#ff7bac')+flower(x-16,y+14,'#ffb12f')):l.k==='read'?(rnd()<.7?pine(x,y,z*1.1):tree(x,y,z,'#358a66','#5fb58a')):(rnd()<.45?palm(x,y,z):`<ellipse cx="${f(x)}" cy="${f(y)}" rx="17" ry="9" fill="#e0b566"/><path d="M${f(x-9)} ${f(y-2)}q9-20 18 0z" fill="#ff9fb8"/>`),x]);n++}}
 return s+it.sort((a,b)=>a[0]-b[0]).map(o=>o[1]).join('').replace(/\d+\.\d{3,}/g,m=>(+m).toFixed(1))};
/* the gray land with the colored one on top, showing only inside the blobs named id-key */
const landSvg=(l,L,id)=>{const a=landArt(l,L);return`<svg viewBox="0 0 ${L.W.toFixed(1)} ${L.H.toFixed(1)}" aria-hidden="true"><defs><clipPath id="${id}c">${l.stops.map(s=>`<path id="${id}-${s.k}"/>`).join('')}</clipPath></defs>${gray(a)}<g clip-path="url(#${id}c)">${a}</g></svg>`};
const paint=(id,s,L,r)=>document.getElementById(id+'-'+s.k).setAttribute('d',r>1?blob(L.P[s.j].x,L.P[s.j].y-50,r):'');
/* ---- progress ---- */
/* m: {b: best share of each stop so far, so color never fades, s: share already shown, at: the last stop, top: top levels mastered} */
const store=()=>{const s=ctx.S,m=s.map=s.map||{};m.b=m.b||{};m.s=m.s||{};m.top=m.top||{};return m};
const info=s=>{const g=s.g,m=store();let f,t,lock='';
 if(g.key==='pt'){const[n,all]=ctx.words();f=n/all;t=`${n} word${n===1?'':'s'} learned`}
 else if(g.key==='geo'){const[n,all]=ctx.stamps();f=n/all;t=`${n} stamp${n===1?'':'s'}`}
 else if(g.key==='ps'){const n=Math.min(SAY,ctx.gs('ps').solved|0);f=n/SAY;t=`${n} of ${SAY} phrases`}
 else{const st=ctx.gs(g.key),n=Math.min(g.max,Math.max(st.lvl-1,m.top[g.key]|0,...((ctx.S.guard||{})[g.key]||[])));f=n/g.max;t=n?`${n} of ${g.max} levels`:'New'}
 if(ctx.lock(g)){lock=ctx.lock(g);t='🔒 '+t}
 m.b[s.k]=Math.max(m.b[s.k]||0,f);return{f:m.b[s.k],t,lock}};
const radius=(s,f,L)=>s.l.stops.every(q=>(q.f||0)>=1)?L.W+L.H:f>0?130+f*Math.max(60,L.max-130):0;
const read=()=>{ALL.forEach(s=>Object.assign(s,info(s)));LANDS.forEach(l=>l.p=Math.floor(l.stops.reduce((a,s)=>a+s.f,0)/l.stops.length*100))};
/* ---- the screens ---- */
const HOME='<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/></svg>',BACK='<svg viewBox="0 0 24 24" fill="#fff"><path d="M15 4 7 12l8 8 2-2-6-6 6-6z"/></svg>';
let view=null,busy=0,anim=0,ro=null,size='';
const top=(ic,label,ttl,mid='')=>`<div class="mpTop"><button class="icon" id="mpBack" aria-label="${label}">${ic}</button><h2>${ttl}</h2>${mid}<div class="coins" data-coins></div></div>`;
const bar=l=>`<span class="mpBar"><i><b style="width:${l.p}%"></b></i>${l.p}%</span>`;
/* all four lands */
const drawLands=()=>{const m=store(),at=ALL.find(s=>s.k===m.at)||ALL[0];
 $('#menu').innerHTML=top(HOME,'Home','Pick a land')+`<div class="mpSea" id="mpLands">${LANDS.map((l,i)=>`<button data-l="${i}" style="--c:${l.c}" aria-label="${l.n}, ${l.stops.length} stops, ${l.p}% of the color is back"><span class="mpPic"></span><span class="mpSign">${l.n}${bar(l)}</span>${at.l===l?`<span class="mpMe">${ctx.critter(ctx.buddy())}</span>`:''}</button>`).join('')}</div>`;
 $('#mpBack').onclick=()=>{ctx.tap();ctx.show('home')};
 document.querySelectorAll('#mpLands button').forEach((b,i)=>{const l=LANDS[i],pic=b.firstChild,L=layout(l,pic.clientWidth||400,pic.clientHeight||240);pic.innerHTML=landSvg(l,L,'mpA'+i);l.stops.forEach(s=>paint('mpA'+i,s,L,radius(s,s.f,L)));
  b.onclick=()=>{ctx.tap();view=i;draw()}})};
/* one land, all its games in sight */
const drawLand=(l,again)=>{const m=store();
 $('#menu').innerHTML=top(BACK,'All lands',l.n,bar(l))+'<div class="mpSea" id="mpLand"></div>';
 $('#mpBack').onclick=()=>{ctx.tap();view=null;draw()};
 const box=$('#mpLand'),w=box.clientWidth,h=box.clientHeight,L=layout(l,w,h),px=n=>(n*L.s).toFixed(1)+'px',here=l.stops.find(s=>s.k===m.at)||l.stops[0];let cur=here.j;
 box.style.setProperty('--d',px(104));box.style.setProperty('--u',L.s);box.style.setProperty('--lw',px(Math.min(L.cw-10,210)));
 box.innerHTML=landSvg(l,L,'mpB')+l.stops.map(s=>`<button class="mpStop${s.f>=1?' full':''}${s.lock?' lock':''}" id="mpS-${s.k}" style="left:${px(L.P[s.j].x)};top:${px(L.P[s.j].y)};--c:${s.g.bg};--f:${s.f*100}"><b>${s.g.icon}</b><span>${esc(s.g.name)}<small>${s.t}</small></span></button>`).join('')+`<div class="mpMe" id="mpMe">${ctx.critter(ctx.buddy())}</div>`;
 const me=$('#mpMe'),put=(p,hop=0)=>{me.style.left=px(p.x);me.style.top=px(p.y-hop)};put(L.P[cur]);
 const go=s=>{m.at=s.k;busy++;ctx.play(s.g)};
 l.stops.forEach(s=>$('#mpS-'+s.k).onclick=()=>{if(s.lock){ctx.bad();ctx.toast('Learn more words to open it! '+s.lock+'.');return}
  ctx.tap();const id=++busy,from=cur,n=Math.abs(s.j-from);if(RM()||n<.01){go(s);return}
  const ms=Math.min(900,320+n*130),hops=Math.max(1,Math.min(5,Math.round(n))),t0=performance.now();
  const f=t=>{if(id!==busy)return;const u=Math.min(1,Math.max(0,(t-t0)/ms));cur=from+(s.j-from)*u;put(L.on(cur),Math.abs(Math.sin(u*Math.PI*hops))*34);if(u<1)requestAnimationFrame(f);else{cur=s.j;setTimeout(()=>{if(id===busy)go(s)},120)}};requestAnimationFrame(f)});
 /* color grows from what was shown last time to what is mastered now */
 const seen=again?s=>s.f:s=>m.s[s.k]||0,ch=l.stops.map(s=>[s,seen(s)>0?(seen(s)>=1&&s.f>=1&&l.stops.every(q=>seen(q)>=1)?L.W+L.H:130+seen(s)*Math.max(60,L.max-130)):0,radius(s,s.f,L)]);
 const up=!again&&!here.g.hub&&m.s[here.k]!==undefined&&here.f>m.s[here.k]+.001,first=!again&&!m.seen,news=l.stops.some(s=>s.f>(m.s[s.k]||0)+.001);
 ch.forEach(([s,a])=>paint('mpB',s,L,a));l.stops.forEach(s=>m.s[s.k]=s.f);m.seen=1;if(news||first)ctx.save();
 const id=++anim,b0=busy;setTimeout(()=>{if(id!==anim||!$('#mpLand'))return;const t0=performance.now(),mv=ch.filter(([,a,b])=>Math.abs(a-b)>1);
  const f=t=>{if(id!==anim||!$('#mpLand'))return;const u=RM()?1:Math.min(1,Math.max(0,(t-t0)/1100)),e=1-(1-u)**3;mv.forEach(([s,a,b])=>paint('mpB',s,L,a+(b-a)*e));if(u<1)requestAnimationFrame(f)};if(mv.length)requestAnimationFrame(f);
  if(b0!==busy)return;if(first)ctx.toast('Master levels to bring back the colors!');
  else if(up){ctx.good();ctx.toast(here.f>=1?`${here.g.name} is all done! You got its gold star!`:'More color is back!');if(!RM())me.animate([{transform:'none'},{transform:'translateY(-50px) rotate(8deg)'},{transform:'none'},{transform:'translateY(-30px) rotate(-8deg)'},{transform:'none'}],900)}},again?0:450)};
const draw=again=>{busy++;anim++;read();if(view===null)drawLands();else drawLand(LANDS[view],again===true);ctx.coins();const e=$('#menu');size=e.clientWidth+'x'+e.clientHeight;
 if(!ro){ro=new ResizeObserver(()=>{const n=e.clientWidth+'x'+e.clientHeight;if(e.clientWidth&&n!==size)draw(true)});ro.observe(e)}};
return{draw,lands:LANDS,leave:()=>{view=null},top:(k,l)=>{const m=store();m.top[k]=Math.max(m.top[k]|0,l)}}};
