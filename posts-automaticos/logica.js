// Fila de posts simulada da "Doce Mel Confeitaria" (negócio fictício).
function gerarFila(hoje) {
  const em = (dias, hora) => new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias, hora, 0);
  const post = (id, arte, texto, redes, quando) => ({ id, arte, texto, redes, quando, status: 'agendado' });
  return [
    post(1, 'novidade', 'Chegou o bolo de pote de maracujá. Peça o seu: https://docemel.exemplo/pedido', ['instagram', 'facebook'], em(1, 11)),
    post(2, 'promo', 'Leve 3 brigadeiros e pague 2. Só até as 18h!', ['instagram', 'facebook'], em(2, 14)),
    post(3, 'aviso', 'Encomendas para o fim de semana abertas até quinta.', ['facebook'], em(4, 9)),
  ];
}

// Devolve a mensagem de erro, ou '' se o post pode ser agendado.
function validarPost({ texto, redes, quando }, agora) {
  if (!texto.trim()) return 'Escreva a legenda do post.';
  if (!redes.length) return 'Escolha pelo menos uma rede.';
  if (isNaN(quando)) return 'Escolha a data e a hora.';
  if (quando <= agora) return 'O horário precisa estar no futuro.';
  return '';
}

// Link em legenda não é clicável no Instagram; no Facebook é.
function adaptarLegenda(texto, rede) {
  return rede === 'instagram' ? texto.replace(/https?:\/\/\S+/g, 'link na bio') : texto;
}

function proximoPost(fila) {
  return fila.filter(p => p.status === 'agendado').sort((a, b) => a.quando - b.quando)[0] || null;
}

function publicar(fila, id) {
  return fila.map(p => (p.id === id ? { ...p, status: 'publicado' } : p));
}

if (typeof module !== 'undefined') module.exports = { gerarFila, validarPost, adaptarLegenda, proximoPost, publicar };
