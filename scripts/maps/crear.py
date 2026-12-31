"""Da de alta ciudades o zonas nuevas a partir de sus fichas y lecturas.   python scripts/maps/crear.py ciudades.json fichas.json lecturas.jsonl [...]
ciudades.json: {"id": ["Nombre", pueblo?]}. Crea src/data/{id}.ts, la añade a ciudades.ts y llama a escribir.py; centro, zoom y bbox salen de los sitios."""
import json, math, os, re, subprocess, sys
sys.stdout.reconfigure(encoding="utf-8")
C = json.load(open(sys.argv[1], encoding="utf-8")); F = json.load(open(sys.argv[2], encoding="utf-8")); reg = "src/data/ciudades.ts"
for i, (nombre, pueblo) in C.items():
    p = f"src/data/{i}.ts"
    if i not in F or os.path.exists(p): continue
    open(p, "w", encoding="utf-8", newline="\n").write(f"""import type {{ Ciudad }} from './tipos';

/*
 * {nombre}: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const {i}: Ciudad = {{
  id: "{i}",
  nombre: "{nombre}",
  actualizado: "diciembre de 2026",
  centro: [0,0],
  zoom: 13.8,
{"  pueblo: true," + chr(10) if pueblo else ""}  bbox: {{ n: -90, s: 90, w: 180, e: -180 }},
  cafes: [
  ],
}};
""")
    s = open(reg, encoding="utf-8").read()
    s = s.replace("import { pasaListon }", f"import {{ {i} }} from './{i}';\nimport {{ pasaListon }}", 1)
    s = re.sub(r"(export const CIUDADES: .*?), estella \};", rf"\1, {i}, estella }};", s); open(reg, "w", encoding="utf-8", newline="\n").write(s)
subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), "escribir.py"), *sys.argv[2:]], check=True)
for i in C:
    p = f"src/data/{i}.ts"
    if not os.path.exists(p): continue
    s = open(p, encoding="utf-8").read(); L = [tuple(map(float, x.split(","))) for x in re.findall(r"ll: \[([-\d., ]+)\]", s)]
    if "centro: [0,0]" not in s or not L: continue
    la, lo = [a for a, _ in L], [b for _, b in L]; ancho = max((max(la) - min(la)) * 1.0, (max(lo) - min(lo)) * .77, .012)
    zoom = round(max(8.5, min(15.2, math.log2(360 / ancho) - .6)), 1)
    s = s.replace("centro: [0,0]", f"centro: [{(max(la) + min(la)) / 2:.4f},{(max(lo) + min(lo)) / 2:.4f}]").replace("zoom: 13.8", f"zoom: {zoom}"); open(p, "w", encoding="utf-8", newline="\n").write(s); print(i, len(L), "sitios, zoom", zoom)
subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), "limites.py")], check=True)
