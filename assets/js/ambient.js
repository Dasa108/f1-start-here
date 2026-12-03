/* Living background: drifting colour clouds + floating tyres, nuts, screws, gears and flags.
   Each part of the site gets its own palette and mix of objects.
   Load after guide.js. intro.js switches between 'intro' and 'home' via Ambient.set(). */
const Ambient = (() => {
  const THEMES = {
    home:  { colors: ['#e10a2a', '#5b1aa8', '#ff8a00'], mix: { tyre: 5, nut: 3, screw: 3, washer: 2 }, count: 18, alpha: 0.17 },
    intro: { colors: ['#e10a2a', '#5b1aa8', '#3a0710'], mix: {}, count: 0, alpha: 0 },
    game:  { colors: ['#1fae4b', '#0f6d8a', '#e10a2a'], mix: { tyre: 4, chequer: 2, nut: 2 }, count: 12, alpha: 0.13 },
    0: { colors: ['#e10a2a', '#5b1aa8', '#ff7a36'], mix: { tyre: 4, chequer: 2, nut: 2 }, count: 11, alpha: 0.12 },   // Lights out
    1: { colors: ['#ff3b52', '#7a1030', '#ff7a36'], mix: { tyre: 4, nut: 3, screw: 3 }, count: 11, alpha: 0.12 },       // Meet the sport
    2: { colors: ['#ff9a1f', '#ffd21f', '#e10a2a'], mix: { tyre: 3, chequer: 3, nut: 2 }, count: 11, alpha: 0.12 },    // The weekend
    3: { colors: ['#2fd27a', '#ffd21f', '#0f8ab0'], mix: { tyre: 6, washer: 2 }, count: 11, alpha: 0.12 },             // The race
    4: { colors: ['#4d8dff', '#7a3cff', '#27f4d2'], mix: { screw: 3, nut: 3, washer: 2, gear: 2 }, count: 11, alpha: 0.12 }, // The machine
    5: { colors: ['#e0b43a', '#7a1030', '#5b1aa8'], mix: { tyre: 3, chequer: 3 }, count: 10, alpha: 0.12 },           // The human side
    6: { colors: ['#ff3b52', '#e0b43a', '#2fd27a'], mix: { chequer: 4, tyre: 3 }, count: 11, alpha: 0.12 },            // You're ready
    7: { colors: ['#27c2f4', '#1e6bff', '#a020f0'], mix: { gear: 4, nut: 3, screw: 3 }, count: 12, alpha: 0.13 },     // Deep dive
  };
  const TYRE_BANDS = ['#e10a2a', '#ffd21f', '#f0f0f0', '#2fb84a', '#1e7bff'];
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- layer ----
  const layer = document.createElement('div');
  layer.className = 'ambient';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = '<i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><canvas></canvas>';
  document.body.prepend(layer);
  const canvas = layer.querySelector('canvas'), ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1, items = [], theme = null, mouse = { x: -1e4, y: -1e4, px: 0, py: 0 }, last = performance.now(), running = false;

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduce) draw();
  }

  // ---- shapes (drawn centred at 0,0 with radius r) ----
  const METAL = '#a3a8b2', DARK = '#06060a';
  const SHAPES = {
    tyre(r, it) {
      ctx.fillStyle = '#121216'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
      ctx.fillStyle = '#1e1e24';
      for (let k = 0; k < 20; k++) { ctx.rotate(Math.PI / 10); ctx.fillRect(r * 0.9, -r * 0.05, r * 0.1, r * 0.1); }
      ctx.strokeStyle = it.band; ctx.lineWidth = r * 0.07;
      ctx.setLineDash([r * 0.9, r * 0.35]); ctx.beginPath(); ctx.arc(0, 0, r * 0.74, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#26262e'; ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, 7); ctx.fill();
      ctx.strokeStyle = '#4a4a56'; ctx.lineWidth = r * 0.08;
      for (let k = 0; k < 5; k++) { ctx.rotate(Math.PI * 2 / 5); ctx.beginPath(); ctx.moveTo(r * 0.15, 0); ctx.lineTo(r * 0.5, 0); ctx.stroke(); }
      ctx.fillStyle = '#c9c9cf'; ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, 7); ctx.fill();
    },
    nut(r) {
      ctx.fillStyle = METAL; ctx.beginPath();
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#7d828c'; ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, 7); ctx.stroke();
      ctx.fillStyle = DARK; ctx.beginPath(); ctx.arc(0, 0, r * 0.38, 0, 7); ctx.fill();
    },
    washer(r) {
      ctx.strokeStyle = METAL; ctx.lineWidth = r * 0.45; ctx.beginPath(); ctx.arc(0, 0, r * 0.75, 0, 7); ctx.stroke();
    },
    screw(r) {
      ctx.fillStyle = '#8d929c'; ctx.fillRect(-r * 0.16, 0, r * 0.32, r * 1.6);
      ctx.strokeStyle = '#5d626c'; ctx.lineWidth = r * 0.06;
      for (let y = r * 0.2; y < r * 1.55; y += r * 0.2) { ctx.beginPath(); ctx.moveTo(-r * 0.16, y); ctx.lineTo(r * 0.16, y + r * 0.1); ctx.stroke(); }
      ctx.fillStyle = METAL; ctx.beginPath(); ctx.arc(0, 0, r * 0.5, 0, 7); ctx.fill();
      ctx.strokeStyle = DARK; ctx.lineWidth = r * 0.12;
      ctx.beginPath(); ctx.moveTo(-r * 0.3, 0); ctx.lineTo(r * 0.3, 0); ctx.moveTo(0, -r * 0.3); ctx.lineTo(0, r * 0.3); ctx.stroke();
    },
    gear(r) {
      const n = 12; ctx.fillStyle = METAL; ctx.beginPath();
      for (let k = 0; k < n * 2; k++) {
        const a = k * Math.PI / n, rr = k % 2 ? r * 0.78 : r;
        ctx.lineTo(Math.cos(a - 0.08) * rr, Math.sin(a - 0.08) * rr); ctx.lineTo(Math.cos(a + 0.08) * rr, Math.sin(a + 0.08) * rr);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = DARK; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, 7); ctx.fill();
    },
    chequer(r) {
      const s = r * 0.5;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#f2f2f2' : '#1a1a1f';
        ctx.fillRect(-r + i * s, -r * 0.75 + j * s, s, s);
      }
    },
  };

  function pick(mix) {
    const entries = Object.entries(mix), total = entries.reduce((a, [, w]) => a + w, 0);
    let x = Math.random() * total;
    for (const [k, w] of entries) { if ((x -= w) < 0) return k; }
    return entries[0][0];
  }

  function spawn(t, anywhere = true) {
    const z = 0.4 + Math.random() * 0.6;
    const type = pick(t.mix);
    const base = type === 'tyre' ? 46 + Math.random() * 50 : type === 'chequer' ? 18 + Math.random() * 16 : 12 + Math.random() * 20;
    const r = base * z;
    const dir = Math.random() < 0.5 ? -1 : 1;
    const vx = dir * (8 + Math.random() * 18) * z, vy = (Math.random() - 0.5) * 10 * z;
    return {
      type, z, r, vx, vy, bvx: vx, bvy: vy,
      x: anywhere ? Math.random() * W : (dir > 0 ? -r * 2 : W + r * 2), y: Math.random() * H,
      a: Math.random() * 7,
      // tyres roll: spin follows horizontal speed; everything else tumbles slowly
      va: type === 'tyre' ? 0 : (Math.random() - 0.5) * 0.8,
      alpha: t.alpha * (0.45 + 0.55 * z),
      band: TYRE_BANDS[Math.floor(Math.random() * TYRE_BANDS.length)],
    };
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const sy = window.scrollY || 0, span = H + 240;
    for (const it of items) {
      let y = it.y + mouse.py * 14 * it.z - (sy * 0.08 * it.z) % span;
      if (y < -120) y += span;
      it.dx = it.x + mouse.px * 14 * it.z; it.dy = y;   // where it is actually drawn
      ctx.save();
      ctx.globalAlpha = it.alpha;
      ctx.translate(it.dx, it.dy);
      ctx.rotate(it.a);
      SHAPES[it.type](it.r, it);
      ctx.restore();
    }
  }

  function step(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    for (const it of items) {
      // gentle push away from the cursor, easing back to cruising speed
      const dx = (it.dx ?? it.x) - mouse.x, dy = (it.dy ?? it.y) - mouse.y, d2 = dx * dx + dy * dy, R = 140;
      if (d2 < R * R && d2 > 1) { const d = Math.sqrt(d2), f = (1 - d / R) * 260 * dt; it.vx += dx / d * f; it.vy += dy / d * f; }
      it.vx += (it.bvx - it.vx) * dt * 0.8; it.vy += (it.bvy - it.vy) * dt * 0.8;
      it.x += it.vx * dt; it.y += it.vy * dt;
      if (it.y < -120) it.y += H + 240; else if (it.y > H + 120) it.y -= H + 240;
      it.a += it.type === 'tyre' ? (it.vx / it.r) * dt : it.va * dt;
      if (it.x < -it.r * 3 || it.x > W + it.r * 3) Object.assign(it, spawn(theme, false));
    }
    draw();
    requestAnimationFrame(step);
  }

  function set(key) {
    const t = THEMES[key] || THEMES.home;
    theme = t;
    layer.dataset.theme = key;
    t.colors.forEach((c, i) => layer.style.setProperty(`--c${i + 1}`, c));
    document.body.style.setProperty('--accent', t.colors[0]);
    document.body.style.setProperty('--accent-2', t.colors[1]);
    // fewer objects on small screens
    const n = t.count ? Math.max(5, Math.round(t.count * Math.min(1, (innerWidth * innerHeight) / (1280 * 800)))) : 0;
    items = Array.from({ length: n }, () => spawn(t));
    if (!n) { running = false; ctx.clearRect(0, 0, W, H); return; }
    if (reduce) { draw(); return; }
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); }
  }

  addEventListener('resize', resize);
  addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.px = e.clientX / innerWidth - 0.5; mouse.py = e.clientY / innerHeight - 0.5;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) running = false;
    else if (!reduce && theme && theme.count) { running = true; last = performance.now(); requestAnimationFrame(step); }
  });
  resize();

  // pick a theme from the page
  const b = document.body;
  const initial = b.dataset.ambient
    || (b.classList.contains('game') ? 'game'
    : (typeof Guide !== 'undefined' && Guide.here) ? Guide.here.part
    : b.classList.contains('intro') ? 'intro' : 'home');
  set(initial);

  return { set };
})();
