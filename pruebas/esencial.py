"""Batería corta: lo esencial de Cafecito, sobre la versión ya construida (dist). Menos de un minuto.

  BASE_PATH=/cafecito/ npx vite build && python pruebas/esencial.py [--navegador msedge|chrome] [--solo palabra]

No toca datos reales ni sale a internet: Supabase y el mapa son de mentira y se contestan aquí mismo.
Si algo falla, termina con error (y en GitHub Actions no se publica). Cada prueba usa una ventana limpia.
"""
import argparse, http.server, json, os, re, sys, threading, time, traceback
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

RAIZ = Path(__file__).resolve().parent.parent
DIST = Path(os.environ.get("DIST", RAIZ / "dist"))
NOVEDADES = re.search(r"id: '([^']+)'", (RAIZ / "src/data/novedades.ts").read_text(encoding="utf-8"))[1]  # ya vistas, para que no tapen
PAMPLONA, MADRID = {"latitude": 42.8167, "longitude": -1.6432}, {"latitude": 40.4168, "longitude": -3.7038}
RETOS = [{"id": "valora-3", "orden": 10, "titulo": "Valora 3 cafeterías", "pista": "Empieza por las que ya conoces", "medida": "valorar", "meta": 3, "premio": 50, "desde": None, "hasta": None}]
CUENTA = {"id": "00000000-0000-4000-8000-000000000001", "aud": "authenticated", "role": "authenticated", "email": "prueba@example.com", "is_anonymous": False,
          "app_metadata": {"provider": "google"}, "user_metadata": {"name": "Prueba"}, "identities": [{"provider": "google", "id": "1"}], "created_at": "2026-12-01T00:00:00Z"}


class Web(http.server.SimpleHTTPRequestHandler):
    """Como GitHub Pages: dist colgando de /cafecito/ y 404 de verdad para lo que no existe."""
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".woff2": "font/woff2"}
    def translate_path(self, ruta):
        ruta = urlparse(ruta).path
        return str(DIST / (ruta.removeprefix("/cafecito/") or "index.html")) if ruta.startswith("/cafecito/") else str(DIST / "no-existe")
    def log_message(self, *_): pass
    def copyfile(self, f, a):
        try: super().copyfile(f, a)
        except ConnectionError: pass  # el navegador se ha ido a otra página


class Entorno:
    """Una ventana limpia con el servidor de mentira. `api[ruta]` cambia una respuesta: un valor, o función(petición) -> (código, json)."""
    def __init__(self, nav, base, cuenta=False, ciudad="pamplona", guardado=None, api=None, bloqueado=False, **opciones):
        self.base, self.errores, self.pedidas, self.estilo = base, [], [], None
        self.api = {"retos_defs": RETOS, "rpc/mis_puntos": {"puntos": 0, "valoraciones": 0, "visitas": 0, "retos": 0, "avances": {}}, "rpc/contar": None, **(api or {})}
        opciones.setdefault("service_workers", "block")
        self.ctx = nav.new_context(viewport={"width": 390, "height": 844}, locale="es-ES", timezone_id="Europe/Madrid", **opciones)
        ls = {"cafecito:bienvenida": "hecha", "cafecito:novedades": NOVEDADES, **({"cafecito:ciudad": ciudad} if ciudad else {}), **(guardado or {})}
        if cuenta:
            ls["sb-dxckjpdjbdjkaklvbnad-auth-token"] = json.dumps({"access_token": "a.b.c", "refresh_token": "r", "token_type": "bearer", "expires_in": 36000, "expires_at": int(time.time()) + 36000, "user": CUENTA})
        self.ctx.add_init_script("if (!sessionStorage.puesto) { sessionStorage.puesto = 1; for (const [k, v] of Object.entries(%s)) localStorage.setItem(k, v); }" % json.dumps(ls))
        if bloqueado: self.ctx.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('bloqueado', 'SecurityError'); } })")
        self.ctx.route(lambda u: not u.startswith(base), self.fuera)
        self.p = self.ctx.new_page(); self.p.set_default_timeout(6000)
        self.p.on("pageerror", lambda e: self.errores.append(str(e)))

    def fuera(self, r):
        pet, u = r.request, urlparse(r.request.url)
        cab = {"access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*"}
        if pet.method == "OPTIONS": return r.fulfill(status=204, headers=cab)
        if "/rest/v1/" in u.path:
            ruta = u.path.split("/rest/v1/")[1]; self.pedidas.append((pet.method, ruta, pet.post_data))
            x = self.api.get(ruta, [])
            codigo, cuerpo = x(pet) if callable(x) else (200, x)
            if codigo == 0: return r.abort("internetdisconnected")
            try: return r.fulfill(status=codigo, headers=cab, content_type="application/json", body=json.dumps(cuerpo))
            except Exception: return  # la página ya se había ido
        if "/cuelga/" in u.path: return  # teselas que no llegan nunca
        if u.hostname == "tiles.openfreemap.org": return r.fulfill(headers=cab, content_type="application/json", body=json.dumps(self.estilo) if self.estilo else '{"version":8,"glyphs":"https://tiles.openfreemap.org/f/{fontstack}/{range}.pbf","sources":{},"layers":[{"id":"f","type":"background","paint":{"background-color":"#eee"}}]}')
        r.abort()

    def abrir(self, resto=""):
        self.p.goto(self.base + resto, wait_until="load"); return self.p
    def explorar(self):
        p = self.abrir("#explorar"); expect(p.locator(".lista .ficha").first).to_be_visible(); return p
    def cerrar(self): self.ctx.close()


