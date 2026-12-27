from lib import *
with sync_playwright() as p:
    a=App(p,390,844);vis=lambda s:a.f.is_visible(s)
    def unlock():
        a.tap("#munlock");a.tap("#askc");a.tap("#asky");a.f.wait_for_selector("#askt:has-text('finished')",timeout=15000);a.tap("#asky");a.wait(300)
    a.tap("#openm");unlock();a.f.fill("#f_manSec","4");a.f.press("#f_manSec","Tab");a.tap("#mstart");a.ok();a.wait(2500);a.tap("#mack");a.wait(4500)
    print("second block runs",a.m("M.laser"));a.wait(6000);print("then ends, laser off, still unlocked",a.m("!M.laser"),vis("#mstart"))
    # connection goes silent without closing
    a.m("window.__s=say;T1.ws._in=()=>{}");a.wait(1000);a.f.wait_for_selector("#munlock",timeout=12000);print("silent connection locks",a.f.inner_text("#screen").split("\n")[3:5])
    a.tap("#munlock");a.wait(300);print("unlock refused:",not vis("#ask"),"does not answer" in a.f.inner_text("#screen"))
