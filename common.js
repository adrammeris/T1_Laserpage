/*COMMON-START (from common.js, the same block is in all three pages; change it there and run build.py) */
/* Terms of use. Raise v when the text changes, then everybody is asked again. English is the binding text. */
var TERMS={v:2,date:"2026-12-28",safety:[
 "<b>The laser can blind, burn and start a fire.</b> Even the weak positioning light can harm eyes.",
 "<b>Aim only at the material that you want to engrave or cut.</b> Never at yourself, other people, animals or anything else.",
 "<b>Keep mirrors, shiny metal, glass and glossy surfaces away from the beam.</b> They can throw it back or sideways, into eyes or onto things that burn.",
 "<b>The beam goes through glass, clear plastic and thin material.</b> It can burn or injure what is behind or under it.",
 "<b>Everybody in the room needs goggles made for this laser (445 nm).</b> Sunglasses do not protect.",
 "<b>Never leave the machine alone while it works.</b> Keep children and animals away, a fire extinguisher near and a hand near the power switch.",
 "<b>Lifting the machine does not turn the laser off.</b> Do not lift it, turn it over or look under it while the laser is on.",
 "<b>STOP works only on the engraver Wi-Fi.</b> If the page does not react, switch the power off.",
 "<b>Do not hand it over.</b> Do not switch the machine on, accept these terms and then give the machine or this device to somebody else. Switch the machine off first. The next person must read and accept the terms on their own device."],items:[
 "This software is free, open source and provided \"as is\", without any warranty. It may contain errors.",
 "It is unofficial. It is not made, checked or approved by Hanboost.",
 "It controls a laser that can cause fire, eye injury, burns and other damage. Its safety functions can fail. They do not replace laser goggles, constant supervision and the power switch.",
 "The person who uses the machine is responsible: the one who holds it, switches it on, gives it a command or accepts these terms. This covers every action and any injury, damage or loss, to yourself, other people, animals and property.",
 "Whoever accepts these terms is responsible for everything that happens until the machine is switched off, also if another person got access to it, used it wrongly or caused damage.",
 "As far as the law allows, nobody else is responsible or liable: not the author, the developers, the contributors or the translators.",
 "If you do not agree, do not use this software.",
 "The software is licensed under the GNU General Public License, version 3 or later. Anyone who distributes a changed version must publish its source code under the same license.",
 "The safety rules are about using the machine. They do not limit your rights to the software under that license.",
 "If a translation differs from the English text, the English text applies."]};
function safetyHtml(){return'<ul class="terms">'+TERMS.safety.map(function(x){return'<li>'+x+'</li>'}).join("")+'</ul>'}
function termsHtml(){return'<ol class="terms">'+TERMS.items.map(function(x){return'<li>'+x+'</li>'}).join("")+'</ol>'+(Lang.code==="en"?"":'<p class="mu m"><b>English text (binding)</b></p><ol class="terms en" lang="en" translate="no">'+TERMS.items.map(function(x){return'<li>'+x+'</li>'}).join("")+'</ol>')}

/* Languages. English is written in the pages. A language file (lang-xx.json in the controller storage) lists English texts with their
   translation. It is data only: it cannot add code, links or HTML. A text that is missing, or whose {0} places or tags do not match, stays
   English. So a changed warning is never shown with an old translation.
   {0} is a value that the page fills in. <b>, <code>, <a>, <br> may stand inside a text. */
