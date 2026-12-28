"""Regenerate the local studio assets. Python 3.9+ only. Never executes project scripts."""
from pathlib import Path
import ast,json,math,re,sys
from xml.sax.saxutils import escape
from xml.etree import ElementTree as ET
root=Path(__file__).resolve().parents[1]
games=Path(sys.argv[1]) if len(sys.argv)>1 else root/'projects'
def write(p,body):
    (root/p).write_text(body.rstrip()+'\n',encoding='utf-8')
def data(path,obj):
    write(path,json.dumps(obj,ensure_ascii=False,indent=2))
ids='afterglow akhri conf cue cue2 dojo earth eight yuga yuga-arena'.split()
src={k:(games/k/'index.html').read_text(encoding='utf-8') for k in ids+['mudra','cinder']}
def match(k,regex):
    found=re.search(regex,src[k],re.S)
    if not found:raise ValueError((k,regex))
    return found.group(1)
def array(k,key):
    return ast.literal_eval(match(k,'const '+key+r'=(\[\n.*?\n\]|\[[^\n]*\])\n'))
def source(k,needle):
    return 'projects/'+k+'/index.html#L'+str(src[k][:src[k].index(needle)].count('\n')+1)
def base(k,comment):
    m=re.search(r'W=(\d+),H=(\d+)',src[k])
    return {'source':source(k,comment),'size':list(map(int,m.groups()))}
maps={}
maps['cinder']=dict(base('cinder','const levels='),tile=int(match('cinder',r'const tile=(\d+)')),origin=[int(match('cinder',r'X=x=>(\d+)')),int(match('cinder',r'Y=y=>(\d+)'))],levels=[dict(par=p,rows=r) for p,r in array('cinder','levels')])
names=ast.literal_eval(match('afterglow',r"textContent=(\['Caldera'.*?\])"))
maps['afterglow']=dict(base('afterglow','const maps='),fields=[dict(title=t,columns=c,rows=r,route=q) for t,(c,r,q) in zip(names,array('afterglow','maps'))])
maps['cue']=dict(base('cue','const maps='),bounds=ast.literal_eval(match('cue',r'const bounds=(\[.*?\])')),radius=int(match('cue',r' R=(\d+)')),circuits=[dict(title=t,start=s,rings=g,pocket=e,bumpers=b) for t,s,g,e,b in array('cue','maps')])
assert 'l=36,r=924,u=36,d=480,R=15,pockets=[[l,u],[480,u],[r,u],[r,d],[480,d],[l,d]]' in src['cue2']
maps['cue2']=dict(base('cue2','const positions='),pockets=[[36,36],[480,36],[924,36],[924,480],[480,480],[36,480]],radius=15,racks=[dict(pocket=i,ball8=[x,y],cut=a,distance=z) for i,x,y,a,z in array('cue2','positions')])
assert 'for(let x of [106,854])' in src['earth']
maps['earth']=dict(base('earth','const friendly='),lanes=ast.literal_eval(match('earth',r'lanes=(\[.*?\])')),gates=[106,854])
a=match('conf',r'const center=(\[.*?\])')
maps['conf']=dict(base('conf','const center='),center=ast.literal_eval(a),radius=int(match('conf',r'const center=.*?radius=(\d+)')))
assert '[480+352*Math.cos(i*Math.PI/4-Math.PI/2),285+203*Math.sin(i*Math.PI/4-Math.PI/2)]' in src['yuga-arena']
assert 'dist(me,target(me))<=57' in src['yuga-arena']
maps['yuga-arena']=dict(base('yuga-arena','const lamps='),reach=57,lamps=[[480+352*math.cos(i*math.pi/4-math.pi/2),285+203*math.sin(i*math.pi/4-math.pi/2)] for i in range(8)])
x0,step,top=map(int,re.search(r'pavilion\((\d+)\+(\d+)\*i,(\d+),i\)',src['mudra']).groups())
maps['mudra']=dict(base('mudra','const spells='),centers=[[x0+step*i,top] for i in range(3)],spells=ast.literal_eval(match('mudra',r'const spells=(\[\[.*?\]\])')))
data('maps/layouts.json',maps)
write('maps/slide.mjs','// '+source('cinder','function slide(')+'\nexport '+match('cinder',r'(function slide\(.*?\n})'))
# The palette format keeps source values and their alpha intact.
palettes={k:dict(re.findall(r'--(\w+):(#[a-fA-F0-9]+)',match(k,r':root\{(.*?)\}'))) for k in ids}
assert all(set(p)=={'ink','panel','a','b','mut','edge'} for p in palettes.values())
def token(s):
    channels=bytes.fromhex(s[1:])
    return {'$type':'color','$value':{'colorSpace':'srgb','components':[round(n/255,8) for n in channels[:3]],'alpha':round(channels[3]/255,8) if len(channels)==4 else 1}}
