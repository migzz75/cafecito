"""Descubre cafeterías por municipio o barrio en Google Maps.   python scripts/maps/buscar.py zonas.json salida.jsonl
zonas.json: [["ciudad de Cafecito", "Municipio, Provincia"], ...]. Una línea por zona con nombre, nota, reseñas, tipo, posición. Si se corta, sigue.
Si Google pide comprobar que no es un robot, se para."""
import asyncio, json, os, re, sys, urllib.parse
from playwright.async_api import async_playwright
QUE = ["café de especialidad", "brunch cafetería"]
LISTA = r"""() => [...document.querySelectorAll('a.hfpxzc')].map(a => { const t = a.closest('.Nv2PK')?.innerText || '', m = a.href.match(/!3d([-\d.]+)!4d([-\d.]+)/), g = t.match(/(\d,\d)[\s\S]{0,6}\(([\d.]+)\)/);
  return { n: a.getAttribute('aria-label'), g: g ? g[1] + ' (' + g[2] + ')' : null, ll: m && m[1] + ',' + m[2], cat: (t.split('\n').find(x => / · /.test(x)) || '').split(' · ')[0].trim() || null, cerrado: /Cerrado (permanente|temporal)mente/.test(t) }; })"""


async def main(zonas, salida):
    hechas = {json.loads(l)["zona"] for l in open(salida, encoding="utf-8")} if os.path.exists(salida) else set()
    cola = [z for z in json.load(open(zonas, encoding="utf-8")) if z[1] not in hechas]; print(len(cola), "zonas", flush=True)
    async with async_playwright() as pw:
        nav = await pw.chromium.launch(channel="msedge", headless=True, args=["--blink-settings=imagesEnabled=false"]); ctx = await nav.new_context(locale="es-ES", viewport={"width": 1100, "height": 900})
        async def tarea():
            p = await ctx.new_page(); p.set_default_timeout(12000); n = 0
            while cola:
                n += 1
                if n % 8 == 0: await p.close(); p = await ctx.new_page(); p.set_default_timeout(12000)
                ciudad, zona = cola.pop(0); v = {}
                for q in QUE:
                    try:
                        await p.goto("https://www.google.com/maps/search/" + urllib.parse.quote(f"{q} en {zona}") + "?hl=es", wait_until="domcontentloaded")
                        b = p.get_by_role("button", name="Rechazar todo")
                        if await b.count(): await b.first.click(); await p.wait_for_timeout(1500)
                        if "/sorry/" in p.url: print("Google pide comprobar que no es un robot: paro aquí.", flush=True); cola.clear(); return
                        await p.wait_for_selector("a.hfpxzc", timeout=9000)
                        for _ in range(6):
                            await p.evaluate("() => document.querySelector('div[role=feed]')?.scrollBy(0, 5000)"); await p.wait_for_timeout(700)
                        for x in await p.evaluate(LISTA): v[x["n"], x["ll"]] = x
                    except Exception as e: print(zona, q, str(e).split("\n")[0][:60], flush=True)
                open(salida, "a", encoding="utf-8").write(json.dumps({"ciudad": ciudad, "zona": zona, "sitios": list(v.values())}, ensure_ascii=False) + "\n"); print(zona, len(v), flush=True)
        await asyncio.gather(*(tarea() for _ in range(3))); await nav.close()

sys.stdout.reconfigure(encoding="utf-8"); asyncio.run(main(*sys.argv[1:3]))
