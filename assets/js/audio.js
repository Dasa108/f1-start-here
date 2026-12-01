/* Original soundtrack + engine SFX, synthesised live with the Web Audio API.
   No audio files, no copyrighted music. */
const Sound = (() => {
  let ctx = null, master, music, musicLP, sfx, noise, timer = null;
  let step = 0, nextTime = 0, layers = {}, buildStart = 0, muted = false;

  const BPM = 128, S16 = 60 / BPM / 4;
  // A minor: Am – F – C – G   (first number = bass root, rest = chord)
  const PROG = [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]];
  const SECTIONS = {
    pulse:  { heart: true, pad: true, lp: 700 },
    drive:  { kick: true, bass: true, hat: true, arp: true, pad: true, lp: 16000 },
    break:  { pad: true, arpSoft: true, lp: 900 },
    build:  { kick: true, bass: true, roll: true, lp: 16000 },
    finale: { kick: true, bass: true, hat: true, arp: true, pad: true, clap: true, lp: 16000 },
    outro:  { pad: true, lp: 1200 },
  };
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    master = ctx.createGain(); master.gain.value = 0.9;
    master.connect(comp).connect(ctx.destination);
    musicLP = ctx.createBiquadFilter(); musicLP.type = 'lowpass'; musicLP.frequency.value = 16000;
    music = ctx.createGain(); music.gain.value = 0.55;
    musicLP.connect(music).connect(master);
    sfx = ctx.createGain(); sfx.gain.value = 0.9; sfx.connect(master);
    const len = ctx.sampleRate * 2;
    noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  /* ---------- building blocks ---------- */
  const gainTo = dest => { const g = ctx.createGain(); g.connect(dest); return g; };
  function filt(type, f, q, dest) {
    const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f;
    if (q) b.Q.value = q; b.connect(dest); return b;
  }
  function env(g, t, peak, a, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function osc(type, f, t, dur, dest) {
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t);
    o.connect(dest); o.start(t); o.stop(t + dur + 0.05); return o;
  }
  function noiseSrc(t, dur, dest) {
    const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true;
    s.connect(dest); s.start(t); s.stop(t + dur + 0.05); return s;
  }
  function applyPts(param, pts, t) {
    pts.forEach(([dt, v, mode], k) => {
      if (k === 0 || mode === 'set') param.setValueAtTime(v, t + dt);
      else param.linearRampToValueAtTime(v, t + dt);
    });
  }

  /* ---------- instruments ---------- */
  function kick(t, v = 1) {
    const g = gainTo(musicLP); env(g, t, v, 0.003, 0.32);
    const o = osc('sine', 150, t, 0.4, g); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  }
  function hat(t, v = 0.18) {
    const g = gainTo(musicLP); env(g, t, v, 0.002, 0.05);
    noiseSrc(t, 0.08, filt('highpass', 7000, 0, g));
  }
  function snare(t, v = 0.5) {
    const g = gainTo(musicLP); env(g, t, v, 0.002, 0.14);
    noiseSrc(t, 0.2, filt('bandpass', 1900, 0.8, g));
    const g2 = gainTo(musicLP); env(g2, t, v * 0.6, 0.002, 0.08);
    osc('triangle', 190, t, 0.12, g2);
  }
  function bass(f, t, len) {
    const g = gainTo(musicLP); env(g, t, 0.32, 0.005, len);
    const lp = filt('lowpass', 420, 7, g);
    lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(220, t + len);
    osc('sawtooth', f, t, len + 0.02, lp);
  }
  function arp(f, t, v = 0.07) {
    const g = gainTo(musicLP); env(g, t, v, 0.003, 0.14);
    osc('square', f, t, 0.18, filt('lowpass', 3200, 2, g));
  }
  function pad(notes, t, dur) {
    const g = gainTo(musicLP);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.045, t + 0.4);
    g.gain.setValueAtTime(0.045, t + dur - 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const lp = filt('lowpass', 1400, 0.5, g);
    notes.forEach(n => [-8, 8].forEach(det => { osc('sawtooth', mtof(n), t, dur, lp).detune.value = det; }));
  }
  function crash(t) {
    const g = gainTo(master); env(g, t, 0.35, 0.005, 1.8);
    noiseSrc(t, 2, filt('highpass', 3500, 0, g));
  }
  function riser(t, dur) {
    const g = gainTo(music);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + dur);
    const bp = filt('bandpass', 300, 2, g);
    bp.frequency.setValueAtTime(300, t); bp.frequency.exponentialRampToValueAtTime(7000, t + dur);
    noiseSrc(t, dur, bp);
  }

  /* ---------- sequencer ---------- */
  function playStep(s, t) {
    const i = s % 16, ch = PROG[Math.floor(s / 16) % 4], L = layers;
    if (L.heart && (i === 0 || i === 3 || i === 8 || i === 11)) kick(t, (i === 0 || i === 8) ? 0.9 : 0.55);
    if (L.kick && i % 4 === 0) kick(t);
    if (L.hat && i % 4 === 2) hat(t);
    if (L.hat && i % 2 === 1) hat(t, 0.06);
    if (L.clap && (i === 4 || i === 12)) snare(t, 0.45);
    if (L.bass && i % 4 !== 0) bass(mtof(ch[0] - 12 + (i % 8 === 6 ? 12 : 0)), t, S16 * 0.9);
    if (L.arp) arp(mtof(ch[1 + (i % 3)] + 12), t);
    if (L.arpSoft && i % 2 === 0) arp(mtof(ch[1 + ((i / 2) % 3)] + 12), t, 0.035);
    if (L.pad && i === 0) pad(ch.slice(1), t, S16 * 16);
    if (L.roll) {
      const b = Math.floor((s - buildStart) / 16);
      const rate = b < 1 ? 4 : b < 2 ? 2 : 1;
      if (i % rate === 0) snare(t, 0.15 + 0.1 * Math.min(b, 3));
    }
  }
  function tick() {
    while (nextTime < ctx.currentTime + 0.12) { playStep(step, nextTime); nextTime += S16; step++; }
  }

  /* ---------- engine sounds ---------- */
  function engine(freqPts, gainPts, panPts) {
    const t = ctx.currentTime + 0.02;
    let dest = sfx;
    if (ctx.createStereoPanner && panPts) {
      const p = ctx.createStereoPanner(); p.connect(sfx); applyPts(p.pan, panPts, t); dest = p;
    }
    const out = gainTo(dest); applyPts(out.gain, gainPts, t);
    const lp = filt('lowpass', 2400, 2, out);
    const end = t + gainPts[gainPts.length - 1][0];
    [['sawtooth', 1, -6], ['sawtooth', 1, 7], ['square', 0.5, 0]].forEach(([type, m, det]) => {
      const o = ctx.createOscillator(); o.type = type; o.detune.value = det;
      applyPts(o.frequency, freqPts.map(([dt, f, mode]) => [dt, f * m, mode]), t);
      o.connect(lp); o.start(t); o.stop(end + 0.05);
    });
    return { t, dest };
  }

  return {
    init,
    start() {
      if (!ctx || timer) return;
      ctx.resume();
      step = 0; nextTime = ctx.currentTime + 0.05;
      timer = setInterval(tick, 25);
    },
    setSection(name, reset = false) {
      if (!ctx) return;
      layers = SECTIONS[name] || {};
      const t = ctx.currentTime;
      musicLP.frequency.cancelScheduledValues(t);
      musicLP.frequency.setValueAtTime(musicLP.frequency.value, t);
      musicLP.frequency.exponentialRampToValueAtTime(layers.lp || 16000, t + 0.6);
      if (reset) { step = 0; nextTime = t + 0.03; }
      if (name === 'build') { buildStart = step; riser(t, 3.9); }
      if (name === 'finale') { crash(nextTime); kick(nextTime, 1.2); }
    },
    beep() {
      if (!ctx) return;
      const t = ctx.currentTime, g = gainTo(sfx); env(g, t, 0.18, 0.005, 0.18);
      osc('sine', 440, t, 0.2, g);
    },
    pass({ dur = 1, pan0 = -1, pan1 = 1 } = {}) {
      if (!ctx) return;
      const { t, dest } = engine(
        [[0, 190], [dur * 0.48, 310], [dur * 0.56, 170], [dur, 150]],
        [[0, 0], [dur * 0.5, 0.55], [dur, 0]],
        [[0, pan0], [dur, pan1]]);
      const wg = gainTo(dest); applyPts(wg.gain, [[0, 0], [dur * 0.5, 0.3], [dur, 0]], t);
      noiseSrc(t, dur, filt('bandpass', 1200, 0.7, wg));
    },
    brake() { // in hot, four downshifts, apex, then two upshifts out
      if (!ctx) return;
      engine(
        [[0, 320], [0.4, 340], [0.45, 300, 'set'], [0.62, 230], [0.66, 280, 'set'], [0.84, 210],
         [0.88, 250, 'set'], [1.06, 185], [1.1, 220, 'set'], [1.55, 150], [1.75, 150],
         [2.3, 300], [2.35, 220, 'set'], [2.8, 320], [2.85, 240, 'set'], [3.3, 330]],
        [[0, 0], [0.3, 0.4], [1.6, 0.45], [2.2, 0.5], [3.3, 0]],
        [[0, -0.8], [1.6, 0], [3.3, 0.8]]);
    },
    overtake() {
      if (!ctx) return;
      engine([[0, 280], [4, 300]], [[0, 0], [0.5, 0.25], [3.4, 0.25], [4, 0]], [[0, -0.2], [4, 0.3]]);
      engine([[0, 250], [1.2, 330], [1.25, 250, 'set'], [2.4, 340], [2.45, 260, 'set'], [3.4, 350], [4, 360]],
             [[0, 0], [0.5, 0.35], [3, 0.4], [4, 0]], [[0, -0.6], [4, 0.6]]);
    },
    gun() { // wheel-gun "brrrt"
      if (!ctx) return;
      const t = ctx.currentTime, g = gainTo(sfx);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.01);
      g.gain.setValueAtTime(0.5, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      const am = gainTo(g); am.gain.value = 0.5;
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.type = 'square'; lfo.frequency.value = 55; lg.gain.value = 0.5;
      lfo.connect(lg).connect(am.gain); lfo.start(t); lfo.stop(t + 0.3);
      noiseSrc(t, 0.25, filt('bandpass', 2200, 1.5, am));
      osc('sawtooth', 110, t, 0.22, filt('lowpass', 800, 0, am));
    },
    clunk(v = 0.6) {
      if (!ctx) return;
      const t = ctx.currentTime, g = gainTo(sfx); env(g, t, v, 0.003, 0.15);
      const o = osc('sine', 120, t, 0.2, g); o.frequency.exponentialRampToValueAtTime(50, t + 0.1);
      const g2 = gainTo(sfx); env(g2, t, v * 0.4, 0.002, 0.05);
      noiseSrc(t, 0.08, filt('lowpass', 1500, 0, g2));
    },
    arrive() {
      if (!ctx) return;
      engine([[0, 300], [0.25, 240, 'set'], [0.5, 190], [0.55, 210, 'set'], [1, 120]],
             [[0, 0], [0.15, 0.4], [0.8, 0.3], [1.1, 0]], [[0, -0.8], [1.1, 0]]);
    },
    leave() {
      if (!ctx) return;
      engine([[0, 160], [0.6, 320], [0.65, 240, 'set'], [1.2, 330]],
             [[0, 0], [0.1, 0.45], [1.2, 0]], [[0, 0], [1.2, 0.9]]);
    },
    fadeOut() {
      if (!ctx) return;
      music.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
      setTimeout(() => { clearInterval(timer); timer = null; }, 3000);
    },
    toggleMute() {
      if (!ctx) return muted;
      muted = !muted;
      master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.05);
      return muted;
    },
  };
})();
