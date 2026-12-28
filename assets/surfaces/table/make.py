"""Build a self-contained, Y-up, glTF 2.0 parlour scene. All units are metres."""
from pathlib import Path
from math import cos, sin, pi, hypot
import json, struct, hashlib
BASE=Path(__file__).resolve().parent
OUT=BASE.parent/'out'
data=bytearray()
doc={'asset':{'version':'2.0','generator':'Parlour / procedural furniture 1'},
     'scene':0,'scenes':[{'name':'Parlour','nodes':[0,1]}],
     'nodes':[{'name':'Table','children':[]},{'name':'Mosaic floor'}],
     'meshes':[],'accessors':[],'bufferViews':[],'materials':[],
     'images':[],'textures':[],'samplers':[{'wrapS':10497,'wrapT':10497,'magFilter':9729,'minFilter':9987}]}

def add(key,item):
    doc[key].append(item)
    return len(doc[key])-1

def view(buf,target=None):
    while len(data)%4:data.append(0)
    v={'buffer':0,'byteOffset':len(data),'byteLength':len(buf)}
    if target:v['target']=target
    data.extend(buf)
    return add('bufferViews',v)

def accessor(values,count,kind='VEC3',target=34962,position=False):
    comp,fmt=(5123,'H') if kind=='SCALAR' else (5126,'f')
    a={'componentType':comp,'type':kind,'count':count,
       'bufferView':view(struct.pack('<'+str(len(values))+fmt,*values),target)}
    if position:
        a['min']=[min(values[i::3]) for i in range(3)]
        a['max']=[max(values[i::3]) for i in range(3)]
    return add('accessors',a)

inputs={}
for name in ['laminate','brass','mosaic']:
    for filename in [name+'_diff_1k.png',name+'_nor_gl_1k.png','surface.png']:
        buf=(OUT/name/filename).read_bytes()
        assert buf.startswith(b'\x89PNG') and struct.unpack('>II',buf[16:24])==(1024,1024)
        image=add('images',{'name':name+'_'+filename,'mimeType':'image/png','bufferView':view(buf)})
        add('textures',{'sampler':0,'source':image})
        inputs[image]=buf

def mat(name,index,factor=(1,1,1),strength=1):
    src=3*index
    return add('materials',{'name':name,'pbrMetallicRoughness':{
        'baseColorFactor':list(factor)+[1],'baseColorTexture':{'index':src},
        'metallicRoughnessTexture':{'index':src+2},'metallicFactor':1,'roughnessFactor':1},
        'normalTexture':{'index':src+1,'scale':strength},'occlusionTexture':{'index':src+2}})
TOP=mat('Emerald / worn playing surface',0)
DARK=mat('Emerald / shaded joinery',0,(.195,.245,.25),.58)
GOLD=mat('Satin brass',1,(1,.94,.88))
FLOOR=mat('Mosaic / clay and cobalt',2,(.275,.26,.27),.68)
class Mesh:
    def __init__(self,name):
        self.name=name
        self.parts={}
    def section(self,m):
        self.p,self.n,self.t,self.uv,self.i=self.parts.setdefault(m,([],[],[],[],[]))
    def vertex(self,p,n,t,uv):
        idx=len(self.p)//3
        self.p.extend(p);self.n.extend(n);self.t.extend(t);self.uv.extend(uv)
        return idx
    def build(self):
        prim=[]
        for m,(p,n,t,uv,i) in self.parts.items():
            count=len(p)//3
            assert len(p)==len(n)==count*3 and len(t)==4*count and len(uv)==2*count
            assert len(i)%3==0 and max(i)<count<65535
            attr={'POSITION':accessor(p,count,position=True),'NORMAL':accessor(n,count),
                  'TANGENT':accessor(t,count,'VEC4'),'TEXCOORD_0':accessor(uv,count,'VEC2')}
            prim.append({'attributes':attr,'indices':accessor(i,len(i),'SCALAR',34963),'material':m})
        return add('meshes',{'name':self.name,'primitives':prim})

def object_at(mesh,name,x=0,z=0):
    idx=add('nodes',{'name':name,'mesh':mesh,'translation':[x,0,z]})
    doc['nodes'][0]['children'].append(idx)

# Parallel curved outlines share normals and a duplicated UV seam.
def outline(width,depth,r,steps=14):
    if not width:return [(0,0,cos(i*pi/24),sin(i*pi/24)) for i in range(48)]
    seq=[]
    for k,(a,b) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for i in range(steps+1):
            th=(k+i/steps)*pi/2
            seq.append((a*(width/2-r),b*(depth/2-r),cos(th),sin(th)))
    return seq
def perimeter(path,r):
    coords=[(x+r*a,z+r*b) for x,z,a,b in path]
    lengths=[0]
    for (a,b),(x,y) in zip(coords,coords[1:]+coords[:1]):lengths.append(lengths[-1]+hypot(x-a,y-b))
    return lengths

