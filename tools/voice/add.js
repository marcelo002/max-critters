// node tools/voice/add.js en lines.txt   (or pt)
// Takes the lines the game says, one per line, adds the phrases that have no clip yet to voice/<lang>.json,
// and writes them to .work/jobs.json for record.py. End a line with a comma if it is said in the middle of a sentence.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'../..');
const h=fs.readFileSync(path.join(root,'index.html'),'utf8'),cut=(a,b)=>{const i=h.indexOf(a);return h.slice(i,h.indexOf(b,i))};
// the game's own functions, so keys and file names always match
const {voHash,voTok}=new Function(cut('const voHash=','/* sentences of tokens')+cut('function voTok(','/* [{k:clip key')+'return{voHash,voTok}')();
const [lang,file]=process.argv.slice(2),list=path.join(root,'voice',lang+'.json'),keys=new Set(JSON.parse(fs.readFileSync(list)));
const jobs=[];
for(const line of fs.readFileSync(file,'utf8').split('\n'))for(const text of line.trim().split(/(?<=[.!?]['"]?)\s+/)){
  const k=voTok(text).flat().map(x=>x.w).join(' ')+(/,$/.test(text)?',':'');
  if(!/\p{L}|\d/u.test(k)||keys.has(k))continue;
  keys.add(k);jobs.push({l:lang,k,text,g:lang==='pt'?'pt-br':'en-us',id:voHash(k)})}
fs.mkdirSync(path.join(__dirname,'.work'),{recursive:true});fs.writeFileSync(path.join(__dirname,'.work/jobs.json'),JSON.stringify(jobs));
fs.writeFileSync(list,JSON.stringify([...keys].sort()).replace(/","/g,'",\n"'));console.log(jobs.length,'new phrases');
