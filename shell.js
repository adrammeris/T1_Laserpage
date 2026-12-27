/* T1 prototype: shows the real pages in a phone frame and gives them the simulated engraver instead of the network. */
'use strict';
const $=i=>document.getElementById(i);let frame=null,loc=null,navNo=0;
/* Browser dialogs are blocked inside a hosted page, so confirm, alert and prompt are drawn here. A drawn dialog cannot freeze the script
   like the browser's own, so the functions that ask a question are made async. The list below is the only change to the page code. */
/* Functions that ask in older pages (before 0.8.0), so that rolling back works too */
const OLDASK=[['function stopTest(){'],['"stoptest",{expect:Math.ceil(x/100*60)+3}).then(function(r){'],['function lightTest(){'],['{laser:true,expect:6,min:4}).then(function(r){'],['Man.start=function(){'],['function eStart(){'],['function eConfirm(){'],['function changeTilt(on){']];
const ASYNC=[['function moveTest(){'],['function fDelete(names){'],['(function next(){\n  if(i>=files.length)'],['b.onclick=function(){var n=b.dataset.fd;'],['el("pnew").onclick=function(){'],['el("pdel").onclick=function(){']];
function prepare(html){const missed=[];
 const a=html.indexOf('<script>'),b=html.lastIndexOf('</script>');if(a<0||b<0)return {html,missed};
 let js=html.slice(a+8,b);
 if(/PAGE_VERSION="/.test(js)){const older=!/0\.(?:[89]|\d\d)\.\d/.test(/PAGE_VERSION="([^"]*)/.exec(js)[1]);for(const [h] of older?ASYNC.concat(OLDASK):ASYNC){const y=h.replace(/function/,'async function');if(js.includes(y))continue;if(!js.includes(h)){missed.push(h.slice(0,40));continue}js=js.replace(h,()=>h.replace(/function/,'async function'))}js=js.replace(/(^|[^\w.])(confirm|prompt)\(/g,(m,p,f)=>p+'await '+f+'(')}
 return {html:html.slice(0,a)+'<style>html{scrollbar-width:none}</style><script>parent.T1boot(window)</'+'script><script>(function(location,history,fetch,XMLHttpRequest,WebSocket,confirm,alert,prompt){'+js+'\n}).apply(window,window.__t1)'+html.slice(b),missed}}
function makeLoc(u){return {search:u.search,host:u.host,hostname:u.hostname,port:'',protocol:'http:',origin:u.origin,pathname:u.pathname,hash:u.hash,toString(){return this.href},get href(){return u.origin+this.pathname+this.search+this.hash},set href(v){go(v)},assign(v){go(v)},replace(v){go(v)},reload(){go(this.href)}}}
window.T1boot=w=>{w.T1miss=T1.miss=T1.miss||new Set();const L=loc,X=t=>w.T1tr?w.T1tr(t):t,H={replaceState(a,b,v){if(v){const u=new URL(v,L.href);L.pathname=u.pathname;L.search=u.search;L.hash=u.hash;addr()}},pushState(a,b,v){this.replaceState(a,b,v)}};
 w.__t1=[L,H,T1.fetch,T1.XHR,T1.WS,t=>ask('confirm',X(t)),t=>ask('alert',X(t)),(t,d)=>ask('prompt',X(t),d)];
 const blobs=new Map(),cu=w.URL.createObjectURL.bind(w.URL);w.URL.createObjectURL=b=>{const u=cu(b);blobs.set(u,b);return u};
 w.print=()=>toast('Printing works on the engraver page, not in the prototype.');
 const link=a=>{const h=a.getAttribute('href')||'';if(a.hasAttribute('download')||/^\/sd\//i.test(h)){save(a.getAttribute('download')||h.split('/').pop(),h,blobs);return true}if(h[0]==='/'){go(h);return true}return false};
 w.HTMLAnchorElement.prototype.click=function(){if(!link(this))w.HTMLElement.prototype.click.call(this)};
 w.document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&link(a))e.preventDefault()},true);
 w.addEventListener('error',e=>{if(e.message){T1.note('PAGE ERROR: '+e.message+' line '+e.lineno);T1.errors=(T1.errors||0)+1}})};
async function save(name,h,blobs){let b;try{if(h.startsWith('blob:'))b=blobs.get(h);else if(h.startsWith('data:')){const [t,d]=h.split(','),x=atob(d);b=new Blob([Uint8Array.from(x,c=>c.charCodeAt(0))],{type:t.slice(5).split(';')[0]})}
  else if(/^\/sd\//i.test(h)){const f=SDc.f[decodeURIComponent(h.slice(3))];b=typeof f==='string'?new Blob([f],{type:'text/plain'}):f}else{const f=Flash1.f[decodeURIComponent(h.slice(1))];b=f&&(f.blob||(/\.gz$/.test(h)?await gzip(f.text):new Blob([f.text])))}
  if(!b)return toast('That file is not there.');
  const d=window.claude&&window.claude.use?await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),4000))]):null;
  if(d)await d.save({filename:name,data:b});else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click()}}catch(e){toast('The file was not saved.')}}

