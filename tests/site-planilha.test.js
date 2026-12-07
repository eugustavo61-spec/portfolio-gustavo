const { test } = require('node:test');
const assert = require('node:assert');
const { linhasParaSite, escaparHTML } = require('../site-planilha/logica.js');

test('mapeia campos da planilha para o site', () => {
  const s = linhasParaSite([{ campo: 'Título', valor: 'Doce Sabor' }, { campo: 'Preço', valor: 'R$ 12,00' }]);
  assert.strictEqual(s.titulo, 'Doce Sabor');
  assert.strictEqual(s.preco, 'R$ 12,00');
  assert.strictEqual(s.horario, '');
});

test('nome do campo ignora acento e maiúscula', () => {
  assert.strictEqual(linhasParaSite([{ campo: 'titulo', valor: 'A' }]).titulo, 'A');
  assert.strictEqual(linhasParaSite([{ campo: 'TÍTULO', valor: 'B' }]).titulo, 'B');
  assert.strictEqual(linhasParaSite([{ campo: ' Horário ', valor: '8h' }]).horario, '8h');
});

test('campos desconhecidos são ignorados', () => {
  const s = linhasParaSite([{ campo: 'Cor favorita', valor: 'azul' }]);
  assert.deepStrictEqual(s, { titulo: '', slogan: '', horario: '', preco: '', whatsapp: '' });
});

test('escaparHTML neutraliza tags', () => {
  assert.strictEqual(escaparHTML('<b>&"'), '&lt;b&gt;&amp;&quot;');
});
