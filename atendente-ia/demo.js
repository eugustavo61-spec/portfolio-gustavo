(function () {
  const msgs = document.getElementById('msgs');
  const form = document.getElementById('form');
  const entrada = document.getElementById('entrada');
  const status = document.getElementById('status');
  let ocupado = false;

  function balao(texto, tipo) {
    const b = document.createElement('div');
    b.className = 'balao balao--' + tipo;
    b.textContent = texto;
    msgs.appendChild(b);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function enviar(texto) {
    const r = responder(texto);
    if (!r || ocupado) return false;
    ocupado = true;
    balao(texto.trim(), 'eu');
    status.textContent = 'digitando...';
    setTimeout(() => {
      balao(r.texto, 'eles');
      if (r.humano) balao('Conversa transferida para um atendente', 'sistema');
      status.textContent = 'online';
      ocupado = false;
    }, 700);
    return true;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (enviar(entrada.value)) entrada.value = '';
  });
  document.getElementById('sugestoes').addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON') enviar(e.target.textContent);
  });

  balao('Hoje', 'sistema');
  balao('Olá! 👋 Sou o atendente virtual da Brasa Burger. Pergunte sobre horário, cardápio, entrega, pagamento ou endereço.', 'eles');
})();