var Lang=(function(){
 var L={code:"en",name:"English",info:null},exact,pats,memo=new Map(),outs=new Set(),ob=null,rec=new WeakMap();
 var WARN="/*WARNHASH*/",TOTAL=0/*TOTAL*/;
 function norm(s){return s.replace(/\s+/g," ").trim()}
 function marks(s){return(s.match(/\{\d\}|<\/?(?:b|code|a|br)>/g)||[]).sort().join("")}
 function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return("00000"+((h>>>0)%60466176).toString(36)).slice(-5)}
 function clean(o){var r={};for(var k in o||{}){var v=o[k];if(typeof v==="string"&&v.trim()&&marks(k)===marks(v)&&!/<(?!\/?(?:b|code|a|br)>)(?=[A-Za-z\/!?])/.test(v))r[k]=v}return r}
 /* Returns the checked file or throws. */
 L.parse=function(text){var j=JSON.parse(text);
  if(!j||j.t1lang!==1||!/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/.test(j.code)||typeof j.texts!=="object")throw new Error("this is not a language file");return j};
 L.install=function(text){var j=L.parse(text);localStorage.setItem("t1.langfile",text);localStorage.setItem("t1.lang",j.code)};
 L.english=function(){try{localStorage.setItem("t1.lang","en");localStorage.removeItem("t1.langfile")}catch(e){}};
 function dict(j,page){exact=new Map();pats=[];var sets=[j.texts,j[page]],all=0;
  sets.forEach(function(o){o=clean(o);for(var k in o){all++;exact.set(norm(k),o[k])}});
  exact.forEach(function(v,k){if(!/\{\d\}/.test(k))return;var ids=[];
   var re=k.split(/(\{\d\})/).map(function(p){if(/^\{\d\}$/.test(p)){ids.push(p);return"([\\s\\S]+?)"}return p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("");
   pats.push({re:new RegExp("^"+re+"$"),ids:ids,v:v,n:k.replace(/\{\d\}/g,"").length})});
  pats.sort(function(a,b){return b.n-a.n});
  var have={};["texts","main","create","help"].forEach(function(n){var o=clean(j[n]);for(var k in o)have[hash(k)]=1});
  L.info={version:j.version||"",translator:j.translator||"",count:Object.keys(have).length,total:TOTAL,warn:(WARN.match(/.{5}/g)||[]).filter(function(h){return!have[h]}).length}}
 /* "strict" keeps a value from taking a whole following sentence with it. */
 function one(s,strict){
  if(exact.has(s))return exact.get(s);
  for(var i=0;i<pats.length;i++){var m=pats[i].re.exec(s);if(!m||strict&&m.slice(1).some(function(x){return/[.?!] /.test(x)}))continue;
   return pats[i].v.replace(/\{\d\}/g,function(p){var x=m[pats[i].ids.indexOf(p)+1];return tr(x)})}
  return null}
 /* Whole text first, then the longest known groups of sentences, so joined messages work too. */
 function core(s){
  var r=one(s,true);if(r!==null)return r;
  var p=s.replace(/([.?!:]) /g,"$1\n").split("\n");if(p.length<2)return one(s);
  var out=[],hit=false,i=0,left=0;
  while(i<p.length){var j=p.length,x=null;for(;j>i;j--){if(i===0&&j===p.length)continue;x=one(p.slice(i,j).join(" "),true);if(x!==null)break}
   if(x!==null){out.push(x);hit=true;i=j}else{if(/[A-Za-z]{3}/.test(p[i]))left++;out.push(p[i++])}}
  if(left&&(r=one(s))!==null)return r;
  return hit?out.join(" "):null}
 function tr(t){
  if(L.code==="en"||typeof t!=="string"||!/[A-Za-z]{2}/.test(t)||outs.has(t))return t;
  if(memo.has(t))return memo.get(t);
  var r,s=norm(t),x=core(s);
  if(x!==null)r=/^\s*/.exec(t)[0]+x+/\s*$/.exec(t)[0];
  else if(/\n/.test(t.trim()))r=t.split("\n").map(tr).join("\n");
  else{r=t;if(window.T1miss)window.T1miss.add(s)}
  if(memo.size>4000){memo.clear();outs.clear()}
  memo.set(t,r);if(r!==t)outs.add(r);return r}
 L.tr=tr;
 var INL={B:1,CODE:1,A:1,BR:1},SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,CANVAS:1,PRE:1,svg:1};
 function skip(e){return SKIP[e.tagName]||e.getAttribute("translate")==="no"}
 function isUnit(e){var c=e.children,t=false,i;if(!c.length)return false;for(i=0;i<c.length;i++)if(!INL[c[i].tagName]||c[i].children.length||(c[i].id&&c[i].tagName!=="A")||c[i].getAttribute("translate")==="no")return false;
  for(i=e.firstChild;i;i=i.nextSibling)if(i.nodeType===3&&/[A-Za-z]/.test(i.data))t=true;return t}
 function keyOf(e){var s="";for(var n=e.firstChild;n;n=n.nextSibling){if(n.nodeType===3)s+=n.data;else if(n.nodeType===1){var g=n.tagName.toLowerCase();s+=g==="br"?"<br>":"<"+g+">"+n.textContent+"</"+g+">"}}return norm(s)}
 L.keyOf=keyOf;L.isUnit=isUnit;
 function remember(e,r){var w=e.closest(".box.warn,.box.blocked,div.warn,#ask .box");if(!w)return;var a=rec.get(w);if(!a||!w.querySelector(":scope>.enl")){a=[];rec.set(w,a);
   var b=document.createElement("button");b.type="button";b.className="enl";b.textContent="EN";b.setAttribute("translate","no");b.setAttribute("aria-label","Show English");
   b.onclick=function(ev){ev.stopPropagation();ev.preventDefault();var en=b.textContent==="EN";a.forEach(function(q){q(en)});b.textContent=en?L.code.toUpperCase():"EN";if(ob)ob.takeRecords()};
   w.insertBefore(b,w.matches("#ask .box")?w.firstChild:w.querySelector(":scope>button"))}a.push(r)}
 function unit(e){
  var k=keyOf(e),v=one(k);if(v===null)return false;
  var old=[].slice.call(e.childNodes),used={},now=[],re=/<(b|code|a)>([\s\S]*?)<\/\1>|<br>/g,m,p=0,n=0;
  function text(s){if(s){s=s.replace(/&amp;/g,"&");now.push(document.createTextNode(s));outs.add(s)}}
  while(m=re.exec(v)){text(v.slice(p,m.index));p=re.lastIndex;var c;if(!m[1])c=document.createElement("br");else{used[m[1]]=(used[m[1]]||0)+1;n=0;c=old.filter(function(q){return q.tagName===m[1].toUpperCase()&&++n===used[m[1]]})[0];c=c?c.cloneNode(false):document.createElement(m[1])}if(m[1]){c.textContent=m[2];outs.add(m[2])}now.push(c)}
  text(v.slice(p));e.replaceChildren.apply(e,now);
  remember(e,function(en){e.replaceChildren.apply(e,en?old:now)});return true}
 function walk(n){
  if(n.nodeType===3){var a=n.data,b=tr(a);if(b!==a){n.data=b;if(n.parentElement)remember(n.parentElement,function(en){n.data=en?a:b})}return}
  if(n.nodeType!==1||n.getAttribute("translate")==="no")return;
  ["aria-label","title","placeholder","alt"].forEach(function(k){var v=n.getAttribute(k);if(v){var x=tr(v);if(x!==v)n.setAttribute(k,x)}});
  if(skip(n))return;
  if(isUnit(n)&&unit(n))return;
  var c=[].slice.call(n.childNodes);for(var i=0;i<c.length;i++)walk(c[i])}
 function live(n){var e=n.nodeType===1?n:n.parentElement;return e&&e.isConnected&&!e.closest('[translate="no"],pre,textarea,svg,script,style')}
 L.init=function(page){
  var j=null;try{var c=localStorage.getItem("t1.lang");if(c&&c!=="en")j=L.parse(localStorage.getItem("t1.langfile"))}catch(e){}
  if(!j)return;L.code=j.code;L.name=j.name||j.code;dict(j,page);document.documentElement.lang=j.code;
  /* The browser's own questions */
  ["confirm","alert","prompt"].forEach(function(k){var f=window[k];if(f)window[k]=function(t,d){return f.call(window,tr(t),d)}});window.T1tr=tr;
  walk(document.body);
  ob=new MutationObserver(function(q){q.forEach(function(r){
    if(r.type==="attributes"){if(live(r.target)){var v=r.target.getAttribute(r.attributeName),x=v&&tr(v);if(x!==v)r.target.setAttribute(r.attributeName,x)}return}
    if(r.type==="characterData"){if(live(r.target))walk(r.target);return}
    if(!r.addedNodes.length||!live(r.target))return;
    if(isUnit(r.target)){walk(r.target);return}
    for(var i=0;i<r.addedNodes.length;i++)if(r.addedNodes[i].isConnected)walk(r.addedNodes[i])});ob.takeRecords()});
  ob.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["aria-label","title","placeholder"]})};
 return L})();
/*COMMON-END*/