PRUEBAS = []
def prueba(nombre, **opciones):
    def deco(f): PRUEBAS.append((nombre, opciones, f)); return f
    return deco

def elegir_ciudad(p, texto):
    p.locator("button.ciudad, button.ciudad-pegatina").first.click()
    p.get_by_label("Buscar ciudad").fill(texto)
    p.locator(".selector-lista button").first.click()


@prueba("Abre, con la ciudad y sin desbordar el ancho")
def _(e):
    p = e.abrir()
    expect(p.get_by_role("heading", level=1)).to_contain_text("Cafecito")
    expect(p.locator(".datos strong")).to_contain_text("sitios en Pamplona")
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"), "la portada se sale por el lado"

@prueba("La primera vez sale la bienvenida", guardado={"cafecito:bienvenida": ""})
def _(e):
    expect(e.abrir().locator("dialog[open]")).to_be_visible()

@prueba("Cambia de ciudad y la recuerda")
def _(e):
    p = e.abrir(); elegir_ciudad(p, "bilb")
    expect(p.locator(".datos strong")).to_contain_text("Bilbao")
    p.reload(); expect(p.locator(".datos strong")).to_contain_text("Bilbao")

@prueba("Filtra, busca sin tildes y limpia")
def _(e):
    p = e.explorar(); total = p.locator(".resumen h2").inner_text()
    p.get_by_role("button", name="Más filtros").click()
    p.locator(".filtros-panel").get_by_role("button", name="Matcha", exact=True).click()
    expect(p.locator(".resumen h2")).not_to_have_text(total)
    p.get_by_role("button", name="Limpiar filtros").click(); expect(p.locator(".resumen h2")).to_have_text(total)
    p.get_by_label("Buscar cafetería").fill("CAFE "); con = p.locator(".resumen h2").inner_text()
    p.get_by_label("Buscar cafetería").fill("café"); expect(p.locator(".resumen h2")).to_have_text(con)
    p.get_by_label("Buscar cafetería").fill("zzzz"); expect(p.locator(".lista .vacio")).to_contain_text("Cero resultados")

@prueba("Madrid: se llega al final de la lista y la última ficha se ve", ciudad="madrid")
def _(e):
    p = e.explorar(); n = int(p.locator(".resumen h2").inner_text().split()[0])
    for _ in range(60):
        p.evaluate("scrollTo(0, document.documentElement.scrollHeight)"); p.wait_for_timeout(50)
        if p.locator(".lista .ficha").count() == n and p.evaluate("innerHeight + scrollY >= document.documentElement.scrollHeight - 2"): break
    assert p.locator(".lista .ficha").count() == n
    expect(p.locator(".lista .ficha h3").last).to_be_in_viewport()

@prueba("De la lista al mapa y a la ficha")
def _(e):
    p = e.explorar(); nombre = p.locator(".lista .ficha h3").first.inner_text()
    p.locator(".lista .ficha").first.get_by_role("button", name="Ver en mapa").click()
    expect(p.locator(".mapa-ficha h3")).to_have_text(nombre)
    expect(p.locator(".maplibregl-canvas")).to_be_visible()
    p.get_by_role("button", name="Ver ficha").click(); expect(p.locator(".mapa-ficha").get_by_role("button", name="Valorar")).to_be_visible()

