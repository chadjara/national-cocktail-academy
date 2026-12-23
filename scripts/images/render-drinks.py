"""
Renders the drink illustrations in Blender, straight from each recipe.

    python scripts/images/render-drinks.py <drinks.json> <out-dir> [--only=a,b] [--width=1440] [--samples=160]

`drinks.json` comes from scripts/images/export-drinks.mjs, which works out the
glass, color, ice, foam and garnish from the Library's own specs. Every drink
is set on the same bar under the same lights, so they read as one shoot.

Needs Blender's Python module (`pip install bpy`), a build-time tool only:
nothing from Blender ships in the app. One unit is one centimeter.
"""

import json
import math
import os
import random
import sys

import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

TAU = math.tau

# ---------------------------------------------------------------- geometry


def mesh_object(name, verts, faces, material=None, smooth=True, uvs=None):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(map(float, v)) for v in verts], [], faces)
    mesh.update()
    if uvs is not None:
        layer = mesh.uv_layers.new(name="uv")
        for loop in mesh.loops:
            layer.data[loop.index].uv = uvs[loop.vertex_index]
    if smooth:
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    if material:
        mesh.materials.append(material)
    return obj


def smooth_profile(points, steps=8):
    """Catmull-Rom through (r, z) points. A repeated point keeps a hard corner."""
    pts = [np.array(p, float) for p in points]
    out = []
    for i in range(len(pts) - 1):
        p1, p2 = pts[i], pts[i + 1]
        if np.allclose(p1, p2):
            continue
        p0 = pts[i - 1] if i > 0 else p1
        p3 = pts[i + 2] if i + 2 < len(pts) else p2
        for s in range(steps):
            t = s / steps
            q = 0.5 * (
                2 * p1
                + (p2 - p0) * t
                + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t
                + (3 * p1 - p0 - 3 * p2 + p3) * t**3
            )
            out.append((max(0.0, q[0]), q[1]))
    out.append(tuple(pts[-1]))
    return out


def lathe(name, profile, material, segments=128):
    """Turns an (r, z) profile around the z axis, closing it at the axis."""
    verts, rings, faces = [], [], []
    for r, z in profile:
        if r < 1e-4:
            rings.append([len(verts)])
            verts.append((0, 0, z))
        else:
            start = len(verts)
            for k in range(segments):
                a = TAU * k / segments
                verts.append((r * math.cos(a), r * math.sin(a), z))
            rings.append(list(range(start, start + segments)))
    for a, b in zip(rings, rings[1:]):
        if len(a) == 1 and len(b) == 1:
            continue
        for k in range(segments):
            n = (k + 1) % segments
            if len(a) == 1:
                faces.append((a[0], b[n], b[k]))
            elif len(b) == 1:
                faces.append((a[k], a[n], b[0]))
            else:
                faces.append((a[k], a[n], b[n], b[k]))
    obj = mesh_object(name, verts, faces, material)
    fix_normals(obj)
    return obj


def fix_normals(obj):
    import bmesh

    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    # A deep bowl can fool the recalculation, and inside-out glass renders as chrome.
    if bm.calc_volume(signed=True) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(obj.data)
    bm.free()


def tube(name, path, radius, material, sides=20):
    """A round tube along a list of points, with closed ends."""
    pts = [Vector(p) for p in path]
    verts, faces = [], []
    up = Vector((0, 1, 0))
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        side = d.cross(up)
        side = side.normalized() if side.length > 1e-3 else Vector((1, 0, 0))
        other = side.cross(d).normalized()
        r = radius(i / (len(pts) - 1)) if callable(radius) else radius
        for k in range(sides):
            a = TAU * k / sides
            verts.append(p + side * math.cos(a) * r + other * math.sin(a) * r)
    for i in range(len(pts) - 1):
        for k in range(sides):
            n = (k + 1) % sides
            faces.append((i * sides + k, i * sides + n, (i + 1) * sides + n, (i + 1) * sides + k))
    faces.append(tuple(range(sides)))
    faces.append(tuple(range(len(verts) - sides, len(verts))))
    obj = mesh_object(name, verts, faces, material)
    fix_normals(obj)
    return obj


# ---------------------------------------------------------------- materials


def srgb(hex_color):
    n = int(hex_color.lstrip("#"), 16)
    c = np.array([(n >> 16) & 255, (n >> 8) & 255, n & 255]) / 255
    lin = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return (float(lin[0]), float(lin[1]), float(lin[2]), 1.0)


class Nodes:
    """Small helper so a material reads as a list of what it's made of."""

    def __init__(self, name):
        self.mat = bpy.data.materials.new(name)
        self.mat.use_nodes = True
        self.tree = self.mat.node_tree
        self.tree.nodes.clear()
        self.out = self.tree.nodes.new("ShaderNodeOutputMaterial")

    def add(self, kind, **inputs):
        node = self.tree.nodes.new(kind)
        for key, value in inputs.items():
            self.set(node, key.replace("_", " "), value)
        return node

    def set(self, node, key, value):
        socket = node.inputs[key]
        if isinstance(value, bpy.types.NodeSocket):
            self.tree.links.new(value, socket)
        else:
            socket.default_value = value

    def link(self, a, b):
        self.tree.links.new(a, b)

    def surface(self, socket):
        self.link(socket, self.out.inputs["Surface"])

    def volume(self, socket):
        self.link(socket, self.out.inputs["Volume"])


def principled(name, color, **extra):
    n = Nodes(name)
    bsdf = n.add("ShaderNodeBsdfPrincipled")
    n.set(bsdf, "Base Color", color)
    for key, value in extra.items():
        n.set(bsdf, key.replace("_", " "), value)
    n.surface(bsdf.outputs[0])
    return n, bsdf


def light_through(n, shader, tint):
    """Lets light pass for shadows, so glass doesn't throw a black shadow."""
    path = n.add("ShaderNodeLightPath")
    clear = n.add("ShaderNodeBsdfTransparent")
    clear.inputs["Color"].default_value = tint
    mix = n.add("ShaderNodeMixShader")
    n.link(path.outputs["Is Shadow Ray"], mix.inputs[0])
    n.link(shader, mix.inputs[1])
    n.link(clear.outputs[0], mix.inputs[2])
    return mix.outputs[0]


def glass_material():
    n = Nodes("glass")
    g = n.add("ShaderNodeBsdfGlass", IOR=1.5, Roughness=0.0)
    g.inputs["Color"].default_value = (0.985, 0.99, 0.985, 1)
    n.surface(light_through(n, g.outputs[0], (0.93, 0.93, 0.92, 1)))
    return n.mat


