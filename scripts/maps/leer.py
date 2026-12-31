"""Lee fichas de Google Maps sin supervisión: nota, horario, carta y opiniones que hablan de precios.

  python scripts/maps/leer.py lista.json salida.jsonl [--pestanas 3] [--cdp http://127.0.0.1:9333]

lista.json: [["id", "nombre dirección ciudad"], ...]. Salida: una línea JSON por sitio; si se corta, al repetir sigue por donde iba.
Sin --cdp abre Edge sin sesión (Google enseña unas 5 opiniones por búsqueda). Con --cdp usa un Edge ya abierto en el que el usuario
haya entrado con su cuenta: nunca maneja contraseñas. Si Google pide comprobar que no es un robot, se para: no intenta saltárselo.
Solo se guarda el trozo de opinión que habla del precio, para revisarlo; a la app van la cifra y la fecha.
"""
import argparse, asyncio, json, os, re, sys, urllib.parse
from playwright.async_api import async_playwright

FICHA = r"""() => { const q = s => document.querySelector(s), m = location.href.match(/!3d([-\d.]+)!4d([-\d.]+)/), t = q('div[role=main]')?.innerText || '';
  return { n: q('h1.DUwDvf')?.innerText, g: q('div.F7nice')?.innerText.replace(/\s+/g, ' '), ll: m && m[1] + ',' + m[2], dir: q('[data-item-id=address]')?.innerText.replace(/[^\x20-\u024f]/g, '').trim(),
    web: q('a[data-item-id=authority]')?.href, ig: q('a[href*="instagram.com"]')?.href, cat: q('button.DkEaL')?.innerText, cerrado: (t.match(/Cerrado (permanente|temporal)mente/) || [])[0],
    porPersona: (t.match(/\d+[-–]\d+ ?€/) || [])[0] }; }"""
HORAS = r"""() => { const t = [...document.querySelectorAll('table')].find(x => /lunes/i.test(x.innerText)); return t ? [...t.querySelectorAll('tr')].map(r => [...r.cells].map(c => c.innerText.replace(/\s+/g, ' ').trim()).join(' | ')) : null; }"""
RESENAS = r"""() => { document.querySelectorAll('button.w8nwRe').forEach(b => b.click()); return [...document.querySelectorAll('.jftiEf')].map(r => [(r.querySelector('.rsqaWe')?.innerText || '').replace(/Fecha de edición: /, ''), (r.querySelector('.wiI7pd')?.innerText || '').replace(/\s+/g, ' ')]); }"""
# Encaje con gente joven, según de qué hablan las reseñas: suma lo nuestro y resta bar, restaurante y copas
SI = r"especialidad|flat white|matcha|brunch|benedict|roll|canela|cookie|galleta|a[cç]a[ií]|avocado|aguacate|tarta de queso|cheesecake|banana bread|barista|latte|port[aá]til|laptop|coworking|est[eé]tic|decoraci|carrot|zanahoria|vegan|granola|pancake|tortitas|filtro|v60|croissant|medialuna|alfajor|gofre|bagel|focaccia|smoothie|pistacho"
NO = r"tapas|cocktail|c[oó]ctel|vino|cena|men[uú] del d[ií]a|pintxo|pincho|croqueta|hamburgues|pizza|paella|copas|bocat|raciones|cerveza|churro|marisco|kebab"
def encaje(r):
    t, n = r.get("temas", ""), float((r.get("g") or "0").split(" ")[0].replace(",", ".") or 0)
    return len({m.lower() for m in re.findall(SI, t, re.I)}) + 2 * bool(re.search("speciality|specialty|especialidad|brunch|roaster|tostador|coffee", r.get("n") or "", re.I)) - 2 * len(re.findall(NO, t, re.I)) + (n >= 4.7)

PONER = r"""(i, q) => { i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, q); i.dispatchEvent(new Event('input', { bubbles: true }));
  for (const t of ['keydown', 'keypress', 'keyup']) i.dispatchEvent(new KeyboardEvent(t, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true })); }"""
PRECIO = re.compile(r".{0,80}(?:\d\s?(?:€|eur)|€\s?\d|\b[1-4][,.'´]\d{1,2}\b).{0,50}", re.I)
CAFE = re.compile(r"caf[eé]|latte|cortado|leche|capu|flat|matcha", re.I)
BUSCAR = ["café con leche", "€", "euros", "precio"]
TODO = 0  # con --todo N: criba, y opiniones, horario y precio de una vez solo si el encaje llega a N
CRIBA = False  # con --criba: sin horario, y solo mira opiniones de las que pasan el listón (para listas grandes de candidatas)
OPINIONES = 0  # letras de cada opinión que se guardan con --opiniones, para describir un sitio nuevo


