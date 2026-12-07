(function () {
  const LINHAS = [
    { campo: 'Título', valor: 'Doce Sabor' },
    { campo: 'Slogan', valor: 'Bolos e doces feitos com carinho' },
    { campo: 'Horário', valor: 'Seg a Sáb, 8h às 19h' },
    { campo: 'Preço', valor: 'Fatia de bolo R$ 9,90' },
    { campo: 'WhatsApp', valor: '(86) 99999-0000' },
  ];
  const corpo = document.getElementById('planilha');
  const site = document.getElementById('mini-site');

  corpo.innerHTML = LINHAS.map((l, i) =>
    `<tr><td>${escaparHTML(l.campo)}</td><td contenteditable="true" spellcheck="false" data-i="${i}">${escaparHTML(l.valor)}</td></tr>`).join('');

  function render() {
    const s = linhasParaSite(LINHAS);
    site.innerHTML = `
      <div class="mini-site__topo">${escaparHTML(s.titulo) || '&nbsp;'}</div>
      <div class="mini-site__corpo">
        <h4>${escaparHTML(s.titulo)}</h4>
        <p>${escaparHTML(s.slogan)}</p>
        <div class="mini-site__info">
          <span>🕒 ${escaparHTML(s.horario)}</span>
          <span>🍰 ${escaparHTML(s.preco)}</span>
        </div>
        <span class="mini-site__btn">WhatsApp ${escaparHTML(s.whatsapp)}</span>
      </div>`;
    site.classList.remove('flash'); void site.offsetWidth; site.classList.add('flash');
  }

  corpo.addEventListener('input', e => {
    const i = e.target.dataset.i;
    if (i === undefined) return;
    LINHAS[i].valor = e.target.textContent;
    render();
  });
  corpo.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
  render();
})();