def ice_material(crushed=False):
    n = Nodes("ice")
    noise = n.add("ShaderNodeTexNoise", Scale=0.9 if not crushed else 2.5, Detail=6.0, Roughness=0.65)
    bump = n.add("ShaderNodeBump", Strength=0.22, Distance=0.12)
    n.link(noise.outputs[0], bump.inputs["Height"])
    clear = n.add("ShaderNodeBsdfGlass", IOR=1.24, Roughness=0.03)
    clear.inputs["Color"].default_value = (0.97, 0.985, 1, 1)
    n.link(bump.outputs[0], clear.inputs["Normal"])
    frost = n.add("ShaderNodeBsdfPrincipled", Roughness=0.35, IOR=1.31)
    frost.inputs["Base Color"].default_value = (0.86, 0.9, 0.93, 1)
    frost.inputs["Transmission Weight"].default_value = 0.72
    ramp = n.add("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.5 if not crushed else 0.3
    ramp.color_ramp.elements[1].position = 0.78
    top = 0.55 if not crushed else 0.8
    ramp.color_ramp.elements[1].color = (top, top, top, 1)
    n.link(noise.outputs[0], ramp.inputs[0])
    mix = n.add("ShaderNodeMixShader")
    n.link(ramp.outputs[0], mix.inputs[0])
    n.link(clear.outputs[0], mix.inputs[1])
    n.link(frost.outputs[0], mix.inputs[2])
    n.surface(light_through(n, mix.outputs[0], (0.92, 0.94, 0.96, 1)))
    return n.mat


def absorption(hex_color, strength, density):
    """The absorption color that makes light crossing the glass come out `hex_color`."""
    out = [1 - min(1.0, -math.log(max(0.004, c)) * strength / density) for c in srgb(hex_color)[:3]]
    return (*out, 1.0)


def liquid_material(color, strength, cloud, depth, layers=None):
    """
    `color` is what the drink looks like in the glass; `strength` how deep that
    color runs; `cloud` how opaque it is, from a stirred drink (0) to cream (1).
    `layers` is [(height 0-1, color), ...] for drinks served in layers.
    """
    n = Nodes("liquid")
    base = srgb(color)

    if layers:
        coord = n.add("ShaderNodeTexCoord")
        split = n.add("ShaderNodeSeparateXYZ")
        n.link(coord.outputs["Generated"], split.inputs[0])
        ramp = n.add("ShaderNodeValToRGB")
        elements = ramp.color_ramp.elements
        while len(elements) < len(layers):
            elements.new(0.5)
        for element, (at, hex_color) in zip(elements, layers):
            element.position = at
            element.color = srgb(hex_color)
        n.link(split.outputs["Z"], ramp.inputs[0])
        color_socket = ramp.outputs[0]
        soak = n.add("ShaderNodeValToRGB")
        stops = soak.color_ramp.elements
        while len(stops) < len(layers):
            stops.new(0.5)
        for stop, (at, hex_color) in zip(stops, layers):
            stop.position = at
            stop.color = absorption(hex_color, strength, 6.0)
        n.link(split.outputs["Z"], soak.inputs[0])
    else:
        rgb = n.add("ShaderNodeRGB")
        rgb.outputs[0].default_value = base
        color_socket = rgb.outputs[0]

    clear = n.add("ShaderNodeBsdfGlass", IOR=1.33, Roughness=0.0)
    clear.inputs["Color"].default_value = (1, 1, 1, 1)
    murk = n.add("ShaderNodeBsdfPrincipled", Roughness=0.12, IOR=1.33)
    n.link(color_socket, murk.inputs["Base Color"])
    murk.inputs["Subsurface Weight"].default_value = 1.0
    murk.inputs["Subsurface Radius"].default_value = (1.6, 1.1, 0.7)
    murk.inputs["Subsurface Scale"].default_value = 0.8
    glow = n.add("ShaderNodeBsdfTranslucent")
    n.link(color_socket, glow.inputs["Color"])
    body = n.add("ShaderNodeMixShader")
    body.inputs[0].default_value = 0.35
    n.link(murk.outputs[0], body.inputs[1])
    n.link(glow.outputs[0], body.inputs[2])
    mix = n.add("ShaderNodeMixShader")
    mix.inputs[0].default_value = cloud
    n.link(clear.outputs[0], mix.inputs[1])
    n.link(body.outputs[0], mix.inputs[2])
    tint = tuple(0.25 + 0.75 * c for c in base[:3]) + (1,)
    n.surface(light_through(n, mix.outputs[0], tint))

    absorb = n.add("ShaderNodeVolumeAbsorption")
    if layers:
        n.link(soak.outputs[0], absorb.inputs["Color"])
    else:
        absorb.inputs["Color"].default_value = absorption(color, strength, 6.0)
    absorb.inputs["Density"].default_value = 6.0 / depth
    n.volume(absorb.outputs[0])
    return n.mat


def foam_material(color):
    n, bsdf = principled("foam", srgb(color), Roughness=0.55)
    bsdf.inputs["Subsurface Weight"].default_value = 0.6
    bsdf.inputs["Subsurface Radius"].default_value = (0.5, 0.35, 0.25)
    bsdf.inputs["Subsurface Scale"].default_value = 0.4
    fine = n.add("ShaderNodeTexVoronoi", Scale=9.0)
    broad = n.add("ShaderNodeTexNoise", Scale=1.2, Detail=5.0)
    tint = n.add("ShaderNodeMix")
    tint.data_type = "RGBA"
    base = srgb(color)
    tint.inputs[6].default_value = tuple(c * 0.8 for c in base[:3]) + (1,)
    tint.inputs[7].default_value = tuple(min(1, c * 1.12) for c in base[:3]) + (1,)
    n.link(broad.outputs[0], tint.inputs[0])
    n.link(tint.outputs[2], bsdf.inputs["Base Color"])
    bump = n.add("ShaderNodeBump", Strength=0.16, Distance=0.04)
    n.link(fine.outputs[0], bump.inputs["Height"])
    n.link(bump.outputs[0], bsdf.inputs["Normal"])
    # Foam scatters light between its bubbles, so it never falls to grey.
    n.link(tint.outputs[2], bsdf.inputs["Emission Color"])
    bsdf.inputs["Emission Strength"].default_value = 0.14
    return n.mat


def metal_material(kind):
    colors = {"copper": (0.83, 0.36, 0.17, 1), "silver": (0.82, 0.82, 0.8, 1), "steel": (0.7, 0.7, 0.7, 1)}
    n, bsdf = principled(kind, colors[kind], Metallic=1.0, Roughness=0.16)
    # Condensation: fine beads and a slightly frosted skin.
    beads = n.add("ShaderNodeTexVoronoi", Scale=4.5)
    ramp = n.add("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (1, 1, 1, 1)
    ramp.color_ramp.elements[1].position = 0.3
    ramp.color_ramp.elements[1].color = (0, 0, 0, 1)
    n.link(beads.outputs[0], ramp.inputs[0])
    bump = n.add("ShaderNodeBump", Strength=0.0 if kind == "steel" else 0.6, Distance=0.06)
    n.link(ramp.outputs[0], bump.inputs["Height"])
    n.link(bump.outputs[0], bsdf.inputs["Normal"])
    return n.mat


def pixels_image(name, rgb):
    h, w, _ = rgb.shape
    image = bpy.data.images.new(name, w, h, alpha=False)
    flat = np.ones((h, w, 4), np.float32)
    flat[..., :3] = np.clip(rgb, 0, 1)
    image.pixels.foreach_set(flat.ravel())
    image.pack()
    return image


FRUIT = {
    "orange": {"peel": "#f07f0a", "flesh": "#f79a1e", "light": "#fcc766", "pith": "#fbeed2", "r": 3.5},
    "lemon": {"peel": "#efc31a", "flesh": "#f3da58", "light": "#fbf0a8", "pith": "#fbf6df", "r": 2.9},
    "lime": {"peel": "#4d8a1f", "flesh": "#7fb336", "light": "#c0dc84", "pith": "#e9f0c4", "r": 2.35},
    "grapefruit": {"peel": "#ef9a4a", "flesh": "#e8604c", "light": "#f6a08c", "pith": "#fbe9dc", "r": 4.4},
}


def citrus_face(fruit, size=768):
    """The cut face of a citrus fruit: segments, membranes, pulp and pith."""
    f = FRUIT[fruit]
    rng = np.random.default_rng(len(fruit))
    flesh, light, pith, peel = (np.array([int(f[k][i : i + 2], 16) / 255 for i in (1, 3, 5)]) for k in ("flesh", "light", "pith", "peel"))
    y, x = np.mgrid[-1:1:size * 1j, -1:1:size * 1j]
    r, a = np.hypot(x, y), np.arctan2(y, x)
    count = 10
    phase = (a / TAU * count) % 1
    edge = np.minimum(phase, 1 - phase) * TAU / count * r  # distance to a membrane
    # Pulp: long teardrops running outward.
    pulp = np.zeros_like(r)
    for k in range(3):
        cells = 90 + 40 * k
        jitter = rng.random(cells + 1)
        idx = ((a / TAU + 0.5) * cells).astype(int) % cells
        pulp += np.sin((r * (9 + 4 * k) + jitter[idx] * 7)) * 0.5 + 0.5
    pulp /= 3
    color = flesh + (light - flesh) * (pulp * 0.75)[..., None]
    membrane = np.clip(1 - edge / 0.022, 0, 1) * (r > 0.1)
    core = np.clip((0.13 - r) / 0.04, 0, 1)
    rind = np.clip((r - 0.855) / 0.02, 0, 1)
    white = np.clip(np.maximum.reduce([membrane * 0.85, core, rind]), 0, 1)[..., None]
    color = color * (1 - white) + pith * white
    outer = np.clip((r - 0.94) / 0.015, 0, 1)[..., None]
    color = color * (1 - outer) + peel * outer
    return pixels_image(f"{fruit}-face", color)


def citrus_materials(fruit):
    f = FRUIT[fruit]
    n, face = principled(f"{fruit}-flesh", (1, 1, 1, 1), Roughness=0.22, IOR=1.36)
    tex = n.add("ShaderNodeTexImage")
    tex.image = citrus_face(fruit)
    n.link(tex.outputs[0], face.inputs["Base Color"])
    face.inputs["Subsurface Weight"].default_value = 0.55
    face.inputs["Subsurface Radius"].default_value = (0.9, 0.5, 0.2)
    face.inputs["Subsurface Scale"].default_value = 0.4
    bump = n.add("ShaderNodeBump", Strength=0.35, Distance=0.05)
    n.link(tex.outputs[0], bump.inputs["Height"])
    n.link(bump.outputs[0], face.inputs["Normal"])

    p, peel = principled(f"{fruit}-peel", srgb(f["peel"]), Roughness=0.34, IOR=1.45)
    pores = p.add("ShaderNodeTexVoronoi", Scale=7.0)
    pore_bump = p.add("ShaderNodeBump", Strength=0.45, Distance=0.05)
    # Real-size pores: without this the pattern stretches to fit each piece.
    real_size = p.add("ShaderNodeTexCoord")
    p.link(real_size.outputs["Object"], pores.inputs["Vector"])
    p.link(pores.outputs[0], pore_bump.inputs["Height"])
    p.link(pore_bump.outputs[0], peel.inputs["Normal"])
    peel.inputs["Subsurface Weight"].default_value = 0.2
    peel.inputs["Subsurface Scale"].default_value = 0.15

    w, _ = principled(f"{fruit}-pith", srgb(f["pith"]), Roughness=0.7)
    return n.mat, p.mat, w.mat


def leaf_blade(herb, size=512):
    """The blade of a leaf: color, and a height map quilted between its veins."""
    dark, light, rib = [np.array(srgb(c)[:3]) for c in (("#2c7a22", "#6cb83f", "#b5dc84") if herb == "mint" else ("#2f7f25", "#67b03c", "#a9d67a"))]
    t, side = np.meshgrid(np.linspace(0, 1, size), np.abs(np.linspace(-1, 1, size)))
    phase = (t * 8 - side * 1.9) % 1
    vein = np.exp(-((np.minimum(phase, 1 - phase) / 0.05) ** 2)) * (1 - side * 0.6)
    middle = np.exp(-((side / 0.035) ** 2))
    quilt = np.abs(np.sin(phase * math.pi)) ** 0.7 * np.clip(side * 5, 0, 1)
    rng = np.random.default_rng(3)
    fine = np.kron(rng.random((64, 64)), np.ones((8, 8)))
    color = dark + (light - dark) * (quilt * 0.75 + fine * 0.2)[..., None]
    ribs = np.clip(vein * 0.45 + middle * 0.8, 0, 1)[..., None]
    color = color * (1 - ribs) + rib * ribs
    height = np.repeat((quilt - middle * 0.6)[..., None], 3, -1)

    def image(name, data):
        img = bpy.data.images.new(name, size, size, float_buffer=True)
        img.colorspace_settings.name = "Linear Rec.709"
        flat = np.ones((size, size, 4), np.float32)
        flat[..., :3] = data
        img.pixels.foreach_set(flat.ravel())
        img.pack()
        return img

    return image(f"{herb}-color", color), image(f"{herb}-height", height)


def leaf_material(herb):
    n, bsdf = principled(f"{herb}-leaf", (0, 0, 0, 1), Roughness=0.48)
    color, height = leaf_blade(herb)
    paint = n.add("ShaderNodeTexImage")
    paint.image = color
    n.link(paint.outputs[0], bsdf.inputs["Base Color"])
    relief = n.add("ShaderNodeTexImage")
    relief.image = height
    bump = n.add("ShaderNodeBump", Strength=0.9, Distance=0.12)
    n.link(relief.outputs[0], bump.inputs["Height"])
    n.link(bump.outputs[0], bsdf.inputs["Normal"])
    glow = n.add("ShaderNodeBsdfTranslucent")
    n.link(paint.outputs[0], glow.inputs["Color"])
    both = n.add("ShaderNodeMixShader")
    both.inputs[0].default_value = 0.4
    n.link(bsdf.outputs[0], both.inputs[1])
    n.link(glow.outputs[0], both.inputs[2])
    n.surface(both.outputs[0])
    return n.mat


# ---------------------------------------------------------------- glassware


def straight(r0, r1, h, wall, base):
    """A straight-sided tumbler: outside profile, then inside."""
    outer = [(0, 0.12), (r0 - 0.5, 0.0), (r0 - 0.18, 0.0), (r0, 0.25), (r0 + 0.02, 0.6), ((r0 + r1) / 2, h / 2), (r1, h - 0.1)]
    inner = [(r1 - wall, h - 0.1), ((r0 + r1) / 2 - wall, h / 2), (r0 - wall, base + 0.9), (r0 - wall - 0.35, base + 0.2), (r0 - wall - 1.1, base), (0, base - 0.04)]
    return outer, inner


def stemmed(bowl_out, bowl_in, foot=3.5, stem=0.3, foot_z=0.0):
    """A bowl on a stem and foot. Bowl profiles run from the stem up to the rim."""
    top = bowl_out[0][1]
    outer = [(0, 0.1), (foot - 0.3, 0.02), (foot, 0.12), (foot - 0.1, 0.24), (foot * 0.55, 0.42), (0.8, 0.95), (stem + 0.03, 1.9), (stem, top * 0.6), (stem + 0.06, top - 0.5)]
    return outer + bowl_out, list(reversed(bowl_in))


def vessels():
    v = {}
    v["rocks"] = (*straight(3.85, 4.25, 9.2, 0.26, 1.5), 7.7)
    v["highball"] = (*straight(3.0, 3.3, 14.6, 0.2, 1.3), 12.7)
    v["collins"] = (*straight(2.85, 3.0, 16.2, 0.19, 1.3), 14.2)
    v["cocktail"] = (
        *stemmed(
            [(0.62, 9.3), (1.5, 10.15), (3.3, 12.0), (5.25, 14.0)],
            [(0, 9.62), (0.5, 9.72), (1.42, 10.42), (3.2, 12.2), (5.12, 14.0)],
        ),
        13.5,
    )
    v["coupe"] = (
        *stemmed(
            [(0.7, 9.2), (2.3, 9.75), (3.9, 10.95), (4.65, 12.4), (4.8, 13.6)],
            [(0, 9.5), (1.0, 9.58), (2.3, 9.98), (3.78, 11.1), (4.5, 12.45), (4.67, 13.6)],
        ),
        13.0,
    )
    v["flute"] = (
        *stemmed(
            [(0.6, 8.2), (1.6, 9.5), (2.45, 12.5), (2.7, 16.0), (2.45, 21.0)],
            [(0, 8.7), (0.6, 8.95), (1.42, 9.9), (2.28, 12.6), (2.54, 16.0), (2.33, 21.0)],
            foot=3.1,
        ),
        19.3,
    )
    v["wine"] = (
        *stemmed(
            [(0.8, 7.8), (2.8, 8.9), (4.25, 11.4), (4.4, 13.8), (3.75, 17.6)],
            [(0, 8.1), (1.4, 8.35), (2.8, 9.2), (4.08, 11.5), (4.24, 13.8), (3.62, 17.6)],
            foot=3.6,
        ),
        14.6,
    )
    v["hurricane"] = (
        *stemmed(
            [(1.3, 3.2), (2.9, 4.2), (3.6, 6.6), (3.0, 9.8), (2.75, 12.0), (3.3, 15.5), (3.9, 19.0)],
            [(0, 3.7), (1.4, 3.9), (2.72, 4.7), (3.4, 6.8), (2.82, 9.8), (2.57, 12.0), (3.12, 15.5), (3.72, 19.0)],
            foot=3.4,
            stem=0.7,
        ),
        17.0,
    )
    v["irish-coffee"] = (
        *stemmed(
            [(1.4, 3.0), (3.1, 3.9), (3.5, 6.0), (3.4, 9.0), (3.75, 13.0)],
            [(0, 3.5), (1.5, 3.65), (2.9, 4.3), (3.27, 6.1), (3.18, 9.0), (3.53, 13.0)],
            foot=3.4,
            stem=0.75,
        ),
        11.7,
    )
    v["copper-mug"] = (*straight(4.0, 4.2, 9.6, 0.14, 0.35), 8.3)
    v["julep-cup"] = (*straight(3.1, 4.0, 10.2, 0.14, 0.35), 9.2)
    return v


def close_rim(outer, inner):
    """Joins outside and inside with a softly rounded lip."""
    (ro, z), (ri, _) = outer[-1], inner[0]
    mid = (ro + ri) / 2
    lip = [(ro - (ro - ri) * 0.12, z + 0.06), (mid, z + 0.1), (ri + (ro - ri) * 0.12, z + 0.06)]
    return outer + lip + inner


def radius_at(inner, z):
    pts = sorted(((p[1], p[0]) for p in inner))
    zs, rs = [p[0] for p in pts], [p[1] for p in pts]
    return float(np.interp(z, zs, rs))


def handle(kind, material):
    if kind == "copper-mug":
        path = [(4.0, 0, 8.2), (5.2, 0, 8.5), (6.6, 0, 7.6), (7.1, 0, 5.6), (6.5, 0, 3.4), (5.2, 0, 2.2), (4.0, 0, 2.0)]
        r = 0.36
    else:
        path = [(3.4, 0, 11.2), (4.6, 0, 11.5), (5.7, 0, 10.4), (5.8, 0, 8.4), (5.0, 0, 6.6), (3.5, 0, 6.0)]
        r = 0.36
    smooth = []
    for i in range(len(path) - 1):
        p = [np.array(path[max(0, min(len(path) - 1, i + d))], float) for d in (-1, 0, 1, 2)]
        for s in range(10):
            t = s / 10
            smooth.append(0.5 * (2 * p[1] + (p[2] - p[0]) * t + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * t * t + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * t**3))
    smooth.append(np.array(path[-1], float))
    obj = tube("handle", smooth, r, material)
    obj.rotation_euler.z = math.radians(-28)
    return obj


# ---------------------------------------------------------------- ice


def ice_block(size, rng, material):
    """A cube with softened, slightly melted edges."""
    bpy.ops.mesh.primitive_cube_add(size=size)
    obj = bpy.context.object
    for axis in range(3):
        obj.scale[axis] = 1 + rng.uniform(-0.1, 0.08)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel = obj.modifiers.new("bevel", "BEVEL")
    bevel.width = size * 0.13
    bevel.segments = 4
    sub = obj.modifiers.new("sub", "SUBSURF")
    sub.levels = sub.render_levels = 2
    tex = bpy.data.textures.new("melt", "CLOUDS")
    tex.noise_scale = size * 0.55
    melt = obj.modifiers.new("melt", "DISPLACE")
    melt.texture = tex
    melt.strength = size * 0.09
    melt.texture_coords = "GLOBAL"
    bpy.ops.object.shade_smooth()
    obj.data.materials.append(material)
    return obj


def drop_ice(kind, inner, level, rng, material, top):
    """Lets real blocks fall and settle in the glass, so they stack as ice does."""
    scene = bpy.context.scene
    floor = min(p[1] for p in inner)
    width = radius_at(inner, (floor + level) / 2)
    if kind == "large-cube":
        cube = ice_block(min(5.0, width * 1.32), rng, material)
        cube.location = (0, 0, floor + min(5.0, width * 1.32) / 2 + 0.6)
        cube.rotation_euler = (0.03, -0.04, 0.6)
        return [cube]

    size = {"cubes": min(3.0, width * 0.86), "crushed": 1.05}[kind]
    volume = math.pi * width**2 * (top - floor)
    count = {"cubes": int(volume / size**3 * 0.62), "crushed": int(volume / size**3 * 0.95)}[kind]

    if scene.rigidbody_world is None:
        bpy.ops.rigidbody.world_add()
    world = scene.rigidbody_world
    world.substeps_per_frame = 12
    world.solver_iterations = 20
    world.point_cache.frame_end = 140
    # An invisible funnel the shape of the glass, taller than it is.
    r_top = radius_at(inner, 99)
    wall = lathe("funnel", [*reversed([(max(0.0, r - 0.05), z) for r, z in inner]), (r_top, top + 60)], None, 40)
    bpy.context.view_layer.objects.active = wall
    bpy.ops.rigidbody.object_add(type="PASSIVE")
    wall.rigid_body.collision_shape = "MESH"
    wall.rigid_body.collision_margin = 0.02
    wall.rigid_body.friction = 0.1

    blocks = []
    for i in range(count):
        block = ice_block(size * rng.uniform(0.88, 1.04), rng, material)
        spread = max(0.0, width - size * 0.75)
        a = rng.uniform(0, TAU)
        per_layer = 1 if kind == "cubes" else 5
        block.location = (
            math.cos(a) * spread * rng.random(),
            math.sin(a) * spread * rng.random(),
            floor + size * 1.2 + (i // per_layer) * size * 1.25,
        )
        block.rotation_euler = [rng.uniform(0, TAU) for _ in range(3)]
        bpy.context.view_layer.objects.active = block
        bpy.ops.rigidbody.object_add(type="ACTIVE")
        block.rigid_body.collision_shape = "CONVEX_HULL"
        block.rigid_body.friction = 0.08
        block.rigid_body.restitution = 0.0
        block.rigid_body.collision_margin = 0.01
        blocks.append(block)
    for frame in range(1, 141):
        scene.frame_set(frame)
    graph = bpy.context.evaluated_depsgraph_get()
    settled = [(b, b.evaluated_get(graph).matrix_world.copy()) for b in blocks]
    for b in [*blocks, wall]:
        bpy.context.view_layer.objects.active = b
        bpy.ops.rigidbody.object_remove()
    kept = []
    for block, matrix in settled:
        block.matrix_world = matrix
        x, y, z = matrix.translation
        if z > top + size * 0.35 or math.hypot(x, y) > r_top:
            bpy.data.objects.remove(block)
        else:
            kept.append(block)
    bpy.data.objects.remove(wall)
    scene.frame_set(1)
    return kept


# ---------------------------------------------------------------- garnish


def citrus_slice(fruit, start=0.0, end=TAU, thick=0.55):
    """A wheel, or part of one: two cut faces with the peel around the edge."""
    flesh, peel, _ = citrus_materials(fruit)
    r = FRUIT[fruit]["r"]
    n = max(16, int(96 * (end - start) / TAU))
    full = abs(end - start - TAU) < 1e-3
    verts, uvs, faces, mats = [], [], [], []
    rings = [0.0, 0.3, 0.6, 0.86, 0.96, 1.0]
    for side in (1, -1):
        for f in rings:
            for k in range(n + 1):
                a = start + (end - start) * k / n
                inset = 0.1 if f == 1.0 else 0.0
                verts.append((r * f * math.cos(a), r * f * math.sin(a), side * (thick / 2 - inset)))
                uvs.append((0.5 + 0.5 * f * 0.995 * math.cos(a), 0.5 + 0.5 * f * 0.995 * math.sin(a)))
    row = n + 1
    half = len(rings) * row
    for s in (0, 1):
        for i in range(len(rings) - 1):
            for k in range(n):
                q = [s * half + i * row + k, s * half + i * row + k + 1, s * half + (i + 1) * row + k + 1, s * half + (i + 1) * row + k]
                faces.append(tuple(q))
                mats.append(0)
    last = (len(rings) - 1) * row
    for k in range(n):
        faces.append((last + k, last + k + 1, half + last + k + 1, half + last + k))
        mats.append(1)
    if not full:
        for k in (0, n):
            for i in range(len(rings) - 1):
                faces.append((i * row + k, (i + 1) * row + k, half + (i + 1) * row + k, half + i * row + k))
                mats.append(0)
    obj = mesh_object(f"{fruit}-slice", verts, faces, uvs=uvs)
    obj.data.materials.append(flesh)
    obj.data.materials.append(peel)
    obj.data.polygons.foreach_set("material_index", mats)
    import bmesh

    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def citrus_wedge(fruit):
    """A wedge cut from a whole fruit: two cut faces meeting at the core."""
    flesh, peel, _ = citrus_materials(fruit)
    r = FRUIT[fruit]["r"] * 0.96
    span = math.radians(68)
    rows, cols = 28, 18
    verts, uvs, faces, mats = [], [], [], []

    def grid(point, uv, mat):
        base = len(verts)
        for i in range(rows + 1):
            for j in range(cols + 1):
                verts.append(point(i / rows, j / cols))
                uvs.append(uv(i / rows, j / cols))
        for i in range(rows):
            for j in range(cols):
                a = base + i * (cols + 1) + j
                faces.append((a, a + 1, a + cols + 2, a + cols + 1))
                mats.append(mat)

    def outside(u, v):
        lat = (u - 0.5) * math.pi
        lon = (v - 0.5) * span
        return (r * math.cos(lat) * math.cos(lon), r * math.cos(lat) * math.sin(lon), r * 1.18 * math.sin(lat))

    grid(outside, lambda u, v: (u, v), 1)
    for side in (-0.5, 0.5):
        lon = side * span

        def face(u, v, lon=lon):
            lat = (u - 0.5) * math.pi
            return (r * math.cos(lat) * v * math.cos(lon), r * math.cos(lat) * v * math.sin(lon), r * 1.18 * math.sin(lat) * 1.0)

        grid(face, lambda u, v: (0.5 + 0.5 * math.cos((u - 0.5) * math.pi) * v, 0.5 + 0.5 * math.sin((u - 0.5) * math.pi)), 0)
    obj = mesh_object(f"{fruit}-wedge", verts, faces, uvs=uvs)
    obj.data.materials.append(flesh)
    obj.data.materials.append(peel)
    obj.data.polygons.foreach_set("material_index", mats)
    fix_normals(obj)
    return obj


def peel_strip(fruit, path, width, twist):
    """A strip of zest: colored skin outside, white pith inside, along a curve."""
    _, peel, pith = citrus_materials(fruit)
    pts = [Vector(p) for p in path]
    n, m, thick = len(pts), 10, 0.12
    front, back = [], []
    normal = None
    for i, p in enumerate(pts):
        t = i / (n - 1)
        d = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized()
        if normal is None:
            normal = Vector((0.1, -0.75, 0.65))
        normal = (normal - d * normal.dot(d)).normalized()
        rot = Matrix.Rotation(twist * t, 3, d)
        side = rot @ d.cross(normal).normalized()
        out = side.cross(d).normalized()
        taper = min(1.0, 5 * min(t, 1 - t) + 0.45)
        for j in range(m + 1):
            s = (j / m - 0.5) * width * taper
            curl = 0.10 * width * (1 - (2 * j / m - 1) ** 2)
            q = p + side * s + out * curl
            front.append(q + out * thick / 2)
            back.append(q - out * thick / 2)
    verts = front + back
    off, row, faces, mats = len(front), m + 1, [], []
    for i in range(n - 1):
        for j in range(m):
            a = i * row + j
            faces.append((a, a + 1, a + row + 1, a + row))
            mats.append(0)
            faces.append((off + a, off + a + row, off + a + row + 1, off + a + 1))
            mats.append(1)
        for j in (0, m):
            a = i * row + j
            faces.append((a, a + row, off + a + row, off + a))
            mats.append(1)
    for i in (0, n - 1):
        for j in range(m):
            a = i * row + j
            faces.append((a, a + 1, off + a + 1, off + a))
            mats.append(1)
    obj = mesh_object(f"{fruit}-zest", verts, faces)
    obj.data.materials.append(peel)
    obj.data.materials.append(pith)
    obj.data.polygons.foreach_set("material_index", mats)
    sub = obj.modifiers.new("sub", "SUBSURF")
    sub.levels = sub.render_levels = 1
    return obj


def leaf(herb, length, material, rng):
    """One leaf: folded along its rib, puckered between veins, toothed for mint."""
    rows, cols = 88, 18
    verts, uvs, faces = [], [], []
    mint = herb == "mint"
    for i in range(rows + 1):
        t = i / rows
        w = length * (0.43 if mint else 0.38) * math.sin(math.pi * min(1, t**0.78)) ** 0.85
        if mint:
            w *= 1 + 0.06 * (((t * 11) % 1) - 0.5)
        for j in range(cols + 1):
            s = j / cols * 2 - 1
            vein = abs(math.cos((t * 8 - abs(s) * 2.0) * math.pi))
            z = abs(s) * w * 0.38 + vein * 0.034 * length * min(1, abs(s) * 4) * (1 - abs(s) * 0.55) * math.sin(math.pi * t)
            z -= (t**2) * length * 0.24
            verts.append((t * length, s * w, z))
            uvs.append((t, j / cols))
    for i in range(rows):
        for j in range(cols):
            a = i * (cols + 1) + j
            faces.append((a, a + 1, a + cols + 2, a + cols + 1))
    obj = mesh_object(f"{herb}-leaf", verts, faces, material, uvs=uvs)
    solid = obj.modifiers.new("solid", "SOLIDIFY")
    solid.thickness = 0.03
    return obj


def sprig(herb, at, height, rng, tilt=(0.0, 0.0)):
    """A bouquet of leaves in opposite pairs, small ones crowning the tip."""
    material = leaf_material(herb)
    stem, _ = principled("stem", srgb("#4a7a2c"), Roughness=0.5)
    root = bpy.data.objects.new("sprig", None)
    bpy.context.scene.collection.objects.link(root)
    parts = [tube("stem", [(0, 0, -3.0), (0.06, 0, 0), (0, 0.05, height)], 0.13, stem.mat, 10)]
    pairs = 7 if herb == "mint" else 5
    for p in range(pairs):
        t = p / (pairs - 1)
        size = (3.3 - 1.5 * t) * (1.0 if herb == "mint" else 1.25)
        for side in (0, 1):
            one = leaf(herb, size * rng.uniform(0.92, 1.08), material, rng)
            spin = p * 1.25 + side * math.pi + rng.uniform(-0.25, 0.25)
            lift = -0.3 - 1.0 * t + rng.uniform(-0.1, 0.1)
            one.rotation_euler = Euler((0, lift, spin))
            one.location = (0, 0, height * (0.12 + 0.88 * t))
            parts.append(one)
    for part in parts:
        part.parent = root
    root.location = at
    root.rotation_euler = (tilt[0], tilt[1], rng.uniform(0, 1))
    return root


def cherry(at, stem=True):
    n, skin = principled("cherry", srgb("#7a0a18"), Roughness=0.08, IOR=1.45)
    skin.inputs["Coat Weight"].default_value = 1.0
    skin.inputs["Subsurface Weight"].default_value = 0.25
    skin.inputs["Subsurface Radius"].default_value = (0.8, 0.1, 0.1)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=1.05, location=at)
    ball = bpy.context.object
    ball.scale.z = 0.93
    bpy.ops.object.shade_smooth()
    ball.data.materials.append(n.mat)
    return ball


def pick(a, b):
    """A slim steel cocktail pick with a bead at the end."""
    steel = metal_material("steel")
    tube("pick", [a, tuple((np.array(a) + np.array(b)) / 2), b], 0.055, steel, 10)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=b)
    bpy.ops.object.shade_smooth()
    bpy.context.object.data.materials.append(steel)


def coffee_bean(at, angle):
    n, bean = principled("bean", srgb("#2a130a"), Roughness=0.32)
    noise = n.add("ShaderNodeTexNoise", Scale=5.0)
    bump = n.add("ShaderNodeBump", Strength=0.2, Distance=0.05)
    n.link(noise.outputs[0], bump.inputs["Height"])
    n.link(bump.outputs[0], bean.inputs["Normal"])
    rows, cols = 40, 40
    verts, faces = [], []
    for i in range(rows + 1):
        lat = math.pi * i / rows
        for j in range(cols):
            lon = TAU * j / cols
            x, y, z = math.cos(lat) * 0.62, math.sin(lat) * math.cos(lon) * 0.42, math.sin(lat) * math.sin(lon) * 0.3
            if z > 0:
                crease = math.exp(-(((y - 0.05 * math.sin(x * 5)) / 0.055) ** 2))
                z = z * 0.72 - crease * 0.13 * math.sin(lat)
            verts.append((x, y, z))
    for i in range(rows):
        for j in range(cols):
            k = (j + 1) % cols
            faces.append((i * cols + j, i * cols + k, (i + 1) * cols + k, (i + 1) * cols + j))
    obj = mesh_object("bean", verts, faces, n.mat)
    fix_normals(obj)
    obj.location = at
    obj.rotation_euler = (0.08, -0.05, angle)
    return obj


def rim_crystals(radius, z, start, end, rng, kind):
    """Coarse salt or sugar on the outside of the rim, as thousands of tiny grains."""
    n = Nodes("salt")
    grain = n.add("ShaderNodeBsdfPrincipled", Roughness=0.25, IOR=1.5)
    grain.inputs["Base Color"].default_value = (1.0, 0.97, 0.92, 1)
    grain.inputs["Emission Color"].default_value = (1, 0.93, 0.84, 1)
    grain.inputs["Emission Strength"].default_value = 0.16
    n.surface(grain.outputs[0])
    verts, faces = [], []
    cube = [(-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1), (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)]
    quads = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    count = int(5200 * (end - start) / TAU)
    for _ in range(count):
        a = rng.uniform(start, end)
        fade = min(1.0, (a - start) * 5, (end - a) * 5) if end - start < TAU - 0.01 else 1.0
        if rng.random() > fade:
            continue
        down = abs(rng.gauss(0, 0.26))
        size = rng.uniform(0.028, 0.075) * (1.0 if kind == "salt" else 0.7)
        out = radius + rng.uniform(-0.02, 0.1) if down > 0.08 else radius - rng.uniform(-0.06, 0.16)
        center = Vector((math.cos(a) * out, math.sin(a) * out, z + 0.12 - down))
        rot = Euler([rng.uniform(0, 3) for _ in range(3)]).to_matrix()
        base = len(verts)
        verts.extend(center + rot @ (Vector(c) * size) for c in cube)
        faces.extend(tuple(base + i for i in q) for q in quads)
    return mesh_object("crystals", verts, faces, n.mat, smooth=False)


def rim_point(radius, z, degrees, outset=0.0):
    a = math.radians(degrees)
    return Vector((math.cos(a) * (radius + outset), math.sin(a) * (radius + outset), z))


def radius_at_level(ctx):
    return ctx["level_r"]


def olive(at, along):
    n, skin = principled("olive", srgb("#76842a"), Roughness=0.22)
    skin.inputs["Subsurface Weight"].default_value = 0.3
    skin.inputs["Subsurface Radius"].default_value = (0.4, 0.5, 0.1)
    skin.inputs["Coat Weight"].default_value = 0.6
    turn = Vector(along).to_track_quat("Z", "Y").to_euler()
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=0.84, location=tuple(at), rotation=turn)
    body = bpy.context.object
    body.scale.z = 1.22
    bpy.ops.object.shade_smooth()
    body.data.materials.append(n.mat)
    p, _ = principled("pimento", srgb("#b3210f"), Roughness=0.3)
    tip = Vector(at) + Vector(along).normalized() * 0.97
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.25, location=tip)
    bpy.ops.object.shade_smooth()
    bpy.context.object.data.materials.append(p.mat)


