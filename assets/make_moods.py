"""Plantsistant mood icons (32x32 pixel art, same pot as the brand icon).

Run: python assets/make_moods.py
Writes assets/moods/<mood>.svg, assets/moods/sheet.svg (all moods, for review) and
frontend/src/moods.ts (the pixels the dashboard card draws). Approved by the owner.
"""

from pathlib import Path

W = H = 32
PAL = {
    "L": "#5FD28A",
    "l": "#2F9E5F",
    "S": "#2A8550",
    "Y": "#C9C26A",
    "y": "#9C9440",  # wilted leaves
    "R": "#B9542E",
    "r": "#D9683C",
    "P": "#E8845A",
    "p": "#C9653C",
    "h": "#F6A882",
    "E": "#2B2D42",
    "W": "#FFFFFF",
    "C": "#F7A1A1",
    "B": "#3FA9F5",
    "b": "#BDE6FF",
    "D": "#2A85D6",
    "T": "#FF7A9A",
    "t": "#E0567A",
    "O": "#FFC83D",
    "o": "#FF9F1C",  # sun
    "I": "#9ED8FF",
    "i": "#5BB8F0",  # ice / cold
    "G": "#8A8F98",
    "g": "#5C616B",  # grey (sensor)
    "Z": "#B7A6FF",  # sleepy z
    "K": "#FFE066",  # sparkle
}


class Canvas:
    def __init__(self):
        self.g = [["." for _ in range(W)] for _ in range(H)]

    def put(self, x, y, c):
        if 0 <= x < W and 0 <= y < H:
            self.g[y][x] = c

    def h(self, x0, x1, y, c):
        for x in range(x0, x1 + 1):
            self.put(x, y, c)

    def pts(self, pts, c):
        for x, y in pts:
            self.put(x, y, c)

    def svg(self, scale=1):
        rects = []
        for y, row in enumerate(self.g):
            x = 0
            while x < W:
                c = row[x]
                if c == ".":
                    x += 1
                    continue
                n = 1
                while x + n < W and row[x + n] == c:
                    n += 1
                rects.append(f'<rect x="{x}" y="{y}" width="{n}" height="1" fill="{PAL[c]}"/>')
                x += n
        return rects


def pot(c: Canvas, dy=0):
    c.h(6, 25, 13 + dy, "r")
    c.h(5, 26, 14 + dy, "R")
    c.h(5, 26, 15 + dy, "R")
    body = {
        16: (7, 24),
        17: (7, 24),
        18: (7, 24),
        19: (8, 23),
        20: (8, 23),
        21: (8, 23),
        22: (8, 23),
        23: (9, 22),
        24: (9, 22),
        25: (9, 22),
        26: (10, 21),
        27: (10, 21),
        28: (11, 20),
    }
    for y, (a, b) in body.items():
        c.h(a, b, y + dy, "P")
        c.put(b, y + dy, "p")
        c.put(b - 1, y + dy, "p")
        if y < 24:
            c.put(a, y + dy, "h")


def leaves_up(c: Canvas, light="L", dark="l"):
    left = [(3, 5, 7), (4, 4, 9), (5, 4, 11), (6, 5, 12), (7, 6, 13), (8, 8, 14), (9, 11, 14)]
    right = [
        (2, 24, 26),
        (3, 22, 27),
        (4, 20, 27),
        (5, 19, 26),
        (6, 17, 25),
        (7, 17, 23),
        (8, 17, 20),
    ]
    for y, a, b in left + right:
        c.h(a, b, y, light)
    c.pts([(4, 5), (5, 6), (6, 7), (7, 7), (8, 8), (9, 8), (10, 8), (11, 9), (12, 9)], dark)
    c.pts([(27, 4), (26, 5), (25, 6), (24, 6), (23, 7), (22, 7), (21, 7), (20, 8), (19, 8)], dark)
    for y in range(8, 13):
        c.h(15, 16, y, "S")


def leaves_droopy(c: Canvas, light="Y", dark="y"):
    # stem bends, leaves hang down over the rim
    for y in range(9, 13):
        c.h(15, 16, y, "S")
    c.pts([(14, 8), (15, 8), (16, 8), (17, 8)], "S")
    left = [(8, 9, 13), (9, 7, 13), (10, 5, 12), (11, 4, 10), (12, 4, 8), (13, 3, 6)]
    right = [(8, 18, 22), (9, 18, 24), (10, 19, 26), (11, 21, 27), (12, 23, 27), (13, 25, 28)]
    for y, a, b in left + right:
        c.h(a, b, y, light)
    c.pts([(4, 12), (5, 12), (6, 12), (7, 11), (8, 11), (9, 10), (10, 10)], dark)
    c.pts([(27, 12), (26, 12), (25, 12), (24, 11), (23, 11), (22, 10), (21, 10)], dark)


