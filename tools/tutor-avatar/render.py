"""Renders the tutor avatar (idle + blink) as transparent WebP.

blender --background --factory-startup --python tools/tutor-avatar/render.py -- src/assets [size]
"""

import math
import os
import sys

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
out_dir = os.path.abspath(args[0])
size = int(args[1]) if len(args) > 1 else 640

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def srgb(hex_color):
    """Hex to the linear RGBA Blender expects."""
    channels = [int(hex_color[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels] + [1]


def material(name, hex_color, roughness, emission=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = srgb(hex_color)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Emission Color"].default_value = srgb(hex_color)
    bsdf.inputs["Emission Strength"].default_value = emission
    return mat


BLUE = material("Kasp blue", "0a6fe8", 0.42)
EYE = material("Eye", "ffffff", 0.35, emission=0.35)


def finish(obj, mat):
    obj.data.materials.append(mat)
    for polygon in obj.data.polygons:
        polygon.use_smooth = True
    return obj


RADIUS = 0.92
# The head shares the pocket's outline but is flatter toward the camera, so the rim stands out
# in front and still meets the silhouette without sharp tips.
HEAD_DEPTH = 0.86


def sphere(depth):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=192, ring_count=96, radius=1)
    obj = bpy.context.object
    obj.scale = (RADIUS, depth, RADIUS)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(obj, BLUE)


def pill(x, z, width, height):
    """A capsule lying on the head's surface, facing the camera (-Y)."""
    y = -HEAD_DEPTH * math.sqrt(1 - (x**2 + z**2) / RADIUS**2)
    thickness = min(width, height)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=33, radius=thickness / 2)
    obj = bpy.context.object
    for vertex in obj.data.vertices:  # pull the sphere's halves apart, then flatten it
        for axis, length in ((0, width), (2, height)):
            if abs(vertex.co[axis]) > 1e-5:
                vertex.co[axis] += math.copysign((length - thickness) / 2, vertex.co[axis])
        vertex.co.y *= 0.35
    obj.location = (x, y, z)
    normal = Vector((x / RADIUS**2, y / HEAD_DEPTH**2, z / RADIUS**2))
    obj.rotation_euler = normal.to_track_quat("-Y", "Z").to_euler()
    return finish(obj, EYE)


# The Kasp mark's idea in 3D: a face held inside a pocket with a U-shaped rim.
sphere(HEAD_DEPTH)
pocket = sphere(RADIUS)
bpy.ops.mesh.primitive_cylinder_add(
    vertices=256, radius=0.86, depth=4, location=(0, 0, 0.42), rotation=(math.pi / 2, 0, 0)
)
cutter = bpy.context.object
cutter.hide_render = True
cut = pocket.modifiers.new("Rim", "BOOLEAN")
cut.operation, cut.object, cut.solver = "DIFFERENCE", cutter, "EXACT"
rim = pocket.modifiers.new("Soft rim", "BEVEL")
rim.width, rim.segments, rim.limit_method = 0.02, 6, "ANGLE"

EYES = {
    "idle": [pill(x, 0.16, 0.15, 0.36) for x in (-0.21, 0.21)],
    "blink": [pill(x, 0.13, 0.2, 0.055) for x in (-0.21, 0.21)],
}


def area_light(location, energy, light_size, hex_color="ffffff"):
    light = bpy.data.lights.new("Light", "AREA")
    light.energy, light.size = energy, light_size
    light.color = srgb(hex_color)[:3]
    obj = bpy.data.objects.new("Light", light)
    obj.location = location
    obj.rotation_euler = (-Vector(location)).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(obj)


area_light((-2.4, -3.4, 3.2), 210, 3.2)
area_light((3.2, -2.6, 0.4), 45, 3.5, "dbe9ff")
area_light((0.8, 2.2, 2.6), 45, 3.0, "dbe9ff")

world = bpy.data.worlds.new("World")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = srgb("dbe9ff")
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.55
scene.world = world

camera = bpy.data.objects.new("Camera", bpy.data.cameras.new("Camera"))
camera.data.type = "ORTHO"
camera.data.ortho_scale = RADIUS * 2.01  # the ball fills the frame
camera.location = (0, -6, 0)
camera.rotation_euler = (math.radians(90), 0, 0)
scene.collection.objects.link(camera)
scene.camera = camera

scene.render.engine = "CYCLES"
scene.cycles.samples = 128
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = size
scene.view_settings.view_transform = "Standard"  # keeps the brand blue true
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.quality = 82

for frame in EYES:
    for name, eyes in EYES.items():
        for eye in eyes:
            eye.hide_render = name != frame
    scene.render.filepath = os.path.join(out_dir, f"tutor-{frame}.webp")
    bpy.ops.render.render(write_still=True)
