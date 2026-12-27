// node examples.js collected.jsonl : for every text with {0}, a real example from the test runs, for the Context column
const fs=require('fs'),C=JSON.parse(fs.readFileSync(__dirname+'/catalog.json','utf8'));
const seen=[...new Set(fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(x=>JSON.parse(x)))],o={};
const parts=seen.flatMap(s=>[s,...s.split(/(?<=[.?!:]) /)]);
for(const c of C)if(/\{\d\}/.test(c.en)){const re=new RegExp('^'+c.en.split(/\{\d\}/).map(p=>p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.+?)')+'$');
 const h=parts.filter(s=>{const m=re.exec(s);return m&&!m.slice(1).some(x=>/[.?!] /.test(x)||x.length>60)}).sort((a,b)=>a.length-b.length)[0];if(h&&c.en.replace(/\{\d\}/g,'').length>3)o[c.en]=h}
fs.writeFileSync(__dirname+'/examples.json',JSON.stringify(o,null,1));console.log(Object.keys(o).length,'examples of',C.filter(c=>/\{\d\}/.test(c.en)).length);
