const { test } = require('node:test');
const assert = require('node:assert');
const { responder, normalizar } = require('../atendente-ia/logica.js');

test('normalizar tira acento, caixa e pontuação', () => {
  assert.strictEqual(normalizar('Olá, Tudo BEM?'), 'ola tudo bem');
});

test('horário com acento/maiúscula/frase livre', () => {
  for (const t of ['Que HORAS vocês abrem?', 'horario']) {
    const r = responder(t);
    assert.match(r.texto, /18h/, t);
    assert.strictEqual(r.humano, false);
  }
});

test('entrega', () => {
  assert.match(responder('Vocês entregam no Jockey?').texto, /entrega/i);
});

test('pagamento por pix', () => {
  assert.match(responder('aceita pix').texto, /pix/i);
});

test('assunto desconhecido chama humano', () => {
  const r = responder('quero falar de um processo trabalhista');
  assert.strictEqual(r.humano, true);
});

test('texto vazio não responde', () => {
  assert.strictEqual(responder('   '), null);
  assert.strictEqual(responder(''), null);
});
