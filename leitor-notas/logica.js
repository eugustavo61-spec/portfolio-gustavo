// Leitor de notas fiscais simulado. Notas e CNPJs são fictícios.
// Datas relativas ao dia da visita: 5, 4 e 2 dias atrás.
function gerarNotas(hoje) {
  const p2 = n => String(n).padStart(2, '0');
  const antes = n => {
    const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - n);
    return `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()}`;
  };
  return [
    { arquivo: 'nfe_distribuidora_norte.xml', fornecedor: 'Distribuidora Norte Ltda', cnpj: '12.345.678/0001-90', data: antes(5), valor: 3480.75 },
    { arquivo: 'nota_embalagens_pi.pdf', fornecedor: 'Embalagens PI ME', cnpj: '23.456.789/0001-01', data: antes(4), valor: 612.4 },
    { arquivo: 'nfe_atacado_central.xml', fornecedor: 'Atacado Central; Filial 2', cnpj: '34.567.890/0001-12', data: antes(2), valor: 1950 },
  ];
}
const NOTAS_EXEMPLO = gerarNotas(new Date());

function campoCSV(v) {
  const s = String(v);
  return /[;"\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function paraCSV(linhas) {
  const corpo = linhas.map(l =>
    [l.fornecedor, l.cnpj, l.data, Number(l.valor).toFixed(2).replace('.', ',')].map(campoCSV).join(';') + '\r\n').join('');
  return '﻿Fornecedor;CNPJ;Data;Valor\r\n' + corpo;
}

if (typeof module !== 'undefined') module.exports = { gerarNotas, paraCSV, NOTAS_EXEMPLO };
