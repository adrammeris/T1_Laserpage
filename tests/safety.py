from lib import *
R=[]
def ck(n,c,x=""):R.append(bool(c));print("ok  " if c else "FAIL",n,"" if c else x)
with sync_playwright() as p:
  for w,h in ((390,844),(375,667)):
    print("size",w,h)
    a=App(p,w,h);scr=lambda:a.f.inner_text("#screen");ask=lambda:a.f.is_visible("#ask");vis=lambda s:a.f.is_visible(s);S=lambda n:a.pg.screenshot(path=f"/tmp/s{w}-{n}.png")
    click=lambda i:a.m(f"document.getElementById('{i}').click()")
    off=lambda:(vis("#munlock") or vis("#mset")) and not vis("#mstart")
    hidden=lambda:not vis("#openm") and not vis("#manbox")
    def manual():a.tap("#nav [data-id=settings]");a.wait(300)
    def unlock(yes=True,word=False,stop=False):
        if not vis("#munlock"):manual()
        a.tap("#munlock");a.wait(150);n=len(a.f.query_selector_all("#ask .askck"));ck("three boxes, four without tilt",n==(4 if word else 3),n)
        ck("starts blocked",a.f.is_disabled("#asky"));S("tilt-unlock" if word else "warn")
        for c in a.f.query_selector_all("#ask .askck")[:-1]:c.check()
        a.f.fill("#askw","confirm");ck("one box missing: blocked",a.f.is_disabled("#asky"));a.f.query_selector_all("#ask .askck")[-1].check();a.f.fill("#askw","confir");ck("word missing: blocked",a.f.is_disabled("#asky"));a.f.fill("#askw","Confirm ");ck("all given: enabled",a.f.is_enabled("#asky"))
        a.tap("#asky");a.wait(2500)
        if stop:return
        ck("light test at 1% only",a.m("M.laser&&M.power===10"),a.m("JSON.stringify([M.laser,M.power,M.state])"))
        a.f.wait_for_selector("#askt:has-text('finished')",timeout=15000);ck("laser off when asked",a.m("!M.laser"));S("q")
        a.tap("#asky" if yes else "#askn");a.wait(300)
        if yes:S("enabled");a.tap("#nav [data-id=control]");a.wait(200);ck("button shows on Control",vis("#openm"));S("control-on");a.tap("#openm");a.wait(200)
    ck("connected idle",'IDLE' in a.f.inner_text("#hdr").upper());ck("hidden on Control",hidden() and "manual" not in scr().lower(),scr());S("control")
    manual();ck("off at start",off());a.f.evaluate("document.getElementById('manset').scrollIntoView({block:'center'})");S("settings")
    a.tap("#munlock");a.wait(150);ck("STOP reachable over the warning",a.f.evaluate("(()=>{const r=document.querySelector('#stopbar button').getBoundingClientRect();return !!document.elementFromPoint(r.x+r.width/2,r.y+r.height/2).closest('#stopbar')})()"));a.tap("#askn");a.wait(150);ck("cancel keeps locked",vis("#munlock") and a.m("!M.laser"))
    unlock();ck("unlocked",vis("#mstart"));S("open");a.f.fill("#f_manSec","60");a.f.press("#f_manSec","Tab");a.wait(200);ck("60 s typed becomes 10",a.f.input_value("#f_manSec")=="10",a.f.input_value("#f_manSec"))
    a.tap("#mstart");a.ok();a.wait(3000);ck("fires",a.m("M.laser&&M.file.includes('t1-run')"));ck("counts down from 10 s",int(a.f.inner_text("#mcount").split()[0])<=10,a.f.inner_text("#mcount"));S("live");a.tap("#stopbar button:has-text('STOP')");a.wait(200);ck("STOP laser off",a.m("!M.laser"));a.wait(3500);ck("STOP switches it off",off(),scr());S("stopped")
    click("bwifi");a.wait(5000)
    # stop during the light test
    unlock(stop=True);a.tap("#stopbar button:has-text('STOP')");a.wait(4000);ck("STOP in test: off, locked, no question",a.m("!M.laser") and not ask() and off());click("bwifi");a.wait(5000)
    # ten minutes
    a.f.evaluate("window.__d=Date.now")
    for _ in range(4):   # the clock jump can also look like a silent engraver, then try again
        unlock();a.f.evaluate("Date.now=()=>__d()+590000");a.wait(2500)
        a.f.evaluate("Date.now=()=>__d()+601000");a.wait(2500);x=scr();o=off();a.f.evaluate("Date.now=__d");a.wait(1500)
        if "stopped answering" not in x:break
    ck("off after 10 minutes",o and "10 minutes" in x,x)
    # power cycle with the page open
    unlock();a.m("T1.power()");a.wait(1000);ck("power off switches it off",off());a.wait(12000);ck("still locked when back",a.m("!!T1.ws") and off())
    # page change locks
    unlock();a.tap("#mback");a.wait(150);ck("Control shows it while on",vis("#openm"));a.m("go('/')");a.wait(3500);ck("hidden again after reload",hidden());manual();ck("reload locks",vis("#munlock"))
    # switching tilt off
    unlock();a.tap("#nav [data-id=settings]");a.wait(200);a.tap("#tiltbtn");a.wait(200);ck("tilt off asks",ask());a.tap("#askn");a.wait(300);ck("cancel keeps tilt on",a.m("M.set[42]===1") and a.f.is_checked("#tiltbtn"))
    a.tap("#tiltbtn");a.wait(200);a.f.fill("#askw","confirm");ck("word alone is not enough",a.f.is_disabled("#asky"));a.tap("#askc");S("tilt-off");a.tap("#asky");a.wait(2500);ck("tilt off",a.m("M.set[42]===0") and not a.f.is_checked("#tiltbtn"));ck("chip",vis("#tilt"));a.wait(4000);ck("stays off in this session",a.m("M.set[42]===0"))
    manual();ck("tilt off switched manual off",off());S("tilt-locked");unlock(word=True);ck("unlocked without tilt, warning stays",vis("#mstart") and "OFF" in scr());S("tilt-open")
    a.tap("#mstart");q=a.ok(False);ck("start names tilt",'tilt protection is off' in q.lower())
    # engrave
    a.tap("#nav [data-id=engrave]");a.wait(2500);a.f.select_option("#esel","/coaster.nc");a.wait(2500)
    if a.f.is_checked("#eframe"):a.tap("#eframe")
    if not a.m("M.homed"):a.tap("#homebtn");a.wait(4000)
    a.tap("#estart");a.wait(300);ck("engrave asks for the checkbox",ask() and not vis("#askw") and a.f.is_disabled("#asky"));S("eng");a.tap("#askn");a.wait(200);ck("cancel: nothing runs",a.m("!M.file"))
    a.tap("#estart");a.wait(200);a.tap("#askc");a.tap("#asky");q=a.ok();a.wait(3500);ck("then starts, asked once",a.m("M.file==='/coaster.nc'") and not ask(),q)
    # power cycle switches it on
    a.m("T1.power()");a.wait(13500);ck("tilt back on after power off",a.m("M.set[42]===1"));ck("page says so",vis("#note") and "switched it on" in a.f.inner_text("#note"));S("note");a.tap("#note button");ck("note closes",not vis("#note"))
    # tilt off found during a foreign job: only after the job
    a.m("M.set[42]=0;runFile('/coaster.nc')");a.m("go('/')");a.wait(4500);ck("not changed during a job",a.m("!!M.file&&M.set[42]===0"));a.m("done()");a.wait(3500);ck("on when idle",a.m("M.set[42]===1"))
    # quick start, tilt off
    a.m("go('/?job=house_ready.nc')");a.wait(4500);a.m("M.set[42]=0;say('$42=0')");a.wait(300);a.tap("#qstart");a.wait(300);ck("quick start asks",ask());a.tap("#askc");a.tap("#asky");a.wait(12000);ck("quick start runs",a.m("M.file==='/house_ready.nc'"),scr()[:200]);a.m("M.set[42]=1;done()")
    # answer No
    a.m("go('/')");a.wait(3500);manual();unlock(yes=False);ck("No locks the laser",a.m("localStorage['t1.laserOk2']==='0'") and vis("#munlock"));a.tap("#munlock");a.wait(200);ck("and unlock is refused",not ask() and "three tests" in scr())
    ck("no overflow",a.f.evaluate("document.documentElement.scrollWidth<=innerWidth"));ck("no errors",not a.errs and not a.m("T1.errors") and not a.m("T1.log.some(x=>/PROTOTYPE/.test(x))"),str(a.errs)+a.m("T1.log.filter(x=>/ERROR|PROTOTYPE/.test(x)).join()"));a.b.close()
print(sum(R),"of",len(R))
