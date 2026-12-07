const { test } = require('node:test');
const assert = require('node:assert');
const { paraCSV, NOTAS_EXEMPLO } = require('../leitor-notas/logica.js');

const CAB = '﻿Fornecedor;CNPJ;Data;Valor\r\n';

test('CSV no padrão Excel BR com campo contendo ";"', () => {
  const csv = paraCSV([{ fornecedor: 'Atacadão; Filial 2', cnpj: '12.345.678/0001-90', data: '01/12/2026', valor: 1234.5 }]);
  assert.strictEqual(csv, CAB + '"Atacadão; Filial 2";12.345.678/0001-90;01/12/2026;1234,50\r\n');
});

test('aspas são duplicadas', () => {
  const csv = paraCSV([{ fornecedor: 'Casa "Boa"', cnpj: 'x', data: 'd', valor: 1 }]);
  assert.ok(csv.includes('"Casa ""Boa"""'));
  assert.ok(csv.includes(';1,00\r\n'));
});

test('lista vazia vira só cabeçalho', () => {
  assert.strictEqual(paraCSV([]), CAB);
});

test('existem 3 notas de exemplo com CNPJ formatado', () => {
  assert.strictEqual(NOTAS_EXEMPLO.length, 3);
  for (const n of NOTAS_EXEMPLO) assert.match(n.cnpj, /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/);
});

test('notas de exemplo têm datas dos últimos dias (inclusive virando o ano)', () => {
  const { gerarNotas } = require('../leitor-notas/logica.js');
  assert.deepStrictEqual(gerarNotas(new Date(2027, 0, 2)).map(n => n.data), ['28/12/2026', '29/12/2026', '31/12/2026']);
});
