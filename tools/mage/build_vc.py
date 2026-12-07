import bpy,numpy as np,sys,os
U='/mnt/user-data/uploads/'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=U+"983e94c8-Meshy_AI_Moonlit_Little_Mage_20261207_generate__1_.fbx")
arm=bpy.data.objects['Armature'];arm.data.pose_position='REST'
for a in list(bpy.data.actions): bpy.data.actions.remove(a)
arm.animation_data_clear()
hi=bpy.data.objects['mesh_node'];hi.name='mage_hi'
col=np.load('/home/claude/mage/vcol_c.npy')
# boost saturation a bit
g=col.mean(1,keepdims=True);col=np.clip(g+(col-g)*1.15,0,1)
col=np.where(col<=0.04045,col/12.92,((col+0.055)/1.055)**2.4)
ca=hi.data.color_attributes.new('Col','FLOAT_COLOR','POINT')
ca.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype(np.float32).ravel())
# low poly copy
lo=hi.copy();lo.data=hi.data.copy();lo.name='Mage';bpy.context.scene.collection.objects.link(lo)
for md in list(lo.modifiers):
    if md.type=='ARMATURE': lo.modifiers.remove(md)
dm=lo.modifiers.new('dec','DECIMATE');dm.ratio=float(sys.argv[-1]) if len(sys.argv)>1 else 0.2
bpy.context.view_layer.objects.active=lo
bpy.ops.object.select_all(action='DESELECT');lo.select_set(True)
bpy.ops.object.modifier_apply(modifier='dec')
bpy.ops.object.shade_smooth()
if 'sharp_edge' in lo.data.attributes: lo.data.attributes.remove(lo.data.attributes['sharp_edge'])
try: bpy.ops.mesh.customdata_custom_splitnormals_clear()
except Exception as e: print('csn',e)
am=lo.modifiers.new('Armature','ARMATURE');am.object=arm
print('low tris',sum(len(p.vertices)-2 for p in lo.data.polygons),'verts',len(lo.data.vertices))
ml=bpy.data.materials.new('MageMat');nt=ml.node_tree
bsdf=nt.nodes['Principled BSDF'];vc=nt.nodes.new('ShaderNodeVertexColor');vc.layer_name='Col'
nt.links.new(vc.outputs[0],bsdf.inputs['Base Color']);bsdf.inputs['Roughness'].default_value=0.75
lo.data.materials.clear();lo.data.materials.append(ml)
bpy.data.objects.remove(hi)
# animations
clips={'Idle':'369b5d52-Idle.fbx','Attack':'e2a72c6a-Standing_1H_Magic_Attack_03.fbx','Special':'9698f2b0-Two_Hand_Spell_Casting.fbx','Hit':'dc5cf894-Hit_Reaction.fbx','Death':'9df6a33c-Dying.fbx','Victory':'5c943d80-Victory.fbx'}
arm.animation_data_create()
for name,f in clips.items():
    before=set(bpy.data.objects)
    bpy.ops.import_scene.fbx(filepath=U+f)
    new=set(bpy.data.objects)-before
    act=None
    for o in new:
        if o.animation_data and o.animation_data.action: act=o.animation_data.action
    act.name=name;act.use_fake_user=True
    for o in new: bpy.data.objects.remove(o)
    tr=arm.animation_data.nla_tracks.new();tr.name=name
    st=tr.strips.new(name,int(act.frame_range[0]),act)
    try:
        if act.slots: st.action_slot=act.slots[0]
    except Exception as e: print('slot',e)
    tr.mute=False
    print(name,act.frame_range[:])
arm.data.pose_position='POSE'
for o in list(bpy.data.objects):
    if o not in (arm,lo) and o.parent!=arm: print('extra',o.name,o.type)
print('ATTR',[(a.name,a.domain,a.data_type) for a in lo.data.attributes],'uv',len(lo.data.uv_layers))
bpy.ops.object.select_all(action='DESELECT');arm.select_set(True);lo.select_set(True)
bpy.ops.export_scene.gltf(filepath='/home/claude/mage/mage.glb',export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='NLA_TRACKS',export_skins=True,export_apply=False,export_optimize_animation_size=True)
print('size',os.path.getsize('/home/claude/mage/mage.glb'))
