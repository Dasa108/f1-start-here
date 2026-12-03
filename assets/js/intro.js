(() => {
  const $ = s => document.querySelector(s);
  const gate = $('#gate'), stage = $('#stage'), line = $('#line'), sports = $('#sports'),
        track = $('#track'), finale = $('#finale'), lights = $('#lights'), hud = $('#hud'),
        skipBtn = $('#skip'), muteBtn = $('#mute'), speedo = $('#speedo');

  const SKIP = Symbol('skip');
  let skipped = false, sound = false;
  const anims = new Set();

  // Every pause in the timeline goes through wait(): once "skip" is pressed it throws and the timeline stops.
  const wait = ms => new Promise((res, rej) => setTimeout(() => skipped ? rej(SKIP) : res(), ms));

  function play(el, frames, opts) {
    const a = el.animate(frames, { fill: 'forwards', ...opts });
    anims.add(a);
    return a.finished.then(() => anims.delete(a), () => anims.delete(a));
  }

  /* ---------- narration ---------- */
  // Words wrapped in *asterisks* are highlighted (can span several words).
  function say(text, cls = '') {
    line.className = 'line ' + cls;
    line.innerHTML = '';
    let inEm = false;
    text.split(' ').forEach((raw, k) => {
      let w = raw;
      if (w.startsWith('*')) { inEm = true; w = w.slice(1); }
      const ends = w.includes('*');
      w = w.replace('*', '');
      const s = document.createElement('span');
      s.className = 'w' + (inEm ? ' em' : '');
      s.style.animationDelay = k * 70 + 'ms';
      s.textContent = w;
      line.append(s);
      if (ends) inEm = false;
    });
  }
  async function out() { line.classList.add('out'); await wait(380); line.innerHTML = ''; }
  async function sayFor(text, ms, cls) { say(text, cls); await wait(ms); await out(); }

  /* ---------- cars ---------- */
  function makeCar(color, top) {
    const c = $('#car-tpl').content.firstElementChild.cloneNode(true);
    c.style.setProperty('--car', color);
    c.style.top = top;
    track.append(c);
    return c;
  }

  async function flyby(color, ms, top, dir = 1) {
    const c = makeCar(color, top);
    c.classList.add('fast');
    if (dir < 0) c.classList.add('flip');
    const w = c.getBoundingClientRect().width, W = innerWidth;
    Sound.pass({ dur: ms / 1000 * 1.15, pan0: -dir, pan1: dir });
    await play(c, [{ transform: `translateX(${dir > 0 ? -w : W}px)` },
                   { transform: `translateX(${dir > 0 ? W : -w}px)` }], { duration: ms, easing: 'linear' });
    c.remove();
  }

  function countTo(from, to, ms) {
    const b = speedo.querySelector('b'), t0 = performance.now();
    return new Promise(res => {
      (function frame(now) {
        const p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 2);
        b.textContent = Math.round(from + (to - from) * e);
        if (p < 1 && !skipped) requestAnimationFrame(frame); else res();
      })(t0);
    });
  }

  async function brakeScene() {
    const c = makeCar('#ff8000', '40%');
    c.classList.add('fast');
    const w = c.getBoundingClientRect().width, W = innerWidth, mid = W / 2 - w / 2;
    Sound.brake();
    speedo.classList.add('on');
    speedo.querySelector('b').textContent = '318';
    const done = play(c, [
      { transform: `translateX(${-w}px)`, offset: 0, easing: 'cubic-bezier(.1,.7,.3,1)' },
      { transform: `translateX(${mid}px)`, offset: .5, easing: 'cubic-bezier(.6,0,.9,.5)' },
      { transform: `translateX(${W}px)`, offset: 1 }], { duration: 3300 });
    await wait(420);
    c.classList.replace('fast', 'braking'); c.classList.add('slow'); speedo.classList.add('hot');
    countTo(318, 82, 1150);
    await wait(1200);
    c.classList.remove('braking'); speedo.classList.remove('hot');
    await wait(450);
    c.classList.replace('slow', 'fast');
    countTo(82, 265, 1200);
    await done;
    c.remove();
    speedo.classList.remove('on');
  }

  async function overtakeScene() {
    track.classList.add('moving');
    Sound.overtake();
    const blue = makeCar('#2a6bff', '26%'), red = makeCar('#e10a2a', '56%');
    const w = blue.getBoundingClientRect().width, W = innerWidth, x = f => `translateX(${f}px)`;
    // both cars arrive, camera tracking them
    await Promise.all([
      play(blue, [{ transform: x(-w) }, { transform: x(W * .5 - w / 2) }], { duration: 900, easing: 'ease-out' }),
      play(red, [{ transform: x(-w * 1.8) }, { transform: x(W * .12 - w / 2) }], { duration: 1100, easing: 'ease-out' }),
    ]);
    await wait(250);
    // the move: red dives down the inside
    await Promise.all([
      play(red, [{ transform: x(W * .12 - w / 2) }, { transform: x(W * .66 - w / 2) }], { duration: 1500, easing: 'ease-in-out' }),
      play(blue, [{ transform: x(W * .5 - w / 2) }, { transform: x(W * .3 - w / 2) }], { duration: 1500, easing: 'ease-in-out' }),
    ]);
    await wait(150);
    await Promise.all([
      play(red, [{ transform: x(W * .66 - w / 2) }, { transform: x(W + 20) }], { duration: 700, easing: 'ease-in' }),
      play(blue, [{ transform: x(W * .3 - w / 2) }, { transform: x(W + 20) }], { duration: 1000, easing: 'ease-in' }),
    ]);
    blue.remove(); red.remove();
    track.classList.remove('moving');
  }

  /* ---------- sports roll-call ---------- */
  const SPORTS = [['run', 'Running'], ['gym', 'The gym'], ['baseball', 'Baseball'], ['cricket', 'Cricket'], ['football', 'Football']];
  // Decode the small illustrations before their timed appearance in the intro.
  SPORTS.forEach(([id]) => { const image = new Image(); image.src = `assets/img/sports-${id}.webp`; });
  async function rollCall() {
    let prev = null;
    const gap = Math.min(innerWidth * .18, 190);
    for (let k = 0; k < SPORTS.length; k++) {
      if (prev) prev.classList.add('shelved');
      const el = document.createElement('div');
      el.className = 'sport';
      el.style.setProperty('--x', (k - 2) * gap + 'px');
      el.innerHTML = `<img class="ico" src="assets/img/sports-${SPORTS[k][0]}.webp" width="600" height="600" alt="">${SPORTS[k][1]}`;
      sports.append(el);
      void el.offsetWidth;          // force layout so the transition runs
      el.classList.add('in');
      prev = el;
      await wait(940);
    }
    prev.classList.add('shelved');
    await wait(700);
  }

  /* ---------- the show ---------- */
  function showFinale() {
    lights.classList.add('gone');
    line.innerHTML = '';
    track.classList.remove('on', 'moving');
    track.querySelectorAll('.car').forEach(c => c.remove());
    speedo.classList.remove('on');
    sports.innerHTML = '';
    finale.classList.add('on');
    skipBtn.hidden = true;
    document.title = 'Formula 1: Start Here';
    try { localStorage.setItem('f1-intro-seen', '1'); } catch (e) {}
  }

  async function run(withSound) {
    gate.hidden = true; stage.hidden = false; hud.hidden = false;
    sound = withSound && Sound.init();
    muteBtn.hidden = !sound;
    if (sound) { Sound.start(); Sound.setSection('pulse'); }

    try {
      await wait(700);
      // Five red lights… and lights out.
      for (const col of lights.children) { col.classList.add('on'); Sound.beep(); await wait(1000); }
      await wait(400 + Math.random() * 1400);
      [...lights.children].forEach(c => c.classList.remove('on'));
      Sound.setSection('drive', true);
      stage.classList.add('flash');
      await wait(450);
      lights.classList.add('gone');

      await sayFor('People are crazy about a lot of things.', 2300);
      say('Some live for…');
      await rollCall();
      await out();

      sports.classList.add('fade');
      track.classList.add('on');
      say('…and some live for *cars.*', 'huge');
      await wait(700);
      await flyby('#e10a2a', 800, '40%', 1);
      await wait(700);
      await out();

      Sound.setSection('break');
      track.classList.remove('on');
      await sayFor('“Cars?” you say. “What’s there to cars, other than driving?”', 3600, 'center');

      Sound.setSection('drive', true);
      await sayFor('*Everything.*', 1300, 'huge center');

      track.classList.add('on');
      say('The thrill of watching them *fly past* at 300 km/h.');
      await wait(500);
      await flyby('#2a6bff', 700, '28%', 1);
      await flyby('#00b39a', 600, '55%', -1);
      await wait(300);
      await out();

      say('*Braking* impossibly late into a corner…');
      await brakeScene();
      await out();

      say('…then *diving down the inside* to steal the place.');
      await overtakeScene();
      await out();

      Sound.setSection('build');
      track.classList.remove('on');
      await sayFor('22 drivers.', 900, 'huge center');
      await sayFor('11 teams.', 900, 'huge center');
      await sayFor('*One* champion.', 1300, 'huge center');

      Sound.setSection('finale', true);
      showFinale();
    } catch (e) {
      if (e !== SKIP) throw e;
    }
  }

  function skip() {
    if (skipped) return;
    skipped = true;
    anims.forEach(a => a.cancel());
    if (sound) Sound.setSection('finale', true);
    showFinale();
  }

  /* ---------- home page ---------- */
  const home = $('#home');
  function showHome(section) {
    if (sound) Sound.fadeOut();
    skipped = true;
    anims.forEach(a => a.cancel());
    gate.hidden = true; stage.hidden = true; hud.hidden = true;
    home.hidden = false;
    if (window.Ambient) Ambient.set('home');
    document.body.classList.remove('intro');
    document.title = 'Start Here: Formula 1 for Beginners';
    try { localStorage.setItem('f1-intro-seen', '1'); } catch (e) {}
    const target = section && document.getElementById(section);
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }

  // Hero car: wheels spin, telemetry flickers like an onboard readout
  const teleSpeed = $('#tele-speed'), teleGear = $('#tele-gear');
  setInterval(() => {
    if (home.hidden) return;
    const v = 296 + Math.round(Math.random() * 28);
    teleSpeed.textContent = v;
    teleGear.textContent = v > 305 ? 8 : 7;
  }, 700);

  /* ---------- wiring ---------- */
  $('#go').onclick = () => run(true);
  $('#go-silent').onclick = () => run(false);
  $('#go-skip').onclick = () => showHome();
  $('#to-home').onclick = () => showHome('journey');
  skipBtn.onclick = skip;
  muteBtn.onclick = () => { muteBtn.textContent = Sound.toggleMute() ? '🔇 Muted' : '🔊 Sound'; };
  document.querySelectorAll('.watch-intro').forEach(b => b.onclick = () => location.assign(location.pathname + '?intro'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !stage.hidden) skip(); });

  // First visit: the intro. Returning visitors (or links back from chapters): straight to the home page.
  let seen = false;
  try { seen = localStorage.getItem('f1-intro-seen') === '1'; } catch (e) {}
  const wantsIntro = new URLSearchParams(location.search).has('intro');
  if (location.hash === '#chapters') showHome('journey');
  else if (seen && !wantsIntro) showHome();
  else gate.hidden = false;
})();
