// node tests/untranslated.js collected.jsonl : texts seen in the English test runs that the Latvian file does not cover
const fs=require('fs'),vm=require('vm'),d=__dirname+'/../';
const src=fs.readFileSync(d+'common.js','utf8'),lang=fs.readFileSync(d+'i18n/lang-lv.json','utf8');
const LS={'t1.lang':'lv','t1.langfile':lang},body={nodeType:0};
const w={localStorage:{getItem:k=>LS[k]??null,setItem(){},removeItem(){}},document:{documentElement:{},body},MutationObserver:class{observe(){}takeRecords(){}},T1miss:new Set(),console,WeakMap,Map,Set};w.window=w;
vm.createContext(w);vm.runInContext(src+';Lang.init("main");this.Lang=Lang',w);
const all=[...new Set(fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(x=>JSON.parse(x)))];
const left=[];for(const x of all){w.T1miss.clear();const r=w.Lang.tr(x);
 const words=r.replace(/<[^>]+>/g,' ').match(/\b(the|is|and|not|of|to|was|were|with|this|are|for|in|at|by|from|no|Press|machine|laser)\b/g);
 if(r===x||words||w.T1miss.size)left.push(x===r?'= '+x:'~ '+x+'\n    > '+r)}
console.log(all.length,'texts seen,',left.length,'to look at');console.log(left.join('\n'));
