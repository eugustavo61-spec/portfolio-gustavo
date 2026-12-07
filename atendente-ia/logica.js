// Atendente simulado da "Brasa Burger" (negócio fictício).
// Chave de uma palavra casa com o início de qualquer palavra da mensagem ("hora" → "horas", "horario").
// Chave com espaço casa como trecho ("onde fica").
const REGRAS = [
  { chaves: ['hora', 'abre', 'abrem', 'fecha', 'funciona', 'aberto'],
    resposta: 'Funcionamos de terça a domingo, das 18h às 23h30. 🍔' },
  { chaves: ['entreg', 'delivery', 'taxa', 'frete', 'motoboy'],
    resposta: 'Fazemos entrega em toda Teresina! Taxa de R$ 5 até 5 km e R$ 8 acima disso. Tempo médio: 40 min.' },
  { chaves: ['pix', 'cartao', 'credito', 'debito', 'pagamento', 'pagar', 'dinheiro'],
    resposta: 'Aceitamos Pix, cartão de crédito/débito e dinheiro. No Pix a chave é o nosso CNPJ.' },
  { chaves: ['cardapio', 'menu', 'preco', 'quanto', 'valor', 'lanche', 'hamburguer', 'burger', 'combo'],
    resposta: 'Nosso cardápio:\n• Brasa Clássico — R$ 24\n• Brasa Bacon — R$ 29\n• Combo + fritas + refri — R$ 36\nQuer que eu anote seu pedido?' },
  { chaves: ['endereco', 'onde fica', 'localizacao', 'local', 'chegar'],
    resposta: 'Ficamos na Av. Exemplo, 1000 — Centro, Teresina-PI. Tem estacionamento na frente!' },
  { chaves: ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'eai'],
    resposta: 'Olá! 👋 Sou o atendente virtual da Brasa Burger. Posso te ajudar com horário, cardápio, entrega, pagamento ou endereço.' },
];

const HUMANO = 'Não tenho essa informação, vou chamar um atendente humano 👤';

function normalizar(s) {
  return String(s)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function casa(texto, palavras, chave) {
  return chave.includes(' ') ? (' ' + texto + ' ').includes(' ' + chave + ' ') : palavras.some(p => p.startsWith(chave));
}

function responder(texto) {
  const t = normalizar(texto);
  if (!t) return null;
  const palavras = t.split(' ');
  const regra = REGRAS.find(r => r.chaves.some(c => casa(t, palavras, c)));
  return regra ? { texto: regra.resposta, humano: false } : { texto: HUMANO, humano: true };
}

if (typeof module !== 'undefined') module.exports = { responder, normalizar, REGRAS };
