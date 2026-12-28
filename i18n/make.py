"""Joins the texts found in the pages with the Latvian texts. Writes catalog.json, lang-lv.json and TRANSLATE.md.
Order: node extract.js, then python3 make.py. After editing TRANSLATE.md: python3 from_md.py TRANSLATE.md"""
import json,re,html,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
F=json.load(open(D+'found.json'));base=json.load(open(D+'base.json'))   # base.json: id -> English, the numbering used in lv1.txt and lv2.txt
LV={}
for f in('lv1.txt','lv2.txt'):
    for l in open(D+f,encoding='utf-8'):
        l=l.rstrip('\n')
        if l:i,v=l.split('|',1);LV[html.unescape(base[int(i)])]=v
extra=[]
for l in open(D+'lv3.txt',encoding='utf-8'):
    if '=>' in l:a,b=l.rstrip('\n').split('=>',1);LV[a]=b;extra.append(a)
NOTE=dict(l.rstrip('\n').split('=>',1) for l in open(D+'notes.txt',encoding='utf-8') if '=>' in l)
found={}
for x in F:
    e=html.unescape(x['en']);found.setdefault(e,[]).append(x)
unused=[k for k in LV if k not in found and k not in extra]
PL=[(r'checkPoint|goTo|moveBy|updateControl|screen control|control','Control: move'),(r'askHome|eStart|eConfirm|eRun|eAlign|eJob|jobLog|eSelect|eTake|eUpdate|infoText|eBounds|alignBuild|screen engrave|runHtml|MODES','Engrave'),
 (r'ready|Ready','Ready jobs'),(r'quick|qStart|link','Quick start'),(r'codes|codeBox|qr|copyText','QR codes'),(r'Man\.|manUi|manState|screen manual','Manual laser'),(r'tilt|Tilt','Tilt protection'),
 (r'stopTest|moveTest|lightTest|testUi|laserGate|laserLock','Laser tests'),(r'lightOn|lmsg','Control: positioning light'),(r'terms|Terms','Terms of use'),(r'lng|Lng','Settings: language'),
 (r'draw|nav|createUi|goPage','Top block and bottom bar'),(r'f[A-Z]\w+|screen files|Flags','Files'),(r'page|Page|backup|unzip|verOf|flash|Flash|cfg|psize','Settings: web page and storage'),(r'sd[A-Z]|SD|put|write|read','SD card'),(r'pre|Presets','Presets'),
 (r'screen settings|conHtml|conUi|changeTilt','Settings'),(r'log|console|con','Console'),(r'Exec|stopAll|Hold|end','Running a file')]
CP=[(r'lock|Machine','Create: locked or connecting'),(r'Files|Drafts|Store','Create: saving and drafts'),(r'outside|KINDS','Create: objects'),(r'Review|save','Create: review and save')]
def place(x):
    w=x['where'][0];p=x['page']
    if p=='help':return 'Help, '+w.split(' <')[0]
    n=w.split(' :')[0]
    for r,t in (PL if p=='main' else CP):
        if re.search(r,n):return t if p=='create' else 'Main page, '+t
    return 'Main page, general' if p=='main' else 'Create'
def kind(x):
    k=[w.split('#')[1].split(' <')[0].strip() for w in x['where'] if '#' in w];k=[q for q in k if q];a=any('aria-label' in w for w in x['where'])
    return 'read aloud only' if a else k[0] if k else ''
RISK=re.compile(r'laser|STOP|goggles|power switch|tilt|fire|WARNING|DANGER|alarm|terms|responsib|liab',re.I)
SAFE=('Manual laser','Tilt protection','Laser tests','Running a file','Terms of use','positioning light','Top block')
C=[]
for e in LV:
    if e in unused:continue
    X=found.get(e,[]);where='; '.join(dict.fromkeys(place(x)+(' ('+kind(x)+')' if kind(x) else '') for x in X)) or 'Main page or Create, joined from parts by the page'
    ps={x['page'] for x in X}
    warn=e[:7] in('WARNING','DANGER:') or bool(RISK.search(e)) and (not ps or 'main' in ps) and (not X or any(any(s in place(x) for s in SAFE) or 'warning window' in kind(x) for x in X)) or any('Safety rules' in w for x in X for w in x['where']) and len(e)>25
    warn=warn or any(place(x)=='Main page, Terms of use' and 'where' in x for x in X) and len(e)>40
    C.append({'en':e,'lv':LV[e],'where':where,'pages':sorted(ps),'warn':warn,'note':NOTE.get(e,'')})
