# Design — Portfólio de produtos de automação (gustavo.dev)

Data: 2026-12-07 · Autor do pedido: Gustavo Rubens (estudante de ADS, Teresina-PI)

## 1. Intenção e porquê
Site para **vender soluções de automação e web apps para empresas/negócios locais**, não para conseguir vaga. Os projetos são apresentados como **produtos** que resolvem dores reais; o currículo aparece como prova de credibilidade.

A venda acontece mandando link no WhatsApp: por isso cada produto tem sua própria página, que funciona como landing de venda daquele produto.

## 2. Objetivos, não-objetivos, anti-objetivos
**Objetivos**
- Visitante (dono de negócio) entende em segundos qual dor cada produto resolve.
- Cada produto tem demo interativa que dá para usar no navegador.
- Todo caminho termina em contato via WhatsApp.
- Visual tecnológico marcante (estilo terminal) e responsivo (mobile primeiro, maior parte do tráfego vem do WhatsApp).

**Não-objetivos**
- Backend, login, banco de dados, integrações reais (WhatsApp/IA/planilha) nas demos.
- Blog, painel admin, multilíngue.

**Anti-objetivos (falha mesmo que funcione)**
- Demo que pareça produto real pronto: todas as demos simuladas levam o aviso visível **"Demonstração com dados fictícios"**.
- Visual tão "hacker" que o dono de salão/restaurante não entenda: textos de venda em linguagem leiga; o estilo terminal é estética, não jargão.
- Site pesado/lento no celular.
- Incluir a máquina Braille ou o pipeline de vídeos com IA (vetados pelo usuário).

## 3. Restrições
- Stack: HTML5, CSS3, JavaScript puro (sem framework, sem build). Hospedagem GitHub Pages (URL do GitHub por enquanto; domínio .com.br futuro).
- Demos 100% client-side, sem chamadas de API externas e sem custo.
- Idioma: português (BR).
- Pasta do projeto: `operacoes/sites/portfolio-gustavo/`.

## 4. Abordagens consideradas
| | Abordagem | Trade-off |
|---|---|---|
| A | Página única, demos em modal | Mais rápida, mas não dá para mandar link direto de um produto |
| **B (escolhida)** | **Home vitrine + uma página por produto** | Um pouco mais de trabalho; cada produto vira link de venda próprio |
| C | Site + demos como apps separados | Demos mais ricas, muito mais trabalho, visual desconectado |

Escolhida **B** pelo usuário: vender = mandar link específico no WhatsApp.

Apresentação de produtos ainda não construídos: opções eram (a) só quando prontos, (b) selo "em desenvolvimento", (c) demo simulada. **Escolhida (c)**, com aviso de dados fictícios.

## 5. Identidade visual (decidida pelo usuário)
- Estilo **Terminal**: fundo quase preto (`#0a0e0a`), verde neon (`#39ff6a`) como destaque, texto `#c8f7c5`, fonte monoespaçada (Consolas / JetBrains Mono / fallback monospace) em títulos e rótulos.
- Cards com borda fina verde escura, cantos retos; nomes de produto em formato de arquivo (`atendente_ia.py`, `site_planilha.js`...) com descrição leiga ao lado.
- Animações:
  - **Chuva de código** (canvas) no fundo do hero — escolhida pelo usuário. Sutil (opacidade ~0.5), atrás do texto.
  - **Cards que acendem no hover** (brilho neon + leve subida) — decisão do Claude, por indicar clique.
  - Respeitar `prefers-reduced-motion` (desliga a chuva).
- Referência dos mockups aprovados: `.superpowers/brainstorm/1683-1796684215/content/` (`estilo-visual.html` opção A, `animacoes.html` opção 2 e 5).

## 6. Estrutura
### Home (`index.html`)
1. **Nav**: `> gustavo.dev_` (nome provisório) | Produtos · Sobre · Contato.
2. **Hero**: chuva de código ao fundo; título "Automações que fazem o trabalho chato por você."; subtítulo "Scripts e web apps para negócios locais."; botão `[ FALAR NO WHATSAPP ]`.
3. **Produtos**: grade de 5 cards (dor + solução em 1 linha + selo `CASE REAL` ou `DEMO`), cada um linka para sua página.
4. **Sobre** (currículo como credibilidade): resumo; stack (Python, JavaScript, HTML/CSS, SQL, C++; MySQL/PostgreSQL/SQL Server; APIs em nuvem; Arduino/ESP32; visão computacional); formação Tecnólogo em ADS — Senac-SP (2026.2–2028.2); Diretor de Ensino da Liga Acadêmica de Sistemas Inteligentes (capacita 15 membros); cursos: Python (Cisco Networking 2026), Programador Web (IFRS), SwiftUI (Eldorado 2026); estudos em andamento: bancos de dados, agentes de IA; inglês intermediário.
5. **Contato**: WhatsApp (86) 98189-8188, e-mail eugustavo61@gmail.com, LinkedIn https://www.linkedin.com/in/gustavo-rubens-silva-santana-24a2163a5/, GitHub https://github.com/eugustavo61-spec (todos do currículo, aprovados para publicação).