@prueba("Valorar sin cuenta pide entrar con Google")
def _(e):
    p = e.explorar(); p.locator(".lista .ficha").first.get_by_role("button", name="Valorar").click()
    expect(p.locator("dialog[open]")).to_contain_text("Google")
    assert not [x for x in e.pedidas if x[1] == "valoraciones" and x[0] == "POST"]

@prueba("Los retos salen y, sin cuenta, llevan a entrar")
def _(e):
    p = e.abrir(); p.get_by_role("button", name="Valora 3 cafeterías").click()
    expect(p.locator("dialog[open]")).to_contain_text("Google")

@prueba("Con cuenta se valora y se manda lo marcado", cuenta=True, api={"valoraciones": lambda r: (200, []) if r.method == "GET" else (201, None)})
def _(e):
    p = e.explorar(); p.locator(".lista .ficha").first.get_by_role("button", name="Valorar").click()
    p.get_by_role("radio", name="General: 4 de 5").click()
    p.get_by_role("button", name="Guardar valoración").click(); expect(p.locator("dialog .ok")).to_contain_text("Valoración guardada")
    assert json.loads([x for x in e.pedidas if x[1] == "valoraciones" and x[0] == "POST"][0][2])["general"] == 4

@prueba("Sin servidor, las cafeterías se ven igual", api={k: (lambda r: (0, None)) for k in ("resumen_valoraciones", "fotos_ranking", "resumen_etiquetas", "sitios", "retos_defs", "rpc/ofertas_activas", "rpc/catas_ciudad")})
def _(e): e.explorar()

@prueba("El enlace compartido manda, aunque estés en otra ciudad", ciudad=None, permissions=["geolocation"], geolocation=PAMPLONA)
def _(e):
    p = e.abrir("?ciudad=madrid&sitio=hey-my-sol"); p.wait_for_timeout(1200)
    expect(p.locator("button.ciudad")).to_contain_text("Madrid"); expect(p.locator(".mapa-ficha h3")).to_contain_text("Hey My")

@prueba("Al abrir, detecta dónde estás", permissions=["geolocation"], geolocation=MADRID)
def _(e): expect(e.abrir().locator(".datos strong")).to_contain_text("Madrid")

def lento_pamplona(r):
    if "eq.pamplona" in r.url: time.sleep(.01)
    return 200, [{"id": "x1", "ciudad": "pamplona", "nombre": "Sitio de Pamplona", "zona": "", "direccion": "", "lat": 42.81, "lng": -1.64, "precio": 1, "tags": [], "descripcion": "", "instagram": None, "user_id": "u", "oculta": False}] if "eq.pamplona" in r.url else []

@prueba("Al cambiar de ciudad no queda nada de la anterior", api={"sitios": lento_pamplona})
def _(e):
    p = e.explorar(); expect(p.get_by_role("heading", name="Sitio de Pamplona").first).to_be_attached()
    e.api["sitios"] = lambda r: (0, None)  # se va la cobertura
    elegir_ciudad(p, "bilb"); expect(p.locator("button.ciudad")).to_contain_text("Bilbao"); p.wait_for_timeout(300)
    assert not p.get_by_role("heading", name="Sitio de Pamplona").count(), "sale en Bilbao un sitio de Pamplona"

@prueba("Cambiar de ciudad quita lo que habías buscado")
def _(e):
    p = e.explorar(); p.get_by_label("Buscar cafetería").fill(p.locator(".lista .ficha h3").first.inner_text())
    expect(p.locator(".resumen h2")).to_have_text("1 sitio"); elegir_ciudad(p, "bilb")
    expect(p.locator(".lista .ficha").nth(3)).to_be_attached()

@prueba("Si falla al cargar tu valoración anterior, no se pisa", cuenta=True, api={"valoraciones": lambda r: (500, {"message": "x"})})
def _(e):
    p = e.explorar(); p.locator(".lista .ficha").first.get_by_role("button", name="Valorar").click()
    p.get_by_role("radio", name="General: 4 de 5").click()
    p.get_by_role("button", name="Guardar valoración").click(); expect(p.locator("dialog .error")).to_be_visible()
    assert not [x for x in e.pedidas if x[0] in ("POST", "DELETE") and x[1] in ("valoraciones", "etiquetas_gente")], "ha guardado encima"