for k in NOTE:
    if k not in LV:print('note without text:',k)
order={'main':0,'create':1,'help':2}
C.sort(key=lambda c:(min([order[p] for p in c['pages']] or [0]),))
for i,c in enumerate(C):c['id']='T%04d'%(i+1)
json.dump(C,open(D+'catalog.json','w'),ensure_ascii=False,indent=0)
marks=lambda s:sorted(re.findall(r'\{\d\}|</?(?:b|code|a|br)>',s))
for c in C:
    if marks(c['en'])!=marks(c['lv']):print('MARKS',c['id'],c['en'],'|',c['lv'])
from datetime import date
def lang(C,out,meta):
    o=dict(t1lang=1,**meta);s=json.dumps(o,ensure_ascii=False)[:-1]+', "texts":{\n'+',\n'.join(json.dumps(c['en'],ensure_ascii=False)+':'+json.dumps(c['lv'],ensure_ascii=False) for c in C)+'\n}}\n';json.loads(s);open(out,'w',encoding='utf-8').write(s)
FIX=D+'lv-fix.json'   # corrections read back from TRANSLATE.md by from_md.py
INTRO=open(D+'translate-intro.md',encoding='utf-8').read()
def title(c):
    w=re.sub(r' \(.*\)$','',c['where'].split('; ')[0])
    return {'Main page, general':'Main page, messages used on several screens','Main page or Create, joined from parts by the page':'Main page and Create, parts of joined messages'}.get(w,'Help, top and bottom' if 'onclick' in w else w)
def md(C,out,meta):
    ex=json.load(open(D+'examples.json',encoding='utf-8')) if os.path.exists(D+'examples.json') else {}
    G={}
    for c in C:G.setdefault(title(c),[]).append(c)
    q=lambda s:'`'+s.replace('|','\\|')+'`';o=[INTRO.replace('{{COUNT}}',str(len(C))).replace('{{WARN}}',str(sum(c['warn'] for c in C))).replace('{{META}}','\n'.join('%s: %s'%kv for kv in meta.items())),'## Texts\n']
    for g,L in G.items():
        o.append('### '+g+'\n\n| ID | English | Translation | Context |\n|---|---|---|---|')
        for c in L:
            m=re.search(r' \(([^()]*)\)$',c['where'].split('; ')[0]);w=c['where'].split('; ')[1:]
            k=(['**SAFETY.**'] if c['warn'] else [])+([m[1][0].upper()+m[1][1:]+'.'] if m else [])+([c['note']] if c['note'] else [])+(['Example: '+q(ex[c['en']])+'.'] if c['en'] in ex else [])+(['Also in: '+'; '.join(w[:3])+'.'] if w else [])
            o.append('| %s | %s | %s | %s |'%(c['id'],q(c['en']),q(c['lv']),' '.join(k)))
        o.append('')
    open(out,'w',encoding='utf-8').write('\n'.join(o))
if __name__=='__main__':
    META={'code':'lv','name':'Latviešu','version':'3','translator':'Claude, not yet reviewed','for':'main 0.10.0, Create 0.3.2'}
    if os.path.exists(FIX):
        f=json.load(open(FIX,encoding='utf-8'));META.update(f['meta'])
        for c in C:c['lv']=f['texts'].get(c['en'],c['lv'])
        json.dump(C,open(D+'catalog.json','w'),ensure_ascii=False,indent=0)
    md(C,D+'TRANSLATE.md',META)
    lang(C,D+'lang-lv.json',META)
    print(len(C),'texts,',sum(c['warn'] for c in C),'warnings; unused:',unused)
