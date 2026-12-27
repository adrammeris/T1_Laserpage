"""Latvian run: every screen, missing translations, layout, terms, EN button, damaged and foreign language files."""
from lib import *
import json,re,sys
R=[]
def ck(n,c,x=""):R.append(bool(c));print("ok  " if c else "FAIL",n,"" if c else str(x)[:700])
OV="""(()=>{const o=[];document.querySelectorAll('button,label.btn,nav,h2,.tag,.chk span,select,#state').forEach(e=>{if(e.offsetParent&&e.scrollWidth>e.clientWidth+1&&!e.closest('.chips,.objs,.nm')&&!e.matches('.nm'))o.push((e.id||e.className||e.tagName)+': '+e.textContent.trim().slice(0,40)+' '+e.scrollWidth+'>'+e.clientWidth)});if(document.documentElement.scrollWidth>innerWidth)o.push('PAGE '+document.documentElement.scrollWidth);const n=document.getElementById('nav');if(n){let w=0;[...n.children].forEach(b=>{w+=b.scrollWidth});if(w>n.clientWidth+2)o.push('NAV '+w+'>'+n.clientWidth)}return o})()"""
miss=set()
with sync_playwright() as p:
  for w,h in [x for x in ((390,844),(375,667),(360,740),(320,640)) if len(sys.argv)<2 or str(x[0]) in sys.argv]:
    a=App(p,w,h,lang='lv');ov=[]
    def look(n,shot=True):
        a.wait(250);x=a.f.evaluate(OV)
        if x:ov.append((n,x))
        if shot:a.pg.screenshot(path=f"/tmp/L{w}-{n}.png")
    scr=lambda:a.f.inner_text("#screen")
    look("control");a.tap("#homebtn");a.wait(700);look("homing");a.wait(4500);look("homed")
    a.tap("#light");a.wait(2500);look("light");a.wait(6500);look("lightdone")
    a.tap("#nav [data-id=settings]");a.wait(700);a.f.evaluate("document.getElementById('manset').scrollIntoView()");look("manlocked");a.tap("#munlock");a.wait(200);look("manwarn");t=a.f.inner_text("#ask");ck("warning in Latvian with signal word","DANGER" in t and "ugunsgrēku" in t and "atbildību" in t,t)
    a.f.click("#ask .enl");a.wait(100);t=a.f.inner_text("#ask");ck("EN shows the original","Full set power" in t and "nobody else" in t,t);a.f.click("#ask .enl")
    a.f.click("#ask [data-terms]");a.wait(150);t=a.f.inner_text("#ask");ck("full terms, both languages","atvērtu pirmkodu" in t and "This software is free" in t);look("manterms");a.f.click("#ask [data-terms]")
    [c.check() for c in a.f.query_selector_all("#ask .askck")];a.f.fill("#askw","apstiprinu");a.tap("#asky");a.wait(2000);look("mantest");a.f.wait_for_selector("#askt:has-text('pabeigta')",timeout=15000);look("manq");a.tap("#asky");a.wait(300);look("manon");a.tap("#nav [data-id=control]");a.wait(300);look("control-on");a.tap("#openm");a.wait(200);look("manopen");a.tap("#mstart");a.wait(200);look("manstart");a.tap("#askn")
    a.tap("#nav [data-id=files]");a.wait(1200);look("files");a.tap("#ma");a.tap(".fname[data-o='coaster.nc']");a.wait(200);look("fcard");a.tap("[data-a=view]");a.wait(900);look("fview");a.tap("#vback")
    a.tap("#nav [data-id=settings]");a.wait(700);look("settings");a.tap("#ctab");a.tap("#tiltbtn");a.wait(200);look("tiltoff");a.f.fill("#askw","Apstiprinu");a.tap("#askc");ck("Latvian word accepted",a.f.is_enabled("#asky"));a.tap("#askn");a.wait(200)
    a.tap("#ttilt");a.wait(200);look("ttilt");a.tap("#askn");a.tap("#tmove");a.wait(400);look("tmove");a.wait(16000);a.tap("#tstop");a.wait(300);look("tstop");a.tap("#askn");a.tap("#tlight");a.wait(200);look("tlight");a.tap("#askn");a.tap("#openf");a.wait(1200);look("flash")
    a.tap("#nav [data-id=engrave]");a.wait(1200);a.f.select_option("#esel","/coaster.nc");a.wait(2500);look("engrave");a.tap("[data-mode=sweep]");look("sweep");a.tap("#eready");a.wait(300);look("ready");a.tap("#rback");a.tap("#eframe");a.tap("#estart");a.wait(300);look("estart");a.tap("#asky");a.wait(4500);look("run");ck("runs",a.m("!!M.file"));a.tap("#stopbar .main");a.wait(1500);look("paused");a.tap("#stopbar .main");a.wait(800);a.tap("#stopbar .del");a.wait(900);look("stopsent");a.wait(2500);a.m("T1.downUntil=0");a.wait(4500)
    a.m("go('/?job=house_ready.nc')");a.wait(4500);look("quick");t=scr();ck("quick start line","atbildību" in t,t);a.tap("#qcodes");a.wait(300);look("codes")
    a.m("alarm(1)");a.wait(1500);look("alarm");a.m("go('/')");a.wait(3500);a.tap("#homebtn");a.wait(6000)
    a.tap("#navcreate");a.wait(3000);look("create")
    for s in ("+ Attēls","+ Teksts","+ Forma")[1:]:a.f.click(f"text='{s}'");a.wait(300);look("c"+s[2:])
    for s in ("Izvade","Lāzers","Melnraksts","Labot"):a.f.click(f".tabs >> text='{s}'");a.wait(250);look("c-"+s)
    a.f.click("#bNext");a.wait(1500);look("creview");a.f.click("#bNext");a.wait(3000);look("csaved");ck("Create saves",a.m("Object.keys(SDc.f).some(k=>/tek|text|design/i.test(k)&&/nc$/.test(k))"),a.m("Object.keys(SDc.f)"))
    a.m("runFile('/coaster.nc')");a.wait(1800);look("clock");a.m("done()");a.wait(1500)
    a.m("go('/help.html')");a.wait(900);a.f.click("#all");a.wait(300);look("help",False);ck("Help translated","Sasvēršanas aizsardzība" in a.f.inner_text("body"));a.f.fill("#q","ugunsdz");a.wait(300);look("hsearch");ck("Help search in Latvian",a.f.evaluate("[...document.querySelectorAll('details')].filter(d=>!d.hidden).length")==1)
    miss|=set(a.m("[...T1.miss]"));ck(f"layout {w}",not ov,json.dumps(ov,ensure_ascii=False));ck("no errors",not a.errs and not a.m("T1.errors"),str(a.errs)+str(a.m("T1.log.filter(x=>/ERROR/.test(x))")));a.b.close()
  # terms and language files
  a=App(p,390,844,terms=False);a.wait(3000);ck("terms asked, nothing usable",a.f.is_visible("#ask") and a.f.evaluate("document.getElementById('screen').inert") and a.f.is_disabled("#asky") and not a.f.query_selector("#askn"))
  a.f.press("#askt","Escape");a.wait(300);ck("Escape does not skip them",a.f.is_visible("#ask"));a.tap("#stopbar button");a.wait(700);ck("STOP works, terms stay",a.f.is_visible("#ask"));a.m("T1.downUntil=0");a.wait(4500)
  a.tap("#tlang [data-l=lv]");a.wait(4500);t=a.f.inner_text("#ask");ck("language before accepting","Lietošanas noteikumi".upper() in t.upper() and "English text" not in t or "saistošais" in t,t[:200]);a.pg.screenshot(path="/tmp/L-terms.png");a.tap("#askc");ck("both boxes needed",a.f.is_disabled("#asky"));a.tap("#askc1");a.tap("#asky");a.wait(300);a.m("go('/')");a.wait(3000);ck("asked once",not a.f.is_visible("#ask"))
  a.tap("#nav [data-id=settings]");a.wait(1200);a.f.evaluate("setTimeout(()=>{const s=document.getElementById('lsel');s.value='en';s.onchange()},50)");a.wait(4500);a.tap("#nav [data-id=settings]");a.wait(1200);ck("back to English","LANGUAGE" in scr().upper(),scr()[:200])
  def up(name,o):a.f.set_input_files("#lfile",{"name":name,"mimeType":"application/json","buffer":(o if isinstance(o,str) else json.dumps(o)).encode()});a.wait(700)
  up("x.json","not json");ck("damaged file refused","not added" in a.f.inner_text("#lmsg2"),a.f.inner_text("#lmsg2"))
  up("x.json",{"a":1});ck("other file refused","not a language file" in a.f.inner_text("#lmsg2"))
  up("lang-de.json",{"t1lang":1,"code":"de","name":"Deutsch","texts":{"Control":"Steuerung","Light on":"<img src=x onerror=parent.HACK=1>","Laser off":"<b onclick=1>Laser aus</b>","Move":"<img>","STOP was used.":"x","Tilt protection is OFF.":"","It was not used for {0} minutes.":"Kaputt","Files":"Dateien"}})
  a.tap("#asky");a.wait(8000);t=a.f.inner_text("#nav");ck("added and in use","Steuerung" in t and "Settings" in t,t);ck("no code from a language file",not a.m("window.HACK") and a.f.query_selector("#screen img") is None and "Light on" in a.f.inner_text("#screen"))
  a.tap("#nav [data-id=settings]");a.wait(1500);t=a.f.inner_text("#linf");ck("counts missing warnings",re.search(r"\d+ warnings are only in English",t),t);ck("file stored",a.m("'lang-de.json.gz' in Flash1.f"))
  ck("no errors",not a.errs and not a.m("T1.errors"),str(a.errs));a.b.close()
print(sum(R),"of",len(R));print("STILL ENGLISH:");print("\n".join(sorted(miss)))
