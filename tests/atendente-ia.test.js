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

test('sem falsos positivos por prefixo', () => {
  for (const t of ['Quero fechar o pedido', 'Vocês contratam funcionário?', 'Quanto tempo demora?', 'oitenta reais dá?']) {
    assert.strictEqual(responder(t).humano, true, t);
  }
});

test('regra com mais palavras casadas vence', () => {
  assert.match(responder('Posso pagar no cartão na entrega?').texto, /Pix, cartão/);
  assert.match(responder('boa noite, que horas vocês abrem?').texto, /18h/);
});

test('"e aí" é saudação', () => {
  assert.match(responder('E aí!').texto, /Olá/);
});

test('texto vazio não responde', () => {
  assert.strictEqual(responder('   '), null);
  assert.strictEqual(responder(''), null);
});
