"""Manual mode: Acknowledge, silent connection, and the laser file t1-run.nc on the SD card."""
from lib import *
def ck(n,c,x=""):print("ok  " if c else "FAIL",n,"" if c else x)
with sync_playwright() as p:
    a=App(p,390,844);vis=lambda s:a.f.is_visible(s);has=lambda:a.m("'/t1-run.nc' in SDc.f")
    a.enable();a.f.fill("#f_manSec","4");a.f.press("#f_manSec","Tab");a.tap("#mstart");a.ok();a.wait(2500);a.tap("#mack");a.wait(4500)
    ck("Acknowledge: second block runs",a.m("M.laser"));a.wait(6500);ck("then ends, laser off, still on",a.m("!M.laser") and vis("#mstart"));ck("laser file deleted",not has())
    a.f.fill("#f_manSec","1");a.f.press("#f_manSec","Tab");a.tap("#mstart");a.ok();a.wait(9000);ck("1 second block works",a.m("!M.laser") and "Time ran out" in a.f.inner_text("#screen"),a.f.inner_text("#screen"))
    a.m("window.__s=say;T1.ws._in=()=>{}");a.wait(1000);a.f.wait_for_selector("#mset",timeout=12000);ck("silent connection switches it off",True)
    a.tap("#mset");a.wait(300);ck("goes to Settings",vis("#munlock"));a.tap("#munlock");a.wait(300);ck("refused while silent",not vis("#ask") and "does not answer" in a.f.inner_text("#manset"),a.f.inner_text("#manset"))
    # power cut during a block, page closed: the file is left, the next visit removes it
    a.m("go('/')");a.wait(4500);a.enable();a.tap("#mstart");a.ok();a.wait(3000);ck("file there while firing",has());a.m("T1.power()");a.wait(300);a.m("T1.downUntil=0;go('/')");a.wait(1500);ck("left after a power cut",has())
    a.wait(12000);ck("removed after connecting again",not has());ck("mark cleared",a.m("localStorage['t1.runLeft']")=="false");ck("no false warning",not vis("#note"),a.f.inner_text("#note"))
    # hidden in every list
    a.tap("#nav [data-id=files]");a.wait(3000);a.m("SDc.f['/t1-run.nc']='M3'");a.tap("#frefresh");a.wait(2000);ck("not in Files",has() and 't1-run' not in a.f.inner_text("#screen") and 'house.nc' in a.f.inner_text("#screen"));a.tap("#ma");a.wait(300);ck("not in All files",'t1-run' not in a.f.inner_text("#screen"))
    a.tap("#nav [data-id=engrave]");a.wait(2000);ck("not in Engrave",'t1-run' not in a.f.inner_html("#screen"))
    a.m("go('/?engrave=t1-run.nc')");a.wait(4500);ck("not by link",'t1-run' not in a.f.inner_text("#screen"),a.f.inner_text("#screen")[:300])
    # a card that refuses to delete
    a.m("Object.defineProperty(SDc.f,'/t1-run.nc',{configurable:false,writable:false,value:'M3',enumerable:true});localStorage.setItem('t1.runLeft','true');go('/')");a.wait(16000)
    ck("warns when it stays",vis("#note") and "could not be removed" in a.f.inner_text("#note"),a.f.inner_text("#note"));a.pg.screenshot(path="/tmp/s-left.png")
    ck("no errors",not a.errs and not a.m("T1.errors"),str(a.errs)+str(a.m("T1.log.filter(x=>/ERROR/.test(x))")))
