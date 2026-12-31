import fs from 'fs';import{geoNaturalEarth1,geoPath,geoArea}from'd3-geo';import*as tc from'topojson-client';import{optimize}from'svgo';import sharp from'sharp';import{countries as L}from'countries-list';import{createRequire}from'module';
// Same packages as build-world-data.mjs. node build-world-flags.mjs path/to/index.html path/to/world-data.js   (writes flags-out.js, saved in the game as world-flags.js)
const iso=createRequire(import.meta.url)('i18n-iso-countries'),html=fs.readFileSync(process.argv[2],'utf8');
const rows=/const GXI=`([^`]*)`/.exec(html)[1].split('\n').map(x=>x.split('|'));
const old=new Function('window',fs.readFileSync(process.argv[3],'utf8')+';return window.WORLD')({});
const more=rows.map(r=>r[0]),all=[...old.trips.flat(),...more];
const T=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json')),pr=geoNaturalEarth1().scale(1000/5.6).translate([500,250]),path=geoPath(pr);
const pos={};
for(const f of tc.feature(T,T.objects.countries).features){const k=f.id&&(iso.numericToAlpha2(f.id)||'').toLowerCase();if(!more.includes(k)||!f.geometry)continue;
 const P=(f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).map(c=>({c,a:geoArea({type:'Polygon',coordinates:c})})).sort((a,b)=>b.a-a.a),c=path.centroid({type:'Polygon',coordinates:P[0].c}).map(v=>+v.toFixed(1));pos[k]={x:c[0],y:c[1]}}
{const[x,y]=pr([179.2,-8.5]);pos.tv={x:+x.toFixed(1),y:+y.toFixed(1)}} // too small for the map file
{const[x,y]=pr([173,1.4]);pos.ki={x:+x.toFixed(1),y:+y.toFixed(1)}} // Tarawa, where the capital is
for(const k of['ws','to'])if(pos[k]&&pos[k].x<100)pos[k].x=+(1000-pos[k].x*.2).toFixed(1); // just across the date line: draw them east of Fiji
for(const[k,name,cap,ct]of rows){const w=L[k.toUpperCase()];if(!w||w.continent.toLowerCase()!==ct||w.capital!==cap)console.log('check',k,name,cap,ct,'| list:',w&&[w.name,w.capital,w.continent].join())}
const flags={},px={},W=48,H=36;
for(const k of all){const s=fs.readFileSync(`node_modules/flag-icons/flags/4x3/${k}.svg`,'utf8');
 px[k]=await sharp(Buffer.from(s),{density:72}).resize(W,H,{fit:'fill'}).flatten({background:'#fff'}).removeAlpha().raw().toBuffer();
 if(!more.includes(k))continue;const o=optimize(s,{multipass:true,floatPrecision:1}).data;
 flags[k]=o.length>5000?'data:image/webp;base64,'+(await sharp(Buffer.from(s),{density:144}).resize(400).webp({quality:84}).toBuffer()).toString('base64'):'data:image/svg+xml,'+encodeURIComponent(o).replace(/%20/g,' ').replace(/%3D/g,'=').replace(/%3A/g,':').replace(/%2F/g,'/').replace(/%2C/g,',')}
/* how different two flags look: mean color distance, on the whole flag or on its left half */
const dist=(a,b,w)=>{let s=0;for(let y=0;y<H;y++)for(let x=0;x<w;x++){const i=(y*W+x)*3;s+=Math.hypot(px[a][i]-px[b][i],px[a][i+1]-px[b][i+1],px[a][i+2]-px[b][i+2])}return s/w/H};
const sim={},twin=['hnni','hnsv','nisv','lunl'].map(x=>[x,0]),half=[]; // these four pairs differ only in a small picture or a shade of blue
for(const a of all){const d=all.filter(b=>b!==a).map(b=>[b,dist(a,b,W),dist(a,b,W/2)]).sort((x,y)=>x[1]-y[1]);sim[a]=d.slice(0,9).map(x=>x[0]).join(' ');for(const[b,q,h]of d)if(a<b){if(q<22)twin.push([a+b,q|0]);if(h<34)half.push([a+b,h|0])}}
console.log('no place',more.filter(k=>!pos[k]),'bytes',JSON.stringify(flags).length,'\ntwin',twin.join(' '),'\nhalf',half.join(' '));
fs.writeFileSync('flags-out.js','/* Flags of the countries that are not on a trip (flag-icons, MIT). Made by tools/build-world-flags.mjs; sources in CREDITS.md. */\nwindow.WORLDFLAGS='+JSON.stringify({flags,pos,sim,twin:twin.map(x=>x[0]),half:half.map(x=>x[0])})+';\n');