def eyes(c, style, y=18):
    if style == "happy":  # ^ ^
        c.pts([(10, y), (11, y - 1), (12, y)], "E")
        c.pts([(19, y), (20, y - 1), (21, y)], "E")
    elif style == "open":
        for yy in (y - 1, y, y + 1):
            c.h(11, 12, yy, "E")
            c.h(19, 20, yy, "E")
        c.put(11, y - 1, "W")
        c.put(19, y - 1, "W")
    elif style == "tired":  # half-closed
        c.h(10, 12, y, "E")
        c.h(19, 21, y, "E")
        c.h(11, 12, y + 1, "E")
        c.h(19, 20, y + 1, "E")
    elif style == "closed":  # sleeping - -
        c.h(10, 12, y + 1, "E")
        c.h(19, 21, y + 1, "E")
    elif style == "worried":  # brows up + dots
        c.pts([(10, y - 2), (11, y - 3), (21, y - 2), (20, y - 3)], "E")
        c.h(11, 12, y, "E")
        c.h(11, 12, y + 1, "E")
        c.h(19, 20, y, "E")
        c.h(19, 20, y + 1, "E")
    elif style == "dizzy":  # x x
        for dx in (0, 9):
            c.pts(
                [
                    (10 + dx, y - 1),
                    (12 + dx, y - 1),
                    (11 + dx, y),
                    (10 + dx, y + 1),
                    (12 + dx, y + 1),
                ],
                "E",
            )
    elif style == "wide":  # O O shocked
        for dx in (0, 9):
            c.pts([(11 + dx, y - 1), (10 + dx, y), (12 + dx, y), (11 + dx, y + 1)], "E")


def mouth(c, style, y=22):
    if style == "smile":
        c.put(13, y, "E")
        c.put(18, y, "E")
        c.h(14, 17, y + 1, "E")
    elif style == "grin":
        c.h(13, 18, y, "E")
        c.h(13, 18, y + 1, "T")
        c.h(14, 17, y + 2, "E")
    elif style == "tongue":
        c.h(13, 16, y - 1, "E")
        c.h(12, 17, y, "E")
        c.h(13, 16, y + 1, "T")
        c.h(14, 21, y + 2, "T")
        c.h(19, 24, y + 2, "T")
        c.h(21, 25, y + 3, "T")
        c.h(23, 25, y + 4, "t")
    elif style == "wobbly":
        c.pts([(13, y + 1), (14, y), (15, y + 1), (16, y), (17, y + 1), (18, y)], "E")
    elif style == "o":
        c.pts([(15, y), (16, y), (14, y + 1), (17, y + 1), (15, y + 2), (16, y + 2)], "E")
    elif style == "flat":
        c.h(13, 18, y + 1, "E")
    elif style == "frown":
        c.h(14, 17, y, "E")
        c.put(13, y + 1, "E")
        c.put(18, y + 1, "E")


def blush(c, y=20):
    c.h(8, 9, y, "C")
    c.h(22, 23, y, "C")


# --- extras ---------------------------------------------------------------------------


def sparkles(c):
    for x, y in [
        (3, 15),
        (2, 16),
        (3, 16),
        (4, 16),
        (3, 17),
        (28, 17),
        (27, 18),
        (28, 18),
        (29, 18),
        (28, 19),
        (29, 3),
        (29, 1),
        (28, 2),
        (30, 2),
    ]:
        c.put(x, y, "K")


def sweat(c):
    c.pts([(25, 16), (25, 17), (24, 18), (25, 18), (26, 18), (25, 19)], "B")
    c.put(24, 17, "b")


def empty_drop(c):
    # outline of a drop with nothing inside, top right
    c.pts(
        [(29, 2), (28, 3), (30, 3), (27, 4), (31, 4), (27, 5), (31, 5), (28, 6), (30, 6), (29, 6)],
        "B",
    )


def sun(c):
    c.h(27, 29, 1, "O")
    c.h(26, 30, 2, "O")
    c.h(26, 30, 3, "O")
    c.h(27, 29, 4, "O")
    c.pts([(28, 0), (25, 2), (31, 2), (28, 5), (25, 0), (31, 0), (25, 4), (31, 4)], "o")


def snowflakes(c):
    for x0, y0 in [(27, 2), (2, 14), (29, 16)]:
        c.pts([(x0, y0 - 1), (x0 - 1, y0), (x0, y0), (x0 + 1, y0), (x0, y0 + 1)], "I")
    c.h(6, 25, 13, "i")  # frosty rim


