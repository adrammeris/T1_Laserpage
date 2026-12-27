/* T1 prototype: a simulated engraver. Stands in for the firmware (GRBL 1.1h + ESP web server), the SD card and the
   controller storage. The three pages run unchanged except for the small wrapper in shell.js. Nothing here can reach a real machine. */
'use strict';
const T1={speed:1,wifi:true,downUntil:0,sdIn:true,listeners:[],log:[]};
T1.on=f=>T1.listeners.push(f);T1.emit=w=>T1.listeners.forEach(f=>f(w));
T1.note=t=>{const d=new Date();T1.log.push(d.toTimeString().slice(0,8)+' '+t);if(T1.log.length>400)T1.log.shift();T1.emit('log')};
const lim=(v,a,b)=>Math.min(b,Math.max(a,v)),size=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(2)+' KB':(n/1048576).toFixed(2)+' MB';

/* ---------- SD card and controller storage ---------- */
const SDc={f:{},key:'t1proto.sd',
 load(){let j=null;try{j=JSON.parse(localStorage.getItem(this.key))}catch(e){}this.f={...(j||SEED.sd)}},
 save(){clearTimeout(this.t);this.t=setTimeout(()=>{const o={};let n=0;for(const k in this.f)if(typeof this.f[k]==='string'&&(n+=this.f[k].length)<3e6)o[k]=this.f[k];try{localStorage.setItem(this.key,JSON.stringify(o))}catch(e){}},300)},
 len(v){return typeof v==='string'?v.length:v?v.size:0},
 list(dir){const out=[],seen={};for(const k in this.f){if(!k.startsWith(dir))continue;const r=k.slice(dir.length);if(!r)continue;const i=r.indexOf('/');
   if(i<0)out.push({name:r,size:size(this.len(this.f[k])),datetime:''});else{const d=r.slice(0,i);if(!seen[d]){seen[d]=1;out.push({name:d,size:'-1',datetime:''})}}}
  let u=0;for(const k in this.f)u+=this.len(this.f[k]);
  return {files:out,path:dir,total:'29.71 GB',used:size(u+4e6),occupation:'1',status:'Ok'}}};
const Flash1={f:{},reset(){this.f={'index.html.gz':{text:PAGES.main.text,size:PAGES.main.gz},'create.html.gz':{text:PAGES.create.text,size:PAGES.create.gz},'help.html.gz':{text:PAGES.help.text,size:PAGES.help.gz},'macrocfg.json':{text:'[]',size:2}};for(const k in LANGS)this.f[k+'.gz']={text:LANGS[k].text,size:LANGS[k].gz}},
 list(st){let u=0;const files=Object.keys(this.f).map(n=>{u+=this.f[n].size;return {name:n,size:size(this.f[n].size)}});return {files,path:'/',total:'840.00 KB',used:size(u),occupation:String(Math.round(u/8601.6)),status:st||'Ok'}},
 get(p){return this.f[p+'.gz']||this.f[p]||null}};
const isGz=u=>u[0]===0x1f&&u[1]===0x8b;
const gunzip=b=>new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).text();
const gzip=t=>new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).blob();

/* ---------- machine ---------- */
const M={};
function machReset(){Object.assign(M,{state:'Idle',mp:[0,0],off:[0,0],alarm:0,q:[],file:'',pct:0,hold:false,fo:100,so:100,spin:0,sv:0,g:0,f:0,homed:false,laser:false,power:0,
 set:{0:10,1:25,2:0,3:0,4:0,5:0,6:0,10:0,11:0.01,12:0.002,13:0,20:0,21:1,22:1,23:3,24:300,25:1000,26:250,27:1,30:1000,31:0,32:1,42:1,100:80,101:80,102:80,110:1000,111:1000,112:300,120:200,121:200,122:50,130:55,131:55,132:50}})}