data('elements/tokens.json',{k:{a:token(v) for a,v in d.items()} for k,d in palettes.items()})
css=['/* Project :root colours, deliberately scoped. */']
for k,v in palettes.items():
    css.append('[data-world="'+k+'"]{'+''.join('--world-'+a+':'+b+';' for a,b in v.items())+'}')
write('elements/themes.css','\n'.join(css))
def svg(path,w,h,s):
    doc=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">\n{s}\n</svg>'
    el=ET.fromstring(doc)
    nodeids=[n.get('id') for n in el.iter() if n.get('id')]
    assert len(nodeids)==len(set(nodeids)),path
    assert not re.search(r'href=|<script|<image|<foreignObject',doc)
    for ref in re.findall(r'url\(#(.*?)\)',doc):assert ref in nodeids
    write(path,doc)
def group(x,y,s,body,name=''):
    attr=f' id="{name}"' if name else ''
    return f'<g{attr} transform="translate({x} {y}) scale({s})">{body}</g>\n'
def box(x,y,w,h,col,r=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{col}"/>'
def dot(x,y,r,col):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}"/>'
def path(d,f='none',c='none',w=1):
    return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def text(x,y,val,size=17,col='#F3EEE4',anchor='start',weight=600):
    return f'<text x="{x}" y="{y}" font-family="Arial, sans-serif" font-weight="{weight}" fill="{col}" font-size="{size}" text-anchor="{anchor}">{escape(str(val))}</text>'
def grad(name,colors):
    g=''.join(f'<stop offset="{j/(len(colors)-1)}" stop-color="{v}"/>' for j,v in enumerate(colors))
    return f'<defs><linearGradient id="{name}" x1="0" x2="0" y1="0" y2="1">{g}</linearGradient></defs>'
shapes=array('yuga','shapes')
elements=ast.literal_eval(match('yuga',r'elements=(\[.*?\])'))
inks=ast.literal_eval(match('yuga',r'ink=(\[.*?\])'))
icons=[]
for t,s,c in zip(elements,shapes,inks):
    s=f'<g fill="{c}">'+s.replace('currentColor',c)+'</g>'
    icons.append(s)
    svg('elements/'+t.lower()+'.svg',40,40,s)
assert len(icons)==4
def pavilion(n,prefix):
    # Origin at the lantern, geometry adapted from Mudra Garden's pavilion().
    gold='#ffce79'
    s=grad(prefix+'roof',['#449297','#215561','#0c253a'])
    s+=grad(prefix+'paper',['#ff912e','#fffad1','#ff9b2c'])
    s+=f'<ellipse cx="0" cy="84" rx="132" ry="18" fill="#061222" opacity=".55"/>'
    for k in range(5):
        r=79+5*k;y=41+8*k
        s+=box(-r,y,r*2,11,'#513041',3)+box(-r,y,r*2,3,'#cc8c67')
    s+=box(-58,-61,116,101,'#202639')
    for x in range(-52,53,13):s+=box(x,-58,2,100,'#b07151')
    for y in range(-54,54,18):s+=box(-54,y,108,2,'#b07151')
    for x in [-61,61]:
        s+=box(x-8,-61,16,104,'#873c35')+box(x-5,-61,4,104,'#de7847')
        for y in [-51,-47,31,35]:s+=box(x-10,y,20,3,gold,1)
        s+=box(x-20,17,39,5,'#f39a5e',2)
    s+=box(-68,-63,136,13,'#943736')+box(-68,-53,136,3,gold)
    if n:s+=f'<circle cy="-7" r="{46+n*11}" fill="#ffd97d" opacity="{.06*n}"/>'
    s+=box(-29,-39,58,71,f'url(#{prefix}paper)' if n==3 else '#c85637' if n else '#456478',24)
    for x in [-13,0,13]:s+=box(x-1,-34,2,61,'#993c39')
    for y in [-42,27]:s+=box(-21,y,42,9,'#672833',3)
    s+=box(-2,30,4,14,'#e55328')
    for k,r in enumerate([103,74]):
        h=-61-35*k
        cap=f'M{-r} -25 L{-r*.7} -20 L0 -52 L{r*.7} -20 L{r} -25'
        roof=path(cap+f' L{r*.82} -4 L0 2 L{-r*.82} -4Z',f'url(#{prefix}roof)')
        for j in range(-13,14):
            a=r*j/13
            roof+=path(f'M{a*.23:.2f} -40 L{a*.88:.2f} -7','none','#497e80',1.4)+dot(round(a*.86,2),-5,2,'#8bb8a9')
        roof+=path(cap,'none',gold,2)+path(f'M{-r} -25 L{-r*.82} -4 L0 1 L{r*.82} -4 L{r} -25','none',gold,3)
        s+=group(0,h,1,roof)
    s+=box(-2,-161,4,18,gold)+path('M-7 -153 L0 -166 L7 -153 L0 -145Z',gold)
    for j in range(3):s+=dot(j*24-24,72,8,'#ffdc92' if j<n else '#213543')
    return group(136,171,1,s)
