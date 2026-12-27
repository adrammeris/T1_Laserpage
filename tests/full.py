from lib import *
import io
R=[]
def ck(n,c,x=""):R.append(bool(c));print("ok  " if c else "FAIL",n,"" if c else x)
with sync_playwright() as p:
    a=App(p);T=lambda s:s.lower() in a.f.inner_text("body").lower();lm=lambda:a.f.inner_text("#screen")
    ck("connects",'IDLE' in a.f.inner_text("header, #stopbar").upper() if a.f.query_selector("header") else 'IDLE' in a.f.inner_text("body").upper())
    # manual laser
    a.tap("#openm");a.wait(200);a.tap("#munlock");a.wait(200);a.tap("#askc");a.tap("#asky");a.f.wait_for_selector("#askt:has-text('finished')",timeout=15000);a.tap("#asky");a.wait(300);a.tap("#mstart");q=a.ok();ck("manual asks",'manual laser' in q.lower());a.wait(4000)
    ck("manual laser on at 1%",a.m("M.laser&&M.power===10"),a.m("JSON.stringify([M.laser,M.power,M.state])"));ck("Create locked while firing",a.f.is_disabled("#navcreate"))
    a.tap("#stopbar button:has-text('STOP')");a.wait(150);ck("STOP turns laser off",a.m("!M.laser&&M.state==='Idle'"));a.wait(1500)
    ck("disconnected after STOP",a.m("!T1.up()"));a.pg.screenshot(path="/tmp/p1.png");a.pg.click("#bwifi");a.wait(4500);ck("reconnects",a.m("!!T1.ws"))
    # quick link, pause and resume
    a.m("go('/?job=house_ready.nc')");a.wait(4500);ck("ready link opens, nothing runs",a.m("M.state==='Idle'")and a.f.query_selector("#qstart"));a.pg.screenshot(path="/tmp/p2.png")
    a.tap("#qstart");a.wait(13000);ck("ready job runs",a.m("M.file==='/house_ready.nc'"),a.m("M.state"));a.pg.screenshot(path="/tmp/p3.png")
    a.tap("#stopbar button:has-text('PAUSE')");a.wait(1500);p0=a.m("M.mp.join()");a.wait(600);ck("pause holds, laser off",a.m("M.hold&&!M.laser")and p0==a.m("M.mp.join()"));ck("RESUME shown",a.f.query_selector("#stopbar button:has-text('RESUME')"))
    a.tap("#stopbar button:has-text('RESUME')");a.wait(1000);ck("resumes",a.m("M.state==='Run'"))
    a.tap("#stopbar button:has-text('Cancel')");a.wait(800)
    if a.pg.is_visible("#dlg"):a.ok()
    a.wait(1500);ck("cancel stops",a.m("!M.file&&!M.laser"));a.pg.click("#bwifi");a.wait(4500)
    # laser tests from locked
    a.m("go('/')");a.wait(1500);a.pg.click("#block");a.wait(3000);a.tap("#homebtn");a.wait(3500);a.tap("#nav [data-id=settings]");a.wait(300);a.tap("#tmove");a.wait(17000);ck("move test",T("STOP test"));a.tap("#tstop");a.ok();a.wait(3500)
    a.tap("#stopbar button:has-text('STOP')");q=a.ok(t=9000);ck("stop test question",'stop within' in q,q);a.wait(1500);a.pg.click("#bwifi");a.wait(4500);a.tap("#tlight");a.ok();q=a.ok(t=15000);a.wait(500);ck("unlocks",a.m("localStorage['t1.laserOk2']==='1'"),q)
    # files
    a.tap("#nav [data-id=files]");a.wait(2500);ck("file list",T("too-large.nc"));a.pg.screenshot(path="/tmp/p4.png")
    a.f.click("#screen >> text=too-large.nc");a.wait(400);a.f.click("button:text-is('Delete')");q=a.ok(False);ck("delete asks, cancel keeps",a.m("'/too-large.nc' in SDc.f"),q)
    a.f.click("button:text-is('Delete')");a.ok();a.wait(1500);ck("delete works",a.m("!('/too-large.nc' in SDc.f)"))
    with a.pg.expect_download(timeout=9000) as d:
        a.f.click("#screen >> text=coaster.nc");a.wait(300);a.f.click("a:text-is('Download') >> visible=true")
    ck("download",d.value.suggested_filename=="coaster.nc")
    # preset prompt
    a.tap("#nav [data-id=engrave]");a.wait(800);a.tap("#pnew");a.pg.wait_for_selector("#din:not([hidden])");a.pg.fill("#din","Wood");a.pg.click("#dok");a.wait(1500);ck("preset saved","Wood" in a.m("SDc.f['/t1-presets.json']||''"))
    # page install and roll back
    a.tap("#nav [data-id=settings]");a.wait(300);a.tap("#openf");a.wait(1500);import re
    t=open("pages/main.html").read().replace('PAGE_VERSION="0.8.0','PAGE_VERSION="0.8.9',1)
    a.f.set_input_files("#flup",{"name":"index.html","mimeType":"text/html","buffer":t.encode()});q=a.ok();ck("install asks",'0.8.9' in q,q);a.wait(9000);ck("installed",a.m("Flash1.f['index.html.gz'].text.includes('0.8.9')")and a.m("!!T1.ws"),a.m("T1.log.slice(-6).join('/')"))
    a.tap("#nav [data-id=settings]");a.wait(300);a.tap("#pgroll");q=a.ok();ck("roll back asks",'0.8.0' in q);a.wait(7000);ck("rolled back",a.m("Flash1.f['index.html.gz'].text===PAGES.main.text"))
    # create -> engrave
    a.tap("#navcreate");a.wait(3500);ck("Create opens",a.m("loc.pathname")=='/create.html' and T("Review and save"));a.f.click("text=+ Text");a.wait(200);a.f.fill("#txt","Hi");a.f.click("text=Review and save");a.wait(3000);a.pg.screenshot(path="/tmp/p5.png")
    a.f.click("button:text-is('Save to SD card')");a.wait(2500);a.f.click("button:text-is('Send to engrave')");a.wait(500);a.f.click("button:text-is('Leave without saving')");a.wait(5000)
    ck("sent to Engrave",a.m("loc.pathname")=='/' and T("Hi.nc") and a.m("M.state==='Idle'"),lm()[:200]);a.pg.screenshot(path="/tmp/p6.png")
    a.tap("#navhelp");a.wait(1500);ck("Help opens",T("Contents"));a.f.click("text=Safety rules >> visible=true");a.wait(700);a.pg.screenshot(path="/tmp/p7.png");a.f.click("text=Main page >> visible=true");a.wait(3000);ck("back to main",a.m("!!T1.ws"))
    # situations
    a.pg.click("#balarm");a.wait(1500);ck("alarm shown",'ALARM' in a.f.inner_text("#stopbar").upper() or T("ALARM"));a.pg.click("#btilt");a.wait(1200);ck("tilt tag",T("TILT OFF"))
    a.tap("#homebtn");a.wait(3500);a.pg.click("#bother");a.wait(2500);ck("foreign job shown",a.m("M.file")=='/coaster.nc' and a.f.query_selector("#stopbar button:has-text('PAUSE')"));a.pg.screenshot(path="/tmp/p8.png")
    a.pg.click("#bwifi");a.wait(1500);ck("lost Wi-Fi",T("Not connected"));ck("machine keeps running",a.m("!!M.file"));a.pg.click("#bwifi");a.wait(4000);ck("back on Wi-Fi",a.m("!!T1.ws"))
    a.pg.click("#breset");a.ok();a.wait(2500);ck("reset",a.m("'/too-large.nc' in SDc.f&&M.state==='Idle'"))
    a.m("document.getElementById('guide').click()");a.wait(300);ck("grid",a.f.query_selector("#t1rule"))
    ck("no page errors",not a.errs and not a.m("T1.errors"),str(a.errs)+str(a.m("T1.log.filter(x=>/ERROR|PROTOTYPE/.test(x)).join()")))
    b=App(p,390,844);b.pg.screenshot(path="/tmp/m1.png");b.pg.click("#btools");b.wait(300);b.pg.screenshot(path="/tmp/m2.png");ck("phone no overflow",b.m("document.documentElement.scrollWidth")<=390);b.pg.click("#bclose");b.tap("#nav [data-id=settings]");b.wait(300);b.pg.screenshot(path="/tmp/m3.png")
print(sum(R),"of",len(R))
