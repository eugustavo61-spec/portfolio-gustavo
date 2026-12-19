const { test } = require('node:test');
const assert = require('node:assert');
const { gerarFila, validarPost, adaptarLegenda, proximoPost, publicar } = require('../posts-automaticos/logica.js');

const AGORA = new Date(2026, 11, 30, 15, 0);

test('fila de exemplo fica sempre no futuro, em ordem, inclusive na virada do ano', () => {
  const fila = gerarFila(AGORA);
  assert.strictEqual(fila.length, 3);
  assert.ok(fila.every(p => p.quando > AGORA && p.status === 'agendado'));
  assert.ok(fila[0].quando < fila[1].quando && fila[1].quando < fila[2].quando);
  assert.strictEqual(fila[2].quando.getFullYear(), 2027);
});

test('valida legenda, rede e horário', () => {
  const ok = { texto: 'Oi', redes: ['instagram'], quando: new Date(2026, 11, 31, 9, 0) };
  assert.strictEqual(validarPost(ok, AGORA), '');
  assert.match(validarPost({ ...ok, texto: '  ' }, AGORA), /legenda/);
  assert.match(validarPost({ ...ok, redes: [] }, AGORA), /rede/);
  assert.match(validarPost({ ...ok, quando: new Date(2026, 11, 30, 14, 0) }, AGORA), /futuro/);
  assert.match(validarPost({ ...ok, quando: new Date('') }, AGORA), /data/);
});

test('link vira "link na bio" no Instagram e continua clicável no Facebook', () => {
  const t = 'Encomende: https://docemel.com.br/pedido';
  assert.strictEqual(adaptarLegenda(t, 'instagram'), 'Encomende: link na bio');
  assert.strictEqual(adaptarLegenda(t, 'facebook'), t);
});

test('publica sempre o agendado mais próximo, sem alterar a fila original', () => {
  const fila = gerarFila(AGORA).reverse();
  const p = proximoPost(fila);
  assert.strictEqual(p.quando.getTime(), Math.min(...fila.map(x => x.quando.getTime())));
  const nova = publicar(fila, p.id);
  assert.strictEqual(nova.find(x => x.id === p.id).status, 'publicado');
  assert.strictEqual(p.status, 'agendado');
  assert.notStrictEqual(proximoPost(nova).id, p.id);
  assert.strictEqual(proximoPost([]), null);
});