def berry(kind, at, rng):
    """Drupelets packed over a core, the way both berries grow."""
    color = "#b3122f" if kind == "raspberry" else "#1c0a22"
    n, skin = principled(kind, srgb(color), Roughness=0.24 if kind == "raspberry" else 0.12)
    skin.inputs["Subsurface Weight"].default_value = 0.35 if kind == "raspberry" else 0.1
    skin.inputs["Subsurface Radius"].default_value = (0.5, 0.1, 0.1)
    count, size = 56, 0.95 if kind == "raspberry" else 1.1
    root = bpy.data.objects.new("berry", None)
    bpy.context.scene.collection.objects.link(root)
    for i in range(count):
        t = (i + 0.5) / count
        lat, lon = math.acos(1 - 1.9 * t), i * 2.39996
        x, y, z = math.sin(lat) * math.cos(lon), math.sin(lat) * math.sin(lon), math.cos(lat) * 1.18
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.215 * size, location=(x * size * 0.82, y * size * 0.82, z * size * 0.82))
        bpy.ops.object.shade_smooth()
        bpy.context.object.data.materials.append(n.mat)
        bpy.context.object.parent = root
    root.location = at
    root.rotation_euler = (rng.uniform(0.2, 0.6), rng.uniform(-0.4, 0.4), 0)


