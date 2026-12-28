from lib import *
def ck(n,c,x=""):print("ok  " if c else "FAIL",n,"" if c else x)
def nog4(t):
    on=False
    for l in t.split("\n"):
        if l.startswith("M3"):on=True
        if l.startswith("M5"):on=False
        if on and l.startswith("G4"):return False
    return True
with sync_playwright() as p:
  for w,h in((390,844),(375,667)):
    a=App(p,w,h);scr=lambda:a.f.inner_text("#screen");F=lambda:a.m("SDc.f['/t1-run.nc']")
    def back():a.m("T1.downUntil=0");a.wait(4500)
    def home():a.tap("#homebtn");a.wait(1500);a.f.wait_for_function("document.getElementById(\"pos\").textContent.includes(\", homed\")",timeout=15000);a.wait(1200)
    home();a.m("moveTo(40,30,1000,'Jog')");a.wait(4500)
    a.tap("#light");a.wait(700);t0=a.m("Date.now()")
    for _ in range(60):
        if a.m("M.laser"):break
        a.wait(50)
    t0=a.m("Date.now()");t=F();ck("light: no G4, file small",nog4(t) and len(t)<2000,t[:200]);xs=[]
    while a.m("M.laser") :xs.append(a.m("M.mp[0]"));a.wait(60)
    d=(a.m("Date.now()")-t0)/1000;ck(f"light lasts about 4 s ({d:.2f})",3.2<d<4.4);ck("moves 0.05 mm at most",max(xs)-min(xs)<=.0501 and min(xs)>=39.949,(min(xs),max(xs)))
    a.wait(4000);ck("head back in place",abs(a.m("M.mp[0]")-40)<.001 and "moved" not in scr(),a.m("M.mp[0]"))
    a.tap("#light");a.wait(2200);ck("on",a.m("M.laser"));a.m("T1.tilt()");ck("tilt turns light off",a.m("!M.laser&&!M.file"));a.wait(700)
    ck("top block says tilted","TILTED" in a.f.inner_text("#hdr").upper(),a.f.inner_text("#hdr"));ck("message","tilted" in a.f.inner_text("#note") and "was tilted" in scr(),scr()[-300:]);a.pg.screenshot(path=f"/tmp/t{w}a.png");a.tap("#note button")
    back();home();a.m("M.set[42]=0;say('$42=0')");a.wait(300);a.tap("#light");a.wait(2200);a.m("T1.tilt()");a.wait(200);ck("protection off: goes on",a.m("M.laser"),scr()[:900]+a.f.inner_text("#hdr")+a.m("T1.log.slice(-14).join('\\n')"));a.wait(6000);a.m("M.set[42]=1;say('$42=1')");a.wait(300)
    # manual
    a.enable();ck("no power slider",a.f.query_selector("#f_manPct") is None and "Power is locked at 1%" in scr());a.tap("#mstart");ck("start says 1%","1%" in a.ok());a.wait(2500);ck("manual fires 1%",a.m("M.laser&&M.power===10") and "M3 S10\n" in F(),F());ck("lock shown while running","Power is locked at 1%" in scr());ck("manual no G4",nog4(F()));a.m("T1.tilt()");ck("tilt stops manual",a.m("!M.laser"));a.wait(4000);ck("manual off, reason tilt",a.f.is_visible("#mset") and "tilted" in scr(),scr()[:300]);a.tap("#note button");back();home()
    # corners framing
    r=a.f.evaluate("document.querySelectorAll('script').length");a.tap("#nav [data-id=engrave]");a.wait(2500);a.f.select_option("#esel","/coaster.nc");a.wait(2500);a.tap("[data-mode=corners]");a.tap("#ealign");a.wait(1500);ck("corners no G4",nog4(F()),F());a.m("T1.tilt()");a.wait(500);ck("framing tilt","tilted" in scr(),scr()[-500:]);a.tap("#note button");back();home()
    # tilt test
    a.tap("#nav [data-id=settings]");a.wait(300);a.tap("#ttilt");a.wait(200);a.pg.screenshot(path=f"/tmp/t{w}b.png");a.tap("#asky");a.wait(2500);ck("tilt test: laser off, moving",a.m("!M.laser&&!!M.file") and "M3" not in F());a.m("T1.tilt()");a.wait(1500);ck("tilt test passed","Tilt test passed" in a.f.inner_text("#tiltmsg"),a.f.inner_text("#tiltmsg"));ck("date shown","Last passed: 2" in a.f.inner_text("#tilst"));a.f.evaluate("document.getElementById('ttilt').scrollIntoView({block:'center'})");a.pg.screenshot(path=f"/tmp/t{w}c.png");a.tap("#note button");back();home()
    # controller drops without a message
    a.tap("#ttilt");a.tap("#asky");a.wait(2500);a.m("T1.tiltQuiet=1;T1.tilt()");a.wait(800);ck("asks when no message",a.f.is_visible("#ask"));a.tap("#asky");a.wait(300);ck("passed by answer","passed" in a.f.inner_text("#tiltmsg"));back();home()
    # STOP and no reaction
    a.tap("#ttilt");a.tap("#asky");a.wait(2500);a.tap("#stopbar button");a.wait(3500);ck("STOP is not a pass","not tested" in a.f.inner_text("#tiltmsg"));back();home()
    if w==390:
        a.tap("#ttilt");a.tap("#asky");a.wait(38000);ck("no reaction = failed","did not react" in a.f.inner_text("#tiltmsg") and "Not tested" in a.f.inner_text("#tilst"),a.f.inner_text("#tiltmsg"))
    ck("no overflow",a.f.evaluate("document.documentElement.scrollWidth<=innerWidth"));ck("no errors",not a.errs and not a.m("T1.errors"),str(a.errs));a.b.close()
