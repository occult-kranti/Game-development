"""Build project briefs, the offline finder and one allowlisted player pack. No network access."""
import csv,hashlib,html,json,re,zipfile,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def rows(name):
    with (ROOT/name).open(encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
def output(name,text):
    (ROOT/name).write_text(text.rstrip()+'\n',encoding='utf-8')
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def run():
    catalog=rows('projects/catalog.csv')
    matrix={r['id']:r for r in rows('reuse/reuse-matrix.csv')}
    art=rows('references/placements.csv')
    rounds=rows('reporting/iteration-13/rounds.csv')
    design={r['id']:r for r in rows('reporting/iteration-13/artdirection.csv')}
    release=json.loads((ROOT/'reporting/iteration-13/changes.json').read_text())
    layouts=json.loads((ROOT/'maps/layouts.json').read_text())
    tokens=json.loads((ROOT/'elements/tokens.json').read_text())
    docs=['# Game projects','','Open a game’s brief first. Its source is a single HTML file with the game, local art and inputs. The release number refers to the Gameslop delivery, independent of an original project’s version.','','[Machine-readable catalog](catalog.csv) · [Reuse guide](../reuse/) · [Offline finder](../index.html)','','| Catalog title | Edition | System | Source | Guest play |','|---|---|---|---|---|']
    cards=[]
    for g in catalog:
        k=g['id']
        if not re.fullmatch('[a-z0-9-]+',k):raise ValueError(k)
        r=matrix[k]
        brief=release[k]
        study=design[k]
        page=ROOT/'projects'/k/'index.html'
        if digest(page)!=g['sha256']:raise ValueError('Review the changed source and catalog hash for '+k)
        refs=[a for a in art if a['game']==k]
        qa=[a for a in rounds if a['Game ID']==k]
        links=[f'[Preview](../../renders/covers/{k}.webp)']
        if k in layouts:links.append('[Level data](../../maps/layouts.json)')
        if k in tokens:links.append('[Palette](../../elements/tokens.json)')
        if (ROOT/'assets/scenes'/f'{k}.svg').exists():links.append('[Editable scene](../../assets/scenes/'+k+'.svg)')
        if g['parent']:links.append('[Related edition](../'+g['parent']+'/)')
        funcs=', '.join(f'[{txt}](index.html#L{txt.split(" L")[-1]})' for txt in r['source_lines'].split(', '))
        parts=[f"# {g['edition']}",'',f"**{g['title']}** · {g['genre']} · {g['renderer']} · Gameslop {g['release']}",'',
            f"[Play]({g['play']}) · [Source](index.html) · [All games](../) · [Reuse matrix](../../reuse/reuse-matrix.csv)",'',
            f"![Game cover](../../renders/covers/{k}.webp)",'','## Player and goal','',g['audience']+' '+g['goal'],'',
             '## Release 13','',brief['change'],'',
            '**First move**', '',brief['stake']+' '+brief['action'],'',
            '**Try on a second run**','',brief['mastery'],'',
            '## Design study','',f"[{study['comparator']}]({study['store_page']}) by {study['credited_developer']}. {study['design_reading']}",'',
            '**Art experiment**','',study['camera_and_art_proposal'],'',
            '**Engineering experiment**','',study['technical_proposal']+' Compare with ['+study['candidate']+']('+study['candidate_source']+').','',
            'These proposals are separate from the shipped changes. [Evidence and method](../../reporting/iteration-13/).','',
            '## What to carry forward','',funcs,'',r['mechanism'],'','**Dependencies**','',r['dependencies'],'','**Porting risk**','',r['guardrail'],'','**New project idea**','',r['new_project_use'],'',
            '## Art direction and proposed changes','',g['vision']+' · '+' · '.join(links),'',
            'The following are design studies. Check the source and terms before adding a dependency.']
        for a in refs:
            parts+=['','### '+a['element'].capitalize(),'',a['decision'],'',f"Study [{a['tool']}]({a['source']}). {a['caution']}",'',f"Check — {a['check']}"]
        parts+=['','## Regression notes','',r['test_suggestion'],'',f"The [round ledger](../../reporting/iteration-13/rounds.csv) has {len(qa)} simulated checks for game ID `{k}`. Filter that column for outcomes. Verify physical touch and viewport fit separately.",'',f"Source payload {page.stat().st_size:,} bytes. The release checksum is in [the catalog](../catalog.csv)."]
        output(f'projects/{k}/README.md','\n'.join(parts))
        docs.append(f"| [{g['title']}]({k}/) | {g['edition']} | {g['family']} | [HTML]({k}/index.html) | [Play]({g['play']}) |")
        cards.append(dict(id=k,title=g['title'],name=g['edition'],family=g['family'],goal=g['goal'],idea=r['new_project_use'],mechanic=r['mechanism'],play=g['play'],functions=r['functions'],change=brief['change'],comparator=study['comparator'],first=brief['action']))
    output('projects/README.md','\n'.join(docs))
    template=(ROOT/'tools/finder.html').read_text()
    output('index.html',template.replace('/*DATA*/[]',json.dumps(cards,ensure_ascii=False).replace('<','\\u003c')))
    # Only explicit playable paths ever enter the release. Keep tests and work files out.
    entries={f"{g['id']}/index.html":(ROOT/'projects'/g['id']/'index.html').read_bytes() for g in catalog}
    items=''.join('<li><a href="'+g['id']+'/index.html">'+html.escape(g['edition'])+'</a> · '+html.escape(release[g['id']]['stake']+' '+release[g['id']]['action'])+'</li>' for g in catalog)
    entries['index.html']=('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gameslop · Offline</title><style>body{font:16px/1.45 system-ui;background:#15151b;color:#c5c6cf;max-width:46rem;margin:auto;padding:20px}a{display:inline-block;color:#deff64;padding:12px 0}li{border-bottom:1px solid #33343f}</style><h1>Gameslop offline</h1><p>Choose a game. Use Back to return. Online rooms and account sync are available on the website.</p><ol>'+items+'</ol></html>').encode()
    with zipfile.ZipFile(ROOT/'releases/Gameslop-13-offline.zip','w') as z:
        for name,body in sorted(entries.items()):
            f=zipfile.ZipInfo(name,(2026,12,28,0,0,0));f.external_attr=0o100644<<16
            z.writestr(f,body,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    print(f'Built {len(cards)} briefs, the finder and the offline pack.')
if __name__=='__main__':run()
