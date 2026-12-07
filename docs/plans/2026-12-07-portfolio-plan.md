# Portfólio gustavo.dev — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site estático em estilo terminal que vende 5 produtos de automação (home vitrine + 1 página por produto com demo interativa simulada).

**Architecture:** HTML/CSS/JS puro, sem build. Tema e animação compartilhados em `css/` e `js/` na raiz. Cada produto tem pasta própria com `index.html`, `logica.js` (funções puras, testadas com `node --test`) e `demo.js` (só DOM, liga a lógica à página). Verificação visual/responsiva com script Playwright em Python.

**Tech Stack:** HTML5, CSS3, JavaScript ES2020 (sem libs), Node 24 (`node --test`), Python + Playwright (verificação), Git, GitHub Pages.

**Spec:** `portfolio-gustavo/docs/2026-12-07-portfolio-design.md`

## Global Constraints
- Raiz do projeto: `C:/Users/gustavo rubens/Desktop/claude_code/operacoes/sites/portfolio-gustavo/` (todos os caminhos abaixo são relativos a ela).
- Português BR em todo texto visível; linguagem leiga nos textos de venda (dor → solução → benefício).
- **Somente caminhos relativos** em `href`/`src` (nunca começar com `/`). Páginas de produto usam `../css/style.css`, `../js/main.js`.
- Cores: fundo `#0a0e0a`, destaque `#39ff6a`, texto `#c8f7c5`, borda de card `#1f5f2a`, fundo de card `#0d150e`. Fonte monoespaçada: `"JetBrains Mono"` (Google Fonts) com fallback `Consolas, monospace`. Cantos retos.
- Demos 100% client-side, sem fetch para APIs externas.
- Aviso nas 4 demos simuladas: texto exato **"Demonstração com dados fictícios"**. Na do IADED: **"Demonstração ilustrativa — veja o site real"**.
- WhatsApp: `https://wa.me/5586981898188?text=<mensagem URL-encoded>`. E-mail `eugustavo61@gmail.com`. LinkedIn `https://www.linkedin.com/in/gustavo-rubens-silva-santana-24a2163a5/`. GitHub `https://github.com/eugustavo61-spec`. IADED `https://iaded.com.br/`.
- URL base (og:url/og:image): `https://eugustavo61-spec.github.io/portfolio-gustavo/`.
- Proibido mencionar máquina Braille ou pipeline de vídeos com IA.
- Logic files: escritos em JS de navegador que também exportam para Node no final: `if (typeof module !== 'undefined') module.exports = { ... };`

## Review Focus
1. **Celular 375px**: nenhuma página pode ter rolagem horizontal; demos usáveis por toque (nada depende de hover). → teste `tools/verificar.py` (Task 1, ampliado na Task 7).
2. **Mensagens variadas no atendente**: acento, maiúscula, frase livre ("Que HORAS vocês abrem?", "horario") devem achar a resposta certa; texto vazio não envia nada. → testes na Task 3.
3. **Hospedagem em subpasta**: qualquer link `/...` ou arquivo inexistente quebra no GitHub Pages. → `tests/links.test.js` (Task 1).
4. **CSV aberto no Excel BR**: separador `;`, BOM UTF-8, valores com vírgula decimal, campo com `;` ou aspas escapado. → testes na Task 6.
5. **Formulários vazios nas demos** (agendar sem nome/horário, gerar relatório sem dados): mostrar aviso, não quebrar. → testes nas Tasks 4 e 5.

---

### Task 1: Base — git, tema, home, testes de links e responsividade

**Files:**
- Create: `index.html`, `css/style.css`, `js/main.js`, `tests/links.test.js`, `tools/verificar.py`, `.gitignore`, `README.md`