def dust(z, spread, rng):
    """Nutmeg as it falls off a grater: fine flecks, heavier in the middle."""
    n, _ = principled("nutmeg", srgb("#6b3f1d"), Roughness=0.9)
    verts, faces = [], []
    for _ in range(900):
        r, a = abs(rng.gauss(0, 0.48)) * spread, rng.uniform(0, TAU)
        if r > spread * 1.25:
            continue
        s, turn = rng.uniform(0.012, 0.05), rng.uniform(0, TAU)
        base = len(verts)
        for k in range(4):
            b = turn + k * TAU / 4
            verts.append((r * math.cos(a) + s * math.cos(b), r * math.sin(a) + s * 0.6 * math.sin(b), z + 0.012 + rng.uniform(0, 0.01)))
        faces.append((base, base + 1, base + 2, base + 3))
    mesh_object("nutmeg", verts, faces, n.mat, smooth=False)


def pineapple(at):
    """A wedge of pineapple on the rim, rind out, with two leaves behind it."""
    n, flesh = principled("pineapple", srgb("#f4c534"), Roughness=0.3)
    flesh.inputs["Subsurface Weight"].default_value = 0.5
    flesh.inputs["Subsurface Radius"].default_value = (0.8, 0.5, 0.1)
    fiber = n.add("ShaderNodeTexWave", Scale=1.1, Distortion=2.5, Detail=3.0)
    bump = n.add("ShaderNodeBump", Strength=0.35, Distance=0.08)
    n.link(fiber.outputs[1], bump.inputs["Height"])
    n.link(bump.outputs[0], flesh.inputs["Normal"])
    r, rind = principled("rind", srgb("#8a6a1f"), Roughness=0.6)
    eyes = r.add("ShaderNodeTexVoronoi", Scale=1.5)
    coord = r.add("ShaderNodeTexCoord")
    r.link(coord.outputs["Object"], eyes.inputs["Vector"])
    rough = r.add("ShaderNodeBump", Strength=0.9, Distance=0.25)
    r.link(eyes.outputs[0], rough.inputs["Height"])
    r.link(rough.outputs[0], rind.inputs["Normal"])
    radius, span, thick, steps = 5.0, math.radians(52), 1.3, 24
    verts, faces, mats = [], [], []
    for side in (-0.5, 0.5):
        for f in (0.22, 0.5, 0.9, 1.0):
            for k in range(steps + 1):
                a = math.pi / 2 + (k / steps - 0.5) * span
                verts.append((radius * f * math.cos(a), radius * f * math.sin(a) - 1.2, side * thick))
    row, half = steps + 1, 4 * (steps + 1)
    for s in (0, 1):
        for i in range(3):
            for k in range(steps):
                b = s * half + i * row + k
                faces.append((b, b + 1, b + row + 1, b + row))
                mats.append(1 if i == 2 else 0)
    for k in range(steps):
        for i, m in ((0, 0), (3, 1)):
            b = i * row + k
            faces.append((b, b + 1, half + b + 1, half + b))
            mats.append(m)
    for k in (0, steps):
        for i in range(3):
            b = i * row + k
            faces.append((b, b + row, half + b + row, half + b))
            mats.append(1 if i == 2 else 0)
    wedge = mesh_object("pineapple", verts, faces, smooth=False)
    wedge.data.materials.append(n.mat)
    wedge.data.materials.append(r.mat)
    wedge.data.polygons.foreach_set("material_index", mats)
    fix_normals(wedge)
    bevel = wedge.modifiers.new("bevel", "BEVEL")
    bevel.width = 0.07
    bevel.segments = 3
    wedge.rotation_euler = Euler((math.radians(84), math.radians(-12), math.radians(26)))
    wedge.location = at + Vector((0, 0, 0.2))
    green, _ = principled("frond", srgb("#3f7a2c"), Roughness=0.45)
    for i, lean in enumerate((-0.42, -0.08, 0.28)):
        verts, faces = [], []
        for j in range(25):
            t = j / 24
            w = 0.48 * (1 - t) ** 0.7
            verts += [(-w, 0, t * 5.4), (0, 0.16 * (1 - t), t * 5.4), (w, 0, t * 5.4)]
            if j:
                b = (j - 1) * 3
                faces += [(b, b + 1, b + 4, b + 3), (b + 1, b + 2, b + 5, b + 4)]
        frond = mesh_object("frond", verts, faces, green.mat)
        frond.rotation_euler = Euler((-0.12 - 0.06 * i, lean, 0.4 * i))
        frond.location = at + Vector((0.2 + 0.25 * i, 0.9, 0.4))


