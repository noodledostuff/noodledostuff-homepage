"""Import the uncompressed portrait into a separate, self-contained Blender scene."""
from pathlib import Path
import bpy
from math import radians
from mathutils import Euler, Vector

project = Path(__file__).resolve().parents[1]
source = project / "output/playwright/portrait-master.glb"
destination = project / "_3dAssets/Portrait Character/Portrait Character - rebuilt.blend"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps = 30
bpy.ops.import_scene.gltf(filepath=str(source), bone_heuristic='TEMPERANCE',
                          guess_original_bind_pose=False)
armature = next(obj for obj in bpy.context.scene.objects if obj.type == 'ARMATURE')
meshes = [obj for obj in bpy.context.scene.objects if obj.type == 'MESH']

scene = bpy.context.scene
scene.frame_start = 0
scene.frame_end = int(armature.animation_data.action.frame_range[1])
scene.frame_set(0)
assert len(armature.pose.bones) == 56
assert len(next(obj.data.shape_keys for obj in meshes if obj.data.shape_keys).key_blocks) == 52
armature.name = 'Timothy | Performance rig'
armature.data.name = 'Timothy | Skeleton'
armature.data.display_type = 'OCTAHEDRAL'
armature.show_in_front = True
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active = armature
armature.select_set(True)
controls = armature.data.collections.new('IK targets')
groups = {key:armature.data.collections.new(key) for key in ['Body','Fingers','Eye aim','Forearm twist']}
for bone in armature.data.bones:
    name = bone.name
    group = ('Eye aim' if name.endswith('Eye') else
             'Forearm twist' if name.endswith('Roll') else
             'Fingers' if 'Hand' in name and name[-1].isdigit() else 'Body')
    groups[group].assign(bone)
    bone.color.palette = 'THEME04' if 'Left' in name else 'THEME03' if 'Right' in name else 'THEME13'

# Blender's glTF importer chooses the first child for the displayed bone
# length. Restore the elbow-to-wrist span without changing either bind axis.
targets = {}
for side in ('Left','Right'):
    for joint,tip in (('ForeArm','Hand'),('Leg','Foot')):
        name = 'mixamorig:'+side+joint
        end = 'mixamorig:'+side+tip
        # The captured shin axes are offset slightly from the ankle centres.
        # Bind the pin to the solver endpoint so enabling IK never moves the foot.
        point = armature.pose.bones[name].tail if tip == 'Foot' else armature.pose.bones[end].head
        targets[name] = ('IK.'+side+'.'+tip,point.copy())
bpy.ops.object.mode_set(mode='EDIT')
bones = armature.data.edit_bones
for side in ('Left','Right'):
    bones[side+'Eye'].length = .021
    bones[side+'ForearmRoll'].length = .047
    lower = bones['mixamorig:'+side+'ForeArm']
    lower.length = (bones['mixamorig:'+side+'Hand'].head-lower.head).length
for name,(label,point) in targets.items():
    target = bones.new(label)
    target.use_deform = False
    target.head = point
    target.tail = point+Vector((0,-.085,0))
    controls.assign(target)
bpy.ops.object.mode_set(mode='OBJECT')
for name,(label,point) in targets.items():
    armature.data.bones[label].color.palette = 'THEME09'
    ik = armature.pose.bones[name].constraints.new('IK')
    ik.name = 'Pin to '+label
    ik.target = armature
    ik.subtarget = label
    ik.use_stretch = False
    ik.chain_count = 2
    ik.influence = 0
for obj in scene.objects:
    if obj.type == 'EMPTY':
        obj.empty_display_size = .015
        obj.hide_render = True
for act in bpy.data.actions:
    act.use_fake_user = True
for area in bpy.context.screen.areas:
    if area.type == 'VIEW_3D':
        view = area.spaces.active
        view.overlay.show_overlays = False
        view.shading.type = 'MATERIAL'
        view.region_3d.view_distance = 2.93
        view.region_3d.view_location = (0,-.014,.875)
        view.region_3d.view_rotation = Euler((radians(88),0,radians(-6))).to_quaternion()
        view.region_3d.view_perspective = 'ORTHO'
notes = bpy.data.texts.new('READ ME - portrait rig')
notes.write("""The Stage actions include the web player's pose corrections when built with --bake.
The Portrait and Discipline actions contain the retargeted motion before those adjustments.
Equipment is loaded separately on the site. The Grip and Kit empties are attachment points.
Enable viewport overlays to see the skeleton. IK targets start at frame zero with influence
set to zero to preserve playback. Move an IK target and increase the matching Pin constraint
on the forearm or shin to pose a limb. Blue bones are left and green bones are right.
This scene is a separate editable copy. The web build reads portrait-operator.glb.
""")
bpy.ops.file.pack_all()
assert all(img.packed_file for img in bpy.data.images if img.type=='IMAGE')
destination.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(destination),compress=True)
print('Saved',destination, 'with',len(bpy.data.actions),'actions')
