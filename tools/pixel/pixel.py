#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow>=12.3"]
# ///
"""Snap, edit, export, and verify pixel art as a text grid an agent can read and write."""

import argparse
import cmath
from collections import deque
from http.server import BaseHTTPRequestHandler, HTTPServer
from io import BytesIO
from itertools import groupby
import json
import math
import os
from pathlib import Path
import re
import string
import subprocess
import sys
from urllib.parse import parse_qs, urlsplit

from PIL import Image, ImageChops, ImageDraw, ImageStat


TRANSPARENT = (0, 0, 0, 0)
SYMBOLS = string.digits + string.ascii_letters
SVG_ZOOM = 8  # source pixels per cell when rendering an SVG for snap


def rgba(image):
    image = image.convert("RGBA")
    # Invisible RGB is not represented in SVG or in premultiplied renderers.
    image.paste(TRANSPARENT, mask=image.getchannel("A").point([255] + [0] * 255))
    return image


def rasterize(svg, width=None):
    try:
        png = subprocess.run(
            ["rsvg-convert", *(["-w", str(width)] if width else [])],
            input=svg, capture_output=True, check=True,
        ).stdout
    except FileNotFoundError as error:
        raise ValueError("SVG support requires rsvg-convert (librsvg)") from error
    except subprocess.CalledProcessError as error:
        raise ValueError(error.stderr.decode(errors="replace").strip()) from error
    return rgba(Image.open(BytesIO(png)))


def parse_grid(grid):
    if not isinstance(grid, dict):
        raise ValueError("grid must be a JSON object")
    palette, rows = grid.get("palette"), grid.get("rows")
    if not isinstance(palette, dict) or any(
        len(key) != 1 or key not in SYMBOLS or not isinstance(color, str)
        or not re.fullmatch(r"#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?", color)
        for key, color in palette.items()
    ):
        raise ValueError("palette must map single alphanumeric symbols to #RRGGBB or #RRGGBBAA")
    if not isinstance(rows, list) or not rows or not all(isinstance(row, str) for row in rows):
        raise ValueError("rows must be a non-empty list of strings")
    colors = {key: parse_color(color) for key, color in palette.items()}
    colors["."] = TRANSPARENT
    if not rows[0] or any(len(row) != len(rows[0]) or set(row) - colors.keys() for row in rows):
        raise ValueError("rows must have equal, nonzero width and use only palette symbols or '.'")
    return colors


def parse_color(color):
    return tuple(bytes.fromhex(color[1:] + ("ff" if len(color) == 7 else "")))


def grid_image(grid):
    colors = parse_grid(grid)
    rows = grid["rows"]
    image = Image.new("RGBA", (len(rows[0]), len(rows)))
    image.putdata([colors[cell] for row in rows for cell in row])
    return rgba(image)


def read_grid(path):
    grid = json.loads(path.read_text())
    parse_grid(grid)
    return grid


def save_grid(path, grid):
    parse_grid(grid)
    rows = grid["rows"]
    rest = {key: value for key, value in grid.items() if key not in ("palette", "rows")}
    # One row per line so diffs and agents can address rows directly.
    body = "{\n  \"palette\": " + json.dumps(grid["palette"]) + ",\n  \"rows\": [\n"
    body += ",\n".join(f"    {json.dumps(row)}" for row in rows) + "\n  ]"
    body += "".join(f",\n  {json.dumps(key)}: {json.dumps(value)}" for key, value in rest.items())
    temp = path.with_name(f".{path.name}.tmp")
    temp.write_text(body + "\n}\n")
    os.replace(temp, path)


def read_image(path, width=None):
    suffix = path.suffix.lower()
    if suffix == ".svg":
        return rasterize(path.read_bytes(), width)
    if suffix == ".png":
        with path.open("rb") as file:
            header = file.read(25)
            file.seek(0)
            with Image.open(file, formats=["PNG"]) as image:
                if image.n_frames != 1 or header[24] > 8:
                    raise ValueError("expected a static PNG with at most 8 bits per channel")
                return rgba(image)
    if suffix in (".jpg", ".jpeg", ".webp"):
        with Image.open(path) as image:
            return rgba(image)
    if suffix != ".json":
        raise ValueError("expected .png, .jpg, .webp, .svg, or .json")
    return grid_image(read_grid(path))