def celery(at, top):
    """A stalk of celery, ribbed and cupped, with its leaves."""
    n, skin = principled("celery", srgb("#9cc65a"), Roughness=0.35)
    skin.inputs["Subsurface Weight"].default_value = 0.4
    skin.inputs["Subsurface Radius"].default_value = (0.4, 0.6, 0.1)
    rows, cols = 30, 48
    verts, faces = [], []
    for i in range(rows + 1):
        t = i / rows
        w = 0.95 - 0.35 * t
        for j in range(cols):
            a = TAU * j / cols
            rib = 1 + 0.05 * math.cos(a * 14) * (math.sin(a) < 0)
            x, y = math.cos(a) * w * rib, math.sin(a) * w * 0.55 * rib
            if math.sin(a) > 0:
                y *= 0.15
            verts.append((x + 0.35 * t * t, y + 0.25 * (x / w) ** 2, t * (top - at[2])))
    for i in range(rows):
        for j in range(cols):
            k = (j + 1) % cols
            faces.append((i * cols + j, i * cols + k, (i + 1) * cols + k, (i + 1) * cols + j))
    faces.append(tuple(range(rows * cols, (rows + 1) * cols)))
    stalk = mesh_object("celery", verts, faces, n.mat)
    fix_normals(stalk)
    stalk.location = at
    stalk.rotation_euler = (0.05, -0.1, 0.3)
    rng = random.Random(5)
    material = leaf_material("mint")
    crown = Vector(at) + stalk.rotation_euler.to_matrix() @ Vector((0.35, 0, top - at[2]))
    for i in range(9):
        one = leaf("mint", rng.uniform(1.7, 2.6), material, rng)
        one.location = crown + Vector((rng.uniform(-0.3, 0.3), rng.uniform(-0.2, 0.2), rng.uniform(-0.5, 0.2)))
        one.rotation_euler = Euler((rng.uniform(-0.4, 0.4), rng.uniform(-1.35, -0.6), i * TAU / 9))


