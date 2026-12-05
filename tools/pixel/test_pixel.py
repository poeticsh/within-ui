#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow>=12.3"]
# ///
"""Self-check for pixel.py. Run: tools/pixel/test_pixel.py (needs uv and rsvg-convert)."""

import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

import random

from PIL import Image, ImageDraw, ImageFilter


def trace(*args):
    return subprocess.run(
        [sys.executable, str(Path(__file__).with_name("pixel.py")), *map(str, args)],
        capture_output=True, text=True,
    )


with TemporaryDirectory() as directory:
    source, grid, icon, preview = [
        Path(directory) / name for name in ("source.png", "grid.json", "icon.svg", "diff.png")
    ]
    native = Image.new("RGBA", (5, 3))
    for point in ((1, 0), (2, 0), (4, 2)):
        native.putpixel(point, (25, 79, 140, 255))
    upscaled = native.resize((10, 6), Image.Resampling.NEAREST)
    sheet = Image.new("RGBA", (12, 8), "white")
    sheet.paste(upscaled, (1, 1))
    sheet.save(source)
    crop = ("--crop", 1, 1, 10, 6, "--scale", 2)

    result = trace("extract", source, *crop)
    assert result.returncode == 0, result.stderr
    grid.write_text(result.stdout)
    result = trace("export", grid, icon)
    assert result.returncode == 0, result.stdout + result.stderr
    result = trace("check", source, icon, *crop)
    assert result.returncode == 0 and "0 mismatches (5x3" in result.stdout, result

    candidate = json.loads(grid.read_text())
    candidate["rows"][2] = "....."
    grid.write_text(json.dumps(candidate))
    result = trace("check", source, grid, *crop, "--preview", preview)
    assert result.returncode == 1 and "(4, 2): expected #194f8c, got transparent" in result.stdout, result
    assert preview.is_file()

    sheet.putpixel((1, 1), (25, 79, 140, 255))
    sheet.save(source)
    result = trace("extract", source, *crop)
    assert result.returncode == 2 and "mixed source pixels in cell (0, 0)" in result.stderr, result

    # snap: AI-style render of 48x48 art (non-integer scale, offset, blur, noise, white background)
    rng = random.Random(7)
    colors = [(20, 60, 140), (90, 180, 250), (230, 120, 30), (250, 210, 80), (30, 150, 110), (240, 240, 235)]
    art = Image.new("RGBA", (48, 48))
    draw = ImageDraw.Draw(art)
    draw.rectangle((6, 6, 41, 41), fill=(*colors[0], 255))
    for _ in range(40):
        x, y = rng.randrange(7, 38), rng.randrange(7, 38)
        draw.rectangle((x, y, min(40, x + rng.randrange(1, 6)), min(40, y + rng.randrange(1, 6))),
                       fill=(*rng.choice(colors[1:]), 255))
    blurry = Image.new("RGB", (1100, 1080), "white")
    big = art.resize((round(48 * 21.37), round(48 * 21.37)), Image.Resampling.NEAREST)
    blurry.paste(big, (37, 9), big)
    blurry = blurry.filter(ImageFilter.GaussianBlur(1.5))
    blurry = Image.eval(blurry, lambda v: max(0, min(255, v + rng.randint(-6, 6))))
    blurry.save(source)
    result = trace("snap", source, grid, "--size", 48, "--colors", 6)
    assert result.returncode == 0, result.stdout + result.stderr
    snapped = json.loads(grid.read_text())
    truth = {(*c, 255): c for c in colors}
    near = {k: min(colors, key=lambda c: sum((a - b) ** 2 for a, b in zip(c, Image.new("RGB", (1, 1), v).getpixel((0, 0)))))
            for k, v in snapped["palette"].items()}
    wrong = [(x, y) for y, row in enumerate(snapped["rows"]) for x, cell in enumerate(row)
             if (near.get(cell) if cell != "." else None) != (truth[art.getpixel((x, y))] if art.getpixel((x, y))[3] else None)]
    assert len(wrong) <= 10, (len(wrong), wrong[:10], result.stdout)

    # snap on a crisp SVG of known art is lossless; paint/show/preview round-trip
    exact = {"palette": {"0": "#194f8c", "1": "#fbaa2c"}, "rows": ["." * 16] * 3 + ["..0000000000111."] * 10 + ["." * 16] * 3}
    grid.write_text(json.dumps(exact))
    assert trace("export", grid, icon).returncode == 0
    result = trace("snap", icon, grid, "--size", 16)
    assert result.returncode == 0, result.stderr
    assert trace("check", icon, grid).returncode == 0, "snap of crisp svg must be exact"
    assert trace("paint", grid, "#ff0000", "0,0", "2,1:3,2").returncode == 0
    painted = json.loads(grid.read_text())
    red = next(k for k, v in painted["palette"].items() if v == "#ff0000")
    assert painted["rows"][0][0] == red and painted["rows"][2][3] == red and painted["rows"][1][1] == "."
    assert painted["source"]["box"] == [0, 0, 128, 128], painted["source"]
    result = trace("show", grid)
    assert result.returncode == 0 and " 9 " not in result.stdout.splitlines()[0]
    assert trace("preview", grid, preview).returncode == 0 and preview.is_file()
    assert trace("paint", grid, "z", "0,0").returncode == 2
    assert trace("paint", grid, "0", "16,0").returncode == 2

