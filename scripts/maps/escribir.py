"""Añade fichas a src/data/{ciudad}.ts.   python scripts/maps/escribir.py fichas.json lecturas1.jsonl [lecturas2.jsonl ...]
fichas.json: {"ciudad": [[id, principio del nombre en Google, nombre, zona, dirección, descripción, "etiquetas", {extras}], ...]}
extras: precio, visto, marca, ig. La posición, la nota y el horario salen de las lecturas, nunca a mano."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__)); sys.dont_write_bytecode = True
import aplicar
sys.stdout.reconfigure(encoding="utf-8")
G = {}
for f in sys.argv[2:]:
    for l in open(f, encoding="utf-8"):
        x = json.loads(l)
        if x.get("n") and x.get("ll"): G.setdefault((x["n"], x["ll"]), {}).update({k: v for k, v in x.items() if v})
usados = {i for f in os.listdir("src/data") if f.endswith(".ts") for i in re.findall(r'^      id: "([^"]+)"', open("src/data/" + f, encoding="utf-8").read(), re.M)}
for ciudad, fichas in json.load(open(sys.argv[1], encoding="utf-8")).items():
    p = f"src/data/{ciudad}.ts"; s = open(p, encoding="utf-8").read(); lee = []; new = ""
    for i, g, n, z, d, t, tg, ex in fichas:
        g, _, donde = g.partition("@")  # «Nombre@Marbella»: para locales con el mismo nombre
        c = [k for k in G if k[0].startswith(g) and donde in (G[k].get("dir") or "")]
        if len(c) > 1: c = [k for k in c if k[0] == g] or c
        if len(c) != 1: print("!! sin lectura única:", i, c); continue
        if i in usados: print("!! id repetido:", i); continue
        if len(t) > 220: print("!! larga:", i, len(t)); continue
        x = G[c[0]]
        la, lo = map(float, x["ll"].split(","))
        if not (27.5 < la < 43.9 and -18.3 < lo < 4.4): print("!! fuera de España:", i, x.get("dir")); continue
        if not d:  # sin escribirla a mano: lo que va antes del código postal, sin plantas ni locales
            t0 = re.split(r",?\s*\d{5}\s", x.get("dir") or "")[0]; q = [y.strip() for y in t0.split(",")]
            while len(q) > 1 and not re.match(r"(C\.|C/|Calle|Carrer|Av|Pl|Pg|P\.|Paseo|Rda|Ronda|Ctra|Cam|Trav|Rbla|Rambla|Ptge|Pje|G\.|Gta|Kalea|R[uú]a)", q[0], re.I) and any(re.match(r"(C\.|C/|Calle|Av|Pl)", y) for y in q[1:]): q.pop(0)
            d = ", ".join(q[:2] if len(q) > 1 and re.match(r"\d|s/n", q[1], re.I) else q[:1]).replace('"', "")
        pr = f'precio: {ex["precio"]}, precioVisto: "{ex["visto"]}"' if "precio" in ex else "precio: null"
        ig = re.search(r"instagram\.com/([\w.]+)", x.get("ig") or "") if ex.get("ig", True) else None
        new += f'    {{\n      id: "{i}", nombre: {json.dumps(n, ensure_ascii=False)}, zona: "{z}", direccion: "{d}",\n      {pr}, fuente: "web", ll: [{x["ll"]}],\n' + (f'      instagram: "{ig[1]}",\n' if ig else "") + (f'      marca: "{ex["marca"]}",\n' if "marca" in ex else "") + f"      descripcion: {json.dumps(t, ensure_ascii=False)},\n      tags: {json.dumps(tg.split())},\n    }},\n"
        lee.append(json.dumps({**x, "id": i}, ensure_ascii=False)); usados.add(i)
    if new: s = s.replace("\n  ],\n};", "\n" + new + "  ],\n};")
    open(p, "w", encoding="utf-8", newline="\n").write(s); tmp = sys.argv[1] + ".tmp"; open(tmp, "w", encoding="utf-8").write("\n".join(lee)); print(ciudad, "nuevas", len(lee))
    if lee: aplicar.main(ciudad, tmp)
    os.remove(tmp)
