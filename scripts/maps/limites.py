"""Ajusta el bbox de cada ciudad para que cubra todos sus sitios (con margen) y avisa si dos ciudades se pisan.   python scripts/maps/limites.py"""
import os, re, sys
sys.stdout.reconfigure(encoding="utf-8"); B = {}
for f in sorted(os.listdir("src/data")):
    p = "src/data/" + f; s = open(p, encoding="utf-8").read(); m = re.search(r"bbox: \{ n: ([-\d.]+), s: ([-\d.]+), w: ([-\d.]+), e: ([-\d.]+) \}", s)
    if not m: continue
    n, su, w, e = map(float, m.groups()); L = [tuple(map(float, x.split(","))) for x in re.findall(r"ll: \[([-\d., ]+)\]", s)]
    v = [round(max(n, max(a for a, _ in L) + .012), 3), round(min(su, min(a for a, _ in L) - .012), 3), round(min(w, min(b for _, b in L) - .015), 3), round(max(e, max(b for _, b in L) + .015), 3)]
    B[f[:-3]] = v
    if v != [n, su, w, e]:
        s = s.replace(m[0], f"bbox: {{ n: {v[0]}, s: {v[1]}, w: {v[2]}, e: {v[3]} }}"); open(p, "w", encoding="utf-8", newline="\n").write(s); print("ampliado", f[:-3])
K = list(B)
for i, a in enumerate(K):
    for b in K[:i]:
        x, y = B[a], B[b]
        if x[0] > y[1] and y[0] > x[1] and x[2] < y[3] and y[2] < x[3]: print("se pisan", a, b)