for i in range(4):svg('structures/pavilion-'+str(i)+'.svg',272,280,pavilion(i,'level'+str(i)))
arch=grad('jade',['#058c8f','#53ffc4','#d7fff3'])
for w,y,h,c in [(25,-25,24,'#122333'),(22,-23,23,'#f3d37e'),(18,-19,23,'url(#jade)')]:
    arch+=path(f'M{-w} {h} V0 A{w} {-y} 0 0 1 {w} 0 V{h} Z',c)
arch+=path('M0 12 V-6 M-7 1 L0 -6 L7 1','none','#123448',3)
arch=group(28,28,1,arch)
wall=box(-26,-26,52,52,'#4d2325',5)
for x in [-16,0,16]:wall+=box(x-7,-24,14,48,'#cb7038',2)+box(x-6,-24,3,48,'#ed9850',2)
wall+=path('M-22 -20 L22 20 M-22 20 L22 -20','none','#5d3227',8)
for x in [-20,20]:
    for y in [-18,18]:wall+=dot(x,y,2.7,'#ffbe81')
wall=group(28,28,1,wall+dot(0,0,10,'#381c22')+dot(0,0,7,'#ffcf61')+dot(0,0,3,'#ff8541'))
svg('structures/exit.svg',56,56,arch)
svg('structures/barricade.svg',56,56,wall)
def bridge():
    s=box(82,10,797,98,'#241926',9)
    for x in range(84,874,73):
        s+=box(x,11,71,94,'#704236',5)+box(x+3,14,66,87,'#573035',4)
        for y in [12,99]:
            s+=box(x+8,y,55,6,'#241b29',3)
            for i in range(7):s+=box(x+14+6*i,y+1,3,3,'#d78a59')
    for x,c,r in [(104,'#7ae5e4',28),(480,'#bd916a',34),(858,'#ff9167',28)]:
        s+=dot(x,59,r+5,'#261c2c')+dot(x,59,r,c)+dot(x,59,r-2,'#47323d')
        s+=group(x,59,1,path('M0 -21 L20 0 L0 21 L-20 0Z','#261c2c',c,2))
    for x,c in [(106,'#7ae5e4'),(854,'#ff9167')]:s+=box(x-4,13,8,91,c,4)
    return s
svg('structures/bridge.svg',960,118,bridge())
# Reusable map prints retain the game's logical coordinate system.
def court(index):
    b=maps['cinder'];s=box(0,0,806,598,'#111a2b',20)
    for row,chars in enumerate(b['levels'][index]['rows']):
        for col,tile in enumerate(chars):
            x=49+59*col;y=47+59*row
            s+=box(x-28,y-28,56,56,'#35445c' if tile=='#' else '#172537',6)
            if tile=='#':s+=box(x-23,y-21,46,3,'#586782',1)
            if tile in 'AB':s+=group(x-28,y-28,1,wall)
            if tile=='X':s+=group(x-28,y-28,1,arch)
            if tile in '12':s+=group(x,y,1,path('M0 -20 Q23 0 12 12 Q-2 27 -14 8 Q-16 2 0 -20','#ff9247')+dot(0,5,6,'#ffea9d'))
            if tile=='S':s+=dot(x,y,17,'#3ed9be')+path(f'M{x-6} {y} L{x+5} {y} M{x} {y-6} L{x+6} {y} L{x} {y+6}','none','#102537',3)
    return s+text(22,575,'COURT  '+str(index+1).zfill(2),20,'#c0d0e6')+text(784,575,'PAR  '+str(b['levels'][index]['par']),20,'#f7b875','end')
