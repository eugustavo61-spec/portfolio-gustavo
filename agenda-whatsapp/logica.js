// Agenda simulada da barbearia "Navalha de Ouro" (negócio fictício).
function paraMin(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function paraHora(min) {
  return String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0');
}

function gerarHorarios(inicio, fim, intervaloMin, ocupados) {
  const lista = [];
  for (let t = paraMin(inicio); t < paraMin(fim); t += intervaloMin) {
    const hora = paraHora(t);
    lista.push({ hora, livre: !ocupados.includes(hora) });
  }
  return lista;
}

function validarAgendamento({ nome, hora }) {
  if (!nome || !nome.trim()) return 'Informe seu nome.';
  if (!hora) return 'Escolha um horário.';
  return null;
}

function mensagemConfirmacao({ nome, servico, data, hora }) {
  return `✅ Olá, ${nome.trim()}! Seu horário está confirmado:\n✂️ ${servico}\n📅 ${data} às ${hora}\n📍 Navalha de Ouro\n\nPrecisa remarcar? É só responder esta mensagem.`;
}

function mensagemLembrete({ nome, servico, hora }) {
  return `⏰ Lembrete: ${nome.trim()}, amanhã às ${hora} tem ${servico} na Navalha de Ouro.\nResponda 1 para confirmar ou 2 para remarcar.`;
}

if (typeof module !== 'undefined') module.exports = { gerarHorarios, validarAgendamento, mensagemConfirmacao, mensagemLembrete };