**Interfaces:**
- Produces: classes CSS usadas por todas as páginas: `.nav`, `.hero`, `.btn` (botão neon), `.card` (hover neon + `translateY(-3px)`), `.tag` / `.tag--real` / `.tag--demo`, `.aviso-demo`, `.secao`, `.passos`, `.demo`, `.cta`. `js/main.js` expõe `iniciarChuva(canvas: HTMLCanvasElement): void` (auto-chamado em qualquer `<canvas id="chuva">`) e liga o menu mobile (`.nav__toggle`).
- `tools/verificar.py [url_base]`: abre cada página em 375×812 e 1366×768, salva prints em `tools/prints/`, falha (exit 1) se `document.documentElement.scrollWidth > innerWidth` ou se houver erro no console.

- [ ] **Step 1:** `git init` na raiz; `.gitignore` com `tools/prints/`, `node_modules/`, `__pycache__/`.
- [ ] **Step 2: Teste de links que falha** — `tests/links.test.js` (`node:test`): varre todos os `*.html` do projeto, extrai `href`/`src`; asserts: nenhum começa com `/`; todo caminho relativo local (sem `http`, `mailto`, `#`) existe no disco (resolvendo `pasta/` → `pasta/index.html`). Rodar `node --test tests/` → FAIL (index.html não existe).
- [ ] **Step 3:** Criar `css/style.css` (tema + classes acima, mobile-first, breakpoint 768px; `@media (prefers-reduced-motion: reduce)` esconde `#chuva`), `js/main.js` (chuva: caracteres `01アイウエオ<>{}$#`, fonte 12px, opacidade ~0.5, redimensiona no `resize`; não inicia se reduced-motion), `index.html` com as 5 seções do spec §6 (nav `> gustavo.dev_`, hero com `<canvas id="chuva">`, título "Automações que fazem o trabalho chato por você.", subtítulo "Scripts e web apps para negócios locais.", botão `[ FALAR NO WHATSAPP ]` com texto "Olá Gustavo, vi seu site e quero saber mais sobre automações."; grade de 5 cards com nome-arquivo + dor + tag; Sobre com dados do spec §6.4; Contato). Cards e slugs:

  | arquivo no card | pasta | tag |
  |---|---|---|
  | `site_planilha.js` | `site-planilha/` | CASE REAL |
  | `agenda_whatsapp.py` | `agenda-whatsapp/` | DEMO |
  | `atendente_ia.py` | `atendente-ia/` | DEMO |
  | `relatorio_vendas.py` | `relatorio-vendas/` | DEMO |
  | `leitor_notas.py` | `leitor-notas/` | DEMO |

  Os cards apontam para as pastas; criar em cada pasta um `index.html` mínimo provisório (título + link voltar) para o teste de links passar — as Tasks 2–6 substituem.
- [ ] **Step 4:** `node --test tests/` → PASS.
- [ ] **Step 5:** `pip install playwright` e `python -m playwright install chromium`; escrever `tools/verificar.py` (serve a pasta com `http.server` numa porta livre se não receber url_base). Rodar `python tools/verificar.py` → exit 0; abrir `tools/prints/index-375.png` e conferir visual contra o mockup `../.superpowers/brainstorm/1683-1796684215/content/estilo-visual.html` (opção A).
- [ ] **Step 6:** Commit `feat: base do site, tema terminal e home`.

---

### Task 2: Template de página de produto + Site gerenciado por planilha (case real)

**Files:**
- Create/replace: `site-planilha/index.html`, `site-planilha/logica.js`, `site-planilha/demo.js`, `tests/site-planilha.test.js`

**Interfaces:**
- Consumes: classes da Task 1.
- Produces: **estrutura-padrão de página de produto** (copiada nas Tasks 3–6): nav igual à home com link "← produtos" para `../#produtos`; `<section class="hero">` (nome + dor); `<section class="passos">` (3 passos); `<section class="demo">` com `<p class="aviso-demo">`; benefícios (3–4 `<li>`); `<a class="btn cta">` WhatsApp com texto `Olá Gustavo, vi a demo de <Nome do produto> e quero saber mais.`; rodapé com links de contato.
- `logica.js`: `linhasParaSite(linhas: {campo: string, valor: string}[]) -> {titulo, slogan, horario, preco, whatsapp}` — campos desconhecidos ignorados, campo ausente vira `""`; `escaparHTML(s: string) -> string`.