def chili(at):
    n, skin = principled("chili", srgb("#b5120c"), Roughness=0.12)
    skin.inputs["Coat Weight"].default_value = 1.0
    path = [(at.x - 2.6 + 4.6 * t, at.y - 0.25, at.z + 0.75 + 1.1 * math.sin(t * 2.4) - 0.9 * t) for t in np.linspace(0, 1, 40)]
    tube("chili", path, lambda t: 0.06 + 0.42 * math.sin(math.pi * min(1, 0.18 + t * 0.82)) ** 0.7 if t < 0.97 else 0.3, n.mat, 28)
    g, _ = principled("cap", srgb("#4d7a2a"), Roughness=0.4)
    end = path[-1]
    tube("cap", [(end[0] - 0.1, end[1], end[2]), (end[0] + 0.5, end[1], end[2] + 0.1), (end[0] + 1.2, end[1], end[2] + 0.55)], lambda t: 0.36 * (1 - t) ** 2 + 0.09, g.mat, 16)


def candied_ginger(at, rng):
    n, flesh = principled("ginger", srgb("#d99a35"), Roughness=0.4)
    flesh.inputs["Subsurface Weight"].default_value = 0.7
    flesh.inputs["Subsurface Radius"].default_value = (0.8, 0.5, 0.15)
    piece = ice_block(1.15, rng, n.mat)
    piece.location = at
    piece.rotation_euler = [rng.uniform(-0.4, 0.4) for _ in range(3)]
    sugar, grain = principled("sugar", (1, 0.97, 0.92, 1), Roughness=0.3)
    grain.inputs["Emission Color"].default_value = (1, 0.93, 0.84, 1)
    grain.inputs["Emission Strength"].default_value = 0.1
    verts, faces = [], []
    for _ in range(420):
        d = Vector([rng.gauss(0, 1) for _ in range(3)]).normalized()
        reach = 0.6 / max(abs(c) for c in d)
        p = Vector(at) + piece.rotation_euler.to_matrix() @ (d * min(reach, 0.78))
        base, s = len(verts), rng.uniform(0.02, 0.045)
        verts += [p + Vector(v) * s for v in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
        faces += [(base, base + 1, base + 2), (base, base + 3, base + 1), (base, base + 2, base + 3), (base + 1, base + 3, base + 2)]
    mesh_object("sugar", verts, faces, sugar.mat, smooth=False)


def lime_shell(at):
    """Half a squeezed lime, cut side down, as it lands on a Mai Tai."""
    _, peel, _ = citrus_materials("lime")
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=40, radius=1.9, location=at)
    shell = bpy.context.object
    bpy.ops.object.shade_smooth()
    shell.scale = (1, 1, 0.92)
    for v in shell.data.vertices:
        if v.co.z < -0.25:
            v.co.z = -0.25
    shell.rotation_euler = (0.3, 0.25, 0)
    shell.data.materials.append(peel)


def bubbles(inside, level, rng):
    """Fizz: beads clinging to the glass and rising through the drink."""
    n = Nodes("bubble")
    air = n.add("ShaderNodeBsdfGlass", IOR=0.76, Roughness=0.0)
    n.surface(air.outputs[0])
    floor = min(p[1] for p in inside) + 0.3
    verts, faces = [], []
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1)
    ball = bpy.context.object
    shape = [v.co.copy() for v in ball.data.vertices]
    sides = [tuple(p.vertices) for p in ball.data.polygons]
    bpy.data.objects.remove(ball)
    for _ in range(170):
        z = level - (level - floor) * rng.random() ** 1.5
        a = rng.uniform(math.pi * 0.95, math.pi * 2.05)
        size = rng.uniform(0.028, 0.075)
        r = max(0.0, radius_at(inside, z) - size - rng.choice((0.02, 0.02, 0.4, 0.9)))
        base = len(verts)
        verts += [(v.x * size + math.cos(a) * r, v.y * size + math.sin(a) * r, v.z * size + z) for v in shape]
        faces += [tuple(base + i for i in f) for f in sides]
    mesh_object("bubbles", verts, faces, n.mat)


def clear_ice(ctx, at, reach):
    """Takes away blocks a garnish would otherwise sit inside."""
    for block in list(ctx["blocks"]):
        if (block.matrix_world.translation - Vector(at)).length < reach:
            ctx["blocks"].remove(block)
            bpy.data.objects.remove(block)


