/* Copies common.js into the three pages, with the list of warning texts and the number of texts from catalog.json. Run by build.py. */
const fs=require('fs'),D=__dirname+'/..';let c=fs.readFileSync(D+'/common.js','utf8').trim();
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return('00000'+((h>>>0)%60466176).toString(36)).slice(-5)};
let cat=[];try{cat=JSON.parse(fs.readFileSync(__dirname+'/catalog.json','utf8'))}catch(e){}
const all=new Set(cat.map(x=>hash(x.en)));
c=c.replace('/*WARNHASH*/',()=>[...new Set(cat.filter(x=>x.warn).map(x=>hash(x.en)))].join('')).replace('0/*TOTAL*/',String(all.size));
for(const p of['main','create','help']){const f=`${D}/pages/${p}.html`,t=fs.readFileSync(f,'utf8'),a=t.indexOf('/*COMMON-START'),e='/*COMMON-END*/',b=t.indexOf(e)+e.length;if(a<0||b<a)throw new Error('no COMMON block in '+p);const n=t.slice(0,a)+c+t.slice(b);if(n!==t)fs.writeFileSync(f,n)}