# Profile points are radius, elevation, normal angle from horizontal.
def sweep(mesh,path,profile,material,tile):
    mesh.section(material)
    running=perimeter(path,max(k[0] for k in profile));band=0
    for j,(r,h,angle) in enumerate(profile):
        a=angle*pi/180;ring=[]
        if j:band+=hypot(r-profile[j-1][0],h-profile[j-1][1])
        for i,(x,z,nx,nz) in enumerate(path+path[:1]):
            ring.append(mesh.vertex((x+r*nx,h,z+r*nz),(nx*cos(a),sin(a),nz*cos(a)),
                         (-nz,0,nx,1),(running[i]/tile,.38-band/tile)))
        if j:
            for k in range(len(path)):
                p,q=prev[k:k+2];u,v=ring[k:k+2]
                mesh.i.extend([p,u,q,q,u,v])
        prev=ring

def planar(mesh,path,r,h,material,tile,up=True,inner=None):
    mesh.section(material);d=1 if up else -1
    def v(x,z):
        return mesh.vertex((x,h,z),(0,d,0),(1,0,0,-d),(.5+x/tile,.5+z/tile))
    ring=[v(x+r*a,z+r*b) for x,z,a,b in path]
    if inner is None:mid=v(0,0)
    else:inside=[v(x+inner*a,z+inner*b) for x,z,a,b in path]
    for j in range(len(ring)):
        i=j-1
        tri=[mid,ring[j],ring[i]] if inner is None else [inside[i],ring[j],ring[i],inside[i],inside[j],ring[j]]
        mesh.i.extend(tri if up else tri[::-1])

table=Mesh('Bullnose and inlaid rail')
path=outline(1.56,.98,.129)
sweep(table,path,[(.116,.700,-90),(.124,.702,-53),(.128,.706,-19),(.129,.711,0),
                  (.129,.745,0),(.128,.751,21),(.125,.756,47),(.120,.759,73),(.115,.760,90)],DARK,.97)
planar(table,path,.116,.700,DARK,1.55,False)
planar(table,path,.115,.760,TOP,1.56)
sweep(table,path,[(.129,.719,-90),(.130,.720,-15),(.130,.728,15),(.129,.729,90)],GOLD,.36)
sweep(table,path,[(.129,.737,-90),(.1298,.738,0),(.1298,.739,0),(.129,.740,90)],GOLD,.32)
# Narrow flush lines avoid coincident polygons by one quarter millimetre.
planar(table,path,.078,.76025,GOLD,.60,inner=.075)
planar(table,path,.068,.76025,GOLD,.60,inner=.067)
object_at(table.build(),'Rounded playing top')
skirt=Mesh('Stepped apron')
p=outline(1.344,.754,.083)
sweep(skirt,p,[(.070,.614,-90),(.079,.616,-40),(.083,.622,0),(.083,.683,0),(.085,.688,-32),(.094,.694,-24),(.097,.701,0)],DARK,.63)
planar(skirt,p,.07,.614,DARK,1.33,False,.012)
sweep(skirt,p,[(.012,.701,180),(.012,.614,180)],DARK,.80)
sweep(skirt,p,[(.083,.630,-90),(.0839,.631,0),(.0839,.635,0),(.083,.636,90)],GOLD,.38)
object_at(skirt.build(),'Apron')
post=Mesh('Turned leg and brass ferrule')
p=outline(0,0,0)
sweep(post,p,[(.023,.000,-90),(.028,.004,-25),(.028,.012,0),(.026,.015,15),(.026,.051,0),(.027,.055,19),(.025,.057,90)],GOLD,.40)
planar(post,p,.023,0,GOLD,.4,False)
sweep(post,p,[(.025,.054,0),(.034,.369,-2),(.040,.502,-20),(.047,.534,-20),(.050,.543,0),(.046,.554,18),
              (.042,.560,38),(.042,.572,-15),(.051,.581,-30),(.051,.594,0),(.046,.599,29),(.046,.610,0),(.052,.625,-24),(.052,.701,0)],DARK,.52)
for y,rad,w in [(.068,.026,.0025),(.533,.047,.008),(.563,.043,.008),(.585,.051,.005),(.600,.047,.014)]:
    sweep(post,p,[(rad-.002,y,-90),(rad+.0015,y+.0009,-15),(rad+.0015,y+w-.0009,15),(rad-.002,y+w,90)],GOLD,.25)
leg=post.build()
for i,(x,z) in enumerate([(-1,-1),(-1,1),(1,1),(1,-1)]):object_at(leg,'Leg '+str(i+1),x*.595,z*.302)
floor=Mesh('Mosaic floor')
planar(floor,[(8,8,0,0),(-8,8,0,0),(-8,-8,0,0),(8,-8,0,0)],0,0,FLOOR,.80)
doc['nodes'][1]['mesh']=floor.build()

while len(data)%4:data.append(0)
doc['buffers']=[{'byteLength':len(data)}]
js=json.dumps(doc,separators=(',',':')).encode()
js+=b' '*(-len(js)%4)
blob=struct.pack('<4sII',b'glTF',2,len(js)+len(data)+28)+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(data),b'BIN\0')+data
(BASE/'Parlour.glb').write_bytes(blob)
print('Built',len(blob),'bytes;',len(doc['nodes']),'nodes;',len(doc['meshes']),'meshes')
