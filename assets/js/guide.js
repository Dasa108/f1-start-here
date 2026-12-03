/* The one place that defines the order of the guide.
   Every chapter/game page reads its label, stage, "up next" slide and next/prev links from here,
   and the home page builds its route from it. Reorder or add entries here only.
   part = learning stage (0-6). Stage 7 is the optional deep dive, which has its own page.
   mins = rough time to read or play. learn = what the visitor will understand afterwards. */
const GUIDE_PARTS = {
  0: { title: 'Lights out!', short: 'Lights out', intro: 'Why people love it, and what Formula 1 actually is.' },
  1: { title: 'Meet the sport', short: 'The sport', intro: 'The teams, the drivers, the two championships and the tracks.' },
  2: { title: 'Understand the weekend', short: 'The weekend', intro: 'Practice, qualifying, sprints and the race: how a Grand Prix weekend unfolds.' },
  3: { title: 'Understand the race', short: 'The race', intro: 'Overtaking, tyres, pit stops, strategy and flags, with real racing situations.' },
  4: { title: 'Understand the machine', short: 'The machine', intro: 'What the car is made of, and why every part matters in a race.' },
  5: { title: 'The human side', short: 'The people', intro: 'Drivers, teams, rivalries and the legends that make people care.' },
  6: { title: 'You\'re ready!', short: 'Ready', intro: 'Drive a race yourself, check you\'re race-ready, and plan your first Grand Prix.' },
  7: { title: 'Deep dive', short: 'Deep dive', intro: 'For when you want to know how it all really works. Read these in any order.' },
};

// Cover art per stage (a chapter can override with `art`)
const PART_ART = { 0: 'part-1.webp', 1: 'part-4.webp', 2: 'og-share.webp', 3: 'part-3-medium.webp', 4: 'part-6.webp', 5: 'part-5.webp', 6: 'night-race.webp', 7: 'part-6.webp' };