def hex_color(pixel):
    return "#" + bytes(pixel[:3] if pixel[3] == 255 else pixel).hex()


def source_image(args):
    image = read_image(args.source)
    if args.crop:
        x, y, width, height = args.crop
        if min(x, y) < 0 or min(width, height) < 1 or x + width > image.width or y + height > image.height:
            raise ValueError("crop must be a positive rectangle inside the source")
        image = image.crop((x, y, x + width, y + height))
    scale = args.scale
    if scale < 1 or image.width % scale or image.height % scale:
        raise ValueError("source dimensions must be divisible by a positive integer scale")
    if scale == 1:
        return image
    width, height = image.width // scale, image.height // scale
    native = Image.new("RGBA", (width, height))
    for y in range(height):
        for x in range(width):
            left, top = x * scale, y * scale
            block = image.crop((left, top, left + scale, top + scale))
            if any(low != high for low, high in block.getextrema()):
                raise ValueError(f"mixed source pixels in cell ({x}, {y}); check crop/scale, or use snap for off-grid art")
            native.putpixel((x, y), block.getpixel((0, 0)))
    return native


def grid_dict(image):
    colors = [color for _, color in sorted(
        (image.getcolors(image.width * image.height) or []), key=lambda item: -item[0])
        if color != TRANSPARENT]
    if len(colors) > len(SYMBOLS):
        raise ValueError("editable grids support up to 62 visible colors; export/check can use the image directly")
    symbols = dict(zip(colors, SYMBOLS))
    rows = ["".join(symbols.get(image.getpixel((x, y)), ".") for x in range(image.width))
            for y in range(image.height)]
    return {"palette": {key: hex_color(pixel) for pixel, key in symbols.items()}, "rows": rows}


def to_svg(image):
    paths = {}
    for y in range(image.height):
        x = 0
        for pixel, run in groupby(image.crop((0, y, image.width, y + 1)).get_flattened_data()):
            width = sum(1 for _ in run)
            if pixel[3]:
                paths.setdefault(pixel, []).append(f"M{x} {y}h{width}v1h-{width}z")
            x += width
    lines = []
    for pixel, runs in paths.items():
        opacity = f' fill-opacity="{pixel[3] / 255:.9f}"' if pixel[3] != 255 else ""
        lines.append(f'  <path fill="#{bytes(pixel[:3]).hex()}"{opacity} d="{"".join(runs)}"/>')
    return "\n".join([
        '<svg xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="0 0 {image.width} {image.height}" shape-rendering="crispEdges">',
        *lines, "</svg>", "",
    ]).encode("ascii")