- [ ] **Step 1: Testes que falham** — `linhasParaSite([{campo:'Título',valor:'Doce Sabor'},{campo:'Preço',valor:'R$ 12,00'}])` → `titulo === 'Doce Sabor'`, `preco === 'R$ 12,00'`, `horario === ''`; nome do campo comparado sem acento/caixa (`'titulo'`, `'TÍTULO'` funcionam); `escaparHTML('<b>&"')` → `'&lt;b&gt;&amp;&quot;'`. Rodar → FAIL.
- [ ] **Step 2:** Implementar `logica.js`. Rodar → PASS.
- [ ] **Step 3:** Página: demo lado a lado (empilhada no mobile) — tabela editável (`contenteditable` nas células de valor, 5 linhas pré-preenchidas de uma doceria fictícia) e mini-site que re-renderiza a cada `input` via `linhasParaSite` + `escaparHTML`. Aviso "Demonstração ilustrativa — veja o site real". Botão de destaque "Ver o site real no ar" → `https://iaded.com.br/` (`target="_blank" rel="noopener"`). Texto do case: landing da IADED, conteúdo gerenciado por Google Sheets, fotos atualizadas automaticamente do Instagram, entregue em 2 semanas.
- [ ] **Step 4:** Print do site real: script curto com Playwright salva `site-planilha/img/iaded-desktop.png` e `iaded-mobile.png` (comprimir para < 200 KB cada, ex. JPEG qualidade 75 → `.jpg`) e exibir na página.
- [ ] **Step 5:** `node --test tests/` e `python tools/verificar.py` → PASS.
- [ ] **Step 6:** Commit `feat: página do produto site gerenciado por planilha`.

---

### Task 3: Atendente com IA no WhatsApp

**Files:** `atendente-ia/index.html`, `atendente-ia/logica.js`, `atendente-ia/demo.js`, `tests/atendente-ia.test.js`

**Interfaces:**
- Consumes: estrutura-padrão da Task 2.
- Produces: `normalizar(s: string) -> string` (minúsculas, sem acento, sem pontuação, espaços colapsados); `responder(texto: string) -> {texto: string, humano: boolean} | null` (null para texto vazio/só espaços). Base de regras `REGRAS: {chaves: string[], resposta: string}[]` para a hamburgueria fictícia "Brasa Burger": horário, cardápio/preço, endereço, entrega/taxa, pagamento/pix, saudação (oi/olá/bom dia). Sem correspondência → resposta "Não tenho essa informação, vou chamar um atendente humano 👤" com `humano: true`.

- [ ] **Step 1: Testes que falham:** `responder('Que HORAS vocês abrem?')` e `responder('horario')` → resposta de horário, `humano:false`; `responder('Vocês entregam no Jockey?')` → resposta de entrega; `responder('aceita pix')` → pagamento; `responder('quero falar de um processo trabalhista')` → `humano:true`; `responder('   ')` → `null`; `normalizar('Olá, Tudo BEM?')` → `'ola tudo bem'`. Rodar → FAIL.
- [ ] **Step 2:** Implementar (primeira regra cuja alguma chave aparece como palavra/trecho no texto normalizado). Rodar → PASS.
- [ ] **Step 3:** Página: chat estilo WhatsApp (balões, cabeçalho com nome do negócio, "digitando..." ~700 ms antes da resposta), campo + enviar (Enter envia), 4 botões de pergunta sugerida. Aviso de dados fictícios. Texto de venda explica que no produto real a IA responde com as informações da empresa.
- [ ] **Step 4:** `node --test tests/` e `python tools/verificar.py` → PASS.
- [ ] **Step 5:** Commit `feat: demo atendente com IA`.

---

### Task 4: Agenda com lembrete no WhatsApp