const GUIDE = [
  // ---- Stage 0: Lights out! ----
  { id: 'what-is-f1', part: 0, type: 'chapter', file: 'chapters/what-is-f1.html', title: 'What is F1?', mins: 5,
    blurb: 'What Formula 1 is, what makes it different from other motorsport, and what everyone is fighting for.',
    learn: ['What makes F1 different from other motorsport', 'What drivers and teams are competing for', 'The car, the grid and the world tour at a glance'] },

  // ---- Stage 1: Meet the sport ----
  { id: 'teams', part: 1, type: 'chapter', file: 'chapters/teams-and-drivers.html', title: 'Teams & drivers', mins: 5,
    blurb: 'Eleven teams, twenty-two drivers, and why your biggest rival is your own teammate.',
    learn: ['The difference between a driver and a constructor', 'Who is on the current grid', 'How drivers make it to F1'] },
  { id: 'points', part: 1, type: 'chapter', file: 'chapters/points.html', title: 'Points & championships', mins: 4,
    blurb: 'How points are scored, the two world titles, and how a championship is decided.',
    learn: ['How race and sprint points work', 'The Drivers\' vs the Constructors\' Championship', 'When a title is mathematically decided'] },
  { id: 'tracks', part: 1, type: 'chapter', file: 'chapters/tracks.html', title: 'The tracks', mins: 4,
    blurb: 'Street circuits, high-speed temples and the corners every fan knows by name.',
    learn: ['Street circuits vs permanent tracks', 'Why each track suits different cars', 'Famous corners you will hear about'] },
  { id: 'game-tracks', part: 1, type: 'game', file: 'games/track-guess.html', title: 'Name that track', mins: 3,
    blurb: 'Every circuit has its own shape. How many can you recognise from the outline?' },

  // ---- Stage 2: Understand the weekend ----
  { id: 'qualifying', part: 2, type: 'chapter', file: 'chapters/qualifying.html', title: 'The race weekend', mins: 6,
    blurb: 'An interactive timeline of the weekend: practice, the Q1-Q2-Q3 knockout, sprints and the race.',
    learn: ['What happens on each day of a weekend', 'How the Q1, Q2 and Q3 knockout sets the grid', 'How sprint weekends are different'] },
  { id: 'race', part: 2, type: 'chapter', file: 'chapters/the-race.html', title: 'The start & the race', mins: 4,
    blurb: 'Formation lap, five red lights, the chaos of lap one, and the chequered flag.',
    learn: ['How the starting grid and race start work', 'Why lap one matters so much', 'How a race finishes'] },
  { id: 'game-reaction', part: 2, type: 'game', file: 'games/reaction.html', title: 'Reaction start', mins: 2,
    blurb: 'Five red lights, then lights out. How do your reflexes compare with an F1 driver\'s?' },

  // ---- Stage 3: Understand the race ----
  { id: 'overtaking', part: 3, type: 'chapter', file: 'chapters/overtaking.html', title: 'Overtaking & racing lines', mins: 6,
    blurb: 'Racing lines, braking zones, slipstreams, dirty air and the 2026 overtaking tools.',
    learn: ['What the racing line is and why drivers follow it', 'Where overtakes happen: braking zones', 'How 2026\'s Overtake Mode and active aero work'] },
  { id: 'tyres', part: 3, type: 'chapter', file: 'chapters/tyres-and-pit-stops.html', title: 'Tyres & pit stops', mins: 5,
    blurb: 'Why the fastest car doesn\'t always win: tyre types, degradation, two-second stops and strategy.',
    learn: ['The tyre types and the trade-off between them', 'What a pit stop costs', 'Undercuts, overcuts and safety-car stops'] },
  { id: 'game-pit', part: 3, type: 'game', file: 'games/pit-stop.html', title: 'Pit stop challenge', mins: 3,
    blurb: 'You\'re the whole crew. Jack the car up, change four tyres and release it safely.' },
  { id: 'game-pitwall', part: 3, type: 'game', file: 'games/pit-wall.html', title: 'Pit wall', mins: 5,
    blurb: 'You call the strategy in a 20-lap duel. When do you box, and on which tyres?' },
  { id: 'flags', part: 3, type: 'chapter', file: 'chapters/flags.html', title: 'Flags & race control', mins: 5,
    blurb: 'Every flag, what the driver must do, and how the safety car and virtual safety car work.',
    learn: ['What each flag means and what drivers must do', 'Safety car vs virtual safety car', 'How race control runs a race'] },
  { id: 'game-flags', part: 3, type: 'game', file: 'games/flags.html', title: 'Marshal post', mins: 3,
    blurb: 'Flags appear as you race past the marshals. React the right way, fast.' },
  { id: 'broadcast', part: 3, type: 'chapter', file: 'chapters/broadcast.html', title: 'Reading the TV broadcast', mins: 4,
    blurb: 'The timing tower, gaps, tyre icons, purple sectors and team radio, explained.',
    learn: ['How to read the timing tower', 'Gap vs interval, and sector colours', 'What team radio and race control messages mean'] },

  // ---- Stage 4: Understand the machine ----
  { id: 'car', part: 4, type: 'chapter', file: 'chapters/the-car.html', title: 'Inside the car', mins: 6, art: 'part-1.webp',
    blurb: 'Tap your way around an F1 car: wings, floor, diffuser, tyres, brakes, power unit and steering wheel.',
    learn: ['What each major part of the car is', 'What each part does', 'Why each part matters during a race'] },

  // ---- Stage 5: The human side ----
  { id: 'driver', part: 5, type: 'chapter', file: 'chapters/the-driver.html', title: 'The driver', mins: 4, art: 'part-4.webp',
    blurb: 'Are F1 drivers really athletes? G-forces, heat, heart rate and safety.',
    learn: ['What G-force does to the body', 'Why drivers train like athletes', 'How the car keeps them safe'] },
  { id: 'game-g', part: 5, type: 'game', file: 'games/g-force.html', title: 'Survive the G-force', mins: 3,
    blurb: 'Feel what 5 G would do to you, then try to keep your head up for a whole lap.' },
  { id: 'team', part: 5, type: 'chapter', file: 'chapters/inside-a-team.html', title: 'Inside a team', mins: 4,
    blurb: 'Engineers, strategists, the pit wall, the factory, and the driver-engineer partnership.',
    learn: ['Who does what in a team', 'How a driver and their race engineer work together', 'How cars are developed through a season'] },
  { id: 'rivals', part: 5, type: 'chapter', file: 'chapters/rivals.html', title: 'Teams & rivalries', mins: 5,
    blurb: 'Every team\'s story in a line, and why teammates become the fiercest rivals of all.',
    learn: ['What makes each team different', 'Why teammates become rivals', 'Famous teammate battles'] },
  { id: 'history', part: 5, type: 'chapter', file: 'chapters/history.html', title: 'Legends & history', mins: 7, art: 'part-5.webp',
    blurb: 'Seventy-five years of rivalries and championship battles, from Fangio to the present day.',
    learn: ['The legends every fan knows', 'The great rivalries and title fights', 'How safety transformed the sport'] },

  // ---- Stage 6: You're ready! ----
  { id: 'first-race', part: 6, type: 'chapter', file: 'chapters/first-race.html', title: 'Your first Grand Prix', mins: 5,
    blurb: 'The five things to watch during your first race, and a race-day checklist.',
    learn: ['The five things to watch in a Grand Prix', 'How to follow a race without getting lost', 'A checklist for race day'] },
  { id: 'game-scenario', part: 6, type: 'game', file: 'games/race-scenario.html', title: 'You\'re the driver', mins: 5,
    blurb: 'A race told through your decisions: attack, defend, save tyres or box. Every choice has a consequence.' },
  { id: 'glossary', part: 6, type: 'chapter', file: 'chapters/glossary.html', title: 'Beginner\'s glossary', mins: 3,
    blurb: 'Every F1 word you will hear on race day, explained in one line.',
    learn: ['The words commentators use most', 'Where each term is explained in more depth'] },
  { id: 'game-ready', part: 6, type: 'game', file: 'games/race-ready.html', title: 'Race-ready check', mins: 4,
    blurb: 'Ten real race-watching moments. Do you know what is going on? (No pressure.)' },
  { id: 'season', part: 6, type: 'chapter', file: 'chapters/this-season.html', title: 'This season & where to watch', mins: 4,
    blurb: 'Standings, the latest result and the calendar, from a public F1 results database, plus how to follow along.',
    learn: ['Who is leading this season', 'When and where the next race is', 'How to follow F1 as a new fan'] },

  // ---- Stage 7: the optional deep dive (its own page) ----
  { id: 'tyres-deep', part: 7, type: 'chapter', file: 'chapters/tyres-in-depth.html', title: 'Tyres in depth', art: 'tyres-macro-soft.webp', mins: 6,
    blurb: 'Compounds, the temperature window, degradation, graining, blistering, wet tyres and blankets.' },
  { id: 'tyre-trouble', part: 7, type: 'chapter', file: 'chapters/tyre-trouble.html', title: 'Tyre trouble', art: 'tyres-macro-soft.webp', mins: 6,
    blurb: 'Graining, blistering, flat spots and the cliff: what they look like, why they happen, and where.' },
  { id: 'rain', part: 7, type: 'chapter', file: 'chapters/rain.html', title: 'Rain, spray & aquaplaning', art: 'night-race.webp', mins: 5,
    blurb: 'How wet tyres pump water away, what aquaplaning is, and why spray stops more races than grip.' },
  { id: 'strategy', part: 7, type: 'chapter', file: 'chapters/strategy.html', title: 'Race strategy', art: 'part-3-medium.webp', mins: 7,
    blurb: 'One stop or two, undercuts in numbers, safety-car gambles, and a strategy simulator to try your own plan.' },
  { id: 'aero', part: 7, type: 'chapter', file: 'chapters/aerodynamics.html', title: 'Aerodynamics & downforce', art: 'part-1.webp', mins: 5,
    blurb: 'How air pins an F1 car to the track: wings, the floor, ground effect, drag and porpoising.' },
  { id: 'brakes', part: 7, type: 'chapter', file: 'chapters/brakes.html', title: 'Brakes', art: 'og-share.webp', mins: 4,
    blurb: 'Carbon discs at 1,000 °C, energy recovery under braking, lock-ups and brake balance.' },
  { id: 'engine-basics', part: 7, type: 'chapter', file: 'chapters/how-engines-work.html', title: 'How an engine works', mins: 6,
    blurb: 'From zero: pistons, the four-stroke cycle (animated), cylinders, revs and turbochargers.' },
  { id: 'power-unit', part: 7, type: 'chapter', file: 'chapters/power-unit.html', title: 'The F1 power unit', mins: 5,
    blurb: 'Why F1 calls it a power unit: the 2026 hybrid, energy recovery, sustainable fuel and engine limits.' },
];