for i in range(9):svg(f'maps/court-{i+1:02}.svg',806,598,court(i))
def circuit(i):
    m=maps['cue']['circuits'][i]
    s=box(0,0,960,520,'#100c29',20)+box(44,46,872,428,'#493b7d',24)+box(50,52,860,416,'#1c173e',20)
    for x,y,r in m['bumpers']:s+=dot(x,y,r,'#ff85d4')+dot(x,y,r-6,'#421b52')+dot(x,y,r*.47,'#692254')
    x,y=m['pocket']
    s+=group(x,y,1,path('M0 -28 L28 0 L0 28 L-28 0Z','#463147','#ffcb82',6))
    for j,(x,y) in enumerate(m['rings']):s+=dot(x,y,25,'#78f8ed')+dot(x,y,21,'#123249')+text(x,y+8,j+1,24,'#97ffeb','middle')
    return s+dot(*m['start'],14,'#ffffff')+text(480,31,m['title'].upper(),18,'#9bedd8','middle')
for i in range(5):svg(f'maps/circuit-{i+1:02}.svg',960,520,circuit(i))
def puck(n):
    col=['#78f8ed','#ff85d4','#5b5284'][n]
    return dot(35,35,34,col)+dot(35,35,30,'#201842')+text(35,44,n+1,26,col,'middle')
for i in range(3):svg('elements/checkpoint-'+str(i+1)+'.svg',70,70,puck(i))
def action(active):
    bg='#7ae5e4' if active else '#24313a'
    return box(0,0,144,52,bg,13)+text(72,32,'Middle',16,'#0c151b' if active else '#fff','middle')
for active in [True,False]:svg('elements/lane-'+('active' if active else 'rest')+'.svg',144,52,action(active))
# The board uses named groups and local gradients. It has no linked dependencies.
f=box(0,0,1440,1136,'#101820')
f+=text(56,72,'Field studies',45,'#f6f3e7','start',700)+text(1384,67,'STUDIO    /    01     •     WORLD DESIGN',16,'#a7c9c8','end')
f+=text(56,109,'Playable geometry, architectural details and the controls that connect them.',21,'#b3c0c5','start',400)
f+=box(56,140,1328,1,'#375059')
for x,w,idx,t in [(56,424,'01','Slide court'),(500,450,'02','Bank shots'),(970,414,'03','Lantern states')]:
    f+=text(x,193,idx,17,'#ffbd79')+text(x+43,193,t,23)
f+=group(56,218,.526,court(1),'Cinder-Court-02')
f+=group(500,218,.468,circuit(2),'Cue-Low-Orbit')
f+=text(502,501,'Low orbit   /   Three gates, three bumpers',17,'#b3c0c5')
f+=text(502,529,'Tap to aim. The diamond opens last.',17,'#b3c0c5','start',400)
f+=box(970,218,414,316,'#17333a',18)
for n in [0,3]:
    f+=group(976+((n//3)*200),249,.745,pavilion(n,'board'+str(n)),'Mudra-Charge-'+str(n))
    f+=text(1077+(n//3)*200,496,'Dark' if n==0 else 'Lit',17,'#ffd78a','middle')
f+=text(56,600,'04',17,'#ffbd79')+text(99,600,'Crossing kit',23)
f+=text(970,600,'05',17,'#ffbd79')+text(1013,600,'Interaction states',23)
f+=box(56,625,894,183,'#1f2530',18)+group(58,661,.92,bridge(),'Earth-Forge-Bridge')
f+=text(105,779,'Blue gate',15,'#7ae5e4')+text(499,779,'Centre',15,'#e9c6a3','middle')+text(902,779,'Orange gate',15,'#ff9167','end')
f+=box(970,625,414,183,'#1f2530',18)
f+=group(1006,650,1,action(False),'Lane-Rest')+group(1172,650,1,action(True),'Lane-Selected')
for i in range(3):f+=group(1030+118*i,721,.90,puck(i),'Checkpoint-'+str(i+1))
f+=text(56,866,'06',17,'#ffbd79')+text(99,866,'Offerings',23)
f+=text(500,866,'07',17,'#ffbd79')+text(543,866,'Game palettes',23)
for i,icon in enumerate(icons):
    x=56+i*105
    f+=box(x,897,95,124,'#2b263a',16)+group(x+23.5,917,1.2,icon,'Yuga-'+elements[i])+text(x+47.5,997,elements[i],15,inks[i],'middle')
for j,key in enumerate(['earth','cue','yuga','afterglow']):
    x=500+j*225
    f+=text(x,921,key.upper(),15,'#b3c0c5')
    for p,k in enumerate(['ink','panel','a','b']):
        f+=box(x+p*51,944,47,77,palettes[key][k],9)
f+=box(56,1065,1328,1,'#375059')+text(56,1106,'GAMESLOP   /   VECTOR LIBRARY',14,'#a7c9c8')+text(1384,1106,'Logical map units   •   sRGB',14,'#a7c9c8','end')
svg('figma/field-studies.svg',1440,1136,f)
print('Wrote 8 map families, 10 themes and 31 standalone SVGs.')
