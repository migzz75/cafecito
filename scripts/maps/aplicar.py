"""Pasa a src/data/{ciudad}.ts la nota y el horario leídos con leer.py.   python scripts/maps/aplicar.py pamplona salida.jsonl

Google enseña el horario de ESTA semana, con festivos y vísperas incluidos. Un día solo se da por bueno si parece de una semana normal:
de lunes a jueves, si coincide con otro de esos días al menos; el festivo no vale; y un «Cerrado» en semana rara queda sin confirmar (null).
"""
import json, re, sys
DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]

def horario(horas):
    if not horas: return None
    v, raro = {}, set()
    for h in horas:
        dia, t = (h.split(" | ") + [""])[:2]
        d = next((x for x in DIAS if dia.lower().startswith(x)), None)
        if not d: return None
        if "Horario en festivo" in h: raro.add(d)
        tr = re.findall(r"(\d{1,2}:\d\d)\s*[–-]\s*(\d{1,2}:\d\d)", t)
        v[d] = ",".join(f"{a}-{b}" for a, b in tr) if tr else ("" if "Cerrado" in t else "0:00-24:00" if "24 horas" in t else None)
    if len(v) != 7: return None
    v = {d: None if x and re.search(r"(^|,)[0-4]:\d\d-", x) and x != "0:00-24:00" else x for d, x in v.items()}  # abrir de madrugada: errata de la ficha
    fiesta = bool(raro)
    sem = [v[d] for d in DIAS[:4]]
    base = max((x for x in dict.fromkeys(sem) if x), key=lambda x: (sem.count(x), len(x)), default=None)  # en empate, la jornada más larga: las vísperas recortan
    if not base: return None
    normal = all(x == base for x in sem)
    out = []
    for i, d in enumerate(DIAS):
        x = v[d]
        if d in raro: x = None
        elif i < 4 and x != base: x = None if fiesta and not (i == 0 and x == "" and sem.count(base) == 3) else x
        elif i > 4 and x == "" and fiesta and not normal and sem.count(base) < 3: x = None
        out.append(x)
    return out

def main(ciudad, fichero):
    p = f"src/data/{ciudad}.ts"; s = open(p, encoding="utf-8").read(); n = h = 0
    for l in open(fichero, encoding="utf-8"):
        d = json.loads(l); m = re.search(r'    \{\n      id: "' + re.escape(d["id"]) + r'",.*?\n    \},', s, re.S)
        if not m or d.get("error"): continue
        b = m[0]; g = re.search(r"([\d,]+) \(([\d.]+)\)", d.get("g") or "")
        if g:
            nota = f"google: [{g[1].replace(',', '.')},{g[2].replace('.', '')}]"; n += 1
            b = re.sub(r"google: \[[^\]]*\]", nota, b) if "google: [" in b else re.sub(r"(ll: \[[^\]]*\],)[^\n]*", r"\1 " + nota + ",", b, count=1)
        hh = horario(d.get("horas")); b = re.sub(r"\n      horario: [^\n]*", "", b)
        if hh: b = b.replace("\n      descripcion:", "\n      horario: " + json.dumps(hh) + ",\n      descripcion:", 1); h += 1
        s = s.replace(m[0], b)
    open(p, "w", encoding="utf-8", newline="\n").write(s); print(f"{ciudad}: {n} notas y {h} horarios")

if __name__ == "__main__": main(*sys.argv[1:3])
