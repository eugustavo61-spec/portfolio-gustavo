// Converte linhas de uma "planilha" (campo/valor) no conteúdo do site.
function semAcento(s) {
  return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

const CAMPOS = { titulo: 'titulo', slogan: 'slogan', horario: 'horario', preco: 'preco', whatsapp: 'whatsapp' };

function linhasParaSite(linhas) {
  const site = { titulo: '', slogan: '', horario: '', preco: '', whatsapp: '' };
  for (const { campo, valor } of linhas) {
    const chave = CAMPOS[semAcento(campo)];
    if (chave) site[chave] = String(valor ?? '');
  }
  return site;
}

function escaparHTML(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

if (typeof module !== 'undefined') module.exports = { linhasParaSite, escaparHTML };
