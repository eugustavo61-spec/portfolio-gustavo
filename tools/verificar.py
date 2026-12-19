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
PAGINAS = ["", "oficina-app/", "site-planilha/", "agenda-whatsapp/", "atendente-ia/", "relatorio-vendas/", "leitor-notas/", "posts-automaticos/"]
TELAS = {"375": (375, 812), "1366": (1366, 768)}
URL_BASE = "https://eugustavo61-spec.github.io/portfolio-gustavo/"
AVISOS = {
    "oficina-app/": "Demonstração com dados fictícios",
    "site-planilha/": "Demonstração ilustrativa — veja o site real",
    "agenda-whatsapp/": "Demonstração com dados fictícios",
    "atendente-ia/": "Demonstração com dados fictícios",
    "relatorio-vendas/": "Demonstração com dados fictícios",
    "leitor-notas/": "Demonstração com dados fictícios",
    "posts-automaticos/": "Demonstração com dados fictícios",
}
META = """() => {
  const q = s => document.querySelector(s);
  const c = s => (q(s) && q(s).getAttribute('content')) || '';
  return { title: document.title, desc: c('meta[name=description]'), viewport: c('meta[name=viewport]'),
           ogt: c('meta[property="og:title"]'), ogd: c('meta[property="og:description"]'),
           ogi: c('meta[property="og:image"]'), ogu: c('meta[property="og:url"]'),
           icon: !!q('link[rel=icon]'), texto: document.body.innerText };
}"""


def checar_meta(pagina, m):
    erros = []
    for k in ("title", "desc", "viewport", "ogt", "ogd"):
        if not m[k]:
            erros.append(f"{nome(pagina)}: falta {k}")
    if not m["ogi"].startswith(URL_BASE):
        erros.append(f"{nome(pagina)}: og:image deve começar com {URL_BASE}")
    if m["ogu"] != URL_BASE + pagina:
        erros.append(f"{nome(pagina)}: og:url deveria ser {URL_BASE + pagina}")
    if not m["icon"]:
        erros.append(f"{nome(pagina)}: falta favicon")
    if pagina in AVISOS and AVISOS[pagina] not in m["texto"]:
        erros.append(f"{nome(pagina)}: falta aviso '{AVISOS[pagina]}'")
    return erros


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


def checar_interacoes(nav, base):
    falhas = []
    pg = nav.new_page(viewport={"width": 375, "height": 812})
    # agenda: dois agendamentos seguidos não podem misturar o lembrete antigo
    pg.goto(base + "agenda-whatsapp/")
    pg.fill("#nome", "Ana")
    livres = pg.locator("#horas button:not([disabled])")
    livres.nth(0).click()
    pg.click("#form button[type=submit]")
    pg.wait_for_timeout(300)
    livres.nth(0).click()
    segunda = pg.locator("#horas button.sel").text_content()
    pg.click("#form button[type=submit]")
    pg.wait_for_timeout(3000)
    lembretes = [t for t in pg.locator("#msgs .balao").all_text_contents() if "Lembrete" in t]
    if len(lembretes) != 1 or segunda not in lembretes[0]:
        falhas.append(f"agenda: lembretes misturados após 2 agendamentos: {lembretes}")
    # atendente: mensagem digitada durante "digitando..." não pode sumir
    pg.goto(base + "atendente-ia/")
    pg.fill("#entrada", "oi")
    pg.press("#entrada", "Enter")
    pg.fill("#entrada", "qual o cardapio")
    pg.press("#entrada", "Enter")
    pg.wait_for_timeout(2000)
    textos = pg.locator("#msgs .balao--eu").all_text_contents()
    if "qual o cardapio" not in textos and pg.input_value("#entrada") != "qual o cardapio":
        falhas.append("atendente: mensagem digitada durante 'digitando...' sumiu")
    # posts: agendar, publicar e não interpretar HTML digitado na legenda
    pg.goto(base + "posts-automaticos/")
    pg.fill("#texto", "<b>teste</b> https://x.com/a")
    pg.evaluate("() => { const d = new Date(Date.now() + 36e5), z = n => String(n).padStart(2, '0'); document.querySelector('#quando').value = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`; }")
    pg.click("#form button[type=submit]")
    pg.click("#rodar")
    pg.wait_for_selector(".pub--facebook", timeout=5000)
    legendas = pg.locator(".pub__legenda").all_text_contents()
    if legendas != ["<b>teste</b> link na bio", "<b>teste</b> https://x.com/a"]:
        falhas.append(f"posts: legendas erradas: {legendas}")
    pg.close()
    return falhas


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
                if tela == "375":
                    falhas += checar_meta(pagina, pg.evaluate(META))
                pg.screenshot(path=str(PRINTS / f"{nome(pagina)}-{tela}.png"), full_page=True)
                pg.close()
            ctx.close()
        falhas += checar_interacoes(nav, base)
        ctx = nav.new_context(viewport={"width": 375, "height": 812}, reduced_motion="reduce")
        pg = ctx.new_page()
        pg.goto(base, wait_until="load")
        pg.wait_for_timeout(500)
        if not pg.locator("#chuva").is_visible() or pg.get_attribute("#chuva", "data-modo") != "suave":
            falhas.append("index: com prefers-reduced-motion a chuva deve aparecer em modo suave")
        pg.wait_for_timeout(1500)
        if pg.evaluate("document.querySelector('.no--saida').getAnimations().length") == 0:
            falhas.append("index: com prefers-reduced-motion o fluxo do topo deve continuar animado")
        ctx.close()
        nav.close()
    if falhas:
        print("FALHOU:\n" + "\n".join(falhas))
        sys.exit(1)
    print(f"OK: {len(PAGINAS)} páginas x {len(TELAS)} telas")


if __name__ == "__main__":
    main()
