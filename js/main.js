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

// Celular do topo inclina levemente acompanhando o mouse.
function iniciarInclinacao() {
  const palco = document.getElementById('palco');
  if (!palco || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
  const cel = palco.querySelector('.celular-3d');
  window.addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    cel.style.setProperty('--ry', (-14 + x * 22).toFixed(1) + 'deg');
    cel.style.setProperty('--rx', (8 - y * 14).toFixed(1) + 'deg');
  }, { passive: true });
}

// Vídeo do celular girando (WebM transparente). Sem suporte, fica o celular em CSS.
// Quem pede menos movimento vê o giro mais lento, como na chuva.
function iniciarVideoCelular() {
  const palco = document.getElementById('palco');
  const video = palco && palco.querySelector('.celular-video');
  if (!video) return;
  const suave = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  palco.dataset.modo = suave ? 'suave' : 'normal';
  const safari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent); // Safari não mostra a transparência
  if (safari || !video.canPlayType('video/webm; codecs="vp9"')) return;
  video.addEventListener('playing', () => palco.classList.add('com-video'), { once: true });
  video.addEventListener('loadedmetadata', () => { if (suave) video.playbackRate = .5; });
  window.addEventListener('load', () => { video.src = video.dataset.src; video.play().catch(() => {}); });
  new IntersectionObserver(([e]) => { if (!video.src) return; e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }).observe(palco);
}

document.addEventListener('DOMContentLoaded', () => {
  iniciarRevelar();
  iniciarVideoCelular();
  iniciarInclinacao();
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
