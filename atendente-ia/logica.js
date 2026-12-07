// Atendente simulado da "Brasa Burger" (negócio fictício).
// Chave simples casa com a palavra inteira; "hora*" casa com palavras que começam com "hora".
// Chave com espaço casa como trecho ("onde fica"). Vence a regra com mais chaves casadas (empate: a primeira).
const REGRAS = [
  { chaves: ['hora*', 'horario*', 'abre', 'abrem', 'aberto', 'aberta', 'fecha', 'fecham', 'fechado', 'funcionam', 'funcionamento'],
    resposta: 'Funcionamos de terça a domingo, das 18h às 23h30. 🍔' },
  { chaves: ['entreg*', 'delivery', 'taxa', 'frete', 'motoboy'],
    resposta: 'Fazemos entrega em toda Teresina! Taxa de R$ 5 até 5 km e R$ 8 acima disso. Tempo médio: 40 min.' },
  { chaves: ['pix', 'cartao', 'credito', 'debito', 'pagamento', 'pagar', 'paga', 'dinheiro'],
    resposta: 'Aceitamos Pix, cartão de crédito/débito e dinheiro. No Pix a chave é o nosso CNPJ.' },
  { chaves: ['cardapio', 'menu', 'preco*', 'quanto custa', 'quanto e', 'quanto fica', 'valor', 'lanche*', 'hamburguer*', 'burger', 'combo*'],
    resposta: 'Nosso cardápio:\n• Brasa Clássico — R$ 24\n• Brasa Bacon — R$ 29\n• Combo + fritas + refri — R$ 36\nQuer que eu anote seu pedido?' },
  { chaves: ['endereco', 'onde fica', 'onde voces ficam', 'localizacao', 'chegar'],
    resposta: 'Ficamos na Av. Exemplo, 1000 — Centro, Teresina-PI. Tem estacionamento na frente!' },
  { chaves: ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'eai', 'e ai'],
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
  if (chave.includes(' ')) return (' ' + texto + ' ').includes(' ' + chave + ' ');
  if (chave.endsWith('*')) return palavras.some(p => p.startsWith(chave.slice(0, -1)));
  return palavras.includes(chave);
}

function responder(texto) {
  const t = normalizar(texto);
  if (!t) return null;
  const palavras = t.split(' ');
  let regra = null, melhor = 0;
  for (const r of REGRAS) {
    const n = r.chaves.filter(c => casa(t, palavras, c)).length;
    if (n > melhor) { melhor = n; regra = r; }
  }
  return regra ? { texto: regra.resposta, humano: false } : { texto: HUMANO, humano: true };
}

if (typeof module !== 'undefined') module.exports = { responder, normalizar, REGRAS };
