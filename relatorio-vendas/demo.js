(function () {
  const V = VENDAS_EXEMPLO;
  const dm = iso => iso.slice(8, 10) + '/' + iso.slice(5, 7);
  const SEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const diaSemana = iso => SEM[new Date(iso + 'T12:00:00').getDay()];

  document.getElementById('previa').innerHTML = V.slice(0, 5).map(v =>
    `<tr><td>${dm(v.data)}</td><td>${v.produto}</td><td>${v.qtd}</td><td>${formatarReal(v.valor)}</td></tr>`).join('');
  document.getElementById('linhas').textContent = `... mais ${V.length - 5} linhas`;

  function grafico(porDia) {
    const W = 560, H = 240, base = 200, larg = W / porDia.length;
    const max = Math.max(...porDia.map(d => d.total), 1);
    const barras = porDia.map((d, i) => {
      const h = (d.total / max) * 160;
      const x = i * larg + larg * 0.18, w = larg * 0.64;
      return `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" style="fill:var(--acento)" opacity="${d.total === max ? 1 : 0.55}">
          <animate attributeName="height" from="0" to="${h}" dur=".6s" fill="freeze"/>
          <animate attributeName="y" from="${base}" to="${base - h}" dur=".6s" fill="freeze"/></rect>
        <text x="${x + w / 2}" y="${base - h - 8}" text-anchor="middle" font-size="13" fill="#c8f7c5" font-family="monospace">${Math.round(d.total)}</text>
        <text x="${x + w / 2}" y="${base + 20}" text-anchor="middle" font-size="13" fill="#8fbf8c" font-family="monospace">${diaSemana(d.data)}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Faturamento por dia em reais">
      <line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#1f5f2a"/>${barras}</svg>`;
  }

  const btn = document.getElementById('gerar');
  const log = document.getElementById('log');
  btn.addEventListener('click', () => {
    btn.disabled = true;
    document.getElementById('resultado').classList.remove('visivel');
    const passos = [`> lendo vendas_semana.csv... ${V.length} linhas`, '> agrupando por dia e produto...', '> calculando indicadores...', '> relatório pronto ✔'];
    log.textContent = '';
    passos.forEach((p, i) => setTimeout(() => {
      log.textContent += (i ? '\n' : '') + p;
      if (i === passos.length - 1) mostrar();
    }, (i + 1) * 400));
  });

  function mostrar() {
    const r = resumir(V);
    document.getElementById('kpis').innerHTML = [
      ['faturamento', formatarReal(r.total)], ['vendas', r.pedidos],
      ['ticket médio', formatarReal(r.ticketMedio)], ['campeão', r.campeao ? r.campeao.produto : '—'],
    ].map(([k, v]) => `<div class="kpi"><span>${k}</span><b>${v}</b></div>`).join('');
    document.getElementById('grafico').innerHTML = grafico(r.porDia);
    document.getElementById('mensagem').textContent = mensagemResumo(r);
    document.getElementById('resultado').classList.add('visivel');
    btn.disabled = false;
  }
})();
