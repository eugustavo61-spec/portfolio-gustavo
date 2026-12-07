"""Verifica todas as páginas em celular (375px) e desktop (1366px).

Uso: python tools/verificar.py [url_base]
Falha (exit 1) se houver rolagem horizontal ou erro de console. Salva prints em tools/prints/.
"""
import functools
import http.server
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
PRINTS = RAIZ / "tools" / "prints"
PAGINAS = ["", "site-planilha/", "agenda-whatsapp/", "atendente-ia/", "relatorio-vendas/", "leitor-notas/"]
TELAS = {"375": (375, 812), "1366": (1366, 768)}


def servir():
    class Silencioso(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    handler = functools.partial(Silencioso, directory=str(RAIZ))
    srv = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{srv.server_address[1]}/"


def nome(pagina):
    return pagina.strip("/") or "index"


def main():
    base = sys.argv[1] if len(sys.argv) > 1 else servir()
    PRINTS.mkdir(parents=True, exist_ok=True)
    falhas = []
    with sync_playwright() as p:
        nav = p.chromium.launch()
        for tela, (w, h) in TELAS.items():
            ctx = nav.new_context(viewport={"width": w, "height": h})
            for pagina in PAGINAS:
                pg = ctx.new_page()
                erros = []
                pg.on("console", lambda m, e=erros: m.type == "error" and "fonts.g" not in m.text and e.append(m.text))
                pg.on("pageerror", lambda ex, e=erros: e.append(str(ex)))
                pg.goto(base + pagina, wait_until="load")
                pg.wait_for_timeout(300)
                sw, iw = pg.evaluate("[document.documentElement.scrollWidth, innerWidth]")
                if sw > iw:
                    falhas.append(f"{nome(pagina)} @{tela}: rolagem horizontal ({sw} > {iw})")
                for e in erros:
                    falhas.append(f"{nome(pagina)} @{tela}: erro de console: {e}")
                pg.screenshot(path=str(PRINTS / f"{nome(pagina)}-{tela}.png"), full_page=True)
                pg.close()
            ctx.close()
        nav.close()
    if falhas:
        print("FALHOU:\n" + "\n".join(falhas))
        sys.exit(1)
    print(f"OK: {len(PAGINAS)} páginas x {len(TELAS)} telas")


if __name__ == "__main__":
    main()
