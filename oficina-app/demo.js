(function () {
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const emDias = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const HOJE = iso(new Date());
  const INICIAIS = () => [
    { nome: 'Gol Prata', servico: 'Polimento e cristalização', etapas: ['Polimento', 'Entrega'], feitas: 0, entrega: emDias(-1), quem: 'Rafa' },
    { nome: 'Compass Cinza', servico: 'Para-lama e farol', etapas: ['Desmontagem', 'Funilaria', 'Pintura', 'Montagem', 'Entrega'], feitas: 3, entrega: emDias(0), quem: 'Marcos' },
    { nome: 'HB20 Branco', servico: 'Porta traseira amassada', etapas: ['Funilaria', 'Pintura', 'Montagem', 'Entrega'], feitas: 1, entrega: emDias(1), quem: 'Paulo' },
    { nome: 'Onix Preto', servico: 'Para-choque dianteiro', etapas: ['Desmontagem', 'Preparação', 'Pintura', 'Montagem', 'Entrega'], feitas: 0, entrega: emDias(5), quem: 'Marcos' },
  ];
  let carros = INICIAIS();
  const lista = document.getElementById('producao');
  const topo = document.getElementById('resumo');

  function render() {
    const r = resumo(carros, HOJE);
    topo.innerHTML = `<b>${r.carros}</b> carros · <b class="${r.atrasados ? 'txt-atraso' : ''}">${r.atrasados}</b> atrasado(s) · <b class="txt-ok">${r.prontos}</b> pronto(s)`;
    lista.innerHTML = '';
    carros.forEach((c, i) => {
      const fim = c.feitas >= c.etapas.length;
      const st = statusPrazo(c.entrega, HOJE);
      const el = document.createElement('article');
      el.className = 'carro';
      el.innerHTML = `
        <div class="carro__topo"><strong></strong><span class="carro__prog"></span></div>
        <p class="prazo prazo--${fim ? 'pronto' : st.tipo}"></p>
        <p class="carro__serv"></p>
        <div class="chips"></div>
        <button type="button" class="carro__btn"></button>`;
      el.querySelector('strong').textContent = c.nome;
      el.querySelector('.carro__prog').textContent = progresso(c);
      el.querySelector('.prazo').textContent = fim ? '✔ Pronto para entrega' : '📅 ' + st.texto;
      el.querySelector('.carro__serv').textContent = '🔧 ' + c.servico;
      const chips = el.querySelector('.chips');
      c.etapas.forEach((e, k) => {
        const s = document.createElement('span');
        s.className = 'chip ' + (k < c.feitas ? 'chip--ok' : k === c.feitas ? 'chip--agora' : '');
        s.textContent = (k < c.feitas ? '✓ ' : k === c.feitas ? '▶ ' : '') + e + (k === c.feitas ? ' · ' + c.quem : '');
        chips.appendChild(s);
      });
      const b = el.querySelector('button');
      b.textContent = fim ? 'Concluído' : 'Concluir ' + c.etapas[c.feitas];
      b.disabled = fim;
      b.addEventListener('click', () => { carros[i] = concluirEtapa(c); render(); });
      lista.appendChild(el);
    });
  }

  document.getElementById('reiniciar').addEventListener('click', () => { carros = INICIAIS(); render(); });
  render();
})();