// The deep dive (stage 7) is its own track with its own hub page.
const DEEP_PART = 7;
const DEEP_HUB = { id: 'deep-hub', type: 'hub', file: 'deep-dive.html', title: 'The deep dive',
  blurb: 'Hooked? The deep-dive chapters explain how it all really works: tyres, strategy, aerodynamics, brakes and engines.' };

(() => {
  let n = 0, d = 0;
  GUIDE.forEach(e => {
    if (e.type !== 'chapter') return;
    if (e.part === DEEP_PART) { e.deep = true; e.num = ++d; } else e.num = ++n;
  });
})();

const Guide = (() => {
  const root = document.body.dataset.root || '';
  const id = document.body.dataset.id;
  const idx = GUIDE.findIndex(e => e.id === id);
  const here = GUIDE[idx];
  let next = GUIDE[idx + 1], prev = GUIDE[idx - 1];
  // crossing between the basics and the deep dive always goes through the hub page
  if (here) {
    if (!here.deep && next && next.deep) next = DEEP_HUB;
    if (here.deep && (!prev || !prev.deep)) prev = DEEP_HUB;
    if (here.deep && !next) next = DEEP_HUB;
  }
  const url = e => root + e.file;
  const tag = e => e.type === 'hub' ? e.title : e.type === 'game' ? `Game: ${e.title}` : `${e.deep ? 'Deep dive' : 'Chapter'} ${e.num}: ${e.title}`;
  const short = e => e.type === 'hub' ? 'The deep dive' : e.type === 'game' ? e.title : `${e.deep ? 'Deep dive' : 'Chapter'} ${e.num}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const basicStages = Object.keys(GUIDE_PARTS).map(Number).filter(p => p !== DEEP_PART);

  // ---- progress, kept only in this visitor's browser ----
  const KEY = 'f1-done';
  const loadDone = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return new Set(); } };
  let done = loadDone();
  function markDone(key = id) {
    if (!key || done.has(key)) return;
    done.add(key);
    try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) {}
    document.querySelectorAll(`[data-done-id="${key}"]`).forEach(el => el.classList.add('done'));
    renderStagebar();
  }
  const stageDone = p => { const items = GUIDE.filter(e => e.part === p); return items.length && items.every(e => done.has(e.id)); };

  // ---- stage progress bar (basics only) ----
  let stagebar = null;
  function renderStagebar() {
    if (!stagebar) return;
    stagebar.innerHTML = basicStages.map(p => `<a href="${root}index.html#part-${p}" class="${p === here.part ? 'on' : ''} ${stageDone(p) ? 'complete' : ''}" title="Stage ${p}: ${esc(GUIDE_PARTS[p].title)}">
      <i>${stageDone(p) ? '✓' : p}</i><span>${esc(GUIDE_PARTS[p].short)}</span></a>`).join('');
  }

  // ---- chapter menu: jump to any chapter or game ----
  function buildMenu() {
    const top = document.querySelector('.ch-top'); if (!top) return;
    const btn = document.createElement('button');
    btn.className = 'menu-btn'; btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span aria-hidden="true">☰</span> Chapters';
    top.append(btn);
    const panel = document.createElement('div');
    panel.className = 'guide-menu'; panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'All chapters');
    const parts = here && here.deep ? [DEEP_PART] : basicStages;
    panel.innerHTML = `<div class="gm-inner">
        <div class="gm-head"><b>${here && here.deep ? 'The deep dive' : 'The guide'}</b><button type="button" class="gm-close" aria-label="Close">✕</button></div>
        ${parts.map(p => `<section><h4>${p === DEEP_PART ? '' : `Stage ${p} · `}${esc(GUIDE_PARTS[p].title)}</h4><ol>${GUIDE.filter(e => e.part === p).map(e => `
          <li data-done-id="${e.id}" class="${done.has(e.id) ? 'done' : ''} ${e.id === id ? 'here' : ''}"><a href="${url(e)}">
            <span class="gm-n">${e.type === 'game' ? '▶' : e.num}</span><span class="gm-t">${esc(e.title)}</span><span class="gm-m">${e.mins ? '~' + e.mins + ' min' : ''}</span></a></li>`).join('')}</ol></section>`).join('')}
        <div class="gm-foot"><a href="${root}index.html#chapters">${here && here.deep ? '← The basics' : 'Full guide'}</a><a href="${url(DEEP_HUB)}">${here && here.deep ? 'All deep-dive chapters' : 'The deep dive →'}</a></div>
      </div>`;
    document.body.append(panel);
    const close = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.onclick = () => { panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', String(!panel.hidden)); if (!panel.hidden) panel.querySelector('.here a, a')?.focus(); };
    panel.querySelector('.gm-close').onclick = close;
    panel.addEventListener('click', e => { if (e.target === panel) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
  }

  if (here) {
    const coverArt = here.art || PART_ART[here.part];   // a chapter can pick its own cover
    const cover = here.type === 'chapter' ? document.querySelector('.slide') : null;
    if (cover && coverArt) {
      cover.classList.add('cover');
      // absolute URL: browsers disagree on what a relative url() inside a CSS variable is relative to
      cover.style.setProperty('--cover-image', `url("${new URL(root + 'assets/img/' + coverArt, location.href).href}")`);
    }
    // learning objectives + time on the chapter cover
    if (cover && (here.learn || here.mins)) {
      const inner = cover.querySelector('.slide-inner'), btn = inner && inner.querySelector('[data-next]');
      if (inner) {
        const box = document.createElement('div');
        box.className = 'learn pop'; box.style.setProperty('--i', 3);
        box.innerHTML = `${here.mins ? `<span class="learn-time">~${here.mins} min</span>` : ''}${here.learn ? `<b>You'll learn</b><ul>${here.learn.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}`;
        inner.insertBefore(box, btn || null);
        if (btn) btn.style.setProperty('--i', 4);
      }
    }
    document.querySelectorAll('.ch-label').forEach(el => el.textContent =
      here.type === 'chapter' ? `${short(here)} · ${here.title}` : `Game · ${here.title}`);
    document.querySelectorAll('[data-guide-kicker]').forEach(el => el.textContent =
      here.deep ? `Deep dive ${here.num} · read in any order` : `Chapter ${here.num} · Stage ${here.part}: ${GUIDE_PARTS[here.part].title}`);
    // deep-dive pages: the header link goes back to the deep-dive hub
    if (here.deep) document.querySelectorAll('.ch-top .home').forEach(a => { a.href = url(DEEP_HUB); a.innerHTML = 'F<b>1</b> · Deep Dive'; });

    // stage progress bar under the header
    if (!here.deep) {
      stagebar = document.createElement('nav');
      stagebar.className = 'stagebar'; stagebar.setAttribute('aria-label', 'Learning stages');
      (document.querySelector('.ch-top') || document.body).after(stagebar);
      renderStagebar();
    }
    buildMenu();
    if (here.type === 'game') markDone();

    // Final "up next" slide of a chapter
    document.querySelectorAll('[data-upnext]').forEach(el => {
      const end = here.deep ? `End of deep dive ${here.num}` : `End of chapter ${here.num}`;
      const newStage = next && next.part !== undefined && next.part !== here.part && !next.deep;
      if (next && next.type === 'hub' && !here.deep) {
        el.innerHTML = `<div class="slide-inner">
          <p class="kicker pop">${end}</p>
          <h2 class="pop" style="--i:1">Want to go <em>deeper?</em></h2>
          <p class="pop" style="--i:2">${esc(DEEP_HUB.blurb)}</p>
          <div class="actions pop" style="--i:3;justify-content:flex-start">
            <button class="btn btn-primary" data-next>Explore the deep dive →</button>
            <a class="btn btn-ghost" href="${root}index.html#chapters">Back to the start</a>
          </div>
        </div>`;
      } else if (next && next.type === 'hub') {
        el.innerHTML = `<div class="slide-inner">
          <p class="kicker pop">${end}</p>
          <h2 class="pop" style="--i:1">That's the <em>deep dive.</em></h2>
          <p class="pop" style="--i:2">You've gone further than almost any new fan. Pick another topic, or head back to the start.</p>
          <div class="actions pop" style="--i:3;justify-content:flex-start">
            <button class="btn btn-primary" data-next>All deep-dive chapters →</button>
            <a class="btn btn-ghost" href="${root}index.html#chapters">Back to the start</a>
          </div>
        </div>`;
      } else if (next) {
        el.innerHTML = `<div class="slide-inner">
          <p class="kicker pop">${end}${newStage ? ` · Stage ${here.part} complete` : ''}</p>
          <h2 class="pop" style="--i:1">${newStage ? `Next stage: <em>${esc(GUIDE_PARTS[next.part].title)}</em>` : `Up next: <em>${esc(next.title)}</em>`}</h2>
          <p class="pop" style="--i:2">${newStage ? `First up: <strong>${esc(next.title)}</strong>. ${esc(next.blurb)}` : esc(next.blurb)}</p>
          <button class="btn btn-primary pop" style="--i:3" data-next>${next.type === 'game' ? 'Play' : 'Continue'} →</button>
        </div>`;
      }
    });

    const nextBtn = document.querySelector('#next[data-finish]');
    if (nextBtn) nextBtn.dataset.finish = next ? url(next) : root + 'index.html#chapters';

    document.querySelectorAll('[data-guide-next]').forEach(a => {
      if (next) { a.href = url(next); a.textContent = `Next: ${tag(next)} →`; }
      else { a.href = root + 'index.html#chapters'; a.textContent = 'Back to the start →'; }
    });
    document.querySelectorAll('[data-guide-prev]').forEach(a => {
      if (prev) { a.href = url(prev); a.textContent = `← ${short(prev)}`; }
      else a.remove();
    });
  }

  // Route lists: the home page shows the learning stages, deep-dive.html shows the deep dive.
  const route = document.getElementById('route');
  if (route) {
    const deepPage = route.dataset.track === 'deep';
    const parts = deepPage ? [DEEP_PART] : basicStages;
    let html = '';
    if (!deepPage) {
      const total = GUIDE.filter(e => e.part !== DEEP_PART).length, have = GUIDE.filter(e => e.part !== DEEP_PART && done.has(e.id)).length;
      html += `<section class="section journey-wrap" id="journey"><div class="section-head"><p class="kicker">Your journey</p>
          <h2>Seven stages to <span class="accent-red">race-ready</span></h2>
          <p>Go in order, or jump straight to whatever you're curious about. ${have ? `You've finished <strong>${have} of ${total}</strong> so far.` : 'Your progress is saved in this browser as you go.'}</p></div>
        <ol class="journey">${parts.map(p => {
          const items = GUIDE.filter(e => e.part === p), n = items.filter(e => done.has(e.id)).length;
          const mins = items.reduce((a, e) => a + (e.mins || 0), 0);
          return `<li class="${n === items.length ? 'complete' : n ? 'started' : ''}"><a href="#part-${p}"><span class="j-n">${n === items.length ? '✓' : p}</span>
            <b>${esc(GUIDE_PARTS[p].title)}</b><small>${items.length} item${items.length > 1 ? 's' : ''} · ~${mins} min</small>
            <i style="--w:${Math.round(n / items.length * 100)}%"></i></a></li>`;
        }).join('')}</ol></section>`;
    }
    parts.forEach(p => {
      const items = GUIDE.filter(e => e.part === p);
      html += `<section class="section part" id="part-${p}">
        ${!deepPage && PART_ART[p] ? `<img class="part-banner" src="${root}assets/img/${PART_ART[p]}" alt="" loading="lazy">` : ''}
        ${deepPage ? '' : `<div class="section-head"><p class="kicker">Stage ${p}</p><h2>${esc(GUIDE_PARTS[p].title)}</h2><p>${esc(GUIDE_PARTS[p].intro)}</p></div>`}`;
      html += '<ol class="route-list">' + items.map(e => `
          <li class="stop ${e.type === 'game' ? 'game' : ''} ${done.has(e.id) ? 'done' : ''}" data-done-id="${e.id}">
            <a href="${url(e)}">
              <span class="num">${e.type === 'game' ? '▶' : String(e.num).padStart(2, '0')}</span>
              <div>${e.type === 'game' ? '<span class="game-tag">Game</span>' : ''}<h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p>
                <span class="meta">${e.mins ? `~${e.mins} min` : ''}<span class="done-tag">✓ Done</span></span></div>
              <span class="go">→</span>
            </a>
          </li>`).join('') + '</ol>';
      if (+p === 4 && !deepPage) html += `<p class="stage-note">Want the engineering detail? The <a href="${url(DEEP_HUB)}">deep dive</a> covers aerodynamics, brakes and engines properly.</p>`;
      html += '</section>';
    });
    // the home page ends with a single, low-key invitation to the deep dive
    if (!deepPage) {
      const n = GUIDE.filter(e => e.deep).length;
      html += `<section class="section" id="deeper">
        <a class="deeper-card" href="${url(DEEP_HUB)}">
          <div><p class="kicker">When you're hooked</p><h2>Go <span>deeper</span></h2>
          <p>${n} optional chapters on how it all really works: tyres, strategy, aerodynamics, brakes and engines. Save them for after the basics.</p></div>
          <span class="btn btn-ghost">Open the deep dive →</span>
        </a>
      </section>`;
    }
    route.innerHTML = html;
    const shown = GUIDE.filter(e => deepPage ? e.part === DEEP_PART : e.part !== DEEP_PART);
    document.querySelectorAll('[data-count-chapters]').forEach(el => el.textContent = shown.filter(e => e.type === 'chapter').length);
    document.querySelectorAll('[data-count-games]').forEach(el => el.textContent = shown.filter(e => e.type === 'game').length);
  }

  return { here, next, prev, url, markDone };
})();
