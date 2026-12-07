(function () {
  const SERVICOS = [['Corte', 35], ['Barba', 25], ['Corte + Barba', 55]];
  const OCUPADOS = [['10:00', '15:00'], ['09:00', '11:00', '16:00'], ['14:00'], ['09:00', '10:00', '17:00'], ['11:00', '13:00']];
  const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const estado = { dia: 0, servico: SERVICOS[0][0], hora: '' };
  let timers = [];

  // próximos 5 dias, pulando domingo
  const dias = [];
  for (let d = new Date(), i = 0; dias.length < 5; i++) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) dias.push(new Date(d));
  }
  const dataTxt = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');

  const elDias = document.getElementById('dias');
  const elServ = document.getElementById('servicos');
  const elHoras = document.getElementById('horas');
  const msgs = document.getElementById('msgs');
  const erro = document.getElementById('erro');

  function botoes(el, itens, ativo, onClick) {
    el.innerHTML = '';
    itens.forEach(({ rotulo, valor, desabilitado }) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = rotulo;
      b.disabled = !!desabilitado;
      if (valor === ativo) b.classList.add('sel');
      b.addEventListener('click', () => onClick(valor));
      el.appendChild(b);
    });
  }

  function render() {
    botoes(elDias, dias.map((d, i) => ({ rotulo: SEMANA[d.getDay()] + ' ' + dataTxt(d), valor: i })), estado.dia,
      v => { estado.dia = v; estado.hora = ''; render(); });
    botoes(elServ, SERVICOS.map(([n, p]) => ({ rotulo: `${n} · R$ ${p}`, valor: n })), estado.servico,
      v => { estado.servico = v; render(); });
    botoes(elHoras, gerarHorarios('09:00', '18:00', 60, OCUPADOS[estado.dia]).map(h => ({ rotulo: h.hora, valor: h.hora, desabilitado: !h.livre })), estado.hora,
      v => { estado.hora = v; erro.textContent = ''; render(); });
  }

  function balao(texto, tipo) {
    const b = document.createElement('div');
    b.className = 'balao balao--' + tipo;
    b.textContent = texto;
    msgs.appendChild(b);
    msgs.scrollTop = msgs.scrollHeight;
  }

  document.getElementById('form').addEventListener('submit', e => {
    e.preventDefault();
    const ag = { nome: document.getElementById('nome').value, servico: estado.servico, data: dataTxt(dias[estado.dia]), hora: estado.hora };
    const msgErro = validarAgendamento(ag);
    erro.textContent = msgErro || '';
    if (msgErro) return;
    timers.forEach(clearTimeout);
    timers = [];
    msgs.innerHTML = '';
    balao('Agora', 'sistema');
    balao(mensagemConfirmacao(ag), 'eles');
    OCUPADOS[estado.dia].push(estado.hora);
    estado.hora = '';
    render();
    timers.push(setTimeout(() => {
      balao('1 dia antes (enviado automaticamente)', 'sistema');
      balao(mensagemLembrete(ag), 'eles');
      timers.push(setTimeout(() => balao('1', 'eu'), 900));
    }, 1500));
    if (window.innerWidth < 900) msgs.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  render();
})();
