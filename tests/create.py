import sys,os,base64
sys.path.insert(0,os.path.dirname(__file__)); from lib import *
def ck(n,v,x=''):print('PASS' if v else 'FAIL',n,'' if v else x)
svg=b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M1 1H9V9H1Z"/></svg>'
for W,H in ((390,844),(375,667)):
  with sync_playwright() as p:
    a=App(p,W,H);a.tap('#navcreate');a.wait(3500);f=a.f
    E=lambda js:f.evaluate(js)
    shot=lambda n:a.pg.screenshot(path=f'/tmp/c_{H}_{n}.png')
    click=lambda t:(f.click(f"button:text-is('{t}') >> visible=true"),a.wait(350))
    fit=lambda:E("document.documentElement.scrollHeight<=innerHeight+1")
    print('size',W,H,'inner',E('[innerWidth,innerHeight]'))
    ck('empty fits',fit());ck('next off',f.is_disabled('#bNext'));shot('0')
    click('+ Text');f.fill('#txt','Happy 2027');a.wait(300);ck('text fits',fit());ck('next on',not f.is_disabled('#bNext'));shot('1')
    for s in ('svg.pv','#bNext','.tabs','.objs'):
      r=E(f"(()=>{{const r=[...document.querySelectorAll('{s}')].find(e=>e.offsetParent!==null||e.tagName==='svg').getBoundingClientRect();return [r.top,r.bottom,innerHeight]}})()");ck('visible '+s,r[0]>=0 and r[1]<=r[2]+1,r)
    ph=E("(()=>{const r=document.querySelector('.panel').getBoundingClientRect(),n=document.querySelector('.nav').getBoundingClientRect();return Math.min(r.bottom,n.top)-r.top})()");ck('panel room',ph>=130,ph)
    ck('design does not scroll',E("(()=>{const d=document.querySelector('.design');return d.scrollHeight<=d.clientHeight+1})()"),E("(()=>{const d=document.querySelector('.design');return [d.scrollHeight,d.clientHeight]})()"))
    click('Output');click('Outline');shot('2');click('Filled')
    click('Laser');ck('line spacing on laser',E("[...document.querySelectorAll('.panel span')].some(e=>e.offsetParent&&e.textContent.startsWith('Line spacing'))"));shot('3')
    click('Draft');ck('draft buttons',all(f.locator(f"button:text-is('{t}') >> visible=true").count()==1 for t in ('Open draft','Save draft','Open from this device','Download to this device')));shot('4')
    click('+ Shape');ck('new object opens Edit',f.is_visible("button:text-is('Rectangle')"));shot('5')
    n=lambda:E("document.querySelectorAll('.chip2').length")
    ck('two chips',n()==2);click('Delete');ck('deleted',n()==1);shot('6');click('Undo') if False else f.click('.toast2 button');a.wait(400);ck('undo restores',n()==2);ck('undo off',f.is_disabled('.ov'))
    f.set_input_files('input[type=file][accept]',{"name":"sq.svg","mimeType":"image/svg+xml","buffer":svg});a.wait(1200)
    ck('picture added',n()==3);click('Delete');f.click('.ov');a.wait(500);ck('picture restored',n()==3 and E("document.querySelectorAll('svg.pv image').length")>=2,E("document.querySelectorAll('svg.pv image').length"))
    click('Output');click('Black and white');ck('threshold',E("[...document.querySelectorAll('.panel span')].some(e=>e.offsetParent&&e.textContent==='Threshold')"));click('Outline');ck('own lines',f.is_visible("text=Use the drawing's own lines"));shot('7')
    f.click('#bNext');a.wait(3000);ck('review',f.is_visible("#bNext:text-is('Save to SD card')") and not f.is_disabled('#bNext'));shot('8')
    f.click('#bMain');a.wait(400);ck('back to design',f.is_visible("#bNext:text-is('Review and save')"));ck('fits after back',fit())
    f.click('#bNext');a.wait(3000);f.click('#bNext');a.wait(2500);ck('saved',f.is_visible("#bNext:text-is('Saved')"),E("document.querySelector('#toast').textContent"));ck('send to engrave',f.is_visible("button:text-is('Send to engrave')"))
    f.click('#bMain');a.wait(300);click('Draft');click('Save draft')
    if f.locator("text=Draft name >> visible=true").count(): click('Save draft');a.wait(1500)
    ck('draft saved',a.m("Object.keys(SDc.f).some(k=>k.endsWith('.t1p')&&k!=='/T1.t1p')"),a.m("Object.keys(SDc.f).join()"))
    a.pg.click('#bother') if a.pg.is_visible('#bother') else a.m("document.getElementById('bother').click()");a.wait(3000);ck('locked on job',f.is_visible("text=Create is locked"));ck('bar hidden',not f.is_visible('#bNext'));shot('9')
    ck('no errors',not a.errs,a.errs);a.b.close()