def differences(source, candidate):
    if source.size != candidate.size:
        raise ValueError(f"native sizes differ: expected {source.width}x{source.height}, "
                         f"got {candidate.width}x{candidate.height}")
    return [
        (i % source.width, i // source.width, want, got)
        for i, (want, got) in enumerate(zip(source.get_flattened_data(), candidate.get_flattened_data()))
        if want != got
    ]


def report(image, mismatches, limit):
    count = len(mismatches)
    label = "mismatch" if count == 1 else "mismatches"
    print(f"{count} {label} ({image.width}x{image.height}; zero-based x,y)")
    for x, y, want, got in mismatches[:limit]:
        print(f"  ({x}, {y}): expected {hex_color(want) if want[3] else 'transparent'}, "
              f"got {hex_color(got) if got[3] else 'transparent'}")
    if count > limit:
        print(f"  ... {count - limit} more")


def preview(source, candidate, mismatches, path):
    mask = Image.new("RGBA", source.size)
    for x, y, want, got in mismatches:
        color = "#dc2655" if not got[3] else "#007da0" if not want[3] else "#b86a00"
        mask.paste(color, (x, y, x + 1, y + 1))
    zoom, gap = 4, 12
    width, height = max(source.width * zoom, 76), source.height
    sheet = Image.new("RGBA", (3 * width + 4 * gap, height * (zoom + 1) + 72), "#f4efe5")
    draw = ImageDraw.Draw(sheet)
    for i, (label, image) in enumerate(zip(("Source", "Candidate", "Mismatch"), (source, candidate, mask))):
        x = gap + i * (width + gap)
        for scale, y in ((1, 30), (zoom, height + 42)):
            tile = image.resize((image.width * scale, height * scale), Image.Resampling.NEAREST)
            draw.text((x, y - 15), f"{label} {scale}x", fill="#212122")
            draw.rectangle((x, y, x + tile.width - 1, y + tile.height - 1), fill="#ffffff")
            sheet.alpha_composite(tile, (x, y))
    draw.text((gap, sheet.height - 20), "Red: missing  Blue: extra  Ochre: color/alpha", fill="#212122")
    sheet.convert("RGB").save(path, format="PNG")


# --- snap: off-grid or blurry art -> grid -------------------------------------------------


def edge_profiles(image):
    """Mean color change across each vertical and horizontal pixel boundary."""
    flat = Image.new("RGB", image.size, "#808080")
    flat.paste(image, mask=image.getchannel("A"))
    profiles = []
    for img in (flat, flat.transpose(Image.Transpose.TRANSPOSE)):
        w, h = img.size
        diff = ImageChops.difference(img.crop((1, 0, w, h)), img.crop((0, 0, w - 1, h))).convert("L")
        profiles.append([0.0, *diff.resize((w - 1, 1), Image.Resampling.BOX).get_flattened_data()])
    return profiles  # profiles[axis][x] = change between x-1 and x


def comb(profile, pitch):
    """How strongly the edges line up on a period, and where (phase in pixels)."""
    total = sum(profile) or 1
    step = 2j * math.pi / pitch
    s = sum(d * cmath.exp(step * x) for x, d in enumerate(profile) if d)
    return abs(s) / total, (cmath.phase(s) / (2 * math.pi) * pitch) % pitch


def detect_pitch(profiles, lo, hi):
    def score(p):
        return sum(comb(profile, p)[0] for profile in profiles) / 2

    candidates, p = [], lo
    while p <= hi:
        candidates.append((p, score(p)))
        p *= 1.002
    if not candidates:
        raise ValueError("image too small to detect a pixel grid; pass --pitch")
    best = max(s for _, s in candidates)
    peaks = [p for (_, a), (p, s), (_, b) in zip(candidates, candidates[1:], candidates[2:]) if a <= s >= b]
    # Harmonics (p/2, p/3) score like p itself; the true pitch is the largest strong peak.
    p = max((p for p in peaks if score(p) >= 0.85 * best), default=max(candidates, key=lambda c: c[1])[0])
    return max((p * (1 + i / 10000) for i in range(-20, 21)), key=score), best


def boundaries(profile, pitch, phase, length, snap_edges):
    """Cell boundary positions keyed by cell index; real edges win over the ideal comb."""
    mean = sum(profile) / len(profile)
    first = math.floor(-phase / pitch)
    last = math.ceil((length - phase) / pitch)
    lines = {}
    for k in range(first, last + 1):
        ideal = phase + k * pitch
        lines[k] = ideal
        if snap_edges:
            window = range(max(1, round(ideal - pitch / 4)), min(length - 1, round(ideal + pitch / 4)) + 1)
            peak = max(window, key=lambda x: profile[x], default=None)
            if peak is not None and profile[peak] > 2 * mean:
                lines[k] = peak
    return lines, first, last


def line_at(lines, pitch, k):
    if k in lines:
        return lines[k]
    edge = min(lines) if k < min(lines) else max(lines)
    return lines[edge] + (k - edge) * pitch


def color_distance(a, b):
    return math.dist(a[:3], b[:3])


def flood_background(cells, bg, tolerance):
    height, width = len(cells), len(cells[0])
    queue = deque((x, y) for y in range(height) for x in range(width)
                  if x in (0, width - 1) or y in (0, height - 1))
    seen = set()
    while queue:
        x, y = queue.popleft()
        if (x, y) in seen or not (0 <= x < width and 0 <= y < height):
            continue
        seen.add((x, y))
        cell = cells[y][x]
        if cell[3] and color_distance(cell, bg) > tolerance:
            continue
        cells[y][x] = TRANSPARENT
        queue.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))


