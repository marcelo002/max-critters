import fs from 'fs';import{geoNaturalEarth1,geoPath,geoArea,geoDistance,geoCentroid}from'd3-geo';import*as tc from'topojson-client';import*as ts from'topojson-simplify';import{optimize}from'svgo';import sharp from'sharp';import{countries as L}from'countries-list';import{createRequire}from'module';
// npm i d3-geo topojson-client topojson-simplify svgo sharp world-atlas@2.0.2 flag-icons@7.9.0 countries-list i18n-iso-countries
// node build-world-data.mjs 3e-6 3e-6   (writes out.js, saved in the game as world-data.js)
const J=p=>JSON.parse(fs.readFileSync(p));
const iso=createRequire(import.meta.url)('i18n-iso-countries');let T=J('node_modules/world-atlas/countries-50m.json');
const trips=['us br ca mx fr it jp eg','gb es pt de gr nl ie ch','ar pe cl co cu jm cr ec','cn in kr th vn np tr ae','ke ma ng gh et mg za tz','au nz fj is no se dk fi'].map(s=>s.split(' '));
const all=trips.flat();
const cont=w=>w.continent==='AN'?'':w.continent.toLowerCase();
T=ts.presimplify(T,ts.sphericalTriangleArea);T=ts.simplify(T,+process.argv[2]||1.2e-6);T=ts.filter(T,ts.filterWeight(T,+process.argv[3]||1.2e-6,ts.sphericalRingArea));
const F=tc.feature(T,T.objects.countries).features;
const pr=geoNaturalEarth1().scale(1000/5.6).translate([500,250]);const path=geoPath(pr).digits(1);
const polys=g=>g?(g.type==='Polygon'?[g.coordinates]:g.coordinates||[]):[];
const land=[],C={};
for(const f of F){const a2=f.id&&iso.numericToAlpha2(f.id),w=a2&&L[a2];if(f.properties.name==='Antarctica')continue;
 const k=w?a2.toLowerCase():'x'+land.length;const ct=w?cont(w):({Kosovo:'eu',Somaliland:'af','N. Cyprus':'as'})[f.properties.name]||'';if(!f.geometry)continue;
 let P=polys(f.geometry).map(c=>({c,a:geoArea({type:'Polygon',coordinates:c})})).sort((a,b)=>b.a-a.a);const main={type:'Polygon',coordinates:P[0].c},mc=geoCentroid(main);
 const far=['fr','nl','gb','es','pt','no'].includes(k)?P.filter(p=>geoDistance(geoCentroid({type:'Polygon',coordinates:p.c}),mc)>.45):[];P=P.filter(p=>!far.includes(p));
 for(const p of far){const d=path({type:'Polygon',coordinates:p.c});if(d)land.push([k+'_far',(q=>k==='fr'&&q[0]<-30&&q[1]<7?'sa':'')(geoCentroid({type:'Polygon',coordinates:p.c})),d])}
 const d=path({type:'MultiPolygon',coordinates:P.map(p=>p.c)});if(!d)continue;land.push([k,ct,d,k==='tr'?'Turkey':w?w.name:f.properties.name.replace('N. ','Northern ')]);
 if(all.includes(k)){const c=path.centroid(main).map(v=>+v.toFixed(1)),b=path.bounds(main).flat().map(v=>+v.toFixed(1));C[k]={x:c[0],y:c[1],b}}}
const flags={};for(const k of all){const s=fs.readFileSync(`node_modules/flag-icons/flags/4x3/${k}.svg`,'utf8');let o=optimize(s,{multipass:true,floatPrecision:1}).data;if(o.length>9000){const b=await sharp(Buffer.from(s),{density:144}).resize(480).webp({quality:88}).toBuffer();flags[k]='data:image/webp;base64,'+b.toString('base64')}else{flags[k]='data:image/svg+xml,'+encodeURIComponent(o).replace(/%20/g,' ').replace(/%3D/g,'=').replace(/%3A/g,':').replace(/%2F/g,'/').replace(/%2C/g,',')}}
const miss=all.filter(k=>!C[k]);console.log('missing',miss,'flags',JSON.stringify(flags).length,'map',JSON.stringify(land).length,land.length);
for(const k of all)console.log(k,C[k]&&[C[k].x,C[k].y].join(','),flags[k].length);
C.no.x=519;C.no.y=61.5; // the middle of the map shape is right on the border with Sweden
fs.writeFileSync('out.js','/* World games: flags (flag-icons, MIT) and map shapes (Natural Earth through world-atlas). Made by a build script; sources in CREDITS.md. */\nwindow.WORLD='+JSON.stringify({trips,flags,pos:C,land})+';\n');
