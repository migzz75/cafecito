"""Mide lo que tarda en un móvil normal: procesador 4 veces más lento y red de 1,6 Mb/s con 150 ms de ida y vuelta, todo comprimido como en GitHub Pages.

  python pruebas/velocidad.py [carpeta ...]     compara varias versiones construidas; sin nada, dist
"""
import gzip, statistics, sys, threading, http.server, time
import esencial as E
from pathlib import Path
from playwright.sync_api import sync_playwright
VECES = 3

class Comprimida(E.Web):
    protocol_version = "HTTP/1.1"
    def do_GET(self):
        f = Path(self.translate_path(self.path))
        if not f.is_file(): self.send_response(404); self.send_header("Content-Length", "0"); self.end_headers(); return
        b = f.read_bytes(); self.send_response(200); self.send_header("Content-Type", self.guess_type(str(f)))
        if f.suffix in (".js", ".css", ".html", ".svg", ".json"): b = gzip.compress(b, 6); self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(b))); self.end_headers()
        try: self.wfile.write(b)
        except ConnectionError: pass

def medir(nav, base):
    r = {}
    e = E.Entorno(nav, base, ciudad="madrid"); p = e.p; c = e.ctx.new_cdp_session(p); p.set_default_timeout(40000)
    c.send("Network.enable"); c.send("Network.emulateNetworkConditions", {"offline": False, "latency": 150, "downloadThroughput": 1_600_000 / 8, "uploadThroughput": 750_000 / 8})
    c.send("Emulation.setCPUThrottlingRate", {"rate": 4})
    bytes_ = []; c.on("Network.loadingFinished", lambda x: bytes_.append(x["encodedDataLength"]))
    p.add_init_script("window.largas = 0; new PerformanceObserver(l => { for (const x of l.getEntries()) largas += x.duration - 50; }).observe({ type: 'longtask', buffered: true }); new MutationObserver((_, o) => { if (document.querySelector('h1 .marca')) { window.lista = performance.now(); o.disconnect(); } }).observe(document, { childList: true, subtree: true })")
    e.abrir(); p.wait_for_function("window.lista")
    r["portada lista (ms)"] = p.evaluate("window.lista"); p.wait_for_timeout(1500)
    r["algo en pantalla (ms)"] = p.evaluate("performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? NaN")
    r["descargado (KB)"] = sum(bytes_) / 1024; r["bloqueo al abrir (ms)"] = p.evaluate("largas")
    medida = """async f => { const t = performance.now(); f(); await new Promise(o => requestAnimationFrame(() => setTimeout(o))); return performance.now() - t; }"""
    def toca(js): return p.evaluate(f"({medida})(() => {{ {js} }})")
    print("…", end="", flush=True); r["abrir lista Madrid (ms)"] = toca("location.hash = 'explorar'"); p.wait_for_selector(".lista .ficha")
    r["nodos en la lista"] = p.evaluate("document.querySelectorAll('.lista *').length")
    pon = "const i = document.querySelector('input.buscar'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, '%s'); i.dispatchEvent(new Event('input', { bubbles: true }));"
    r["escribir una letra (ms)"] = toca(pon % "c"); r["borrar lo escrito (ms)"] = toca(pon % "")
    p.wait_for_timeout(800)
    r["cambiar el orden (ms)"] = toca("const s = document.querySelector('.orden'); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, 'az'); s.dispatchEvent(new Event('change', { bubbles: true }));")
    p.wait_for_timeout(800); r["guardar un fav (ms)"] = toca("document.querySelector('.lista .fav').click()")
    e.cerrar(); return r

sys.stdout.reconfigure(encoding="utf-8"); carpetas = [Path(x) for x in sys.argv[1:]] or [E.DIST]; vs = {c: [] for c in carpetas}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Comprimida); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as pw:
    nav = pw.chromium.launch(channel="msedge" if sys.platform == "win32" else "chrome", headless=True)
    for _ in range(VECES):
        for c in carpetas:  # alternando, para que un rato de ordenador ocupado afecte igual a todas
            E.DIST = c
            try: vs[c].append(medir(nav, f"http://127.0.0.1:{srv.server_port}/cafecito/"))
            except Exception as x: print("una medida fallida:", str(x).splitlines()[0])  # ordenador sin memoria
    nav.close()
print(f"\n{'mediana de ' + str(VECES):28}" + "".join(f"{c.name:>14}" for c in carpetas))
for k in vs[carpetas[0]][0]: print(f"{k:28}" + "".join(f"{statistics.median(v[k] for v in vs[c]):14.0f}" for c in carpetas))
