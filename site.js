'use strict';
// Свет фонаря на первом экране: идёт за мышкой или пальцем, а без них — висит над фонарём героя.
(function () {
  const hero = document.getElementById('hero'), dark = hero && hero.querySelector('.dark'), img = hero && hero.querySelector('.scene-img'), scene = hero && hero.querySelector('.scene');
  if (!hero || !dark || !img || !scene) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LANTERN = { x: 192, y: 127 }; // фонарь в руке героя на картинке 320×180
  let tx = 0, ty = 0, x = 0, y = 0, pointer = false, raf = 0, t = 0;

  // где фонарь на экране: картинка растянута по object-fit: cover со своим object-position
  function lanternPos() {
    const r = scene.getBoundingClientRect(), s = Math.max(r.width / 320, r.height / 180); // на телефоне сцена ниже экрана
    const pos = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    const ox = (r.width - 320 * s) * (isNaN(pos[0]) ? 0.5 : pos[0]), oy = (r.height - 180 * s) * (isNaN(pos[1]) ? 0.5 : pos[1]);
    return { x: ox + LANTERN.x * s, y: oy + LANTERN.y * s, s };
  }
  function home() { const p = lanternPos(); tx = p.x; ty = p.y; }
  function radius() { const r = scene.getBoundingClientRect(); return Math.max(150, Math.min(260, Math.min(r.width, r.height) * 0.32)); }

  function frame(now) {
    t = now / 1000;
    const k = still ? 1 : 0.14;
    x += (tx - x) * k; y += (ty - y) * k;
    const flicker = still ? 0 : Math.sin(t * 7.3) * 3 + Math.sin(t * 13.1) * 2; // пламя дышит
    dark.style.setProperty('--x', x.toFixed(1) + 'px');
    dark.style.setProperty('--y', y.toFixed(1) + 'px');
    dark.style.setProperty('--r', (radius() + flicker).toFixed(1) + 'px');
    if (still && Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5) { raf = 0; return; }
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }

  hero.addEventListener('pointermove', e => {
    const r = scene.getBoundingClientRect(); pointer = true;
    tx = e.clientX - r.left; ty = e.clientY - r.top; wake();
  });
  hero.addEventListener('pointerleave', () => { pointer = false; home(); wake(); });
  hero.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { pointer = false; setTimeout(() => { if (!pointer) { home(); wake(); } }, 1600); } });
  window.addEventListener('resize', () => { if (!pointer) home(); wake(); });

  home(); x = tx; y = ty; wake();
  // на телефоне подсказка про мышку не нужна
  if (window.matchMedia('(hover: none)').matches) { const h = hero.querySelector('.hint'); if (h) h.textContent = 'Коснись экрана — фонарь посветит'; }
})();

// Праздник: с 20 декабря по 14 января над сайтом висит гирлянда, как в игре
(function () {
  const d = new Date(), m = d.getMonth(), day = d.getDate();
  if ((m === 11 && day >= 20) || (m === 0 && day <= 14)) document.documentElement.classList.add('holiday');
})();