def add_garnish(sprite, ctx, rng):
    """Places one garnish the way it's set on a real drink."""
    kind = sprite["kind"]
    glass, rim_r, rim_z, level, icy = ctx["glass"], ctx["rim_r"], ctx["rim_z"], ctx["level"], ctx["icy"]
    if kind in ("wheel", "half-slice"):
        fruit = sprite["fruit"]
        r = FRUIT[fruit]["r"]
        whole = kind == "wheel"
        piece = citrus_slice(fruit) if whole else citrus_slice(fruit, -math.pi / 2, math.pi / 2)
        # Perched on the rim, face to the camera, with the glass through its slit.
        # On a mug it sits at the front left, clear of the handle.
        side = -122 if glass == "copper-mug" else -38 if whole else -30
        at = rim_point(rim_r, rim_z, side, 0.1)
        piece.rotation_euler = Euler((math.radians(90), 0, math.radians(-24 if glass == "copper-mug" else 34)))
        piece.location = at + Vector((0.1, 0, r * (0.42 if whole else 0.1)))
        return
    if kind == "wedge":
        piece = citrus_wedge(sprite["fruit"])
        piece.rotation_euler = Euler((math.radians(74), math.radians(-14), math.radians(-52)))
        piece.location = rim_point(rim_r, rim_z, -36, -0.1) + Vector((0, 0, 0.5))
        return
    if kind == "twist":
        fruit = sprite["fruit"]
        if icy:
            # Stood against the ice at the front of the glass, skin side out.
            path = []
            for t in np.linspace(0, 1, 34):
                a = math.radians(-152 + 74 * t)
                r = rim_r - 0.75
                path.append((math.cos(a) * r, math.sin(a) * r - 0.35 * math.sin(t * 6), rim_z - 0.7 + 2.5 * math.sin(t * math.pi * 0.62) + 0.3 * math.sin(t * 7)))
            peel_strip(fruit, path, 1.45, 1.15)
        else:
            base = rim_point(rim_r, rim_z, -32, 0.05)
            path = []
            for t in np.linspace(0, 1, 44):
                a = t * TAU * 1.35
                path.append((base.x - 1.9 + 3.6 * t, base.y + 0.55 * math.cos(a), base.z + 0.5 + 0.6 * math.sin(a) - 0.9 * abs(t - 0.5)))
            peel_strip(fruit, path, 0.75, 2.4)
        return
    if kind == "spiral":
        path = []
        for t in np.linspace(0, 1, 90):
            a = t * TAU * 3.2
            # Down through the bowl, and never into a stem.
            foot = max(3.2, min(p[1] for p in ctx["inside"]) + 2.4)
            z = rim_z + 0.6 - t * (rim_z - foot) * 0.78
            # Lying against the inside of the glass, all the way down.
            r = radius_at(ctx["inside"], min(z, rim_z)) - 0.55
            path.append((math.cos(a) * r, math.sin(a) * r, z))
        peel_strip(sprite["fruit"], path, 1.0, 0.0)
        return
    if kind == "rim":
        half = sprite["texture"] == "salt"
        start, end = (math.radians(-175), math.radians(5)) if half else (0, TAU)
        if half:
            start, end = math.radians(-250), math.radians(-70)
        rim_crystals(rim_r, rim_z, start, end, rng, sprite["texture"])
        return
    if kind == "herb":
        x, y = (-rim_r * 0.42, -rim_r * 0.1) if icy or glass == "julep-cup" else (0.2, -0.4)
        z = rim_z - 0.2 if icy or glass == "julep-cup" else level
        sprig(sprite["herb"], (x, y, z), 2.9 if icy else 1.2, rng, (0.2, -0.22))
        return
    if kind == "cherry":
        if icy:
            at = (rim_r * 0.42, -rim_r * 0.42, max(level + 0.55, rim_z - 0.35))
            clear_ice(ctx, at, 1.9)
            cherry(at)
        elif glass in ("cocktail", "coupe"):
            a, b = (-3.0, 0.6, level - 0.9), (rim_r + 1.2, -1.0, rim_z + 0.9)
            pick(a, b)
            cherry(tuple(np.array(a) * 0.62 + np.array(b) * 0.38))
        else:
            # A thick blended drink holds the cherry up; in a clear one it sits low.
            cherry((0.4, -0.6, level + (0.35 if glass == "hurricane" else -0.5)))
        return
    if kind == "coffee-beans":
        for i in range(3):
            a = math.radians(90 + 120 * i)
            coffee_bean((math.cos(a) * 0.98, -0.3 + math.sin(a) * 1.05, ctx["surface"] + 0.1), a)
        return
    if kind == "olive":
        a = (-2.6, 0.4, level - 1.3) if not icy else (-1.5, -1.6, rim_z - 0.6)
        b = (rim_r + 1.3, -1.0, rim_z + 1.0)
        pick(a, b)
        for t in (0.3, 0.52):
            olive(np.array(a) * (1 - t) + np.array(b) * t, np.array(b) - np.array(a))
        return
    if kind == "pineapple":
        pineapple(rim_point(rim_r, rim_z, -34, 0.1))
        return
    if kind == "celery":
        celery((-rim_r * 0.45, -rim_r * 0.2, 2.0), rim_z + 5.2)
        return
    if kind == "berries":
        if sprite["berry"] == "raspberry":
            at = (-1.9, 0.5, level - 0.5), (rim_r + 1.1, -0.9, rim_z + 0.9)
            pick(*at)
            for t in (0.34, 0.56):
                berry("raspberry", tuple(np.array(at[0]) * (1 - t) + np.array(at[1]) * t), rng)
        else:
            at = (-rim_r * 0.3, -rim_r * 0.42, max(level + 0.8, rim_z + 0.7))
            clear_ice(ctx, at, 1.7)
            berry("blackberry", at, rng)
        return
    if kind == "dust":
        dust(ctx["surface"], radius_at_level(ctx) * 0.62, rng)
        return
    if kind == "bitters-drops":
        ink, _ = principled("bitters", srgb("#7a1a0c"), Roughness=0.25)
        for i in range(3):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=0.36, location=(-1.25 + 1.25 * i, -0.5 + 0.25 * (i % 2), ctx["surface"] + 0.0))
            bpy.context.object.scale = (1, 1, 0.12)
            bpy.ops.object.shade_smooth()
            bpy.context.object.data.materials.append(ink.mat)
        return
    if kind == "chili":
        chili(rim_point(rim_r, rim_z, -36, 0.0))
        return
    if kind == "ginger":
        a, b = (-0.4, -1.9, rim_z - 0.5), (rim_r + 1.4, -1.8, rim_z + 1.3)
        pick(a, b)
        for t in (0.3, 0.55):
            candied_ginger(tuple(np.array(a) * (1 - t) + np.array(b) * t), rng)
        return
    if kind == "shell":
        at = (rim_r * 0.4, -rim_r * 0.35, rim_z + 0.35)
        clear_ice(ctx, at, 1.4)
        lime_shell(at)
        return
    raise SystemExit(f"No model for garnish: {kind}")


# ---------------------------------------------------------------- the set


def studio(width, samples):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    c = scene.cycles
    c.device = "CPU"
    c.samples = samples
    c.use_adaptive_sampling = True
    c.adaptive_threshold = 0.035
    c.use_denoising = True
    c.denoiser = "OPENIMAGEDENOISE"
    c.max_bounces = 22
    c.transmission_bounces = 20
    c.transparent_max_bounces = 16
    c.glossy_bounces = 6
    c.diffuse_bounces = 3
    c.caustics_reflective = False
    c.caustics_refractive = False
    c.sample_clamp_indirect = 6
    scene.render.resolution_x = width
    scene.render.resolution_y = width * 3 // 4
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"

    world = bpy.data.worlds.new("room")
    scene.world = world
    world.use_nodes = True
    back = world.node_tree.nodes.get("Background") or world.node_tree.nodes.new("ShaderNodeBackground")
    back.inputs[0].default_value = (0.02, 0.013, 0.009, 1)
    back.inputs[1].default_value = 1.0

    # The bar top: dark, oiled walnut.
    n, wood = principled("walnut", (0.05, 0.02, 0.01, 1), Roughness=0.28)
    coord = n.add("ShaderNodeTexCoord")
    stretch = n.add("ShaderNodeMapping")
    stretch.inputs["Scale"].default_value = (0.05, 0.95, 0.95)
    n.link(coord.outputs["Object"], stretch.inputs[0])
    grain = n.add("ShaderNodeTexNoise", Scale=1.9, Detail=11.0, Roughness=0.66, Distortion=1.1)
    n.link(stretch.outputs[0], grain.inputs["Vector"])
    ramp = n.add("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.32
    ramp.color_ramp.elements[0].color = (0.012, 0.005, 0.003, 1)
    ramp.color_ramp.elements[1].position = 0.72
    ramp.color_ramp.elements[1].color = (0.13, 0.046, 0.018, 1)
    n.link(grain.outputs[0], ramp.inputs[0])
    n.link(ramp.outputs[0], wood.inputs["Base Color"])
    bump = n.add("ShaderNodeBump", Strength=0.08, Distance=0.05)
    n.link(grain.outputs[0], bump.inputs["Height"])
    n.link(bump.outputs[0], wood.inputs["Normal"])
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -24, 0))
    bar = bpy.context.object
    bar.scale = (240, 100, 1)
    bar.data.materials.append(n.mat)

    def softbox(at, look, size, strength, color, in_wood=True):
        """A light with feathered edges, so its reflections in glass are soft too."""
        light = Nodes("softbox")
        coord = light.add("ShaderNodeTexCoord")
        center = light.add("ShaderNodeMapping")
        center.inputs["Location"].default_value = (-1, -1, 0)
        center.inputs["Scale"].default_value = (2, 2, 0)
        light.link(coord.outputs["UV"], center.inputs[0])
        falloff = light.add("ShaderNodeTexGradient")
        falloff.gradient_type = "QUADRATIC_SPHERE"
        light.link(center.outputs[0], falloff.inputs[0])
        gain = light.add("ShaderNodeMath")
        gain.operation = "MULTIPLY"
        gain.inputs[1].default_value = strength
        light.link(falloff.outputs["Fac"], gain.inputs[0])
        e = light.add("ShaderNodeEmission")
        e.inputs[0].default_value = (*color, 1)
        light.link(gain.outputs[0], e.inputs[1])
        light.surface(e.outputs[0])
        bpy.ops.mesh.primitive_plane_add(size=1, location=at)
        obj = bpy.context.object
        obj.scale = (*size, 1)
        obj.rotation_euler = (Vector(look) - Vector(at)).to_track_quat("Z", "Y").to_euler()
        obj.visible_camera = False
        obj.visible_glossy = in_wood
        obj.visible_shadow = False
        obj.data.materials.append(light.mat)

    # Glass is lit from behind and the sides, so its edges draw themselves.
    softbox((9, 34, 9), (0, 0, 8), (46, 44), 15, (1, 0.77, 0.52), in_wood=False)
    softbox((-34, 4, 20), (0, 0, 9), (16, 60), 62, (1, 0.94, 0.86))
    softbox((36, 10, 17), (0, 0, 9), (12, 50), 40, (1, 0.76, 0.52))
    softbox((-14, -40, 50), (0, 0, 9), (44, 40), 22, (1, 0.95, 0.89))
    return scene


