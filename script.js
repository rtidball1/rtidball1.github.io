(() => {
  const site = {};
  const pg = document.getElementById('top'), bar = document.getElementById('bar'); if (!pg) return;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) pg.setAttribute('data-anim', '');
  const cv = pg.querySelector('.gold'), cx = cv.getContext('2d'), calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bits = Array.from({ length: 230 }, (_, i) => { const r = (k) => { const n = Math.sin((i + 1) * k) * 43758.5; return n - Math.floor(n); }; return { x: r(12.98), y: r(78.23), z: .35 + r(37.7) * r(9.1) * 1.9, s: r(51.3), c: ['#f7dfa6', '#d9ad62', '#fff3d2', '#a8763a'][i % 4] }; });
  const paint = (t) => {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    cx.clearRect(0, 0, w, h);
    bits.slice(0, w < 700 ? 80 : 190).forEach((b) => {
      const y = ((b.y + t * .000022 * (.6 + b.z)) % 1.1 - .05) * h, x = b.x * w + Math.sin(t * .0005 + b.s * 40) * 16 * b.z, turn = Math.cos(t * .0016 * (.5 + b.s) + b.s * 30);
      cx.save(); cx.translate(x, y); cx.rotate(b.s * 6.3 + t * .0003); cx.scale(1, .25 + .75 * Math.abs(turn));
      cx.globalAlpha = .35 + .6 * Math.abs(turn); cx.fillStyle = b.c; cx.fillRect(-3.2 * b.z, -2.2 * b.z, 6.4 * b.z, 4.4 * b.z); cx.restore();
    });
  };
  site.tick = (t) => { site.raf = 0; const r = cv.getBoundingClientRect(); if (calm.matches) { paint(9000); return; } if (r.bottom < 0 || r.top > window.innerHeight) return; paint(t); site.raf = requestAnimationFrame(site.tick); };
  site.wake = () => { if (!site.raf) site.raf = requestAnimationFrame(site.tick); };
  calm.addEventListener('change', site.wake); site.calm = calm; paint(9000);
  const bio = pg.querySelector('.bio'), root = document.documentElement;
  pg.querySelector('.rb').addEventListener('click', () => { bio.showModal(); bio.scrollTop = 0; root.style.overflow = 'hidden'; });
  pg.querySelector('.shut').addEventListener('click', () => bio.close());
  bio.addEventListener('click', (e) => { if (e.target === bio) bio.close(); });
  bio.addEventListener('close', () => { root.style.overflow = ''; });
  let was = 0;
  site.look = () => {
    site.wake();
    const y = -pg.getBoundingClientRect().top, vh = window.innerHeight;
    if (y < 40 || y < was - 4) bar.removeAttribute('data-hide'); else if (y > was + 4) bar.setAttribute('data-hide', '');
    was = y;
    pg.querySelectorAll('.rv:not([data-in])').forEach((e) => { if (e.getBoundingClientRect().top < vh * 0.88) e.setAttribute('data-in', ''); });
  };
  window.addEventListener('scroll', site.look, { passive: true, capture: true });
  window.addEventListener('resize', site.look);
  site.look();
})();
