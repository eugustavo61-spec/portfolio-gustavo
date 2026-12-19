(function () {
  const $ = id => document.getElementById(id);
  const NOMES = { instagram: 'Instagram', facebook: 'Facebook' };
  const ARTES = { novidade: ['novo', 'Bolo de pote'], promo: ['só hoje', 'Leve 3, pague 2'], aviso: ['aviso', 'Encomendas abertas'] };
  const p2 = n => String(n).padStart(2, '0');
  const dataHora = d => `${p2(d.getDate())}/${p2(d.getMonth() + 1)} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const paraInput = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
  // textContent sempre: a legenda é digitada pelo visitante
  const el = (tag, classe, texto) => { const e = document.createElement(tag); if (classe) e.className = classe; if (texto) e.textContent = texto; return e; };

  const agora = new Date();
  let fila = gerarFila(agora);
  $('quando').value = paraInput(new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 1, 18, 0));

  function arte(tipo) {
    const a = el('div', `arte arte--${tipo}`);
    a.append(el('span', '', ARTES[tipo][0]), el('b', '', ARTES[tipo][1]), el('i', '', 'Doce Mel'));
    return a;
  }

  function desenharFila() {
    $('fila').replaceChildren(...[...fila].sort((a, b) => a.quando - b.quando).map(p => {
      const li = el('li', p.status === 'publicado' ? 'publicado' : '');
      const meio = el('div', 'fila__texto');
      meio.append(el('strong', '', dataHora(p.quando)), el('p', '', p.texto), el('small', '', p.redes.map(r => NOMES[r]).join(' + ')));
      li.append(arte(p.arte), meio, el('span', 'fila__status', p.status));
      return li;
    }));
    const prox = proximoPost(fila);
    $('rodar').disabled = !prox;
    $('rodar').textContent = prox ? `Avançar o relógio até ${dataHora(prox.quando)} →` : 'Todos os posts foram publicados';
  }

  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const post = {
      id: Date.now(), arte: document.querySelector('input[name=arte]:checked').value, texto: $('texto').value.trim(),
      redes: [...document.querySelectorAll('input[name=rede]:checked')].map(i => i.value), quando: new Date($('quando').value), status: 'agendado',
    };
    const erro = validarPost(post, new Date());
    $('erro').textContent = erro;
    if (erro) return;
    fila = [...fila, post];
    $('texto').value = '';
    desenharFila();
  });

  function publicacao(p, rede) {
    const c = el('article', `pub pub--${rede}`);
    const topo = el('div', 'pub__topo');
    const quem = el('div');
    quem.append(el('strong', '', rede === 'instagram' ? 'docemel.confeitaria' : 'Doce Mel Confeitaria'), el('small', '', `${NOMES[rede]} · agora`));
    topo.append(el('span', 'pub__avatar', 'D'), quem);
    const legenda = el('p', 'pub__legenda', adaptarLegenda(p.texto, rede));
    c.append(topo, ...(rede === 'instagram' ? [arte(p.arte), legenda] : [legenda, arte(p.arte)]));
    return c;
  }

  $('rodar').addEventListener('click', () => {
    const p = proximoPost(fila);
    if (!p) return;
    $('rodar').disabled = true;
    $('saida').replaceChildren();
    const passos = [`> ${dataHora(p.quando)} · hora de publicar`, '> enviando a arte e a legenda para a API da Meta...', ...p.redes.map(r => `> ${NOMES[r]}: publicado ✓`)];
    $('log').textContent = '';
    passos.forEach((t, i) => setTimeout(() => {
      $('log').textContent += (i ? '\n' : '') + t;
      if (i < passos.length - 1) return;
      $('saida').replaceChildren(...p.redes.map(r => publicacao(p, r)));
      fila = publicar(fila, p.id);
      desenharFila();
    }, (i + 1) * 450));
  });

  desenharFila();
})();