def back_bar(width=1600, height=1200):
    """The room behind the drink, painted already out of focus: shelves, bottles, lamps."""
    rng = np.random.default_rng(7)
    y, x = np.mgrid[0:height, 0:width].astype(float)

    def blur(layer, sigma):
        fy = np.fft.fftfreq(height)[:, None]
        fx = np.fft.rfftfreq(width)[None, :]
        k = np.exp(-2 * (math.pi * sigma) ** 2 * (fx**2 + fy**2))
        return np.stack([np.fft.irfft2(np.fft.rfft2(layer[..., c]) * k, s=(height, width)) for c in range(3)], -1)

    room = np.zeros((height, width, 3))
    # Shelves glow warm from underneath; bottles stand dark and tinted against them.
    for shelf in (0.42, 0.76):
        glow = np.exp(-(((y / height - shelf - 0.09) / 0.085) ** 2))
        sweep = 0.55 + 0.45 * np.cos((x / width - 0.3) * 5)
        room += (glow * sweep)[..., None] * np.array([0.26, 0.095, 0.026])
        at = -40.0
        while at < width:
            w, h = rng.uniform(46, 78), rng.uniform(190, 270)
            tint = np.array([(0.13, 0.04, 0.01), (0.025, 0.04, 0.016), (0.2, 0.1, 0.03), (0.02, 0.01, 0.008), (0.1, 0.016, 0.012)][rng.integers(5)])
            base = shelf * height
            body = (abs(x - at) < w / 2) & (y > base) & (y < base + h * 0.62)
            neck = (abs(x - at) < w / 5) & (y >= base + h * 0.62) & (y < base + h)
            room[body | neck] = room[body | neck] * 0.25 + tint
            at += w + rng.uniform(16, 70)
    room = blur(room, 30) * 0.62
    # Lamps, as the round highlights a lens makes of them.
    for _ in range(26):
        cx, cy, r = rng.uniform(0, width), rng.uniform(0.36, 1.0) * height, rng.uniform(16, 50)
        d = np.hypot(x - cx, y - cy)
        disc = np.clip((r - d) / 3, 0, 1) * (0.75 + 0.25 * (d / r) ** 3)
        color = np.array([(1, 0.5, 0.17), (1, 0.62, 0.3), (1, 0.38, 0.1)][rng.integers(3)])
        room += disc[..., None] * color * rng.uniform(0.03, 0.3)
    # Darker toward the edges and the floor, so the drink holds the eye.
    shade = np.clip(1.15 - 1.1 * ((x / width - 0.5) ** 2 * 1.6 + (y / height - 0.62) ** 2 * 1.4), 0, 1)
    return room * shade[..., None]


def hang_back_bar(cam, distance):
    n = Nodes("room")
    pixels = back_bar()
    image = bpy.data.images.new("room", pixels.shape[1], pixels.shape[0], float_buffer=True)
    image.colorspace_settings.name = "Linear Rec.709"
    flat = np.ones((*pixels.shape[:2], 4), np.float32)
    flat[..., :3] = pixels
    image.pixels.foreach_set(flat.ravel())
    image.pack()
    tex = n.add("ShaderNodeTexImage")
    tex.image = image
    e = n.add("ShaderNodeEmission", Strength=1.15)
    n.link(tex.outputs[0], e.inputs[0])
    n.surface(e.outputs[0])
    depth = distance + 70
    span = depth * 36 / 85 * 1.35
    bpy.ops.mesh.primitive_plane_add(size=1)
    plane = bpy.context.object
    plane.scale = (span, span * 0.75, 1)
    plane.rotation_euler = cam.rotation_euler
    plane.location = cam.location + cam.rotation_euler.to_matrix() @ Vector((0, 0, -depth))
    plane.data.materials.append(n.mat)


def frame_camera(scene, height):
    """Same lens and angle for every drink; taller glasses are shot from farther back."""
    data = bpy.data.cameras.new("camera")
    data.lens = 85
    data.sensor_width = 36
    cam = bpy.data.objects.new("camera", data)
    scene.collection.objects.link(cam)
    reach = max(height, 12.0)
    distance = reach * 4.0 + 5
    target = Vector((0, 0, height * 0.49))
    pitch = math.radians(16)
    cam.location = target + Vector((0, -math.cos(pitch) * distance, math.sin(pitch) * distance))
    cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
    data.dof.use_dof = True
    data.dof.focus_distance = distance - 2.5
    data.dof.aperture_fstop = 0.085
    scene.camera = cam
    hang_back_bar(cam, distance)


# ---------------------------------------------------------------- one drink


def render(drink, out_dir, width, samples):
    scene = studio(width, samples)
    rng = random.Random(drink["id"])
    art = drink["art"]
    kind = art["glass"]
    outer, inner, fill = vessels()[kind]
    # Small drinks without ice sit low in a big glass.
    if art["ice"] == "none":
        fill = {"rocks": 5.6, "wine": 11.6}.get(kind, fill)
    metal = {"copper-mug": "copper", "julep-cup": "silver"}.get(kind)
    shell = metal_material(metal) if metal else glass_material()
    profile = smooth_profile(close_rim(outer, inner))
    lathe("glass", profile, shell, 160)
    if kind in ("copper-mug", "irish-coffee"):
        handle(kind, shell)
    inside = smooth_profile(inner)
    rim_z = outer[-1][1]
    rim_r = outer[-1][0]

    icy = art["ice"] != "none"
    foam = art.get("foam")
    depth = fill - min(p[1] for p in inside)
    foam_h = max(0.5, foam["height"] * depth * 0.75) if foam else 0.0
    level = fill - foam_h

    # The drink fills the glass to its walls, a hair into them, so no air gap shows.
    body = [(max(0.0, r + (0.02 if r > 0.05 else 0)), z) for r, z in inside if z < level]
    r_level = radius_at(inside, level) + 0.02
    skin = [(r_level, level + 0.07), (r_level - 0.12, level + 0.015), (r_level - 0.35, level), (0, level)]
    if foam:
        skin = [(r_level, level), (0, level)]
    wet = 2 * radius_at(inside, (level + min(p[1] for p in inside)) / 2)
    lathe("drink", [*skin[::-1], *body], liquid_material(drink["color"], drink["strength"], drink["cloud"], wet, drink.get("layers")), 160)

    if foam:
        base, top = level + 0.005, fill
        side = [(radius_at(inside, z) + 0.02, z) for z in np.linspace(base, top, 8)]
        lathe("foam", [(0, base), *side, (side[-1][0] - 0.15, top + 0.05), (side[-1][0] * 0.6, top + 0.09), (0, top + 0.1)], foam_material(foam["color"]), 160)

    blocks = []
    if icy:
        top = rim_z + (1.4 if art["ice"] == "crushed" else 0.4)
        blocks = drop_ice(art["ice"], inside, level, rng, ice_material(art["ice"] == "crushed"), top)

    if art.get("bubbles") and not metal:
        bubbles(inside, level, rng)

    if art.get("muddled") == "lime":
        for i in range(6):
            a = TAU * i / 6 + 0.4
            piece = citrus_wedge("lime")
            piece.scale = (0.72, 0.72, 0.72)
            z = min(p[1] for p in inside) + 1.4 + (i % 3) * 1.7
            r = radius_at(inside, z) - 1.75
            piece.location = (math.cos(a) * r, math.sin(a) * r, z)
            piece.rotation_euler = Euler((rng.uniform(0, 3), rng.uniform(0, 3), a))
            clear_ice({"blocks": blocks}, piece.location, 1.0)

    if art.get("muddled") == "mint":
        leaves = leaf_material(art["muddled"])
        for i in range(11):
            a = TAU * i / 11 + rng.uniform(-0.2, 0.2)
            z = rng.uniform(min(p[1] for p in inside) + 0.8, level - 1.6)
            one = leaf(art["muddled"], rng.uniform(1.8, 2.5), leaves, rng)
            r = radius_at(inside, z) - 0.5
            one.location = (math.cos(a) * r, math.sin(a) * r, z)
            one.rotation_euler = Euler((math.radians(90) + rng.uniform(-0.3, 0.3), rng.uniform(-1.2, 1.2), a + math.pi / 2))

    ctx = {"glass": kind, "rim_r": rim_r, "rim_z": rim_z, "level": level, "surface": fill + 0.09 if foam else level, "icy": icy, "blocks": blocks, "inside": inside, "level_r": radius_at(inside, fill)}
    for sprite in art["garnishes"]:
        add_garnish(sprite, ctx, rng)

    # Room above the glass for the tallest thing on it.
    above = {"celery": 7.0, "pineapple": 6.0, "herb": 3.6 if icy else 2.2, "wheel": 3.2, "half-slice": 3.0}
    frame_camera(scene, rim_z + max([0.4, *(above.get(s["kind"], 2.2) for s in art["garnishes"])]))
    scene.render.filepath = os.path.join(out_dir, f"{drink['id']}.png")
    bpy.ops.render.render(write_still=True)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    flags = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
    drinks = json.load(open(args[0]))
    only = set(flags["only"].split(",")) if "only" in flags else None
    os.makedirs(args[1], exist_ok=True)
    for drink in drinks:
        if only and drink["id"] not in only:
            continue
        # Finished drinks are kept, so an interrupted run picks up where it stopped.
        if not only and os.path.exists(os.path.join(args[1], f"{drink['id']}.png")):
            continue
        render(drink, args[1], int(flags.get("width", 1440)), int(flags.get("samples", 160)))
        print("rendered", drink["id"], flush=True)


main()