with TemporaryDirectory() as directory:
    folder = Path(directory)
    for name, color in (("a", "#ff0000"), ("b", "#0000ff")):
        (folder / f"{name}.json").write_text(json.dumps({"palette": {"1": color}, "rows": ["1."]}))
    server = subprocess.Popen([sys.executable, str(Path(__file__).with_name("pixel.py")), "serve", folder, "--port", "8059"],
                              stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    try:
        base = "http://127.0.0.1:8059"
        for _ in range(100):
            try:
                names = [entry["name"] for entry in json.load(urlopen(f"{base}/icons"))]
                break
            except URLError:
                time.sleep(0.05)
        assert names == ["a", "b"], names
        (folder / "c.json").write_text(json.dumps({"palette": {"1": "#00ff00"}, "rows": ["1."]}))
        assert [entry["name"] for entry in json.load(urlopen(f"{base}/icons"))] == ["a", "b", "c"]
        (folder / "c.json").unlink()
        response = urlopen(f"{base}/grid?icon=b")
        assert json.load(response)["palette"]["1"] == "#0000ff"
        body = json.dumps({"palette": {"1": "#0000ff"}, "rows": [".1"]}).encode()
        urlopen(Request(f"{base}/grid?icon=b", body, {"If-Match": response.headers["ETag"]}, method="PUT"))
        assert json.loads((folder / "b.json").read_text())["rows"] == [".1"]
        assert json.loads((folder / "a.json").read_text())["rows"] == ["1."]
        try:
            urlopen(Request(f"{base}/export?icon=a", b"", method="POST"))
            raise AssertionError("export without a target must fail")
        except HTTPError as error:
            assert error.code == 400
        grid = json.loads((folder / "b.json").read_text())
        (folder / "b.json").write_text(json.dumps({**grid, "target": "out/b.svg"}))
        (folder / "out").mkdir()
        urlopen(Request(f"{base}/export?icon=b", b"", method="POST"))
        assert 'fill="#0000ff"' in (folder / "out/b.svg").read_text()
        done = lambda: [e["done"] for e in json.load(urlopen(f"{base}/icons"))]
        assert done() == [False, False], "saving must not mark done"
        git = lambda *args: subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *args], cwd=folder, check=True, capture_output=True)
        git("init", "-q"); git("add", "out/b.svg"); git("commit", "-qm", "b")
        assert done() == [False, True], "committing the SVG marks done"
        (folder / "out/b.svg").write_text("<svg/>")
        assert done() == [False, False], "an uncommitted change reopens it"
    finally:
        server.terminate()

print("ok")
