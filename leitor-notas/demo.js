(function () {
  const elArq = document.getElementById('arquivos');
  const tabela = document.getElementById('tabela');
  const btnLer = document.getElementById('ler');
  const btnBaixar = document.getElementById('baixar');
  const lidas = [];

  elArq.innerHTML = NOTAS_EXEMPLO.map((n, i) => {
    const tipo = n.arquivo.endsWith('.pdf') ? 'pdf' : 'xml';
    return `<div class="arquivo" id="arq-${i}">
      <span class="arquivo__ico arquivo__ico--${tipo}">${tipo.toUpperCase()}</span>
      <span class="arquivo__nome">${n.arquivo}</span>
      <span class="arquivo__barra"><i></i></span>
      <span class="arquivo__ok"></span></div>`;
  }).join('');

  function linha(n) {
    const tr = document.createElement('tr');
    [n.fornecedor, n.cnpj, n.data, formatarReal(n.valor)].forEach(v => {
      const td = document.createElement('td');
      td.textContent = v;
      tr.appendChild(td);
    });
    return tr;
  }

  btnLer.addEventListener('click', () => {
    btnLer.disabled = true;
    btnBaixar.disabled = true;
    lidas.length = 0;
    tabela.innerHTML = '';
    document.getElementById('total').textContent = '—';
    elArq.querySelectorAll('.arquivo__barra i').forEach(b => { b.style.transition = 'none'; b.style.width = '0'; });
    elArq.querySelectorAll('.arquivo__ok').forEach(o => { o.textContent = ''; });

    NOTAS_EXEMPLO.forEach((n, i) => {
      setTimeout(() => {
        const barra = document.querySelector(`#arq-${i} .arquivo__barra i`);
        barra.style.transition = '';
        barra.style.width = '100%';
        setTimeout(() => {
          document.querySelector(`#arq-${i} .arquivo__ok`).textContent = '✔';
          lidas.push(n);
          tabela.appendChild(linha(n));
          document.getElementById('total').textContent = formatarReal(lidas.reduce((s, x) => s + x.valor, 0));
          if (lidas.length === NOTAS_EXEMPLO.length) { btnLer.disabled = false; btnBaixar.disabled = false; }
        }, 800);
      }, i * 900 + 50);
    });
  });

  btnBaixar.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([paraCSV(lidas)], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'notas.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
