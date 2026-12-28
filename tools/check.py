"""Offline verification for the Gameslop HQ release. Executed from any directory."""
from pathlib import Path
import subprocess as sp, re, csv, json, sys, zipfile, hashlib, tempfile
from xml.etree import ElementTree as ET
from urllib.parse import unquote
root=Path(__file__).resolve().parents[1]
def table(path):
    with (root/path).open(encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
def require(ok,culprit):
    if not ok:raise SystemExit('Check failed: '+str(culprit))
def hashfile(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def source(k):return root/'projects'/k/'index.html'
def cmd(*args,ok=True):
    r=sp.run(args,cwd=root,capture_output=True,text=True)
    require((r.returncode==0)==ok,(args,r.stderr[-300:]))
    return r.stdout
paths=[p for p in root.rglob('*') if not set(p.relative_to(root).parts).intersection({'.git','node_modules','__pycache__','vendor','target','out'})]
dirs=[root]+[p for p in paths if p.is_dir()]
for d in dirs:require((d/'README.md').is_file(),d)
links=0
for p in paths:
    require(not p.is_symlink(),p)
    if p.suffix=='.md':
        for m in re.finditer(r'\]\(([^)\n]+)\)',p.read_text(encoding='utf-8')):
            url=m[1]
            if url.startswith(('https://','http://','#')):continue
            target=(p.parent/unquote(url.split('#')[0])).resolve()
            require(target.is_relative_to(root) and target.exists(),(p,url))
            links+=1
    elif p.suffix=='.svg':
        svg=ET.parse(p)
        for node in svg.iter():
            require(not node.tag.endswith('script'),p)
            for key,value in node.attrib.items():
                if key.endswith('href'):require(value.startswith('#'),p)
    elif p.suffix=='.json':json.loads(p.read_text(encoding='utf-8'))
    elif p.suffix=='.webp':
        b=p.read_bytes();require(b[:4]==b'RIFF' and b[8:12]==b'WEBP',p)
print('01 / Folder coverage:',len(dirs),'README files and',links,'local Markdown destinations.')
catalog=table('projects/catalog.csv')
ids={g['id'] for g in catalog}
require(len(ids)==len(catalog)==35 and {p.name for p in (root/'projects').iterdir() if p.is_dir()}==ids,ids)
require(sum(bool(g['parent']) for g in catalog)==11,'mode count')
for g in catalog:
    k=g['id']
    require(re.fullmatch('[a-z0-9-]+',k) and hashfile(source(k))==g['sha256'],k)
    require(g['play']=='https://gameslop.occultkranti.com/play/'+k,k)
    require(not g['parent'] or g['parent'] in ids,k)
    html=source(k).read_text(encoding='utf-8')
    require('viewport' in html and '<script' in html and not re.search(r'<(?:iframe|script[^>]+src=|form)\b',html,re.I),k)
print('02 / Source integrity: 35 verified game documents, 24 main games and 11 modes.')
refs=table('reuse/reuse-matrix.csv')
require({r['id'] for r in refs}==ids and len(refs)==len(ids),'matrix')
n=0
for r in refs:
    k=r['id']
    lines=source(k).read_text(encoding='utf-8').splitlines()
    for fn in r['functions'].split(', '):
        match=re.search(r'(?:^|, )'+re.escape(fn)+r' L(\d+)',r['source_lines'])
        require(match and re.search(r'function\s+'+re.escape(fn)+r'\s*\(',lines[int(match[1])-1]),(k,fn))
        n+=1
    for item in r['source_lines'].split(', '):
        label,line=item.rsplit(' L',1)
        require(label.split()[0] in lines[int(line)-1],(k,item))
require(n==100,n)
print('03 / Reuse:',n,'function declarations checked against the actual source lines.')
print('04 / Layout validation:',cmd('node','maps/check.mjs').strip().splitlines()[-1])
assets=table('references/placements.csv');resources=table('references/sources.csv')
require(len(assets)==140 and len(resources)==88,'resource count')
require({a['consult'] for a in assets}=={a['id'] for a in resources},'citations')
for k in ids:
    require({a['element'] for a in assets if a['game']==k}=={'scene','surface','motion','test'},k)
    require((root/'renders/covers'/(k+'.webp')).exists(),k)
for name in ['bark','brass','forest_floor','laminate','loom','mosaic','mud_leaves','paper','rock_face']:
    for size in [192,256,384,768,1024]:require((root/f'assets/tiles/{name}{size}.webp').is_file(),name)
print(cmd(sys.executable,'tools/register.py','--check').strip())
print('05 / Art register: 45 WebPs, 35 covers, 140 placements and 88 source records reconciled.')
with tempfile.TemporaryDirectory() as temp:
    for base in ['dusk-ferry','cinder']:
        args=[sys.executable,'tools/start.py','new-'+base,'--base',base,'--parent',temp]
        cmd(*args);cmd(*args,ok=False)
        p=Path(temp)/('new-'+base)
        original=root/'starters/dusk-ferry/index.html' if base=='dusk-ferry' else source(base)
        require(hashfile(p/'index.html')==hashfile(original) and len(list(p.glob('*.md')))==4,p)
print('06 / Handoff: starter and Cinder forks contain four forms each. Overwrite refused.')
cmd('node','code/sync-starter.mjs','--check')
out=cmd('node','--test','code/kit.test.mjs')
require(re.search(r'pass 8\b',out) and re.search(r'fail 0\b',out),'Node tests')
print('07 / Starter: inline copy synchronized, 8 Node tests passed.')
rounds=table('reporting/mobile-rounds.csv')
require(len(rounds)==350 and all(row['Result']=='pass' for row in rounds),'round evidence')
require({(r['Game ID'],int(r['Round'])) for r in rounds}=={(k,i) for k in ids for i in range(1,11)},'round keys')
print('08 / Historical QA: 350 distinct passing simulation records, ten per game.')
routes=table('reporting/verified-routes.csv')
rooms=table('reporting/guest-rooms.csv')
require(len(routes)==len({r['path'] for r in routes})==89 and all(r['matched']=='True' and r['status']=='200' for r in routes),'routes')
require(len(rooms)==3 and all(r['moveSynced']=='True' and r['closed']=='True' for r in rooms),'rooms')
print('09 / Historical delivery records: 89 matching endpoints and 3 closed two-seat rooms.')
iteration='reporting/iteration-13/'
rounds=table(iteration+'rounds.csv')
require(len(rounds)==350 and {(r['Game ID'],int(r['Round'])) for r in rounds if r['Result']=='pass'}=={(k,n) for k in ids for n in range(1,11)},'v13 gameplay')
panel=table(iteration+'panel.csv')
require(len(panel)==50 and len({r['role'] for r in panel})==5,'panel')
for role in set(r['role'] for r in panel):
    require({int(r['round']) for r in panel if r['role']==role}==set(range(1,11)),role)
require({r['id'] for r in table(iteration+'artdirection.csv')}==ids,'comparison list')
changes=json.loads((root/iteration/'changes.json').read_text())
require(set(changes)==ids and all(all(changes[k].get(f) for f in ('stake','action','mastery','change')) for k in ids),'change notes')
routes=table(iteration+'routes.csv')
require(len(routes)==len({r['path'] for r in routes})==89 and all(r['matched']=='True' and r['status']=='200' for r in routes),'v13 routes')
require(all(r['release']=='13' and 'gameslop:finish' in source(r['id']).read_text() for r in catalog),'v13 games')
print('Release 13 / 35 change notes, 50 panel entries, 350 game checks, 89 matched routes.')
for line in (root/'releases/SHA256SUMS').read_text().splitlines():
    expected,p=line.split('  ',1)
    require(hashfile(root/p)==expected,p)
with zipfile.ZipFile(root/'releases/Gameslop-13-offline.zip') as z:
    require(not z.testzip() and len(z.namelist())==36 and set(z.namelist())=={'index.html'}|{k+'/index.html' for k in ids},'allowlist')
    for k in ids:require(z.read(k+'/index.html')==source(k).read_bytes(),k)
print('10 / Release: export hashes match. ZIP contains one launcher and 35 identical game files.')
