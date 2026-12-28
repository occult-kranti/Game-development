"""Validate binary chunks, source map bytes, ORM links, UVs, tangent frames and geometry."""
from pathlib import Path
import json, struct, math
here=Path(__file__).resolve().parent
glb=(here/'Parlour.glb').read_bytes()
magic,version,total,njs,t=struct.unpack_from('<4sIII4s',glb)
assert magic==b'glTF' and version==2 and total==len(glb) and t==b'JSON'
doc=json.loads(glb[20:20+njs])
nb,t=struct.unpack_from('<I4s',glb,20+njs)
data=glb[28+njs:]
assert t==b'BIN\x00' and nb==len(data)==doc['buffers'][0]['byteLength']
assert 'uri' not in doc['buffers'][0] and not doc.get('extensionsRequired')
def view(i):
    row=doc['bufferViews'][i]
    offset=row['byteOffset']
    assert offset%4==0 and offset+row['byteLength']<=len(data)
    return data[offset:offset+row['byteLength']]
def read(i):
    a=doc['accessors'][i]
    vals=list(struct.iter_unpack('<'+{'VEC3':'3f','VEC2':'2f','VEC4':'4f','SCALAR':'H'}[a['type']],view(a['bufferView'])))
    assert len(vals)==a['count']
    assert all(math.isfinite(x) for v in vals for x in v)
    return vals
assert len(doc['images'])==9
for k,image in enumerate(doc['images']):
    assert 'uri' not in image
    name=['laminate','brass','mosaic'][k//3]
    file=[name+'_diff_1k.png',name+'_nor_gl_1k.png','surface.png'][k%3]
    assert view(image['bufferView'])==(here.parent/'out'/name/file).read_bytes()
for m in doc['materials']:
    a=m['pbrMetallicRoughness']
    i=a['baseColorTexture']['index']
    assert i%3==0 and m['normalTexture']['index']==i+1
    assert m['occlusionTexture']['index']==a['metallicRoughnessTexture']['index']==i+2
    assert a['roughnessFactor']==a['metallicFactor']==1

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return [x-y for x,y in zip(a,b)]
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
stats=[]
for mesh in doc['meshes']:
    count=0
    for prim in mesh['primitives']:
        pos,nrm,tan,uv=[read(prim['attributes'][k]) for k in ('POSITION','NORMAL','TANGENT','TEXCOORD_0')]
        idx=[q[0] for q in read(prim['indices'])]
        assert len(idx)%3==0 and max(idx)<len(pos)==len(uv)==len(nrm)==len(tan)
        for n,t in zip(nrm,tan):
            assert abs(dot(n,n)-1)<1e-5 and abs(dot(t,t)-2)<1e-5 and abs(dot(n,t))<1e-5 and abs(t[3])==1
        for i in range(0,len(idx),3):
            a,b,c=idx[i:i+3]
            normal=cross(sub(pos[b],pos[a]),sub(pos[c],pos[a]))
            assert dot(normal,normal)>1e-22,(mesh['name'],i)
            assert sum(dot(nrm[j],normal) for j in (a,b,c))>0,(mesh['name'],i,'winding')
            u,v=sub(uv[b],uv[a]),sub(uv[c],uv[a])
            assert abs(u[0]*v[1]-v[0]*u[1])>1e-11,(mesh['name'],i,'UV')
        count+=len(idx)//3
    stats.append(count)
    print(mesh['name'],count,'triangles')
assert len([n for n in doc['nodes'] if n['name'].startswith('Leg ')])==4
print('All source maps, ORM references, UVs, winding and tangent frames passed.')
print('Unique triangles',sum(stats),'scene triangles',sum(stats[n['mesh']] for n in doc['nodes'] if 'mesh' in n))
print('Bytes',len(glb))
