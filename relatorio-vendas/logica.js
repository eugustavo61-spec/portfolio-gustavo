// Relatório semanal simulado do "Mercadinho Bom Preço" (negócio fictício).
// Gera vendas dos 7 dias até ontem (as datas acompanham o dia da visita).
function gerarVendas(hoje) {
  const produtos = [['Arroz 5kg', 27.9], ['Feijão 1kg', 8.5], ['Café 500g', 18.9], ['Óleo 900ml', 7.99], ['Leite 1L', 5.49], ['Açúcar 2kg', 9.9], ['Pão de forma', 8.99]];
  const p2 = n => String(n).padStart(2, '0');
  const dias = [];
  for (let i = 7; i >= 1; i--) {
    const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - i);
    dias.push(d);
  }
  let semente = 7;
  const aleat = n => (semente = (semente * 9301 + 49297) % 233280) % n; // determinístico
  const vendas = [];
  dias.forEach((d, i) => {
    const data = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    const linhas = 4 + (i % 3) + (d.getDay() === 6 ? 3 : 0); // sábado vende mais
    for (let k = 0; k < linhas; k++) {
      const [produto, preco] = produtos[k === 0 ? 0 : aleat(produtos.length)];
      const qtd = 1 + aleat(6);
      vendas.push({ data, produto, qtd, valor: Math.round(qtd * preco * 100) / 100 });
    }
  });
  return vendas;
}
const VENDAS_EXEMPLO = gerarVendas(new Date());

function resumir(vendas) {
  const total = vendas.reduce((s, v) => s + v.valor, 0);
  const pedidos = vendas.length;
  const porProduto = {};
  const dias = {};
  for (const v of vendas) {
    porProduto[v.produto] = (porProduto[v.produto] || 0) + v.qtd;
    dias[v.data] = (dias[v.data] || 0) + v.valor;
  }
  const top = Object.entries(porProduto).sort((a, b) => b[1] - a[1])[0];
  return {
    total: Math.round(total * 100) / 100,
    pedidos,
    ticketMedio: pedidos ? total / pedidos : 0,
    campeao: top ? { produto: top[0], qtd: top[1] } : null,
    porDia: Object.keys(dias).sort().map(data => ({ data, total: Math.round(dias[data] * 100) / 100 })),
  };
}

function formatarReal(n) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n).replace(/ /g, ' ');
}

function mensagemResumo(r) {
  const melhor = r.porDia.slice().sort((a, b) => b.total - a.total)[0];
  const [, m, d] = melhor ? melhor.data.split('-') : [];
  return `📊 Resumo da semana — Mercadinho Bom Preço\n\n💰 Faturamento: ${formatarReal(r.total)}\n🧾 Vendas: ${r.pedidos}\n🎯 Ticket médio: ${formatarReal(r.ticketMedio)}` +
    (r.campeao ? `\n🏆 Campeão: ${r.campeao.produto} (${r.campeao.qtd} un.)` : '') +
    (melhor ? `\n📅 Melhor dia: ${d}/${m} (${formatarReal(melhor.total)})` : '');
}

if (typeof module !== 'undefined') module.exports = { gerarVendas, resumir, formatarReal, mensagemResumo, VENDAS_EXEMPLO };
