// Chuva de código no fundo do hero + menu mobile.
function iniciarChuva(canvas) {
  // Quem pede menos movimento vê a chuva mais lenta e mais fraca (não pisca, fica só no fundo).
  const suave = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  canvas.dataset.modo = suave ? 'suave' : 'normal';
  const ctx = canvas.getContext('2d');
  const chars = '01アイウエオ<>{}$#';
  const T = 14;
  let gotas = [];

  function ajustar() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    gotas = Array.from({ length: Math.ceil(canvas.width / T) }, () => Math.random() * -50);
  }
  ajustar();
  window.addEventListener('resize', ajustar);

  setInterval(() => {
    ctx.fillStyle = 'rgba(10,14,10,.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#39ff6a';
    ctx.font = '12px monospace';
    gotas.forEach((y, i) => {
      ctx.fillText(chars[(Math.random() * chars.length) | 0], i * T, y * T);
      gotas[i] = y * T > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  }, suave ? 160 : 60);
}

document.addEventListener('DOMContentLoaded', () => {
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
