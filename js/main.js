// Chuva de código no fundo do hero + menu mobile.
function iniciarChuva(canvas) {
  // Quem pede menos movimento vê a chuva mais lenta e mais fraca (não pisca, fica só no fundo).
  const suave = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  canvas.dataset.modo = suave ? 'suave' : 'normal';
  const ctx = canvas.getContext('2d');
  const chars = '01{}<>/;=';
  const T = 14;
  const cor = getComputedStyle(document.documentElement).getPropertyValue('--acento').trim() || '#cdf24a';
  let gotas = [];

  function ajustar() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    gotas = Array.from({ length: Math.ceil(canvas.width / T) }, () => Math.random() * -50);
  }
  ajustar();
  window.addEventListener('resize', ajustar);

  setInterval(() => {
    ctx.fillStyle = 'rgba(12,12,10,.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = cor;
    ctx.font = '12px monospace';
    gotas.forEach((y, i) => {
      ctx.fillText(chars[(Math.random() * chars.length) | 0], i * T, y * T);
      gotas[i] = y * T > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  }, suave ? 160 : 60);
}

// Blocos aparecem suavemente ao rolar. Sem JS ou com "reduzir movimento", tudo fica visível.
function iniciarRevelar() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const alvos = document.querySelectorAll('main h2, .rotulo, .card, .passos li, .demo, .beneficios, .sobre > div, .contato-grande, .print-app, .prints');
  const obs = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  alvos.forEach((el, i) => {
    el.classList.add('revelar');
    if (el.classList.contains('card')) el.style.transitionDelay = (i % 3) * 80 + 'ms';
    obs.observe(el);
  });
}

// Fluxo do topo: a cada ciclo da animação troca o cenário (agenda → relatório → notas → posts).
const CENARIOS = [
  { tagEntrada: 'WhatsApp · cliente', entrada: 'Oi! Tem horário sexta às 10h?', l1: '> lendo a mensagem', l2: '> checando a agenda', l3: '> reservando o horário', saida: '✓ Agendado: sex 10:00', extra: 'Lembrete automático 1 dia antes' },
  { tagEntrada: 'Planilha · segunda 08:00', entrada: 'vendas_semana.csv · 37 linhas', l1: '> somando as vendas', l2: '> achando o campeão', l3: '> montando o gráfico', saida: '✓ Relatório no WhatsApp', extra: 'Faturamento, ticket médio e campeão' },
  { tagEntrada: 'E-mail · fornecedor', entrada: '3 notas fiscais (PDF e XML)', l1: '> lendo CNPJ e valores', l2: '> organizando as colunas', l3: '> gerando a planilha', saida: '✓ notas.csv pronta', extra: 'Sem digitar uma linha' },
  { tagEntrada: 'Fila de posts · 18:00', entrada: 'Promoção de sexta: leve 3, pague 2', l1: '> abrindo a arte', l2: '> ajustando a legenda', l3: '> enviando para a API', saida: '✓ Post publicado', extra: 'Instagram e Facebook, na hora marcada' },
];
function iniciarFluxo() {
  const fluxo = document.getElementById('fluxo');
  if (!fluxo) return;
  const campos = fluxo.querySelectorAll('[data-k]');
  let i = 0;
  fluxo.querySelector('.no--entrada').addEventListener('animationiteration', () => {
    i = (i + 1) % CENARIOS.length;
    campos.forEach(el => { el.textContent = CENARIOS[i][el.dataset.k]; });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  iniciarFluxo();
  iniciarRevelar();
  const canvas = document.getElementById('chuva');
  if (canvas) iniciarChuva(canvas);

  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', () => {
      const aberto = nav.classList.toggle('aberto');
      toggle.setAttribute('aria-expanded', aberto);
    });
    nav.querySelectorAll('.nav__links a').forEach(a =>
      a.addEventListener('click', () => nav.classList.remove('aberto')));
  }
});