**Files:** `agenda-whatsapp/index.html`, `agenda-whatsapp/logica.js`, `agenda-whatsapp/demo.js`, `tests/agenda-whatsapp.test.js`

**Interfaces:**
- Produces: `gerarHorarios(inicio: string 'HH:MM', fim: string, intervaloMin: number, ocupados: string[]) -> {hora: string, livre: boolean}[]`; `validarAgendamento({nome, servico, data, hora}) -> string | null` (mensagem de erro ou null); `mensagemConfirmacao({nome, servico, data, hora}) -> string`; `mensagemLembrete({nome, servico, hora}) -> string`. Data no formato `DD/MM`.

- [ ] **Step 1: Testes que falham:** `gerarHorarios('09:00','11:00',30,['09:30'])` → 4 itens `09:00,09:30,10:00,10:30`, só `09:30` com `livre:false`; `validarAgendamento({nome:'',servico:'Corte',data:'10/12',hora:'09:00'})` → `'Informe seu nome.'`; sem hora → `'Escolha um horário.'`; completo → `null`; `mensagemConfirmacao({nome:'Ana',servico:'Corte',data:'10/12',hora:'14:00'})` contém `'Ana'`, `'Corte'`, `'10/12'`, `'14:00'`; `mensagemLembrete` contém `'amanhã'` e a hora. Rodar → FAIL.
- [ ] **Step 2:** Implementar. Rodar → PASS.
- [ ] **Step 3:** Página: barbearia fictícia "Navalha de Ouro"; seletor de 5 próximos dias + grade de horários (ocupados aleatórios fixos por dia), serviço (Corte R$ 35, Barba R$ 25, Corte+Barba R$ 55), nome; ao confirmar, painel de celular simulado mostra a confirmação e, após 1,5 s, o lembrete ("enviado 1 dia antes"). Erros de `validarAgendamento` exibidos inline.
- [ ] **Step 4:** testes + verificar → PASS.
- [ ] **Step 5:** Commit `feat: demo agenda com lembrete`.

---

### Task 5: Relatório de vendas automático

**Files:** `relatorio-vendas/index.html`, `relatorio-vendas/logica.js`, `relatorio-vendas/demo.js`, `tests/relatorio-vendas.test.js`

**Interfaces:**
- Produces: `VENDAS_EXEMPLO: {data:'YYYY-MM-DD', produto:string, qtd:number, valor:number}[]` (7 dias, ~40 linhas, loja fictícia "Mercadinho Bom Preço"); `resumir(vendas) -> {total:number, pedidos:number, ticketMedio:number, campeao:{produto, qtd}|null, porDia:{data, total}[]}` (porDia ordenado por data; `vendas=[]` → total 0, ticketMedio 0, campeao null); `formatarReal(n:number) -> string` (`'R$ 1.234,50'`); `mensagemResumo(resumo) -> string` (texto que "seria enviado" no WhatsApp).

- [ ] **Step 1: Testes que falham:** com `[{data:'2026-12-01',produto:'Arroz',qtd:2,valor:20},{data:'2026-12-01',produto:'Café',qtd:1,valor:15},{data:'2026-12-02',produto:'Arroz',qtd:3,valor:30}]` → `total 65`, `pedidos 3`, `ticketMedio` ≈ 21.67, `campeao {produto:'Arroz',qtd:5}`, `porDia` deepEqual `[{data:'2026-12-01',total:35},{data:'2026-12-02',total:30}]`; `resumir([])` → `{total:0,pedidos:0,ticketMedio:0,campeao:null,porDia:[]}`; `formatarReal(1234.5)` → `'R$ 1.234,50'`. Rodar → FAIL.
- [ ] **Step 2:** Implementar (`formatarReal` via `Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})`, normalizando espaço não separável para espaço comum). Rodar → PASS.
- [ ] **Step 3:** Página: prévia da "planilha" (primeiras linhas), botão "Gerar relatório da semana" → log estilo terminal ~1,5 s (`lendo planilha... 40 linhas`, `calculando...`) → painel com 4 indicadores, gráfico de barras SVG por dia (gerado em JS, sem lib) e balão com `mensagemResumo`.
- [ ] **Step 4:** testes + verificar → PASS.
- [ ] **Step 5:** Commit `feat: demo relatório de vendas`.

