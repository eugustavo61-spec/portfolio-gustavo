// Leitor de notas fiscais simulado. Notas e CNPJs são fictícios.
const NOTAS_EXEMPLO = [
  { arquivo: 'nfe_distribuidora_norte.xml', fornecedor: 'Distribuidora Norte Ltda', cnpj: '12.345.678/0001-90', data: '02/12/2026', valor: 3480.75 },
  { arquivo: 'nota_embalagens_pi.pdf', fornecedor: 'Embalagens PI ME', cnpj: '23.456.789/0001-01', data: '03/12/2026', valor: 612.4 },
  { arquivo: 'nfe_atacado_central.xml', fornecedor: 'Atacado Central; Filial 2', cnpj: '34.567.890/0001-12', data: '05/12/2026', valor: 1950 },
];

function campoCSV(v) {
  const s = String(v);
  return /[;"\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function paraCSV(linhas) {
  const corpo = linhas.map(l =>
    [l.fornecedor, l.cnpj, l.data, Number(l.valor).toFixed(2).replace('.', ',')].map(campoCSV).join(';') + '\r\n').join('');
  return '﻿Fornecedor;CNPJ;Data;Valor\r\n' + corpo;
}

if (typeof module !== 'undefined') module.exports = { paraCSV, NOTAS_EXEMPLO };
