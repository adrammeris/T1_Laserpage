"""Public release: every manual block is written at 1%, whatever power value the browser holds."""
from lib import *
def ck(n,c,x=""):print("ok  " if c else "FAIL",n,"" if c else x)
with sync_playwright() as p:
    for val in("100","0.1","'x'","NaN"):
        a=App(p,390,844);scr=lambda:a.f.inner_text("#screen");LK="Power is locked at 1%"
        n=a.m("(v=>{const t=Flash1.f['index.html.gz'],o=t.text;t.text=o.replace('manPct:1,','manPct:'+v+',');return t.text!==o})(%s)"%json.dumps(val));ck("browser value set to "+val,n);a.m("go('/')");a.wait(4500)
        a.tap("#nav [data-id=settings]");a.wait(300);ck("lock text in Settings",LK in scr());a.tap("#munlock");a.wait(200);ck("in the warning",LK in a.f.inner_text("#ask"));a.tap("#askn")
        a.enable();ck("on the manual screen, no slider",LK in scr() and a.f.query_selector("#f_manPct") is None);a.pg.screenshot(path="/tmp/k-open.png")
        a.tap("#mstart");q=a.ok();ck("start question says 1%","fires at 1% power" in q,q);a.wait(2500)
        f=a.m("SDc.f['/t1-run.nc']");ck("file has S10 only",[l for l in f.split("\n") if "S" in l and l[:1] in "MGS"]==["M3 S10"],f);ck("fires 1%",a.m("M.laser&&M.power===10"));a.pg.screenshot(path="/tmp/k-live.png")
        if val=="100":a.tap("#mack");a.wait(11500);ck("second block 1% too",a.m("M.laser&&M.power===10"))
        a.tap("#stopbar button:has-text('STOP')");a.wait(300);ck("STOP laser off",a.m("!M.laser"));ck("no errors",not a.errs and not a.m("T1.errors"),a.errs);a.b.close()
