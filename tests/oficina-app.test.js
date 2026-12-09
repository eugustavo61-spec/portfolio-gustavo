const { test } = require('node:test');
const assert = require('node:assert');
const { statusPrazo, concluirEtapa, progresso, resumo } = require('../oficina-app/logica.js');

test('prazo: atrasado, hoje, amanhã e futuro (inclusive virando o mês)', () => {
  assert.deepStrictEqual(statusPrazo('2026-12-08', '2026-12-09'), { tipo: 'atrasado', texto: 'ATRASADO 1 dia (era 08/12)' });
  assert.deepStrictEqual(statusPrazo('2026-12-06', '2026-12-09'), { tipo: 'atrasado', texto: 'ATRASADO 3 dias (era 06/12)' });
  assert.deepStrictEqual(statusPrazo('2026-12-09', '2026-12-09'), { tipo: 'hoje', texto: 'Entrega HOJE' });
  assert.deepStrictEqual(statusPrazo('2027-01-01', '2026-12-31'), { tipo: 'amanha', texto: 'Entrega 01/01 (amanhã)' });
  assert.deepStrictEqual(statusPrazo('2026-12-14', '2026-12-09'), { tipo: 'ok', texto: 'Entrega 14/12' });
});

test('concluir etapa avança uma por vez, não passa do fim e não altera o original', () => {
  const c = { nome: 'Argo', etapas: ['Funilaria', 'Pintura'], feitas: 0 };
  const c1 = concluirEtapa(c);
  assert.strictEqual(c.feitas, 0);
  assert.strictEqual(c1.feitas, 1);
  assert.strictEqual(concluirEtapa(concluirEtapa(c1)).feitas, 2);
  assert.strictEqual(progresso(c1), '1/2 etapas');
});

test('resumo conta carros, prontos e atrasados (pronto não conta como atrasado)', () => {
  const carros = [
    { etapas: ['A'], feitas: 0, entrega: '2026-12-08' },
    { etapas: ['A'], feitas: 1, entrega: '2026-12-07' },
    { etapas: ['A', 'B'], feitas: 1, entrega: '2026-12-12' },
  ];
  assert.deepStrictEqual(resumo(carros, '2026-12-09'), { carros: 3, prontos: 1, atrasados: 1 });
});