def scarf(c):
    c.h(8, 23, 24, "i")
    c.h(9, 22, 25, "I")
    c.pts([(20, 26), (21, 26), (20, 27), (21, 27), (21, 28)], "I")


def question(c):
    c.pts([(28, 1), (29, 1), (30, 1), (27, 2), (31, 2), (31, 3), (30, 4), (29, 5), (29, 7)], "G")


def unplugged(c):
    # little plug and cable, bottom right
    c.h(25, 26, 26, "g")
    c.h(25, 26, 27, "g")
    c.pts([(27, 26), (28, 26), (27, 27), (28, 27)], "G")
    c.pts([(24, 27), (23, 28), (22, 29), (21, 29), (20, 29)], "g")


def zzz(c):
    c.h(25, 28, 2, "Z")
    c.pts([(27, 3), (26, 4)], "Z")
    c.h(25, 28, 5, "Z")
    c.h(28, 30, 8, "Z")
    c.put(29, 9, "Z")
    c.h(28, 30, 10, "Z")


def puddle_snorkel(c):
    # wet: snorkel from the pot rim and water drops
    c.pts([(26, 6), (26, 7), (26, 8), (26, 9), (26, 10), (26, 11), (26, 12)], "O")
    c.pts([(25, 6), (27, 6), (27, 5)], "o")
    c.h(4, 27, 29, "B")
    c.h(2, 29, 30, "b")
    for x, y in [(4, 20), (27, 22), (3, 25)]:
        c.pts([(x, y), (x, y + 1)], "B")


def mood(name):
    c = Canvas()
    if name == "happy":
        leaves_up(c)
        pot(c)
        eyes(c, "happy")
        mouth(c, "grin")
        blush(c, 21)
        sparkles(c)
    elif name == "thirsty":
        leaves_droopy(c)
        pot(c)
        eyes(c, "tired")
        mouth(c, "tongue")
        sweat(c)
        empty_drop(c)
    elif name == "too_hot":
        leaves_droopy(c, "L", "l")
        pot(c)
        eyes(c, "tired")
        mouth(c, "o")
        sweat(c)
        sun(c)
    elif name == "too_cold":
        leaves_up(c, "I", "i")
        pot(c)
        eyes(c, "worried")
        mouth(c, "wobbly")
        snowflakes(c)
        scarf(c)
    elif name == "too_wet":
        leaves_up(c)
        pot(c)
        eyes(c, "wide")
        mouth(c, "o")
        puddle_snorkel(c)
    elif name == "sensor_issue":
        leaves_up(c)
        pot(c)
        eyes(c, "dizzy")
        mouth(c, "flat")
        question(c)
        unplugged(c)
    elif name == "no_sensors":
        leaves_up(c)
        pot(c)
        eyes(c, "closed")
        mouth(c, "smile")
        zzz(c)
    return c


MOODS = [
    ("happy", "Happy (OK)"),
    ("thirsty", "Thirsty (needs water)"),
    ("too_hot", "Too hot / too bright"),
    ("too_cold", "Too cold"),
    ("too_wet", "Too wet"),
    ("sensor_issue", "Sensor issue"),
    ("no_sensors", "No sensors (napping)"),
]

root = Path(__file__).resolve().parent.parent
out = root / "assets" / "moods"
out.mkdir(exist_ok=True)
cells = []
ts_entries = []
for i, (name, label) in enumerate(MOODS):
    rects = mood(name).svg()
    ts_entries.append(f"  {name}: `{''.join(rects)}`,")
    (out / f"{name}.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="256" height="256" shape-rendering="crispEdges">'
        + "".join(rects)
        + "</svg>",
        encoding="utf-8",
    )
    col, row = i % 4, i // 4
    x, y = 40 + col * 260, 40 + row * 300
    cells.append(
        f'<g transform="translate({x},{y}) scale(7)" shape-rendering="crispEdges">{"".join(rects)}</g>'
        f'<text x="{x + 112}" y="{y + 250}" font-family="sans-serif" font-size="20" fill="#e1e1e1" text-anchor="middle">{label}</text>'
    )
sheet = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="660" viewBox="0 0 1080 660">'
    '<rect width="1080" height="660" fill="#1c1c1c"/>' + "".join(cells) + "</svg>"
)
(out / "sheet.svg").write_text(sheet, encoding="utf-8")
print("ok", len(MOODS))
(root / "frontend" / "src" / "moods.ts").write_text(
    "// Generated by assets/make_moods.py: do not edit by hand.\n"
    '// 32x32 pixel-art moods; each value is the inside of an <svg viewBox="0 0 32 32">.\n\n'
    "export const MOODS: Record<string, string> = {\n" + "\n".join(ts_entries) + "\n};\n",
    encoding="utf-8",
)
print("moods.ts written")
