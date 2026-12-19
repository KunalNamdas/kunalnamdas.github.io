"""Generate static brand assets from src/components/brand/geometry.json.

Writes public/brand/*.svg and src/app/icon.svg (vector), and the raster icons
(src/app/favicon.ico, src/app/apple-icon.png, public/icons/*.png) by drawing the
mark with Pillow at 4x and downsampling. Run from the repo root:

    python scripts/build-brand.py
"""
import io, json, re
from PIL import Image, ImageDraw

G = json.load(io.open("src/components/brand/geometry.json", encoding="utf-8"))
mark, word, full = G["mark"], G["wordmark"], G["full"]
RED, WHITE, INK = "#E10600", "#FFFFFF", "#0A0A0A"
TITLE = "Kunal Namdas"


def mark_svg(fill, mid):
    return (
        f'<defs><mask id="{mid}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">'
        f'<rect width="64" height="64" fill="#fff"/>'
        f'<path d="{mark["bars"]}" stroke="#000" stroke-width="{mark["cutWidth"]}" fill="none"/>'
        f'<path d="{mark["slash"]}" stroke="#000" stroke-width="{mark["cutWidth"]}" fill="none"/>'
        f"</mask></defs>"
        f'<path d="{mark["shield"]}" fill="{fill}" mask="url(#{mid})"/>'
    )


def word_svg(color, accent):
    out = []
    for l in word["letters"]:
        parts = []
        for p in l["parts"]:
            c = accent if p.get("accent") else color
            if p["mode"] == "fill":
                parts.append(f'<path d="{p["d"]}" fill="{c}"/>')
            else:
                parts.append(f'<path d="{p["d"]}" fill="none" stroke="{c}" stroke-width="{word["stroke"]}"/>')
        out.append(f'<g transform="translate({l["x"]} 0)">{"".join(parts)}</g>')
    return "".join(out)


def svg(viewbox, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" aria-label="{TITLE}">'
        f"<title>{TITLE}</title>{body}</svg>\n"
    )


def full_svg(mark_fill, color, accent, mid):
    g = f'<g transform="translate({full["wordmarkX"]} {full["wordmarkY"]}) scale({full["wordmarkScale"]})">{word_svg(color, accent)}</g>'
    return svg(full["viewBox"], mark_svg(mark_fill, mid) + g)


def write(path, text):
    io.open(path, "w", encoding="utf-8", newline="\n").write(text)
    print("wrote", path)


write("public/brand/logo-mark.svg", svg(mark["viewBox"], mark_svg(RED, "kn-m")))
write("public/brand/logo-full.svg", full_svg(RED, WHITE, RED, "kn-f"))
write("public/brand/logo-full-on-light.svg", full_svg(RED, INK, RED, "kn-l"))
write("public/brand/logo-white.svg", full_svg(WHITE, WHITE, WHITE, "kn-w"))
write("public/brand/logo-mono.svg", full_svg("currentColor", "currentColor", "currentColor", "kn-o"))
write("public/brand/wordmark.svg", svg(word["viewBox"], word_svg(WHITE, RED)))
write("src/app/icon.svg", svg(mark["viewBox"], mark_svg(RED, "kn-i")))


# ---------- raster: rasterise the mark with Pillow (polygon approximation) ----------
def shield_points(s, steps=24):
    """Flatten the shield path (M, L, V, C, Z only) to points in 64-unit space."""
    toks = re.findall(r"[MLVCZ]|-?\d+(?:\.\d+)?", s)
    pts, i, cur = [], 0, (0.0, 0.0)
    while i < len(toks):
        t = toks[i]
        if t in ("M", "L"):
            cur = (float(toks[i + 1]), float(toks[i + 2])); pts.append(cur); i += 3
        elif t == "V":
            cur = (cur[0], float(toks[i + 1])); pts.append(cur); i += 2
        elif t == "C":
            p1 = (float(toks[i + 1]), float(toks[i + 2]))
            p2 = (float(toks[i + 3]), float(toks[i + 4]))
            p3 = (float(toks[i + 5]), float(toks[i + 6]))
            p0 = cur
            for k in range(1, steps + 1):
                u = k / steps
                a, b, c, d = (1 - u) ** 3, 3 * (1 - u) ** 2 * u, 3 * (1 - u) * u ** 2, u ** 3
                pts.append((a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]))
            cur = p3; i += 7
        else:
            i += 1
    return pts


def polylines(s):
    """Split an M/L/V stroke path into polylines."""
    toks = re.findall(r"[MLV]|-?\d+(?:\.\d+)?", s)
    lines, cur, i = [], None, 0
    while i < len(toks):
        t = toks[i]
        if t == "M":
            cur = [(float(toks[i + 1]), float(toks[i + 2]))]; lines.append(cur); i += 3
        elif t == "L":
            cur.append((float(toks[i + 1]), float(toks[i + 2]))); i += 3
        elif t == "V":
            cur.append((cur[-1][0], float(toks[i + 1]))); i += 2
        else:
            i += 1
    return lines


def draw_mark(size, bg=None, pad=0.0):
    ss = 4
    S = size * ss
    img = Image.new("RGBA", (S, S), bg or (0, 0, 0, 0))
    inner = S * (1 - 2 * pad)
    off = S * pad
    k = inner / 64.0
    tx = lambda p: (off + p[0] * k, off + p[1] * k)
    shape = Image.new("L", (S, S), 0)
    d = ImageDraw.Draw(shape)
    d.polygon([tx(p) for p in shield_points(mark["shield"])], fill=255)
    w = max(1, round(mark["cutWidth"] * k))
    for path in (mark["bars"], mark["slash"]):
        for line in polylines(path):
            d.line([tx(p) for p in line], fill=0, width=w, joint="curve")
    red = Image.new("RGBA", (S, S), (225, 6, 0, 255))
    img.paste(red, (0, 0), shape)
    return img.resize((size, size), Image.LANCZOS)


BG = (10, 10, 10, 255)
draw_mark(180, BG, 0.1).save("src/app/apple-icon.png"); print("wrote src/app/apple-icon.png")
draw_mark(192, BG, 0.08).save("public/icons/icon-192.png"); print("wrote public/icons/icon-192.png")
draw_mark(512, BG, 0.08).save("public/icons/icon-512.png"); print("wrote public/icons/icon-512.png")
draw_mark(512, BG, 0.2).save("public/icons/icon-maskable-512.png"); print("wrote public/icons/icon-maskable-512.png")
ico = draw_mark(256)
ico.save("src/app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]); print("wrote src/app/favicon.ico")