machReset();
const Ink={c:null,k:20,init(){this.c=document.createElement('canvas');this.c.width=this.c.height=55*this.k;this.x=this.c.getContext('2d');this.x.lineCap='round'},clear(){this.x.clearRect(0,0,this.c.width,this.c.height)},
 line(a,b,s,f){if(s<=50)return;const x=this.x,k=this.k,H=this.c.height;x.strokeStyle=`rgba(38,20,8,${lim(s/1000*900/Math.max(f,60),.08,.95)})`;x.lineWidth=.16*k;x.beginPath();x.moveTo(a[0]*k,H-a[1]*k);x.lineTo(b[0]*k+.01,H-b[1]*k);x.stroke()}};
const say=(t,ms)=>setTimeout(()=>{if(T1.ws)T1.ws._in(t+'\n')},ms||15);

/* G-code to a list of steps: moves and waits, in program coordinates */
function compile(text,st){const out=[];let {g,abs,x,y,f,s,sp,u}=st,pos=0;const N=text.length||1;let ox=0,oy=0;
 const mv=(X,Y,r)=>{const l=Math.hypot(X-x,Y-y);out.push({x,y,X,Y,l,r,f:f||100,s,on:sp&&g>0,p:pos/N});x=X;y=Y};
 for(const raw of text.split('\n')){pos+=raw.length+1;const l=raw.replace(/\(.*?\)|;.*$/g,'').toUpperCase();if(!l.trim())continue;
  const w=[...l.matchAll(/([A-Z])\s*(-?\d*\.?\d+)/g)].map(m=>[m[1],+m[2]]),v={};let dwell=false,special=0;
  for(const [a,n] of w){if(a==='G'){if(n<=3)g=n;else if(n===4)dwell=true;else if(n===20)u=25.4;else if(n===21)u=1;else if(n===90)abs=true;else if(n===91)abs=false;else if(n===92)special=92;else if(n===92.1)special=921}
   else if(a==='M'){if(n===3||n===4)sp=1;else if(n===5||n===2||n===30)sp=0}else if(a==='F')f=n*u;else if(a==='S')s=n;else v[a]=n}
  if(dwell){out.push({d:v.P||0,s,on:sp&&g>0,x,y,p:pos/N});continue}
  if(special===92){out.push({z:[(v.X??0)*u,(v.Y??0)*u,'X'in v,'Y'in v],p:pos/N});if('X'in v)x=v.X*u;if('Y'in v)y=v.Y*u;continue}
  if(special===921){out.push({z:null,p:pos/N});continue}
  if(!('X'in v)&&!('Y'in v)&&!('I'in v)&&!('J'in v)){out.push({m:1,s,on:sp&&g>0,p:pos/N});continue}
  const X='X'in v?(abs?v.X*u:x+v.X*u):x,Y='Y'in v?(abs?v.Y*u:y+v.Y*u):y;
  if(g<2||!('I'in v||'J'in v)){mv(X,Y,g===0);continue}
  const cx=x+(v.I||0)*u,cy=y+(v.J||0)*u,r=Math.hypot(x-cx,y-cy),a0=Math.atan2(y-cy,x-cx);let a1=Math.atan2(Y-cy,X-cx);if(g===2&&a1>=a0-1e-9)a1-=2*Math.PI;if(g===3&&a1<=a0+1e-9)a1+=2*Math.PI;
  const n=Math.max(4,Math.ceil(Math.abs(a1-a0)*r/.3));for(let i=1;i<=n;i++){const a=a0+(a1-a0)*i/n;mv(i===n?X:cx+r*Math.cos(a),i===n?Y:cy+r*Math.sin(a),false)}}
 return {out,st:{g,abs,x,y,f,s,sp,u}}}
