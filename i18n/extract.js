/* Finds every text in the pages. Output: found.json [{en,page,where}] */
const fs=require('fs'),acorn=require('acorn'),{JSDOM}=require('jsdom'),D=__dirname+'/..';
const INL=/^(b|code|a|br)$/i,out=new Map();
const norm=s=>s.replace(/\s+/g,' ').trim();
const add=(en,page,where)=>{en=norm(en.replace(/\{t(\d)/g,'{$1').replace(/&amp;/g,'&'));if(!/[A-Za-z]{2}/.test(en.replace(/\{t?\d\}|<[^>]*>|&\w+;/g,'')))return;const k=page+'|'+en;if(!out.has(k))out.set(k,{en,page,where:new Set()});out.get(k).where.add(where)};
function renum(s){let i=0;return s.replace(/\{t?\d+\}/g,m=>(m[1]==='t'?'{t':'{')+(i++)+'}')}
function html(h,page,where){ // like the page does it: block with inline children = one text
 const d=new JSDOM('<body>'+h+'</body>').window.document;
 const unit=e=>{const c=[...e.children];return c.length&&c.every(x=>INL.test(x.tagName)&&!x.children.length&&!(x.id&&x.tagName!=='A')&&x.getAttribute('translate')!=='no')&&[...e.childNodes].some(n=>n.nodeType===3&&/[A-Za-z]/.test(n.data))};
 const key=e=>[...e.childNodes].map(n=>n.nodeType===3?n.data:n.tagName==='BR'?'<br>':`<${n.tagName.toLowerCase()}>${n.textContent}</${n.tagName.toLowerCase()}>`).join('');
 (function walk(n){if(n.nodeType===3)return add(renum(n.data),page,where);if(n.nodeType!==1||/^(script|style|textarea|canvas|pre|svg)$/i.test(n.tagName)||n.getAttribute('translate')==='no')return;
  for(const a of['aria-label','title','placeholder'])if(n.getAttribute(a))add(renum(n.getAttribute(a)),page,where+' ('+a+')');
  if(unit(n))return add(renum(key(n)),page,where+(n.tagName==='BODY'?'':' <'+n.tagName.toLowerCase()+'>'));[...n.childNodes].forEach(walk)})(d.body)}
function script(code,page){
 const ast=acorn.parse(code,{ecmaVersion:2022,locations:true});const lines=code.split('\n');
 const isS=n=>n&&(n.type==='Literal'&&typeof n.value==='string'||n.type==='TemplateLiteral');
 function parts(n){if(n.type==='BinaryExpression'&&n.operator==='+')return[...parts(n.left),...parts(n.right)];if(isS(n)&&n.type==='Literal')return[n.value];if(n.type==='TemplateLiteral'){const r=[];n.quasis.forEach((q,i)=>{r.push(q.value.cooked);if(n.expressions[i])r.push(n.expressions[i])});return r}return[n]}
 const fn=[],calls=[];const KIND={btn:'button',box:'box heading or content',mu:'small note',fld:'number field label',sld:'slider label',askSafe:'question or warning window',alert:'pop-up message',confirm:'pop-up question',prompt:'pop-up input',tmsg:'message',lmsg:'message',pmsg:'message',say:'message',note:'notice',blocked:'message',toast:'short message',Error:'reason, used inside a message',bad:'message',field:'field label',slider:'slider label',oslider:'slider label',flag:'button',choice:'option',check:'checkbox',card:'card',el:'text'};
 (function v(n,parent){if(!n||typeof n.type!=='string')return;
  let named=null;if(n.type==='FunctionDeclaration'&&n.id)named=n.id.name;else if(/Function/.test(n.type)&&parent){if(parent.type==='AssignmentExpression')named=code.slice(parent.left.start,parent.left.end);else if(parent.type==='Property')named=code.slice(parent.key.start,parent.key.end);else if(parent.type==='VariableDeclarator')named=parent.id.name}
  if(n.type==='CallExpression'&&/^(logLine|get|set|has|el|addEventListener|getElementById|querySelector|querySelectorAll|qsa|raw|send|register2|setAttribute|getAttribute)$/.test(n.callee.name||(n.callee.property&&n.callee.property.name)||'')&&!(page==='create'&&n.callee.name==='el')){n.arguments.forEach(x=>{if(!isS(x)&&!(x.type==='BinaryExpression'))v(x,{type:'x'})});return}
  if(n.type==='CallExpression'&&n.callee.name==='register')named='screen '+n.arguments[0].value;
  if(named)fn.push(named);
  const w=()=>fn.slice(-2).join(' / ')+' :'+n.loc.start.line+' #'+(KIND[calls[calls.length-1]]||'');
  let pc=null;if(/^(Call|New)Expression$/.test(n.type)){pc=n.callee.name||(n.callee.property&&n.callee.property.name);if(KIND[pc])calls.push(pc);else pc=null}
  const cat=n.type==='BinaryExpression'&&n.operator==='+'||n.type==='TemplateLiteral';
  const kids=x=>{for(const k in x){const c=x[k];if(k==='loc')continue;if(Array.isArray(c))c.forEach(y=>y&&v(y,x));else if(c&&typeof c.type==='string')v(c,x)}};
  if(cat&&!(parent&&parent.type==='BinaryExpression'&&parent.operator==='+')){const p=parts(n);
   if(p.some(x=>typeof x==='string')){let i=0;const s=p.map(x=>typeof x==='string'?x:(x.type==='ConditionalExpression'||x.type==='LogicalExpression'?`{t${i++}}`:`{${i++}}`)).join('');
    if(/<[a-z\/]/i.test(s)||/=["']?$/.test(p[0]))html(s,page,w());else s.split('\n').forEach(q=>add(renum(q),page,w()));
    p.forEach(x=>typeof x!=='string'&&v(x,{type:'x'}))}else kids(n)}
  else if(n.type==='Literal'&&typeof n.value==='string'){if(!(parent&&(parent.type==='Property'&&parent.key===n||parent.type==='BinaryExpression'&&/^[!=]/.test(parent.operator)||parent.type==='MemberExpression'||parent.type==='SwitchCase')))/<[a-z\/]/i.test(n.value)?html(n.value,page,w()):n.value.split('\n').forEach(q=>add(q,page,w()))}
  else kids(n);
  if(pc)calls.pop();if(named)fn.pop()})(ast,null)}
for(const p of['main','create','help']){let t=fs.readFileSync(`${D}/pages/${p}.html`,'utf8');const a=t.indexOf('<script>')+8,b=t.lastIndexOf('</script>');let js=t.slice(a,b);const c0=js.indexOf('/*COMMON-START'),c1=js.indexOf('/*COMMON-END*/');js=js.slice(0,c0)+js.slice(c0,c1).replace(/[^\n]/g,' ')+js.slice(c1);
 script(js,p);
 if(p==='help'){const d=new JSDOM(t).window.document;d.querySelectorAll('.group').forEach(g=>add(g.textContent,p,'group heading'));d.querySelectorAll('summary').forEach(s=>add(s.textContent,p,'section title'));d.querySelectorAll('details').forEach(x=>html(x.querySelector('.in').innerHTML,p,'section '+x.querySelector('summary').textContent));d.querySelectorAll('details').forEach(x=>x.remove());html(d.body.innerHTML,p,'top and bottom')}
 else html(t.slice(t.indexOf('<body>')+6,a-8),p,'fixed parts')}
const cj=fs.readFileSync(D+'/common.js','utf8'),terms=eval('('+/safety:(\[[\s\S]*?\]),items:/.exec(cj)[1]+')').concat(eval('('+/items:(\[[\s\S]*?\])\};/.exec(cj)[1]+')'));terms.forEach(x=>add(x,'main','Terms of use'));add('English text (binding)','main','Terms of use');add('<b>English text (binding)</b>','main','x');
fs.writeFileSync(__dirname+'/found.json',JSON.stringify([...out.values()].map(x=>({...x,where:[...x.where]})),null,0));
console.log(out.size)
