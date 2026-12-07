const { test } = require('node:test');
const assert = require('node:assert');
const { gerarHorarios, validarAgendamento, mensagemConfirmacao, mensagemLembrete } = require('../agenda-whatsapp/logica.js');

test('gera horários com intervalo e marca ocupados', () => {
  const h = gerarHorarios('09:00', '11:00', 30, ['09:30']);
  assert.deepStrictEqual(h.map(x => x.hora), ['09:00', '09:30', '10:00', '10:30']);
  assert.deepStrictEqual(h.filter(x => !x.livre).map(x => x.hora), ['09:30']);
});

test('valida nome e horário', () => {
  const base = { nome: 'Ana', servico: 'Corte', data: '10/12', hora: '09:00' };
  assert.strictEqual(validarAgendamento({ ...base, nome: '' }), 'Informe seu nome.');
  assert.strictEqual(validarAgendamento({ ...base, nome: '   ' }), 'Informe seu nome.');
  assert.strictEqual(validarAgendamento({ ...base, hora: '' }), 'Escolha um horário.');
  assert.strictEqual(validarAgendamento(base), null);
});

test('mensagem de confirmação tem os dados', () => {
  const m = mensagemConfirmacao({ nome: 'Ana', servico: 'Corte', data: '10/12', hora: '14:00' });
  for (const s of ['Ana', 'Corte', '10/12', '14:00']) assert.ok(m.includes(s), s);
});

test('lembrete fala de amanhã e da hora', () => {
  const m = mensagemLembrete({ nome: 'Ana', servico: 'Corte', hora: '14:00' });
  assert.ok(m.includes('amanhã'));
  assert.ok(m.includes('14:00'));
});
