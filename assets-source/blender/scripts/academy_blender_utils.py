"""Shared Blender 5.3 helpers for MAP Academy 3D character, set and master-scene builds."""
import json
from pathlib import Path
import bpy
from mathutils import Vector, Quaternion, Matrix

SCRIPTS_DIR = Path(__file__).resolve().parent
BLENDER_ROOT = SCRIPTS_DIR.parent
REPO_ROOT = BLENDER_ROOT.parents[1]
WORK_DIR = REPO_ROOT / "test-results" / "academy-build"
FPS = 32

for folder in ("characters", "environments", "animations", "materials", "master-scenes"):
    (BLENDER_ROOT / folder).mkdir(parents=True, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    scene = bpy.context.scene
    scene.render.fps = FPS
    scene.frame_start, scene.frame_end = 0, FPS
    return scene


def load_staging_glb(name: str):
    scene = reset_scene()
    bpy.ops.import_scene.gltf(filepath=str(WORK_DIR / f"{name}.glb"))
    bpy.context.view_layer.update()
    return scene


def export_staging_glb(name: str, rig: bool = False):
    bpy.ops.export_scene.gltf(
        filepath=str(WORK_DIR / f"{name}-blender.glb"),
        export_format="GLB",
        export_animations=rig,
        export_animation_mode="ACTIONS",
        export_anim_single_armature=True,
        export_force_sampling=True,
        export_optimize_animation_size=False,
        export_skins=rig,
        export_frame_range=True,
        export_apply=not rig,
        export_texcoords=False,
        export_cameras=False,
        export_lights=False,
        export_yup=True,
        export_materials="EXPORT",
    )


def add_studio_light(name: str, location, target, energy: float, size: float, color):
    light_data = bpy.data.lights.new(name, type="AREA")
    light_data.energy = energy
    light_data.shape = "DISK"
    light_data.size = size
    light_data.color = color
    light_obj = bpy.data.objects.new(name, light_data)
    bpy.context.scene.collection.objects.link(light_obj)
    light_obj.location = location
    light_obj.rotation_euler = (Vector(target) - light_obj.location).to_track_quat("-Z", "Y").to_euler()
    return light_obj


def add_studio_camera(name: str, location, target, lens: float = 38.0):
    cam_data = bpy.data.cameras.new(name)
    cam_data.lens = lens
    cam_obj = bpy.data.objects.new(name, cam_data)
    bpy.context.scene.collection.objects.link(cam_obj)
    bpy.context.scene.camera = cam_obj
    cam_obj.location = location
    cam_obj.rotation_euler = (Vector(target) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    return cam_obj


def load_clips_json():
    return json.loads((WORK_DIR / "clips.json").read_text(encoding="utf-8"))


def apply_animation_actions(rig_obj):
    clips = load_clips_json()
    animation = rig_obj.animation_data or rig_obj.animation_data_create()
    for clip in clips:
        action = bpy.data.actions.new(clip["name"])
        action.use_fake_user = True
        animation.action = action
        for bone in rig_obj.pose.bones:
            bone.matrix_basis = Matrix.Identity(4)
        for track in clip["tracks"]:
            joint, channel = track["name"].split(".")
            bone = rig_obj.pose.bones[joint]
            values = track["values"]
            for i, time_sec in enumerate(track["times"]):
                frame = round(time_sec * FPS)
                if channel == "position":
                    x, y, z = values[3 * i : 3 * i + 3]
                    bone.location = Vector((x, -z, y)) - bone.bone.head_local
                    bone.keyframe_insert(data_path="location", frame=frame, group=joint)
                else:
                    x, y, z, w = values[4 * i : 4 * i + 4]
                    bone.rotation_quaternion = Quaternion((w, x, -z, y))
                    bone.keyframe_insert(data_path="rotation_quaternion", frame=frame, group=joint)
        for layer in action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for curve in bag.fcurves:
                        for point in curve.keyframe_points:
                            point.interpolation = "LINEAR"
    if "idle" in bpy.data.actions:
        animation.action = bpy.data.actions["idle"]
    bpy.context.scene.frame_set(0)
    return list(bpy.data.actions)


def build_character(name: str):
    scene = load_staging_glb(name)
    empties = [o for o in scene.objects if o.type == "EMPTY" and o.name != "Scene"]
    meshes = [o for o in scene.objects if o.type == "MESH"]
    rig_data = bpy.data.armatures.new("Academy")
    rig = bpy.data.objects.new(name.title(), rig_data)
    scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.show_in_front = True
    bpy.ops.object.mode_set(mode="EDIT")
    # Parallel bind axes preserve the original joint-local animation basis.
    for anchor in empties:
        bone = rig_data.edit_bones.new(anchor.name)
        bone.head = anchor.matrix_world.translation
        bone.tail = bone.head + Vector((0, 0.035, 0))
    for anchor in empties:
        if anchor.parent in empties:
            rig_data.edit_bones[anchor.name].parent = rig_data.edit_bones[anchor.parent.name]
    bpy.ops.object.mode_set(mode="OBJECT")
    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        joint = obj.parent.name
        transform = obj.matrix_world.copy()
        obj.parent = None
        obj.matrix_world = Matrix.Identity(4)
        obj.data.transform(transform)
        obj.vertex_groups.new(name=joint).add(list(range(len(obj.data.vertices))), 1.0, "REPLACE")
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.join()
    body = bpy.context.active_object
    body.name = f"{name}_costume"
    body.parent = rig
    body.modifiers.new("Skin", "ARMATURE").object = rig
    for obj in empties:
        bpy.data.objects.remove(obj, do_unlink=True)
    apply_animation_actions(rig)
    bpy.ops.wm.save_as_mainfile(filepath=str(BLENDER_ROOT / "characters" / f"{name}.blend"), compress=True)
    export_staging_glb(name, rig=True)
    return scene, rig


def build_environment(name: str, save_master: bool = True):
    scene = load_staging_glb(name)
    # Apply subtle beveled edge highlights on furniture & architectural accents while preserving Door pivots.
    for obj in list(scene.objects):
        if obj.type != "MESH":
            continue
        mat = obj.active_material
        if mat and mat.name in ("#77432d", "#0e2d50", "#89482b", "#e8d9c3", "#dba652", "#f9e8ca"):
            bevel = obj.modifiers.new("Edge finish", "BEVEL")
            bevel.segments = 2
            bevel.width = 0.003
            bevel.limit_method = "ANGLE"
            bevel.angle_limit = 0.8
            bevel.harden_normals = True
    export_staging_glb(name, rig=False)
    focus = (0, 0, 1.1)
    add_studio_light("Key", (-2, -2, 3.4), focus, 160, 2.5, (1, 0.82, 0.65))
    add_studio_light("Skylight", (1.4, -1.6, 2.8), focus, 85, 3, (0.68, 0.78, 1))
    add_studio_light("Edge", (0, 1.2, 1.9), focus, 110, 1.4, (1, 0.72, 0.43))
    add_studio_camera("Camera", (-1.1, -5.2 if name == "reception" else -2.6, 1.5), focus, lens=38.0)
    env_path = BLENDER_ROOT / "environments" / f"{name}.blend"
    bpy.ops.wm.save_as_mainfile(filepath=str(env_path), compress=True)
    if save_master:
        master_path = BLENDER_ROOT / "master-scenes" / f"{name}_master.blend"
        bpy.ops.wm.save_as_mainfile(filepath=str(master_path), compress=True)
    return scene


def save_shared_libraries():
    # Save standalone animation actions library and reusable academy material palette.
    scene = reset_scene()
    palette = {
        "Academy_Navy": (0.051, 0.176, 0.314, 1.0),
        "Academy_Gold": (0.859, 0.651, 0.322, 1.0),
        "Academy_Cream": (0.976, 0.910, 0.792, 1.0),
        "Chennai_Walnut": (0.467, 0.263, 0.176, 1.0),
        "Silk_Teal": (0.078, 0.376, 0.388, 1.0),
    }
    for mat_name, rgba in palette.items():
        mat = bpy.data.materials.new(mat_name)
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
        if bsdf:
            bsdf.inputs["Base Color"].default_value = rgba
            bsdf.inputs["Metallic"].default_value = 0.58 if "Gold" in mat_name else 0.02
            bsdf.inputs["Roughness"].default_value = 0.28 if "Gold" in mat_name else 0.72
        mat.use_fake_user = True
    bpy.ops.wm.save_as_mainfile(filepath=str(BLENDER_ROOT / "materials" / "academy_materials.blend"), compress=True)

    # Save reusable armature + animation clips library
    scene = reset_scene()
    rig_data = bpy.data.armatures.new("AcademyRigLibrary")
    rig = bpy.data.objects.new("AcademyRig", rig_data)
    scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode="EDIT")
    joints = [
        ("Pelvis", None, (0, 0, 0.92)),
        ("Spine", "Pelvis", (0, 0, 0.92)),
        ("Head", "Spine", (0, 0, 1.475)),
        ("ArmL", "Spine", (0.158, 0, 1.322)),
        ("ElbowL", "ArmL", (0.158, 0, 1.042)),
        ("ArmR", "Spine", (-0.158, 0, 1.322)),
        ("ElbowR", "ArmR", (-0.158, 0, 1.042)),
        ("ThighL", "Pelvis", (0.082, 0, 0.92)),
        ("KneeL", "ThighL", (0.082, 0, 0.50)),
        ("ThighR", "Pelvis", (-0.082, 0, 0.92)),
        ("KneeR", "ThighR", (-0.082, 0, 0.50)),
    ]
    for jname, parent_name, pos in joints:
        bone = rig_data.edit_bones.new(jname)
        bone.head = Vector(pos)
        bone.tail = bone.head + Vector((0, 0.035, 0))
        if parent_name:
            bone.parent = rig_data.edit_bones[parent_name]
    bpy.ops.object.mode_set(mode="OBJECT")
    apply_animation_actions(rig)
    bpy.ops.wm.save_as_mainfile(filepath=str(BLENDER_ROOT / "animations" / "academy_actions.blend"), compress=True)