@prueba("Si el mapa no se puede descargar, la lista sigue")
def _(e):
    e.ctx.route("**/assets/Mapa-*.js", lambda r: r.fulfill(status=404, body="no")); p = e.explorar()
    p.get_by_role("button", name="Mapa", exact=True).click(); expect(p.get_by_role("button", name="Volver a cargar")).to_be_visible()  # tras recargarse sola una vez
    p.get_by_role("button", name="Lista", exact=True).click(); expect(p.locator(".lista .ficha").first).to_be_visible()
    e.errores.clear()

@prueba("Tras publicar una versión nueva, el mapa se recupera solo")
def _(e):
    veces = []
    def antigua(r):
        veces.append(1)
        return r.fulfill(status=404, body="no") if len(veces) == 1 else r.continue_()
    e.ctx.route("**/assets/Mapa-*.js", antigua); p = e.explorar()
    p.get_by_role("button", name="Mapa", exact=True).click(); expect(p.locator(".maplibregl-canvas")).to_be_visible()
    e.errores.clear()

@prueba("El mapa vuelve a la primera ciudad aunque siga cargando")
def _(e):
    e.estilo = {"version": 8, "sources": {"r": {"type": "raster", "tiles": ["https://tiles.openfreemap.org/cuelga/{z}/{x}/{y}.png"], "tileSize": 256}}, "layers": [{"id": "r", "type": "raster", "source": "r"}]}
    p = e.explorar(); p.get_by_role("button", name="Mapa", exact=True).click(); expect(p.locator(".pin:visible").first).to_be_in_viewport()
    elegir_ciudad(p, "bilb"); p.wait_for_timeout(600); elegir_ciudad(p, "pampl"); p.wait_for_timeout(1800)
    assert p.evaluate("""() => { const c = document.querySelector('.maplibregl-canvas').getBoundingClientRect(); return [...document.querySelectorAll('.pin')].filter(x => { const r = x.getBoundingClientRect(); return r.width && r.x > c.x && r.right < c.right && r.y > c.y && r.bottom < c.bottom; }).length > 2; }"""), "el mapa se ha quedado en la otra ciudad"

@prueba("Abre con el almacenamiento bloqueado", bloqueado=True)
def _(e): expect(e.abrir().locator(".datos strong")).to_contain_text("sitios en")

@prueba("Avisos de la portada: si no te encuentra, lo dice", permissions=[])
def _(e):
    p = e.abrir(); p.locator("button.ciudad-pegatina").click(); p.get_by_role("button", name="Detectar mi ciudad").click()
    expect(p.locator(".aviso")).to_contain_text("busca tu ciudad")


def main():
    a = argparse.ArgumentParser(); a.add_argument("--navegador", default=os.environ.get("NAVEGADOR", "msedge" if os.name == "nt" else "chrome")); a.add_argument("--solo", default=""); o = a.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", int(os.environ.get("PUERTO", 0))), Web); threading.Thread(target=srv.serve_forever, daemon=True).start()
    base, t0, mal = f"http://127.0.0.1:{srv.server_port}/cafecito/", time.time(), 0
    with sync_playwright() as pw:
        nav = pw.chromium.launch(channel=o.navegador, headless=True, args=["--enable-unsafe-swiftshader"])
        for nombre, op, f in PRUEBAS:
            if o.solo.lower() not in nombre.lower(): continue
            e, t = Entorno(nav, base, **op), time.time()
            try:
                f(e)
                if e.errores: raise AssertionError("error en la página: " + e.errores[0])
                print(f"bien  {nombre} ({time.time() - t:.1f} s)")
            except Exception as x:
                mal += 1; print(f"MAL   {nombre}: {str(x).strip().splitlines()[0]}" + (f" · {e.errores[0][:200]}" if e.errores else ""))
                if os.environ.get("DETALLE"): traceback.print_exc()
            finally: e.cerrar()
        nav.close()
    print(f"{'FALLAN ' + str(mal) if mal else 'Todo bien'} · {time.time() - t0:.0f} s"); sys.exit(bool(mal))

if __name__ == "__main__": main()
