# gustavo.dev — portfólio de automações

Site estático (HTML/CSS/JS puro) que apresenta 5 produtos de automação, cada um com página e demo interativa.

## Estrutura
- `index.html` — vitrine + sobre + contato
- `css/style.css`, `js/main.js` — tema terminal e chuva de código
- `<produto>/index.html` + `logica.js` (regras, testadas) + `demo.js` (interface)
- `tests/` — testes `node --test`
- `tools/verificar.py` — prints em 375px/1366px e checagem de layout, meta tags e avisos

## Testar
```
node --test
pip install playwright && python -m playwright install chromium
python tools/verificar.py
```

## Publicar no GitHub Pages
1. Crie o repositório `portfolio-gustavo` no GitHub e faça push da branch `main`.
2. Settings → Pages → Source: `main` / `(root)`.
3. O site fica em `https://eugustavo61-spec.github.io/portfolio-gustavo/`.

## Trocar a URL (ex.: domínio .com.br)
A URL aparece nas tags `og:url` / `og:image` de cada `index.html` e em `URL_BASE` no `tools/verificar.py`. Substitua `https://eugustavo61-spec.github.io/portfolio-gustavo/` em todos.