---

### Task 6: Leitor de notas fiscais

**Files:** `leitor-notas/index.html`, `leitor-notas/logica.js`, `leitor-notas/demo.js`, `tests/leitor-notas.test.js`

**Interfaces:**
- Produces: `NOTAS_EXEMPLO: {arquivo, fornecedor, cnpj, data:'DD/MM/AAAA', valor:number}[]` (3 notas, CNPJs no formato válido mas fictícios, ex. `12.345.678/0001-90`); `paraCSV(linhas) -> string` — cabeçalho `Fornecedor;CNPJ;Data;Valor`, separador `;`, fim de linha `\r\n`, valor com vírgula decimal e 2 casas (`1234,5` → `1234,50`), campo contendo `;`, `"` ou quebra de linha entre aspas com `"` duplicado, string começa com BOM `\uFEFF`.

- [ ] **Step 1: Testes que falham:** `paraCSV([{fornecedor:'Atacadão; Filial 2',cnpj:'12.345.678/0001-90',data:'01/12/2026',valor:1234.5}])` === `'\uFEFFFornecedor;CNPJ;Data;Valor\r\n"Atacadão; Filial 2";12.345.678/0001-90;01/12/2026;1234,50\r\n'`; fornecedor `Casa "Boa"` vira `"Casa ""Boa"""`; `paraCSV([])` → só BOM + cabeçalho. Rodar → FAIL.
- [ ] **Step 2:** Implementar. Rodar → PASS.
- [ ] **Step 3:** Página: 3 "arquivos" de nota clicáveis (ícone PDF/XML + nome); clicar "Ler notas" (ou cada nota) anima leitura (barra de progresso, ~0,8 s cada) e preenche a tabela; total somado no rodapé; botão "Baixar planilha" gera `Blob` de `paraCSV` e baixa `notas.csv`.
- [ ] **Step 4:** testes + verificar → PASS.
- [ ] **Step 5:** Commit `feat: demo leitor de notas fiscais`.

---

### Task 7: Acabamento — SEO/compartilhamento, acessibilidade, verificação final

**Files:** Modify: todos os `index.html`; Create: `img/og.png`, `favicon.svg`; Modify: `tools/verificar.py`

- [ ] **Step 1:** Ampliar `tools/verificar.py`: também falha se alguma página não tiver `<title>`, `meta description`, `og:title`, `og:description`, `og:image` absoluto começando com a URL base, ou `meta viewport`; e se página de demo simulada não contiver o texto exato "Demonstração com dados fictícios" (ou, no IADED, "Demonstração ilustrativa — veja o site real"). Rodar → FAIL.
- [ ] **Step 2:** Adicionar meta tags em todas as páginas (og:url = URL base + pasta), `favicon.svg` (`>_` verde sobre preto), `img/og.png` 1200×630 (gerado com Playwright a partir de um HTML no tema: "gustavo.dev — Automações para negócios locais"). Garantir foco visível (`:focus-visible` neon), `alt` em imagens, contraste. Rodar → PASS.
- [ ] **Step 3:** Conferir `prefers-reduced-motion`: no `verificar.py`, abrir home com `reduced_motion='reduce'` e asserir que `#chuva` não está visível.
- [ ] **Step 4:** `node --test tests/` e `python tools/verificar.py` → tudo PASS; revisar prints 375px de todas as páginas.
- [ ] **Step 5:** `README.md` com: como rodar testes, como publicar no GitHub Pages (repo `portfolio-gustavo`, Settings → Pages → branch `main` / root), onde trocar a URL base. Commit `feat: acabamento, SEO e verificação final`.

> Publicar (criar repo no GitHub e dar push) **não** faz parte do plano: só com confirmação do usuário.
