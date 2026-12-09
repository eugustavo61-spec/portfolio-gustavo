// App de gestão de oficina (demo com dados fictícios). Datas no formato AAAA-MM-DD.
const diaUTC = iso => { const [a, m, d] = iso.split('-').map(Number); return Date.UTC(a, m - 1, d) / 864e5; };
const ddmm = iso => iso.slice(8, 10) + '/' + iso.slice(5, 7);

function statusPrazo(entrega, hoje) {
  const dif = diaUTC(entrega) - diaUTC(hoje);
  if (dif < 0) return { tipo: 'atrasado', texto: `ATRASADO ${-dif} dia${dif === -1 ? '' : 's'} (era ${ddmm(entrega)})` };
  if (dif === 0) return { tipo: 'hoje', texto: 'Entrega HOJE' };
  if (dif === 1) return { tipo: 'amanha', texto: `Entrega ${ddmm(entrega)} (amanhã)` };
  return { tipo: 'ok', texto: `Entrega ${ddmm(entrega)}` };
}

function concluirEtapa(carro) {
  return { ...carro, feitas: Math.min(carro.feitas + 1, carro.etapas.length) };
}

function progresso(carro) {
  return `${carro.feitas}/${carro.etapas.length} etapas`;
}

const pronto = c => c.feitas >= c.etapas.length;

function resumo(carros, hoje) {
  return {
    carros: carros.length,
    prontos: carros.filter(pronto).length,
    atrasados: carros.filter(c => !pronto(c) && statusPrazo(c.entrega, hoje).tipo === 'atrasado').length,
  };
}

if (typeof module !== 'undefined') module.exports = { statusPrazo, concluirEtapa, progresso, resumo };
