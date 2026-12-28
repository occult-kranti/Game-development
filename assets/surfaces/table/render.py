"""Run with Blender 4.3 or newer. The GLB is the sole geometry and material input."""
from pathlib import Path
import bpy, math, sys, os, json
from mathutils import Vector

base=Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.unit_settings.system='METRIC'
bpy.ops.import_scene.gltf(filepath=str(base/'Parlour.glb'))
objects=[o for o in sc.objects if o.type=='MESH']
assert len(objects)==7, len(objects)
pieces=[o for o in objects if o.name != 'Mosaic floor']
coords=[o.matrix_world @ Vector(v) for o in pieces for v in o.bound_box]
size=[round(max(v[i] for v in coords)-min(v[i] for v in coords),5) for i in range(3)]
assert size==[1.562,.982,.76025], size
print('Table dimensions:',size)
for obj in objects:
    assert obj.data.uv_layers.active
for m in bpy.data.materials:
    print(m.name,[(n.image.name,n.image.colorspace_settings.name) for n in m.node_tree.nodes if n.type=='TEX_IMAGE'])
    assert any(n.type=='BSDF_PRINCIPLED' for n in m.node_tree.nodes)
sc.render.engine='CYCLES'
sc.render.threads_mode='FIXED'
sc.render.threads=3
sc.cycles.device='CPU'
sc.cycles.use_denoising=True
try:sc.cycles.denoiser='OPENIMAGEDENOISE'
except TypeError:
    sc.cycles.use_denoising=False
    print('This Blender build lacks OpenImageDenoise. Post filtering with the edge-preserving filter instead.')
sc.cycles.max_bounces=5
sc.cycles.glossy_bounces=3
sc.cycles.diffuse_bounces=2
sc.cycles.samples=int(os.environ.get('SAMPLES',54))
sc.cycles.use_adaptive_sampling=True
sc.cycles.adaptive_threshold=.043
sc.world=bpy.data.worlds.new('Studio')
sc.world.use_nodes=True
sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.19,.26,.36,1)
sc.world.node_tree.nodes['Background'].inputs[1].default_value=.46
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.view_settings.exposure=.18

def face(obj,target):
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
def panel(name,position,watts,width,height,rgb,at=(0,0,.5),spread=150):
    lamp=bpy.data.lights.new(name,type='AREA')
    lamp.energy=watts;lamp.shape='RECTANGLE';lamp.size=width;lamp.size_y=height
    lamp.color=rgb;lamp.spread=math.radians(spread)
    obj=bpy.data.objects.new(name,lamp)
    sc.collection.objects.link(obj);obj.location=position;face(obj,at)
panel('High window',(-1.18,-.85,3.1),46,1.3,1.5,(1,.84,.66),at=(0,0,.73),spread=46)
panel('Long rim',(1.4,1.25,2.1),32,.44,1.5,(1,.76,.48))
panel('Cool fill',(1.55,-2.01,1.53),39,1.8,1.45,(.57,.76,1))
panel('Edge',(-1.9,.5,1.65),11,.26,1.43,(.66,.9,1))
cam=bpy.data.cameras.new('Product lens')
obj=bpy.data.objects.new('Hero camera',cam)
sc.collection.objects.link(obj)
sc.camera=obj;obj.location=(1.74,-2.63,2.15)
face(obj,(0,0,.45));cam.lens=58
sc.render.resolution_x=1296;sc.render.resolution_y=972
sc.render.resolution_percentage=int(os.environ.get('SCALE',100))
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGB'
sc.render.filepath=str(base/'Parlour.png')
bpy.ops.render.render(write_still=True)
if not sc.cycles.use_denoising:
    # Distribution Blender builds may omit OIDN. In that case use a spatial and
    # range-weighted CPU denoiser, operating on the tonemapped beauty pass only.
    import numpy as np
    pic=bpy.data.images.load(sc.render.filepath)
    width,height=pic.size
    pixels=np.empty(width*height*4,dtype=np.float32)
    pic.pixels.foreach_get(pixels)
    pixels=pixels.reshape(height,width,4)
    rgb=np.sqrt(pixels[:,:,:3])
    def blur(x):
        return (np.roll(x,1,0)+np.roll(x,-1,0)+np.roll(x,1,1)+np.roll(x,-1,1)+4*x)*.125
    guide=blur(blur(rgb))
    accum=rgb.copy()
    denom=np.ones((height,width,1),dtype=np.float32)
    for y in range(-2,3):
        for x in range(-2,3):
            if x==y==0:continue
            other=np.roll(guide,(y,x),axis=(0,1))
            d=np.sum((guide-other)**2,axis=2,keepdims=True)
            weight=np.exp(-d/.0075-(x*x+y*y)*.17)
            accum+=np.roll(rgb,(y,x),axis=(0,1))*weight
            denom+=weight
    pixels[:,:,:3]=(.15*rgb+.85*accum/denom)**2
    pic.pixels.foreach_set(pixels.ravel())
    pic.filepath_raw=sc.render.filepath
    pic.file_format='PNG'
    pic.save()
    print('Finished CPU bilateral denoising.')