/* ---------- navigation inside the phone ---------- */
function addr(){$('addr').value=loc.href.replace('http://','')}
async function go(v){const u=new URL(v,loc?loc.href:'http://192.168.4.1/'),n=++navNo;if(T1.ws)T1.ws.close();$('dlg').hidden=true;loc=makeLoc(u);addr();
 if(frame){frame.remove();frame=null}
 let html,bad=false;try{if(!T1.up())throw 0;const f=Flash1.get(u.pathname==='/'?'index.html':u.pathname.slice(1));await new Promise(r=>setTimeout(r,120));if(!f)throw 1;html=f.text}catch(e){bad=e===1?'miss':'net'}
 if(n!==navNo)return;$('nonet').hidden=!bad;
 if(bad){$('nnt').textContent=bad==='net'?'This site can\u2019t be reached':'Page not found';$('nnp').textContent=bad==='net'?'The phone is not connected to the engraver, or the engraver is restarting after STOP.':u.pathname+' is not in the controller storage. If the main page is missing, use Reset prototype.';return}
 const p=prepare(html);if(p.missed.length)T1.note('PROTOTYPE: '+p.missed.length+' question(s) in this page version are not connected: '+p.missed.join(' / '));
 frame=document.createElement('iframe');frame.title='Engraver page';$('screen').prepend(frame);const d=frame.contentDocument;d.open();d.write(p.html);d.close();if(guide)rule()}

/* ---------- drawn dialogs ---------- */
const asks=[];let asking=false;
function ask(kind,text,def){return new Promise(r=>{asks.push([kind,text,def,r]);nextAsk()})}
function nextAsk(){if(asking||!asks.length)return;asking=true;const [k,t,d,r]=asks.shift(),i=$('din');$('dtx').textContent=t;$('dno').hidden=k==='alert';i.hidden=k!=='prompt';i.value=d||'';$('dlg').hidden=false;(k==='prompt'?i:$('dok')).focus();
 const end=v=>{$('dlg').hidden=true;asking=false;r(v);nextAsk()};$('dok').onclick=()=>end(k==='prompt'?i.value:true);$('dno').onclick=()=>end(k==='prompt'?null:false);$('dlg').onkeydown=e=>{if(e.key==='Escape')$(k==='alert'?'dok':'dno').click();if(e.key==='Enter'&&e.target===i)$('dok').click()}}
let tt=0;function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,4000)}

/* ---------- workbed ---------- */
const bed=$('bed');
function drawBed(){const r=bed.clientWidth*(devicePixelRatio||1);if(r){if(bed.width!==Math.round(r)){bed.width=bed.height=Math.round(r)}const c=bed.getContext('2d'),W=bed.width,m=W*.075,k=(W-m*1.4)/55,X=x=>m+x*k,Y=y=>W-m-y*k;
  c.fillStyle='#262a32';c.fillRect(0,0,W,W);c.fillStyle='#d9b27c';c.fillRect(X(0),Y(55),55*k,55*k);c.strokeStyle='#00000022';c.fillStyle='#a3a9b2';c.lineWidth=1;c.font=`${Math.round(m*.42)}px system-ui`;c.textAlign='center';
  for(let i=0;i<=50;i+=10){if(i){c.beginPath();c.moveTo(X(i),Y(0));c.lineTo(X(i),Y(55));c.moveTo(X(0),Y(i));c.lineTo(X(55),Y(i));c.stroke()}c.fillText(i,X(i),W-m*.4);if(i)c.fillText(i,m*.5,Y(i)+m*.15)}
  c.drawImage(Ink.c,X(0),Y(55),55*k,55*k);const x=X(M.mp[0]),y=Y(M.mp[1]);
  if(M.laser){const g=c.createRadialGradient(x,y,0,x,y,m*.9);g.addColorStop(0,'#fff');g.addColorStop(.15,'#6fa8ff');g.addColorStop(1,'#3f6bff00');c.fillStyle=g;c.beginPath();c.arc(x,y,m*.9,0,7);c.fill()}
  c.strokeStyle='#14161a';c.lineWidth=Math.max(1.5,W/220);c.beginPath();c.arc(x,y,m*.3,0,7);c.moveTo(x-m*.5,y);c.lineTo(x+m*.5,y);c.moveTo(x,y-m*.5);c.lineTo(x,y+m*.5);c.stroke()}
 const up=T1.up(),wait=Math.ceil((T1.downUntil-Date.now())/1000);
 $('ms').textContent=M.state.replace(':0','');$('mpos').textContent='X '+M.mp[0].toFixed(1)+'  Y '+M.mp[1].toFixed(1);$('ml').textContent=M.laser?'On, '+(M.power/10).toFixed(1).replace('.0','')+' %':'Off';$('ml').className=M.laser?'hot':'';
 $('mn').textContent=!T1.wifi?'Off the engraver Wi-Fi':!up?'Restarting, '+wait+' s':T1.ws?'Page connected':'No page connected';
 $('bwifi').textContent=T1.wifi?(up?'Lose Wi-Fi':'Skip the wait'):'Join Wi-Fi again';$('bsd').textContent=T1.sdIn?'Take SD card out':'Put SD card back';$('btilt').textContent=M.set[42]?'Tilt protection: on':'Tilt protection: off';$('bother').disabled=M.state!=='Idle'||!T1.sdIn;
 let un=0;try{un=localStorage.getItem('t1.laserOk2')==='1'}catch(e){}$('block').textContent=un?'Laser lock: tests passed':'Laser lock: tests not done';
 requestAnimationFrame(drawBed)}