async def pulsa(p, patron):
    t = p.get_by_role("tab", name=re.compile(patron))
    if not await t.count(): return False
    await t.first.click(); await p.wait_for_timeout(1500); return True


async def leer(p, ident, texto, ll=None):
    """ll: posición que ya sabemos. Con ella se busca justo ahí y se elige esa sede (cadenas con varias, ciudades homónimas)."""
    await p.goto("https://www.google.com/maps/search/" + urllib.parse.quote(texto) + (f"/@{ll},18z" if ll else "") + "?hl=es", wait_until="domcontentloaded")
    if "consent." in p.url or await p.get_by_role("button", name="Rechazar todo").count():
        await p.get_by_role("button", name="Rechazar todo").first.click(); await p.wait_for_timeout(1500)
    if "/sorry/" in p.url: raise SystemExit("Google pide comprobar que no es un robot: paro aquí.")
    try: await p.wait_for_selector("h1.DUwDvf, a.hfpxzc", timeout=15000)
    except Exception: return {"id": ident, "error": "no aparece"}
    if not await p.locator("h1.DUwDvf").count():
        enlace = p.locator("a.hfpxzc").first
        if ll:
            i = await p.evaluate("""([a, b]) => { let m = -1, d0 = 0.0008; [...document.querySelectorAll('a.hfpxzc')].forEach((e, i) => { const q = e.href.match(/!3d([-\\d.]+)!4d([-\\d.]+)/); if (!q) return; const d = Math.hypot(q[1] - a, q[2] - b); if (d < d0) { d0 = d; m = i; } }); return m; }""", [float(q) for q in ll.split(",")])
            if i < 0: return {"id": ident, "error": "no aparece en su sitio"}
            enlace = p.locator("a.hfpxzc").nth(i)
        await enlace.click(); await p.wait_for_selector("h1.DUwDvf", timeout=12000)
    await p.wait_for_timeout(1500)
    try: await p.wait_for_url(re.compile("!3d"), timeout=6000)
    except Exception: pass
    r = {"id": ident, **await p.evaluate(FICHA)}
    if ll and not r.get("ll"): r["ll"] = ll
    if CRIBA:
        g = re.search(r"([\d,]+) \(([\d.]+)\)", r.get("g") or ""); n, v = (float(g[1].replace(",", ".")), int(g[2].replace(".", ""))) if g else (0, 0)
        r["pasa"] = not r["cerrado"] and (n >= 4.3 and v >= 50 or n >= 4.6 and v >= 30 or n >= 3.8 and v >= 1000)  # como src/data/liston.ts
        if r["cerrado"] or not (n >= 4 and v >= 15 or v >= 1000): return r  # las que se quedan cerca también se leen, por si cambia el listón
    r["horas"] = None if CRIBA and not TODO else await p.evaluate(HORAS)
    if not r["horas"] and (TODO or not CRIBA):
        b = p.locator('[data-item-id="oh"]').first
        if not await b.count(): b = p.locator('.OMl5r').first
        if await b.count():
            await b.evaluate("e => e.click()")  # un clic normal no abre la pantalla de horas
            for _ in range(8):
                await p.wait_for_timeout(400); r["horas"] = await p.evaluate(HORAS)
                if r["horas"]: break
            if not await p.get_by_role("tab").count():
                await p.get_by_role("button", name="Atrás").first.click(); await p.wait_for_timeout(1000)
    if await pulsa(p, "Carta|Menú"):
        r["carta"] = [x.strip() for x in PRECIO.findall((await p.locator("div[role=main]").last.inner_text()).replace("\n", " "))][:20]
    vistas = {}
    if await pulsa(p, "Reseñas"):
        r["temas"] = await p.evaluate("""() => [...document.querySelectorAll('button[aria-label*="mencionado en"]')].map(b => b.getAttribute('aria-label').replace(/,\\s*mencionado en\\s*([\\d.]+)\\s*reseñas?/, ' $1')).join('; ')""")
        r["encaje"] = encaje(r)
        if TODO and r["encaje"] < TODO: return r
        if OPINIONES:
            await p.evaluate(RESENAS); await p.wait_for_timeout(400)
            r["opiniones"] = [f"{f}: {t[:OPINIONES]}" for f, t in await p.evaluate(RESENAS) if t][:6]
        lupa = p.get_by_role("button", name="Buscar reseñas")
        if await lupa.count():
            await lupa.first.click(); await p.wait_for_timeout(1300)
            for q in BUSCAR:
                caja = p.locator("input.yBHhWb").first
                if not await caja.count(): r["aviso"] = "sin buscador de reseñas"; break
                await caja.evaluate(PONER, q); await p.wait_for_timeout(1900)
                for _ in range(3):
                    await p.evaluate("() => [...document.querySelectorAll('.m6QErb')].filter(x => x.scrollHeight > x.clientHeight + 50).pop()?.scrollBy(0, 6000)"); await p.wait_for_timeout(450)
                await p.evaluate(RESENAS); await p.wait_for_timeout(300)
                for f, t in await p.evaluate(RESENAS): vistas[t] = f
    r["leidas"] = len(vistas)
    if OPINIONES: r["opiniones"] = (r.get("opiniones", []) + [f"{f}: {t[:OPINIONES]}" for t, f in vistas.items() if t])[:12]
    r["precios"] = [f"{f} » " + " // ".join(x.strip() for x in PRECIO.findall(t)) for t, f in vistas.items() if CAFE.search(t) and PRECIO.search(t)]
    return r



