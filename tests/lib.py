import http.server,threading,functools,os,json
from playwright.sync_api import sync_playwright
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","dist")
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def serve():
    s=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Q,directory=D));threading.Thread(target=s.serve_forever,daemon=True).start();return "http://127.0.0.1:%d/index.html"%s.server_port
COMMON=open(os.path.join(D,"..","common.js"),encoding="utf-8").read()
UNIT="const U=(()=>{const norm=s=>s.replace(/\\s+/g,' ').trim();"+COMMON[COMMON.index(" var INL="):COMMON.index(" function remember(")].replace("L.keyOf=keyOf;L.isUnit=isUnit;","")+"return{isUnit,keyOf}})();"
REC="""(()=>{/*UNIT*/const seen=new Set(),rec=x=>{x=x.replace(/\\s+/g,' ').trim();if(/[A-Za-z]{2}/.test(x)&&!seen.has(x)){seen.add(x);window.t1rec(x)}};
const walk=n=>{if(n.nodeType===3)return rec(n.data);if(n.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA|PRE|svg)$/.test(n.tagName)||n.getAttribute('translate')==='no')return;
 ['aria-label','title','placeholder'].forEach(k=>{const v=n.getAttribute(k);v&&rec(v)});if(U.isUnit(n))return rec(U.keyOf(n));n.childNodes.forEach(walk)};
if(window.top===window)addEventListener('load',()=>{const o=window.T1boot;window.T1boot=w=>{o(w);w.addEventListener('DOMContentLoaded',()=>{const document=w.document;walk(document.body);new MutationObserver(q=>q.forEach(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;
 if(!e||!e.isConnected||e.closest('[translate=no],pre,textarea,svg,script,style'))return;if(r.type==='attributes'){const v=r.target.getAttribute(r.attributeName);v&&rec(v)}else if(U.isUnit(e))walk(e);else if(r.type==='characterData')walk(r.target);else r.addedNodes.forEach(n=>n.isConnected&&walk(n))})).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder']})})}})})()"""
REC=REC.replace("/*UNIT*/",UNIT)
class App:
    def __init__(s,p,w=1240,h=900,url=None,terms=True,lang=None):
        s.b=p.chromium.launch(executable_path=os.environ.get("CHROME") or None,args=["--no-sandbox"]);s.pg=s.b.new_page(viewport={"width":w,"height":h});s.errs=[]
        if os.environ.get("COLLECT") and not lang:   # writes every English text the pages show, for tests/untranslated.js
            out=open(os.environ["COLLECT"],"a",encoding="utf-8")
            s.pg.expose_binding("t1rec",lambda src,x:(out.write(json.dumps(x)+"\n"),out.flush()));s.pg.add_init_script(REC)
        s.pg.on("pageerror",lambda e:s.errs.append(str(e)));s.pg.goto(url or serve());s.wait(1500)
        if terms:
            s.m("localStorage.setItem('t1.terms',JSON.stringify({v:2,date:'2026-12-27 00:00:00'}))")
            if lang:s.m("localStorage.setItem('t1.lang','%s');localStorage.setItem('t1.langfile',LANGS['lang-%s.json'].text)"%(lang,lang))
            s.m("go('/')")
        s.wait(2500)
    def wait(s,ms):s.pg.wait_for_timeout(ms)
    @property
    def f(s):return s.pg.query_selector("#screen iframe").content_frame()
    def tap(s,sel):s.f.click(sel,timeout=8000)
    def ok(s,yes=True,t=8000):
        for _ in range(t//100):
            if s.pg.is_visible("#dlg"):break
            f=s.f
            if f.is_visible("#ask"):
                x=f.inner_text("#ask")
                if yes:
                    for c in f.query_selector_all("#ask .askck"):c.check()
                    if f.query_selector("#askw"):f.fill("#askw","confirm")
                f.click("#asky" if yes else "#askn");return x
            s.wait(100)
        s.pg.wait_for_selector("#dlg:not([hidden])",timeout=1000);x=s.pg.inner_text("#dtx");s.pg.click("#dok" if yes else "#dno");return x
    def enable(s,yes=True):
        """Settings: the whole way to manual mode, then its screen on Control."""
        s.tap("#nav [data-id=settings]");s.wait(300);s.tap("#munlock");s.wait(200);s.ok();s.f.wait_for_selector("#askt:has-text('finished')",timeout=15000);s.tap("#asky" if yes else "#askn");s.wait(400)
        if yes:s.tap("#nav [data-id=control]");s.wait(200);s.tap("#openm");s.wait(200)
    def m(s,e):return s.pg.evaluate(e)
    def top(s):return s.f.inner_text("#stopbar").replace("\n"," | ")