T1.on(w=>{if(w==='log'&&$('logd').open)showLog()});
function showLog(){const p=$('log'),s=p.scrollHeight-p.scrollTop-p.clientHeight<30;p.textContent=T1.log.slice(-200).join('\n');if(s)p.scrollTop=p.scrollHeight}
let guide=false;function rule(){if(!frame)return;const d=frame.contentDocument;let s=d.getElementById('t1rule');if(guide&&!s){s=d.createElement('div');s.id='t1rule';s.style.cssText='position:fixed;inset:0;z-index:99;pointer-events:none;background:repeating-linear-gradient(90deg,#00e5ff2e 0 1px,transparent 1px 8px),repeating-linear-gradient(#00e5ff2e 0 1px,transparent 1px 8px);box-shadow:inset 14px 0 #ff2e7e22,inset -14px 0 #ff2e7e22';d.body.append(s)}else if(!guide&&s)s.remove()}
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function seedBrowser(){lsSet('t1.laserOk2','1');lsSet('t1.tMove','true');lsSet('t1.tStop','true');for(const k in SEED.ls)lsSet(k,SEED.ls[k]);lsSet('t1proto.seeded','1')}
function wipe(){try{Object.keys(localStorage).filter(k=>/^(t1\.|t1create\.|t1proto\.)/.test(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}try{indexedDB.deleteDatabase('t1-create')}catch(e){}}

/* ---------- controls ---------- */
$('bwifi').onclick=()=>{if(!T1.wifi){T1.wifi=true;T1.downUntil=0;T1.note('this device joined the engraver Wi-Fi')}else if(!T1.up())T1.downUntil=0;else T1.dropWifi(0)};
$('balarm').onclick=()=>alarm(1,'(made by you)');$('bhome').onclick=()=>{T1.homeFail=true;toast('The next Home ends in ALARM:9.')};
$('bsd').onclick=()=>{T1.sdIn=!T1.sdIn;T1.note(T1.sdIn?'SD card in':'SD card out')};$('btilt').onclick=()=>{M.set[42]=M.set[42]?0:1;if(T1.ws)say('$42='+M.set[42])};
$('block').onclick=()=>{let on=false;try{on=localStorage.getItem('t1.laserOk2')==='1'}catch(e){}lsSet('t1.laserOk2',on?'0':'1');lsSet('t1.tMove',on?'false':'true');lsSet('t1.tStop',on?'false':'true');go(loc.href)};
$('bother').onclick=()=>runFile('/'+SEED.other);$('bpower').onclick=()=>T1.power();$('btiltnow').onclick=()=>T1.tilt();$('bclear').onclick=()=>Ink.clear();
$('jump').onchange=e=>{if(e.target.value)go(e.target.value);e.target.value='';tools(false)};
$('speed').onchange=e=>{T1.speed=+e.target.value;lsSet('t1proto.speed',T1.speed)};
$('width').onchange=e=>{$('phone').style.setProperty('--w',e.target.value+'px')};
$('guide').onchange=e=>{guide=e.target.checked;rule()};
$('af').onsubmit=e=>{e.preventDefault();let v=$('addr').value.trim().replace(/^https?:\/\//,'');v=v.replace(/^[^\/?]*/,'');$('addr').blur();go(v||'/')};
$('retry').onclick=()=>go(loc.href);$('logd').ontoggle=showLog;
$('breset').onclick=async()=>{if(!await ask('confirm','Reset the prototype? The simulated SD card, page settings and Create drafts go back to the start.'))return;wipe();clearTimeout(SDc.t);seedBrowser();machReset();T1.wifi=true;T1.downUntil=0;T1.sdIn=true;SDc.load();Flash1.reset();Ink.clear();T1.note('prototype reset');go('/');tools(false)};
function tools(o){document.body.classList.toggle('tools',o);$('btools').setAttribute('aria-expanded',o)}$('btools').onclick=()=>tools(!document.body.classList.contains('tools'));$('bclose').onclick=()=>tools(false);

let seeded=false;try{seeded=localStorage.getItem('t1proto.seeded')==='1';const s=+localStorage.getItem('t1proto.speed');if([1,5,20].includes(s)){T1.speed=s;$('speed').value=s}}catch(e){}
if(!seeded)seedBrowser();$('ver').textContent=`Main ${PAGES.main.v}, Create ${PAGES.create.v}, Help ${PAGES.help.v}`;
Ink.init();SDc.load();Flash1.reset();drawBed();go('/');