def build_palette(colors, limit, fixed):
    if fixed:
        return [parse_color(c)[:3] for c in fixed["palette"].values()]
    distinct = list(dict.fromkeys(colors))
    if len(distinct) <= limit:
        return distinct
    strip = Image.new("RGB", (len(colors), 1))
    strip.putdata(colors)
    quantized = strip.quantize(colors=limit, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    flat = quantized.getpalette()
    return [tuple(flat[3 * i:3 * i + 3]) for _, i in quantized.getcolors()]


def snap(path, size, colors, pitch=None, crop=None, background="auto", fixed=None):
    is_svg = path.suffix.lower() == ".svg"
    image = read_image(path, size * SVG_ZOOM if is_svg else None)
    if crop:
        x, y, w, h = crop
        image = image.crop((x, y, x + w, y + h))
    profiles = edge_profiles(image)
    lengths = image.size
    if is_svg and not pitch:
        pitch, phases, strength, snap_edges = image.width / size, (0.0, 0.0), 1.0, False
    else:
        if not pitch:
            short = min(lengths)
            # ponytail: one global pitch; assumes the canvas holds at most 3x the target grid.
            pitch, strength = detect_pitch(profiles, max(2.0, short / (3 * size)), short / 12)
        else:
            strength = sum(comb(p, pitch)[0] for p in profiles) / 2
        phases = tuple(comb(profile, pitch)[1] for profile in profiles)
        snap_edges = True
    axes = [boundaries(profiles[a], pitch, phases[a], lengths[a], snap_edges) for a in (0, 1)]
    (xl, x0, x1), (yl, y0, y1) = axes

    def box(kx, ky, inset):
        left, right = line_at(xl, pitch, kx), line_at(xl, pitch, kx + 1)
        top, bottom = line_at(yl, pitch, ky), line_at(yl, pitch, ky + 1)
        dx, dy = (right - left) * inset, (bottom - top) * inset
        x0, y0 = min(max(round(left + dx), 0), image.width - 1), min(max(round(top + dy), 0), image.height - 1)
        return (x0, y0, min(max(round(right - dx), x0 + 1), image.width),
                min(max(round(bottom - dy), y0 + 1), image.height))

    xs, ys = range(x0, x1), range(y0, y1)
    cells = []
    for ky in ys:
        row = []
        for kx in xs:
            r, g, b, a = (round(v) for v in ImageStat.Stat(image.crop(box(kx, ky, 0.25))).median)
            row.append((r, g, b, 255) if a >= 128 else TRANSPARENT)
        cells.append(row)
    if background == "auto" and image.getchannel("A").getextrema()[0] < 255:
        background = "none"  # the art already carries its own transparency
    if background != "none":
        if background == "auto":
            border = [c for i, row in enumerate(cells) for j, c in enumerate(row)
                      if i in (0, len(cells) - 1) or j in (0, len(row) - 1)]
            opaque = [c for c in border if c[3]]
            if len(opaque) > len(border) / 2:
                bg = tuple(sorted(c[i] for c in opaque)[len(opaque) // 2] for i in range(4))
                flood_background(cells, bg, 24)
        else:
            flood_background(cells, parse_color(background), 24)
    filled = [(i, j) for i, row in enumerate(cells) for j, c in enumerate(row) if c[3]]
    if not filled:
        raise ValueError("nothing left after background removal; try --background none")
    window = []
    for axis, count in ((1, len(xs)), (0, len(ys))):
        lo = min(f[axis] for f in filled)
        hi = max(f[axis] for f in filled) + 1
        if hi - lo > size:
            raise ValueError(f"art spans {hi - lo} cells at pitch {pitch:.3f}px, more than --size {size}; "
                             "raise --size or pass --pitch")
        window.append(0 if count == size else lo - (size - (hi - lo)) // 2)
    wx, wy = window

    def cell(i, j):
        inside = 0 <= i < len(cells) and 0 <= j < len(cells[0])
        return cells[i][j] if inside else TRANSPARENT

    picked = [[cell(wy + y, wx + x) for x in range(size)] for y in range(size)]
    palette = build_palette([c[:3] for row in picked for c in row if c[3]], colors, fixed)
    nearest = {}  # exact nearest palette color; Pillow's palette quantizer merges close shades
    flat = Image.new("RGB", image.size)
    flat.paste(image, mask=image.getchannel("A"))
    review, out = [], Image.new("RGBA", (size, size))
    for y in range(size):
        for x in range(size):
            if not picked[y][x][3]:
                continue
            crop_box = box(xs.start + wx + x, ys.start + wy + y, 0.2)
            region = flat.crop(crop_box)
            votes = {}
            for n, color in region.getcolors(region.width * region.height):
                if color not in nearest:
                    nearest[color] = min(palette, key=lambda c: color_distance(c, color))
                votes[nearest[color]] = votes.get(nearest[color], 0) + n
            ranked = sorted(votes.items(), key=lambda item: -item[1])
            winner, share = ranked[0][0], ranked[0][1] / sum(votes.values())
            out.putpixel((x, y), (*winner, 255))
            if share < 0.6:
                review.append((share, x, y, [c for c, _ in ranked[:2]]))
    if fixed:
        keys = {parse_color(v)[:3]: k for k, v in fixed["palette"].items()}
        grid = {"palette": dict(fixed["palette"]), "rows": [
            "".join(keys[out.getpixel((x, y))[:3]] if out.getpixel((x, y))[3] else "." for x in range(size))
            for y in range(size)]}
    else:
        grid = grid_dict(out)
    left, top = line_at(xl, pitch, xs.start + wx), line_at(yl, pitch, ys.start + wy)
    right = line_at(xl, pitch, xs.start + wx + size)
    bottom = line_at(yl, pitch, ys.start + wy + size)
    ox, oy = crop[:2] if crop else (0, 0)
    grid["source"] = {"path": str(path.resolve()), "width": size * SVG_ZOOM if is_svg else None,
                      "box": [round(v, 2) for v in (left + ox, top + oy, right + ox, bottom + oy)]}
    symbol = {v.lower(): k for k, v in grid["palette"].items()}
    notes = {"pitch": pitch, "strength": strength, "review": [
        (x, y, share, [symbol.get(hex_color((*c, 255)), "?") for c in top2])
        for share, x, y, top2 in sorted(review)]}
    return grid, notes


def reference(grid, base=Path()):
    source = grid.get("source")
    if not isinstance(source, dict) or not (base / source.get("path", "")).is_file():
        return None
    image = read_image(base / source["path"], source.get("width"))
    return image.crop(tuple(round(v) for v in source["box"]))


def ruler(rows):
    width = len(rows[0])
    pad = len(str(len(rows) - 1))
    tens = "".join(str(x // 10) if x % 10 == 0 else " " for x in range(width))
    units = "".join(str(x % 10) for x in range(width))
    lines = [" " * (pad + 1) + tens, " " * (pad + 1) + units]
    lines += [f"{y:>{pad}} {row}" for y, row in enumerate(rows)]
    return "\n".join(lines)


def sheet(grid, zoom, base=Path()):
    art = grid_image(grid)
    w, h = art.size
    ref = reference(grid, base)
    tile = art.resize((w * zoom, h * zoom), Image.Resampling.NEAREST)
    margin, gap = 22, 16
    panels = [("grid", tile)]
    if ref:
        ref = ref.convert("RGBA").resize(tile.size, Image.Resampling.LANCZOS)
        mix = ref.copy()
        mix.alpha_composite(Image.blend(Image.new("RGBA", tile.size), tile, 0.6))
        panels = [("reference", ref), ("grid", tile), ("grid over reference", mix)]
    out = Image.new("RGBA", (len(panels) * (tile.width + margin + gap) + gap, tile.height + margin + 40), "#f4efe5")
    draw = ImageDraw.Draw(out)
    for n, (label, panel) in enumerate(panels):
        ox, oy = gap + margin + n * (tile.width + margin + gap), 30
        draw.text((ox, 4), label, fill="#212122")
        draw.rectangle((ox, oy, ox + tile.width - 1, oy + tile.height - 1), fill="#ffffff")
        out.alpha_composite(panel, (ox, oy))
        lines = ImageDraw.Draw(overlay := Image.new("RGBA", tile.size))
        for i in range(0, max(w, h) + 1):
            if i % 8 and zoom < 6:
                continue
            shade = (0, 0, 0, 40 if i % 8 else 110)
            lines.line((i * zoom, 0, i * zoom, tile.height), fill=shade)
            lines.line((0, i * zoom, tile.width, i * zoom), fill=shade)
        out.alpha_composite(overlay, (ox, oy))
        for i in range(0, max(w, h), 8):
            if i < w:
                draw.text((ox + i * zoom + 2, oy - 12), str(i), fill="#6b6b6b")
            if i < h:
                draw.text((ox - margin + 2, oy + i * zoom + 2), str(i), fill="#6b6b6b")
    return out.convert("RGB")


def cells_of(spec, width, height):
    match = re.fullmatch(r"(\d+),(\d+)(?::(\d+),(\d+))?", spec)
    if not match:
        raise ValueError(f"bad cell {spec!r}; use x,y or x1,y1:x2,y2")
    x1, y1 = int(match[1]), int(match[2])
    x2, y2 = (int(match[3]), int(match[4])) if match[3] else (x1, y1)
    if not (x1 <= x2 < width and y1 <= y2 < height):
        raise ValueError(f"{spec} is outside the {width}x{height} grid or reversed")
    return [(x, y) for y in range(y1, y2 + 1) for x in range(x1, x2 + 1)]


def paint(grid, color, specs):
    palette = grid["palette"]
    if color.startswith("#"):
        parse_grid({"palette": {"0": color}, "rows": ["0"]})
        symbol = next((k for k, v in palette.items() if v.lower() == color.lower()), None)
        if symbol is None:
            symbol = next((s for s in SYMBOLS if s not in palette), None)
            if symbol is None:
                raise ValueError("palette is full (62 colors)")
            palette[symbol] = color.lower()
    elif color == "." or color in palette:
        symbol = color
    else:
        raise ValueError(f"unknown symbol {color!r}; use '.', a palette symbol, or #RRGGBB")
    rows = [list(row) for row in grid["rows"]]
    for spec in specs:
        for x, y in cells_of(spec, len(rows[0]), len(rows)):
            rows[y][x] = symbol
    grid["rows"] = ["".join(row) for row in rows]
    return symbol


def etag(path):
    stat = path.stat()
    return f'"{stat.st_mtime_ns}-{stat.st_size}"'


def committed(path):
    # Done means the person committed the exported SVG: tracked and unchanged since HEAD. Saving never marks done.
    if not path.is_file():
        return False
    status = subprocess.run(["git", "status", "--porcelain", "--ignored", "--", path.name],
                            cwd=path.parent, capture_output=True, text=True)
    return status.returncode == 0 and not status.stdout


def serve(target, port):
    def scan():
        # Rescanned per request so grids added while the editor runs show up in the picker.
        return {p.stem: p for p in (sorted(target.glob("*.json")) if target.is_dir() else [target])}

    if not scan():
        raise ValueError(f"no grid JSON in {target}")
    editor = Path(__file__).with_name("editor.html")
    hosts = {f"127.0.0.1:{port}", f"localhost:{port}"}

    class Handler(BaseHTTPRequestHandler):
        def reply(self, code, body=b"", kind="application/json", tag=None):
            self.send_response(code)
            if tag:
                self.send_header("ETag", tag)
            self.send_header("Cache-Control", "no-store")
            if code != 304:
                self.send_header("Content-Type", kind)
                self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if code != 304:
                self.wfile.write(body)

        def allowed(self):
            # Blocks DNS-rebinding pages from reaching the file through this local server.
            if self.headers.get("Host") in hosts:
                return True
            self.reply(403, b"forbidden host", "text/plain")
            return False

        def resolve(self):
            url = urlsplit(self.path)
            grids = scan()
            name = parse_qs(url.query).get("icon", [next(iter(grids), "")])[0]
            return url.path, grids.get(name)

        def do_GET(self):
            if not self.allowed():
                return
            route, path = self.resolve()
            if route == "/":
                return self.reply(200, editor.read_bytes(), "text/html; charset=utf-8")
            if route == "/icons":
                listing = []
                for name, grid_path in scan().items():
                    grid = json.loads(grid_path.read_text())
                    done = str(grid.get("target", "")).endswith(".svg") and committed((grid_path.parent / grid["target"]).resolve())
                    listing.append({"name": name, "done": done, "palette": grid["palette"], "rows": grid["rows"]})
                return self.reply(200, json.dumps(listing).encode())
            if path is None:
                return self.reply(404, b"unknown icon", "text/plain")
            if route == "/grid":
                tag = etag(path)
                if self.headers.get("If-None-Match") == tag:
                    return self.reply(304, tag=tag)
                return self.reply(200, path.read_bytes(), tag=tag)
            if route == "/reference.png":
                try:
                    ref = reference(json.loads(path.read_text()), path.parent)
                except (ValueError, OSError):
                    ref = None
                if ref is None:
                    return self.reply(404, b"no reference", "text/plain")
                buffer = BytesIO()
                ref.save(buffer, "PNG")
                return self.reply(200, buffer.getvalue(), "image/png")
            self.reply(404, b"not found", "text/plain")

        def do_POST(self):
            if not self.allowed():
                return
            route, path = self.resolve()
            if route != "/export" or path is None:
                return self.reply(404, b"not found", "text/plain")
            try:
                grid = read_grid(path)
                if not str(grid.get("target", "")).endswith(".svg"):
                    raise ValueError("this grid has no .svg target to save to")
                if all(cell == "." for row in grid["rows"] for cell in row):
                    raise ValueError("grid is empty; nothing written")
                image = grid_image(grid)
                svg = to_svg(image)
                if differences(image, rasterize(svg)):
                    raise ValueError("SVG would not render back exactly; nothing written")
            except ValueError as error:
                return self.reply(400, str(error).encode(), "text/plain")
            target = (path.parent / grid["target"]).resolve()
            target.write_bytes(svg)
            self.reply(200, json.dumps({"target": str(target)}).encode())

        def do_PUT(self):
            if not self.allowed():
                return
            route, path = self.resolve()
            if route != "/grid" or path is None:
                return self.reply(404, b"not found", "text/plain")
            if self.headers.get("If-Match") != etag(path):
                return self.reply(409, b"file changed on disk", "text/plain", etag(path))
            try:
                save_grid(path, json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0)))))
            except ValueError as error:
                return self.reply(400, str(error).encode(), "text/plain")
            self.reply(200, b"{}", tag=etag(path))

        def log_message(self, *args):
            pass

    # Single-threaded on purpose: the etag check and the write cannot interleave.
    server = HTTPServer(("127.0.0.1", port), Handler)
    print(f"Editing {target} at http://127.0.0.1:{port}/  (Ctrl+C to stop)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    for verb in ("extract", "export", "check"):
        command = commands.add_parser(verb)
        command.add_argument("source", type=Path, help="PNG, SVG, or editable JSON grid")
        command.add_argument("--crop", type=int, nargs=4, metavar=("X", "Y", "W", "H"))
        command.add_argument("--scale", type=int, default=1, help="undo an exact integer upscale")
    commands.choices["export"].add_argument("output", type=Path)
    check = commands.choices["check"]
    check.add_argument("candidate", type=Path, help="PNG, SVG, or editable JSON grid (at native size)")
    check.add_argument("--preview", type=Path, help="write a comparison PNG")
    check.add_argument("--limit", type=int, default=20, help="maximum number of coordinates to report")

    command = commands.add_parser("snap", help="turn off-grid or blurry art into a grid JSON")
    command.add_argument("source", type=Path, help="PNG/JPG/WebP (pitch auto-detected) or SVG (viewBox = grid)")
    command.add_argument("output", type=Path, help="grid JSON to write")
    command.add_argument("--size", type=int, default=48, help="grid width and height in cells")
    command.add_argument("--colors", type=int, default=16, help="maximum palette size")
    command.add_argument("--palette", type=Path, help="reuse the palette of an existing grid JSON")
    command.add_argument("--pitch", type=float, help="source pixels per cell, if detection is wrong")
    command.add_argument("--crop", type=int, nargs=4, metavar=("X", "Y", "W", "H"))
    command.add_argument("--background", default="auto", help="auto, none, or #RRGGBB to make transparent")
    command.add_argument("--limit", type=int, default=20, help="maximum number of review cells to list")

    command = commands.add_parser("show", help="print a grid with coordinate rulers")
    command.add_argument("grid", type=Path)
    command = commands.add_parser("paint", help="set cells: paint grid.json SYMBOL|#hex|. x,y x1,y1:x2,y2 ...")
    command.add_argument("grid", type=Path)
    command.add_argument("color")
    command.add_argument("cells", nargs="+")
    command = commands.add_parser("preview", help="render grid (and its reference) to a zoomed PNG")
    command.add_argument("grid", type=Path)
    command.add_argument("output", type=Path)
    command.add_argument("--zoom", type=int, default=10)
    command = commands.add_parser("serve", help="open the visual editor on a grid JSON or a folder of them")
    command.add_argument("grid", type=Path, help="grid JSON, or a folder whose *.json grids the editor lists")
    command.add_argument("--port", type=int, default=8048)
    args = parser.parse_args()
    try:
        if args.command == "snap":
            if not 1 <= args.colors <= len(SYMBOLS) or args.size < 1:
                raise ValueError(f"--colors must be 1-{len(SYMBOLS)} and --size positive")
            fixed = read_grid(args.palette) if args.palette else None
            grid, notes = snap(args.source, args.size, args.colors, args.pitch, args.crop,
                               args.background, fixed)
            save_grid(args.output, grid)
            review = notes["review"]
            print(f"wrote {args.output}: {args.size}x{args.size}, {len(grid['palette'])} colors, "
                  f"pitch {notes['pitch']:.3f}px, grid strength {notes['strength']:.2f}")
            if notes["strength"] < 0.3:
                print("  weak grid: the source may not be pixel art at this pitch; check with preview")
            print(f"{len(review)} cells to review (vote share < 60%; zero-based x,y, top candidates):")
            for x, y, share, top in review[:args.limit]:
                print(f"  ({x}, {y}): {share:.0%} {' vs '.join(top)}")
            if len(review) > args.limit:
                print(f"  ... {len(review) - args.limit} more")
            return 0
        if args.command == "show":
            grid = read_grid(args.grid)
            counts = "".join(grid["rows"])
            for key, color in grid["palette"].items():
                print(f"{key} {color} x{counts.count(key)}")
            print(ruler(grid["rows"]))
            return 0
        if args.command == "paint":
            grid = read_grid(args.grid)
            symbol = paint(grid, args.color, args.cells)
            save_grid(args.grid, grid)
            print(f"painted {symbol!r} into {len(args.cells)} cell spec(s)")
            return 0
        if args.command == "preview":
            if args.output.suffix.lower() != ".png" or args.zoom < 1:
                raise ValueError("output must be .png and --zoom positive")
            sheet(read_grid(args.grid), args.zoom, args.grid.parent).save(args.output)
            print(f"wrote {args.output}")
            return 0
        if args.command == "serve":
            for grid in [args.grid] if args.grid.is_file() else sorted(args.grid.glob("*.json")):
                read_grid(grid)
            serve(args.grid.resolve(), args.port)
            return 0
        source = source_image(args)
        if args.command == "extract":
            print(json.dumps(grid_dict(source), indent=2))
            return 0
        if args.command == "export":
            if args.output.suffix.lower() != ".svg" or args.output.resolve() == args.source.resolve():
                raise ValueError("output must be an .svg file distinct from the source")
            svg = to_svg(source)
            mismatches = differences(source, rasterize(svg))
            report(source, mismatches, 20)
            if not mismatches:
                args.output.write_bytes(svg)
            return int(bool(mismatches))
        if args.limit < 0:
            raise ValueError("--limit cannot be negative")
        candidate = read_image(args.candidate)
        mismatches = differences(source, candidate)
        if args.preview:
            if args.preview.suffix.lower() != ".png" or args.preview.resolve() in {
                args.source.resolve(), args.candidate.resolve()
            }:
                raise ValueError("preview must be a .png file distinct from both inputs")
            preview(source, candidate, mismatches, args.preview)
        report(source, mismatches, args.limit)
        return int(bool(mismatches))
    except (ValueError, OSError, Image.DecompressionBombError, json.JSONDecodeError) as error:
        parser.exit(2, f"{parser.prog}: {error}\n")


if __name__ == "__main__":
    sys.exit(main())
