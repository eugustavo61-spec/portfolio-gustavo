const { test } = require('node:test');
const assert = require('node:assert');
const { resumir, formatarReal, mensagemResumo, VENDAS_EXEMPLO } = require('../relatorio-vendas/logica.js');

const V = [
  { data: '2026-12-01', produto: 'Arroz', qtd: 2, valor: 20 },
  { data: '2026-12-01', produto: 'Café', qtd: 1, valor: 15 },
  { data: '2026-12-02', produto: 'Arroz', qtd: 3, valor: 30 },
];

test('resume totais, campeão e vendas por dia', () => {
  const r = resumir(V);
  assert.strictEqual(r.total, 65);
  assert.strictEqual(r.pedidos, 3);
  assert.ok(Math.abs(r.ticketMedio - 21.67) < 0.01);
  assert.deepStrictEqual(r.campeao, { produto: 'Arroz', qtd: 5 });
  assert.deepStrictEqual(r.porDia, [{ data: '2026-12-01', total: 35 }, { data: '2026-12-02', total: 30 }]);
});

test('porDia sai ordenado mesmo com entrada fora de ordem', () => {
  assert.deepStrictEqual(resumir([V[2], V[0]]).porDia.map(d => d.data), ['2026-12-01', '2026-12-02']);
});

test('lista vazia não quebra', () => {
  assert.deepStrictEqual(resumir([]), { total: 0, pedidos: 0, ticketMedio: 0, campeao: null, porDia: [] });
});

test('formata em reais', () => {
  assert.strictEqual(formatarReal(1234.5), 'R$ 1.234,50');
});

test('mensagem de resumo cita total e campeão', () => {
  const m = mensagemResumo(resumir(V));
  assert.ok(m.includes('R$ 65,00'));
  assert.ok(m.includes('Arroz'));
});

test('dados de exemplo têm 7 dias', () => {
  assert.strictEqual(resumir(VENDAS_EXEMPLO).porDia.length, 7);
});