### Página de produto (template comum)
Hero com nome + dor → "Como funciona" em 3 passos → **demo interativa** (com aviso de dados fictícios, exceto o case real) → benefícios (3–4 bullets) → CTA WhatsApp com mensagem pré-preenchida citando o produto (`wa.me/5586981898188?text=...`) → link "ver outros produtos".

## 7. Os 5 produtos e suas demos
1. **Site gerenciado por planilha** — `site-planilha/` — **CASE REAL (IADED)**. Dor: depender de programador para trocar texto/preço/foto. Solução: dono edita uma planilha Google Sheets e o site atualiza; fotos do Instagram entram automaticamente. Demo: lado a lado, uma "planilha" editável (tabela HTML) e um mini-site que reflete as edições ao vivo. Botão de destaque "Ver o site real no ar" → https://iaded.com.br/ (abre em nova aba). Prints do site real podem ser tirados pelo builder (Playwright) para ilustrar a página.
2. **Agenda com lembrete no WhatsApp** — `agenda-whatsapp/`. Dor: clientes faltam/esquecem. Demo: calendário de horários livres; ao agendar, aparece uma simulação de conversa de WhatsApp com a confirmação e o lembrete "amanhã às 14h".
3. **Atendente com IA no WhatsApp** — `atendente-ia/`. Dor: dono responde as mesmas perguntas o dia todo. Demo: chat estilo WhatsApp de um negócio fictício (ex.: hamburgueria); respostas por regras/palavras-chave pré-escritas (horário, cardápio, endereço, entrega) e "vou chamar um atendente" quando não reconhece. Botões de perguntas sugeridas.
4. **Relatório de vendas automático** — `relatorio-vendas/`. Dor: dono não sabe quanto vendeu nem o que mais sai. Demo: botão "gerar relatório da semana" que mostra animação de "processando planilha" e depois um painel com totais, produto campeão e gráfico (canvas/SVG próprio, sem biblioteca), mais prévia da mensagem enviada.
5. **Leitor de notas fiscais** — `leitor-notas/`. Dor: horas digitando notas. Demo: "arrastar notas" (3 notas fictícias pré-carregadas para clicar) → animação de leitura → tabela preenchida com fornecedor, CNPJ fictício, data, valor, e botão "baixar planilha" (gera CSV no navegador).

## 8. Arquivos (proposta)
```
portfolio-gustavo/
  index.html
  css/style.css          (tema terminal compartilhado)
  js/main.js             (chuva de código, nav mobile)
  site-planilha/index.html  + js/demo-*.js por produto
  agenda-whatsapp/index.html
  atendente-ia/index.html
  relatorio-vendas/index.html
  leitor-notas/index.html
  docs/
```

## 9. Deixado para quem construir
- Copy exata dos textos de venda (seguindo dor → solução → benefício, linguagem leiga).
- Dados fictícios das demos (negócios, nomes, valores).
- Detalhes de layout responsivo, breakpoints, favicon, meta tags/Open Graph (importante: preview bonito ao mandar link no WhatsApp).
- Escolha da fonte monoespaçada (Google Fonts permitido).

## 10. Decisões tomadas pelo Claude (usuário pode revisar)
- Nome provisório "gustavo.dev".
- Cards com hover neon além da chuva de código.
- Google Sheets (conforme currículo) no texto do case IADED.
- URL do GitHub Pages até haver domínio. **Todos os caminhos relativos** (funciona tanto em `usuario.github.io/` quanto em `usuario.github.io/portfolio-gustavo/` e em domínio próprio). URL base do site (para og:url/og:image, que precisam ser absolutas) fica numa única constante/trecho fácil de trocar; valor inicial `https://eugustavo61-spec.github.io/portfolio-gustavo/`.
- CSS/JS compartilhados na raiz (`css/`, `js/`), páginas de produto usam `../`; o JS de cada demo fica dentro da pasta do produto (`atendente-ia/demo.js`).
- Case real IADED: a demo de planilha também é simulada, então leva aviso **"Demonstração ilustrativa — veja o site real"** com o link real (em vez de "dados fictícios").
- Dados do "Sobre" copiados exatamente do currículo (com correções de digitação: "Acadêmica").