const work=()=>[M.mp[0]-M.off[0],M.mp[1]-M.off[1]];
const startSt=()=>({g:0,abs:true,x:work()[0],y:work()[1],f:0,s:0,sp:0,u:1});
function alarm(n,msg){M.q=[];M.file='';M.state='Alarm';M.alarm=n;M.hold=false;M.laser=false;M.power=0;M.homed=false;say('ALARM:'+n);T1.note('ALARM:'+n+(msg?' '+msg:''));T1.emit('state')}
function runFile(p){const t=SDc.f[p];if(typeof t!=='string'||!T1.sdIn){say('error:60');T1.note('file not found: '+p);return}
 if(M.state!=='Idle'){say('error:9');return}const c=compile(t,startSt());c.out.push({x:c.st.x,y:c.st.y,X:0,Y:0,l:1,r:true,home0:true,p:1});let tot=0;for(const q of c.out)if(!q.r)tot+=q.d||(q.l||0)/(lim(q.f||100,1,1000)/60);M.fast=Math.max(1,Math.min(T1.speed,tot/3)); // never so fast that a page misses the run
 M.q=c.out;M.i=0;M.k=0;M.file=p;M.pct=0;M.state='Run';M.t0=Date.now();T1.note('running '+p);T1.emit('state')}
function done(){const f=M.file;M.q=[];M.file='';M.laser=false;M.power=0;M.state='Idle';if(M.onEnd){const h=M.onEnd;M.onEnd=null;h()}if(f)T1.note('file ended: '+f);T1.emit('state')}
function step(dt){if(M.hold||!M.q.length){M.laser=false;M.power=0;return}
 let left=dt*(M.file&&!/t1-run\.nc$/.test(M.file)?(T1.speed>1?M.fast:1):1);const A=[M.set[130],M.set[131]];
 while(left>0){const s=M.q[M.i];if(!s)return done();M.pct=s.p*100;
  if(s.m||'z'in s){if('z'in s){if(s.z===null)M.off=[0,0];else{if(s.z[2])M.off[0]=M.mp[0]-s.z[0];if(s.z[3])M.off[1]=M.mp[1]-s.z[1]}}M.i++;M.k=0;continue}
  const pw=lim(Math.round(s.s*M.so/100),0,1000);M.laser=!!s.on&&!s.r&&pw>0;M.power=M.laser?pw:0;
  if('d'in s){const need=s.d-M.k;if(left<need){M.k+=left;return}left-=need;M.i++;M.k=0;continue}
  if(s.home0){const w=work();s.x=w[0];s.y=w[1];s.home0=false;s.l=Math.hypot(w[0],w[1])}
  const v=(s.r?M.set[110]:lim(s.f*M.fo/100,1,M.set[110]))/60,rest=s.l*(1-M.k),go=Math.min(rest,v*left),k0=M.k;M.k=s.l?Math.min(1,k0+go/s.l):1;
  const at=k=>[s.x+(s.X-s.x)*k+M.off[0],s.y+(s.Y-s.y)*k+M.off[1]],a=at(k0),b=at(M.k);
  if(b[0]<-.6||b[1]<-.6||b[0]>A[0]+.6||b[1]>A[1]+.6)return alarm(1,'the head ran into the end of its travel');
  if(M.laser)Ink.line(a,b,M.power,v*60);M.mp=b;left-=v>0?go/v:0;if(M.k>=1-1e-9){M.i++;M.k=0}else return}}
function moveTo(X,Y,f,state,after){const w=work();if(!M.q.length){M.q=[];M.i=0;M.k=0}
 const l=M.q[M.q.length-1],x=l?l.X:w[0],y=l?l.Y:w[1];M.q.push({x,y,X,Y,l:Math.hypot(X-x,Y-y),r:false,f,s:0,on:0,p:0});M.state=state;if(after)M.onEnd=after;T1.emit('state')}
function reset(){const was=M.state;M.q=[];M.onEnd=null;M.file='';M.hold=false;M.laser=false;M.power=0;M.off=[0,0];M.fo=M.so=100;M.homed=false;M.state='Idle';T1.note('RESET (0x18), laser off'+(was==='Idle'?'':', was '+was));
 say('ALARM:6\nok',60);say("Grbl 1.1h ['$' for help]",120);T1.stopAt=Date.now();setTimeout(()=>{T1.downUntil=Date.now()+18000;if(T1.ws)T1.ws._drop(1000);T1.emit('net')},220);T1.emit('state')}
