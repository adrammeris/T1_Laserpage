"""Reads a filled in TRANSLATE.md and writes the language file for the engraver.
python3 from_md.py TRANSLATE.md        -> lang-<code>.json.gz (upload this one) and lang-<code>.json
Rows with a problem are listed and left out, the page then shows English for them."""
import sys,re,json,gzip,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
t=open(sys.argv[1],encoding='utf-8').read()
meta=dict(re.findall(r'^(code|name|version|translator|for): *(.+?) *$',t,re.M))
if not re.fullmatch(r'[a-z]{2,3}(-[A-Za-z]{2,4})?',meta.get('code','')):sys.exit('The line "code:" is missing or wrong, example: code: de')
src={c['id']:c for c in json.load(open(D+'catalog.json',encoding='utf-8'))}
marks=lambda s:sorted(re.findall(r'\{\d\}|</?(?:b|code|a|br)>',s));out={};bad=[];seen=set()
for l in t.split('\n'):
    if not re.match(r'\| *T\d{4} *\|',l):continue
    p=[x.strip() for x in re.split(r'(?<!\\)\|',l)[1:-1]]
    i=p[0]
    if len(p)<4 or i not in src:bad.append((i,'the row is damaged'));continue
    un=lambda s:re.sub(r'^`|`$','',s).replace('\\|','|').strip()
    en,tr=src[i]['en'],un(p[2]);seen.add(i)
    if un(p[1])!=en:bad.append((i,'the English text was changed'));continue
    if not tr:bad.append((i,'no translation'));continue
    if marks(en)!=marks(tr):bad.append((i,'{0} or <b> marks differ: '+tr));continue
    if re.search(r'<[A-Za-z/!?]',re.sub(r'</?(?:b|code|a|br)>','',tr)):bad.append((i,'HTML that is not allowed'));continue
    if en.startswith(('WARNING:','DANGER:')) and not tr.startswith(en.split(':')[0]):bad.append((i,'must start with '+en.split(':')[0]+':'));continue
    if 'STOP' in en and 'STOP' not in tr:bad.append((i,'STOP must stay STOP'));continue
    out[en]=tr
bad+=[(i,'the row is missing') for i in src if i not in seen]
if meta['code']=='lv':json.dump({'meta':meta,'texts':out},open(D+'lv-fix.json','w',encoding='utf-8'),ensure_ascii=False)
s=json.dumps(dict(t1lang=1,**meta),ensure_ascii=False)[:-1]+', "texts":{\n'+',\n'.join(json.dumps(a,ensure_ascii=False)+':'+json.dumps(b,ensure_ascii=False) for a,b in out.items())+'\n}}\n'
json.loads(s);n='lang-%s.json'%meta['code'];open(n,'w',encoding='utf-8').write(s);open(n+'.gz','wb').write(gzip.compress(s.encode(),9,mtime=0))
print(n+'.gz:',len(out),'of',len(src),'texts');w=[b for b in bad if src.get(b[0],{}).get('warn')]
for i,m in bad:print(' ',i,'SAFETY TEXT,' if (i,m) in w else '',m)