async def main():
    a = argparse.ArgumentParser(); a.add_argument("lista"); a.add_argument("salida"); a.add_argument("--pestanas", type=int, default=3); a.add_argument("--cdp"); a.add_argument("--todo", type=int, default=0); a.add_argument("--criba", action="store_true"); a.add_argument("--opiniones", type=int, default=0); o = a.parse_args()
    global OPINIONES, BUSCAR, CRIBA, TODO; OPINIONES, CRIBA, TODO = o.opiniones, o.criba or bool(o.todo), o.todo
    if CRIBA: BUSCAR = ["café con leche", "€"]
    solo_precios = CRIBA
    if OPINIONES and not solo_precios: BUSCAR = ["portátil", "ambiente", "café"]
    hechos = {json.loads(l)["id"] for l in open(o.salida, encoding="utf-8")} if os.path.exists(o.salida) else set()
    cola = [x for x in json.load(open(o.lista, encoding="utf-8")) if x[0] not in hechos]
    print(len(cola), "por leer", flush=True); veces = {}
    async with async_playwright() as pw:
        nav = await (pw.chromium.connect_over_cdp(o.cdp) if o.cdp else pw.chromium.launch(channel="msedge", headless=True, args=["--blink-settings=imagesEnabled=false"]))
        ctx = nav.contexts[0] if o.cdp else await nav.new_context(locale="es-ES", viewport={"width": 1100, "height": 900})
        async def tarea():
            p = await ctx.new_page(); p.set_default_timeout(9000); n = 0
            while cola:
                n += 1
                if n % 12 == 0: await p.close(); p = await ctx.new_page(); p.set_default_timeout(9000)  # pestaña nueva: Maps acumula memoria
                ident, texto, *ll = cola.pop(0)
                try: r = await leer(p, ident, texto, *ll)
                except SystemExit as e: print(e, flush=True); cola.clear(); break
                except Exception as e: r = {"id": ident, "error": str(e).split("\n")[0][:120]}
                if r.get("error") or r.get("n") and not r.get("temas") and not r.get("cerrado"):  # Google no cargó a tiempo: vuelve a la cola, hasta dos veces
                    veces[ident] = veces.get(ident, 0) + 1
                    if veces[ident] <= 2: cola.insert(min(len(cola), 25), [ident, texto, *ll]); await p.close(); p = await ctx.new_page(); p.set_default_timeout(12000); continue
                    r.setdefault("error", "sin opiniones")
                open(o.salida, "a", encoding="utf-8").write(json.dumps(r, ensure_ascii=False) + "\n")
                print(ident, r.get("g"), "precios", len(r.get("precios", [])), r.get("error", ""), flush=True)
            await p.close()
        await asyncio.gather(*(tarea() for _ in range(o.pestanas)))
        if not o.cdp: await nav.close()

sys.stdout.reconfigure(encoding="utf-8"); asyncio.run(main())