function command(c){let m;const code=c.length===1?c.charCodeAt(0):0;
 if(c==='?')return say(status());
 if(code===24){reset();return}
 T1.note('> '+c.replace(/[\x00-\x1f\x7f-\x9f]/g,h=>'<0x'+h.charCodeAt(0).toString(16)+'>'));
 if(c==='!'){if(M.q.length&&M.state!=='Home'){M.hold=true;M.was=M.state;M.state='Hold:0';M.laser=false;M.power=0;T1.emit('state')}return}
 if(c==='~'){if(M.hold){M.hold=false;M.state=M.was;T1.emit('state')}return}
 if(code>=0x90&&code<=0x9d){const k=code<0x99?'fo':'so',d={0:0,1:10,2:-10,3:1,4:-1}[(code-(code<0x99?0x90:0x99))];M[k]=d?lim(M[k]+d,10,200):100;return}
 if(code===0x85){if(M.state==='Jog'){M.q=[];M.state='Idle'}return}
 if(/^M5$/i.test(c)){if(!M.file){M.laser=false;M.power=0}return say('ok')}
 if(c==='$$')return say(Object.entries(M.set).map(([k,v])=>`$${k}=${Number.isInteger(v)&&+k<100&&+k!==30&&+k!==31?v:(+v).toFixed(3)}`).join('\n')+'\nok');
 if(c==='$I')return say('[VER:1.1h.2022010501:]\n[OPT:VL,15,128]\n[MSG:Machine: simulated T1]\n[MSG:Mode=AP:SSDI=hanboost_prototype:IP=192.168.4.1:MAC=00-00-00-00-00-00]\nok');
 if(m=/^\$(\d+)=(-?[\d.]+)$/.exec(c)){M.set[m[1]]=+m[2];T1.emit('state');return say('ok')}
 if(c==='$H'){if(M.file||M.hold)return say('error:8');M.q=[];M.off=[0,0];M.homed=false;if(T1.homeFail){T1.homeFail=false;M.state='Home';T1.emit('state');setTimeout(()=>alarm(9,'homing could not find the switch'),1800);return}
  moveTo(0,0,1000,'Home');M.q[M.q.length-1].l=Math.max(M.q[M.q.length-1].l,.01);M.q.push({d:1.4,s:0,on:0,x:0,y:0,X:0,Y:0,p:0});M.onEnd=()=>{M.homed=true;say('ok')};return}
 if(c==='$X'){if(M.state==='Alarm')M.state='Idle';T1.emit('state');return say('[MSG:Caution: Unlocked]\nok')}
 if(m=/^\[ESP220\](.+)$/.exec(c))return runFile(m[1][0]==='/'?m[1]:'/'+m[1]);
 if(c==='[ESP444]RESTART')return reset();
 if(M.state==='Alarm')return say('error:9');
 if(/^G92\.1$/i.test(c)){M.off=[0,0];return say('ok')}
 if(m=/^\$J=(.*)$/i.exec(c)){if(M.file&&!M.hold)return say('error:9');const w=m[1].toUpperCase(),q=(k,d)=>{const z=new RegExp(k+'(-?[\\d.]+)').exec(w);return z?+z[1]:d},l=M.q.length&&!M.file?M.q[M.q.length-1]:null,p=l?[l.X,l.Y]:work(),f=q('F',300),rel=/G91/.test(w);
  if(M.file)return say('error:9');moveTo(rel?p[0]+q('X',0):q('X',p[0]),rel?p[1]+q('Y',0):q('Y',p[1]),f,'Jog');return say('ok')}
 if(/^\$/.test(c))return say(/^\$[#GN]$/.test(c)?'ok':'error:3');
 if(/^\[ESP/.test(c))return say('ok');
 if(/M[34]\b/i.test(c)&&!M.file){T1.note('A laser-on command typed directly dropped the Wi-Fi on the real T1. The prototype does the same.');say('ok');setTimeout(()=>T1.dropWifi(9000),500);return}
 if(/^[GMFSXY]/i.test(c)){if(M.q.length)return say('error:9');const r=compile(c,startSt());if(r.out.some(s=>s.l||s.d||'z'in s)){M.q=r.out;M.i=0;M.k=0;M.state='Run';T1.emit('state')}return say('ok')}
 say('error:1')}
function status(){const w=work(),n=v=>(Math.abs(v)<.0005?0:v).toFixed(3),sg=M.q[M.i]||{};return `<${M.state}|WPos:${n(w[0])},${n(w[1])},0.000|FS:${M.q.length&&!M.hold?Math.round(sg.r?M.set[110]:(sg.f||0)*M.fo/100):0},${M.power}|Ov:${M.fo},100,${M.so}${M.laser?'|A:S':''}${M.file?`|SD:${M.pct.toFixed(2)},${M.file}`:''}>`}
let lastT=performance.now();setInterval(()=>{const n=performance.now();step(Math.min(5,(n-lastT)/1000));lastT=n},40);

/* ---------- web server ---------- */
T1.up=()=>T1.wifi&&Date.now()>=T1.downUntil;
T1.dropWifi=ms=>{T1.downUntil=ms?Date.now()+ms:0;if(!ms)T1.wifi=false;if(T1.ws)T1.ws._drop(1006);T1.note(ms?'connection dropped for '+ms/1000+' s':'this device left the engraver Wi-Fi');T1.emit('net')};
/* Tilt sensor, as measured on the real T1: acts only while the head moves, never during a wait (G4) or when idle. */
T1.tilt=()=>{const s=M.q[M.i],moving=M.q.length&&(M.hold||(s&&!('d'in s)));T1.note('machine tilted');
 if(!M.set[42])return T1.note('tilt protection is off, nothing stops');if(!moving)return T1.note('the head stands still, the sensor does nothing');
 M.q=[];M.onEnd=null;M.file='';M.hold=false;M.laser=false;M.power=0;M.off=[0,0];M.homed=false;M.state='Idle';if(!T1.tiltQuiet)say('[MSG:Tilt sensor trrigered!]',10);
 setTimeout(()=>{T1.downUntil=Date.now()+18000;if(T1.ws)T1.ws._drop(1000);T1.emit('net')},220);T1.emit('state')};
/* settings ($$) survive a power cycle, everything else does not */
T1.power=()=>{M.q=[];M.onEnd=null;M.file='';M.hold=false;M.laser=false;M.power=0;M.off=[0,0];M.fo=M.so=100;M.homed=false;M.state='Idle';M.alarm=0;T1.note('power off and on');T1.downUntil=Date.now()+8000;if(T1.ws)T1.ws._drop(1006);T1.emit('net')};
const J=(o,s)=>({s:s||200,b:JSON.stringify(o)});
async function server(url,method,body){
 const u=new URL(url,'http://192.168.4.1'),q=u.searchParams,p=decodeURIComponent(u.pathname);
 if(p==='/command'){const c=q.get('plain')??q.get('commandText')??'';
  if(c==='[ESP800]')return {s:200,b:'FW version:1.1h (simulated) # FW target:grbl-embedded  # FW HW:Direct SD  # primary sd:/sd # secondary sd:none # authentication:no # webcommunication: Sync: 81:192.168.4.1 # hostname:mks_grbl'};
  command(c);return {s:200,b:''}}
 if(p==='/upload'){if(!T1.sdIn)return J({status:'No SD Card'});if(M.file)return J({status:'Busy'});
  const dir=(q.get('path')||(body&&body.get('path'))||'/').replace(/\/?$/,'/');
  if(method==='POST'){const f=body.get('myfile[]'),n='/'+f.name.replace(/^\/+/,'');const b=new Uint8Array(await f.arrayBuffer());SDc.f[n]=isGz(b)?new Blob([b]):new TextDecoder().decode(b);SDc.save();T1.note('SD card: wrote '+n+' ('+size(b.length)+')');return J(SDc.list(dir))}
  const a=q.get('action'),n=dir+(q.get('filename')||'');
  if(a==='delete'){if(n in SDc.f)T1.note('SD card: deleted '+n);delete SDc.f[n];SDc.save()}
  if(a==='deletedir'){for(const k in SDc.f)if(k.startsWith(n+'/'))delete SDc.f[k];SDc.save()}
  return J(SDc.list(dir))}
 if(/^\/sd\//i.test(p)){const f=SDc.f[p.slice(3)];return T1.sdIn&&f!==undefined?{s:200,b:f}:{s:404,b:'File not found'}}
 if(p==='/files'){if(method==='POST'){const f=body.get('myfile[]'),n=f.name.replace(/^.*[\\/]/,''),b=new Uint8Array(await f.arrayBuffer()),bl=new Blob([b]);let t=null;try{t=isGz(b)?await gunzip(bl):new TextDecoder().decode(b)}catch(e){}Flash1.f[n]={text:t,size:b.length,blob:bl};T1.note('controller storage: wrote '+n);return J(Flash1.list())}
  if(q.get('action')==='delete'){delete Flash1.f[q.get('filename')];T1.note('controller storage: deleted '+q.get('filename'))}return J(Flash1.list())}
 const f=Flash1.get(p==='/'?'index.html':p.slice(1));return f&&f.text!==null?{s:200,b:f.text}:{s:404,b:'File not found'}}
const waitFor=(method,body)=>{let n=0;if(method==='POST')for(const v of body.values())if(v.size)n+=v.size;return 40+Math.random()*50+Math.min(4000,n/250)};
T1.fetch=(url,o)=>{o=o||{};return new Promise((res,rej)=>{const sig=o.signal,ab=()=>rej(new DOMException('Aborted','AbortError'));if(sig){if(sig.aborted)return ab();sig.addEventListener('abort',ab)}
  if(!T1.up())return setTimeout(()=>rej(new TypeError('Failed to fetch')),300);
  setTimeout(()=>{if(sig&&sig.aborted)return;server(String(url),(o.method||'GET').toUpperCase(),o.body).then(r=>res(new Response(r.b,{status:r.s})),rej)},/command/.test(url)?12:waitFor(o.method||'GET',o.body))})};
T1.XHR=class{constructor(){this.upload={};this.status=0;this.responseText='';this.timeout=0}open(m,u){this.m=m;this.u=u}setRequestHeader(){}
 abort(){if(this.end)return;this.end=true;this.onabort&&this.onabort()}
 async send(b){const fail=n=>{if(!this.end){this.end=true;this['on'+n]&&this['on'+n]()}};if(!T1.up())return void setTimeout(()=>fail('error'),300);const w=/command/.test(this.u)?12:waitFor(this.m,b);
  if(this.m==='POST')for(let i=1;i<=10;i++){await new Promise(r=>setTimeout(r,w/10));if(this.end)return;this.upload.onprogress&&this.upload.onprogress({lengthComputable:true,loaded:i,total:10})}else await new Promise(r=>setTimeout(r,w));
  if(this.end)return;if(!T1.up())return fail('error');const r=await server(this.u,this.m,b);if(this.end)return;this.end=true;this.status=r.s;this.responseText=typeof r.b==='string'?r.b:await r.b.text();this.onload&&this.onload()}};
T1.WS=class{constructor(){this.readyState=0;setTimeout(()=>{if(this.readyState)return;if(!T1.up()){this.readyState=3;this.onerror&&this.onerror({});this.onclose&&this.onclose({code:1006});return}
   if(T1.ws&&T1.ws!==this)T1.ws._drop(1000);T1.ws=this;this.readyState=1;T1.note('page connected');this.onopen&&this.onopen({});T1.emit('net')},60)}
 _in(t){if(this.readyState===1&&this.onmessage)this.onmessage({data:t})}
 _drop(c){if(this.readyState===3)return;this.readyState=3;if(T1.ws===this)T1.ws=null;this.onclose&&this.onclose({code:c})}
 send(){}close(){const o=this.readyState;this.readyState=3;if(T1.ws===this){T1.ws=null;T1.note('page disconnected');T1.emit('net')}if(o!==3)setTimeout(()=>this.onclose&&this.onclose({code:1000}),0)}};
