import bpy,numpy as np
def setup_scene(res=(500,600)):
    sc=bpy.context.scene
    sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.device='CPU';sc.cycles.use_denoising=False
    sc.view_settings.view_transform='Standard'
    w_=bpy.data.worlds.new('w');sc.world=w_;w_.use_nodes=True;w_.node_tree.nodes['Background'].inputs[1].default_value=1.0
    L=bpy.data.lights.new('s','SUN');L.energy=2.5;lo=bpy.data.objects.new('s',L);sc.collection.objects.link(lo);lo.rotation_euler=(0.9,0.2,0.5)
    sc.render.resolution_x,sc.render.resolution_y=res
    return sc
def cam_shot(sc,target,dist,angle_deg,height,ortho,path):
    import math
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=ortho
    o=bpy.data.objects.new('cam',cam);sc.collection.objects.link(o);sc.camera=o
    a=math.radians(angle_deg)
    o.location=(target[0]+dist*math.sin(a),target[1]-dist*math.cos(a),target[2]+height)
    d=(np.array(target)-np.array(o.location));
    from mathutils import Vector
    o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler()
    sc.render.filepath=path;bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(o)
def vc_material(obj,attr='Col'):
    mat=bpy.data.materials.new('M');mat.use_nodes=True;nt=mat.node_tree
    bsdf=nt.nodes['Principled BSDF'];a=nt.nodes.new('ShaderNodeVertexColor');a.layer_name=attr
    nt.links.new(a.outputs[0],bsdf.inputs['Base Color']);bsdf.inputs['Roughness'].default_value=0.8
    obj.data.materials.clear();obj.data.materials.append(mat)
