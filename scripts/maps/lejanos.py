"""Avisa de sitios muy lejos del resto de su ciudad o fuera de España (nombres repetidos, otra Guadalajara…).   python scripts/maps/lejanos.py"""
import math, os, re, sys
sys.stdout.reconfigure(encoding="utf-8")
for f in sorted(os.listdir("src/data")):
    s = open("src/data/" + f, encoding="utf-8").read(); v = re.findall(r'id: "([^"]+)", nombre: "([^"]+)", zona: "([^"]*)", direccion: "([^"]*)",.*?ll: \[([-\d.]+),\s*([-\d.]+)\]', s, re.S)
    if len(v) < 2: continue
    for i, n, z, d, a, b in v:
        a, b = float(a), float(b); km = sorted(math.hypot((a - float(x[4])) * 111, (b - float(x[5])) * 111 * math.cos(math.radians(a))) for x in v if x[0] != i)
        if not (27.5 < a < 43.9 and -18.3 < b < 4.4) or km[0] > 22: print(f"{f[:-3]}|{i}|{n}|{z}|{d}|{a},{b}|vecino a {km[0]:.0f} km")
