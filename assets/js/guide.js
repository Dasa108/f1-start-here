/* The one place that defines the order of the guide.
   Every chapter/game page reads its label, "up next" slide and next/prev links from here,
   and the home page builds its route from it. Reorder or add entries here only. */
const GUIDE_PARTS = {
  1: { title: 'What am I watching?', intro: 'The sport, the people in it and the places it goes.' },
  2: { title: 'A race weekend', intro: 'From Friday practice to the chequered flag on Sunday.' },
  3: { title: 'Why things happen', intro: 'Tyres, pit stops, overtaking, and how to read what the TV shows you.' },
  4: { title: 'The people', intro: 'The drivers and the hundreds of people behind every car.' },
  5: { title: 'Once you know the game', intro: 'These make much more sense after the basics.' },
  6: { title: 'Deep dive', intro: 'For when you want to know how it all really works. Read these in any order.' },
};

// Cover art per part (Part 2 has none yet)
const PART_ART = { 1: 'part-1.webp', 3: 'part-3-medium.webp', 4: 'part-4.webp', 5: 'part-5.webp', 6: 'part-6.webp' };

const GUIDE = [
  { id: 'what-is-f1', part: 1, type: 'chapter', file: 'chapters/what-is-f1.html', title: 'What is F1?',
    blurb: 'The pinnacle of motorsport in a few minutes: the rules, the cars and the world tour.' },
  { id: 'teams', part: 1, type: 'chapter', file: 'chapters/teams-and-drivers.html', title: 'Teams & drivers',
    blurb: 'Eleven teams, twenty-two drivers, and why your biggest rival is your own teammate.' },
  { id: 'tracks', part: 1, type: 'chapter', file: 'chapters/tracks.html', title: 'The tracks',
    blurb: 'Street circuits, high-speed temples and the corners every fan knows by name.' },
  { id: 'game-tracks', part: 1, type: 'game', file: 'games/track-guess.html', title: 'Name that track',
    blurb: 'Every circuit has its own shape. How many can you recognise from the outline?' },
  { id: 'car', part: 1, type: 'chapter', file: 'chapters/the-car.html', title: 'What\'s an F1 car made of?',
    blurb: 'Tap your way around the car: carbon fibre, wings, the engine, the gearbox, the brakes and the steering wheel.' },

  { id: 'qualifying', part: 2, type: 'chapter', file: 'chapters/qualifying.html', title: 'Practice & qualifying',
    blurb: 'What teams do on Friday, and the Saturday knockout that decides the starting grid.' },
  { id: 'race', part: 2, type: 'chapter', file: 'chapters/the-race.html', title: 'The start & the race',
    blurb: 'Formation lap, five red lights, the chaos of lap one, and the chequered flag.' },
  { id: 'game-reaction', part: 2, type: 'game', file: 'games/reaction.html', title: 'Reaction start',
    blurb: 'Five red lights, then lights out. How do your reflexes compare with an F1 driver\'s?' },
  { id: 'flags', part: 2, type: 'chapter', file: 'chapters/flags.html', title: 'Flags & the safety car',
    blurb: 'Yellow, blue, red, chequered: what every flag means, and why the safety car comes out.' },
  { id: 'game-flags', part: 2, type: 'game', file: 'games/flags.html', title: 'Marshal post',
    blurb: 'Flags appear as you race past the marshals. React the right way, fast.' },
  { id: 'points', part: 2, type: 'chapter', file: 'chapters/points.html', title: 'Points & championships',
    blurb: 'How points are scored, the two world titles, and how a championship is decided.' },

  { id: 'tyres', part: 3, type: 'chapter', file: 'chapters/tyres-and-pit-stops.html', title: 'Tyres & pit stops',
    blurb: 'Why the fastest car doesn\'t always win: tyre types, two-second stops and strategy.' },
  { id: 'game-pit', part: 3, type: 'game', file: 'games/pit-stop.html', title: 'Pit stop challenge',
    blurb: 'You\'re the whole crew. Jack the car up, change four tyres and release it safely.' },
  { id: 'overtaking', part: 3, type: 'chapter', file: 'chapters/overtaking.html', title: 'Overtaking',
    blurb: 'Slipstreams, dirty air, and why passing a car at 300 km/h is so hard.' },
  { id: 'broadcast', part: 3, type: 'chapter', file: 'chapters/broadcast.html', title: 'Reading the TV broadcast',
    blurb: 'The timing tower, gaps, tyre icons, purple sectors and team radio, explained.' },

  { id: 'driver', part: 4, type: 'chapter', file: 'chapters/the-driver.html', title: 'The driver',
    blurb: 'Are F1 drivers really athletes? G-forces, heat, heart rate and safety.' },
  { id: 'game-g', part: 4, type: 'game', file: 'games/g-force.html', title: 'Survive the G-force',
    blurb: 'Feel what 5 G would do to you, then try to keep your head up for a whole lap.' },
  { id: 'team', part: 4, type: 'chapter', file: 'chapters/inside-a-team.html', title: 'Inside a team',
    blurb: 'Engineers, strategists, the pit wall and the factory: the people behind the car.' },
  { id: 'first-race', part: 4, type: 'chapter', file: 'chapters/first-race.html', title: 'Your first race',
    blurb: 'A simple watch-along plan for your first live Grand Prix.' },

  { id: 'history', part: 5, type: 'chapter', file: 'chapters/history.html', title: 'Legends & history',
    blurb: 'Seventy-five years of rivalries and turning points, from Fangio to the present day.' },
  { id: 'season', part: 5, type: 'chapter', file: 'chapters/this-season.html', title: 'This season',
    blurb: 'Standings, the latest result and the calendar, from a public F1 results database.' },

  { id: 'tyres-deep', part: 6, type: 'chapter', file: 'chapters/tyres-in-depth.html', title: 'Tyres in depth', art: 'tyres-macro-soft.webp',
    blurb: 'Compounds, the temperature window, degradation, graining, blistering, wet tyres and blankets.' },
  { id: 'tyre-trouble', part: 6, type: 'chapter', file: 'chapters/tyre-trouble.html', title: 'Tyre trouble', art: 'tyres-macro-soft.webp',
    blurb: 'Graining, blistering, flat spots and the cliff: what they look like, why they happen, and where.' },
  { id: 'rain', part: 6, type: 'chapter', file: 'chapters/rain.html', title: 'Rain, spray & aquaplaning', art: 'night-race.webp',
    blurb: 'How wet tyres pump water away, what aquaplaning is, and why spray stops more races than grip.' },
  { id: 'strategy', part: 6, type: 'chapter', file: 'chapters/strategy.html', title: 'Race strategy', art: 'part-3-medium.webp',
    blurb: 'One stop or two, undercuts in numbers, safety-car gambles, and a strategy simulator to try your own plan.' },
  { id: 'aero', part: 6, type: 'chapter', file: 'chapters/aerodynamics.html', title: 'Aerodynamics & downforce', art: 'part-1.webp',
    blurb: 'How air pins an F1 car to the track: wings, the floor, ground effect, drag and porpoising.' },
  { id: 'brakes', part: 6, type: 'chapter', file: 'chapters/brakes.html', title: 'Brakes', art: 'og-share.webp',
    blurb: 'Carbon discs at 1,000 °C, energy recovery under braking, lock-ups and brake balance.' },
  { id: 'engine-basics', part: 6, type: 'chapter', file: 'chapters/how-engines-work.html', title: 'How an engine works',
    blurb: 'From zero: pistons, the four-stroke cycle (animated), cylinders, revs and turbochargers.' },
  { id: 'power-unit', part: 6, type: 'chapter', file: 'chapters/power-unit.html', title: 'The F1 power unit',
    blurb: 'Why F1 calls it a power unit: the 2026 hybrid, energy recovery, sustainable fuel and engine limits.' },
];

// The deep dive (part 6) is its own track with its own hub page.
const DEEP_PART = 6;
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

  if (here) {
    const coverArt = here.art || PART_ART[here.part];   // a chapter can pick its own cover
    if (here.type === 'chapter' && coverArt) {
      const cover = document.querySelector('.slide');
      if (cover) {
        cover.classList.add('cover');
        // absolute URL: browsers disagree on what a relative url() inside a CSS variable is relative to
        cover.style.setProperty('--cover-image', `url("${new URL(root + 'assets/img/' + coverArt, location.href).href}")`);
      }
    }
    document.querySelectorAll('.ch-label').forEach(el => el.textContent =
      here.type === 'chapter' ? `${short(here)} · ${here.title}` : `Game · ${here.title}`);
    document.querySelectorAll('[data-guide-kicker]').forEach(el => el.textContent =
      here.deep ? `Deep dive ${here.num} · read in any order` : `Chapter ${here.num} · ${GUIDE_PARTS[here.part].title}`);
    // deep-dive pages: the header link goes back to the deep-dive hub
    if (here.deep) document.querySelectorAll('.ch-top .home').forEach(a => { a.href = url(DEEP_HUB); a.innerHTML = 'F<b>1</b> · Deep Dive'; });

    // Final "up next" slide of a chapter
    document.querySelectorAll('[data-upnext]').forEach(el => {
      const end = here.deep ? `End of deep dive ${here.num}` : `End of chapter ${here.num}`;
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
          <p class="kicker pop">${end}</p>
          <h2 class="pop" style="--i:1">Up next: <em>${esc(next.title)}</em></h2>
          <p class="pop" style="--i:2">${esc(next.blurb)}</p>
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

  // Route lists: the home page shows the basics, deep-dive.html shows the deep dive.
  const route = document.getElementById('route');
  if (route) {
    const deepPage = route.dataset.track === 'deep';
    const parts = Object.entries(GUIDE_PARTS).filter(([p]) => deepPage ? +p === DEEP_PART : +p !== DEEP_PART);
    let html = '';
    parts.forEach(([p, part]) => {
      const items = GUIDE.filter(e => e.part === +p);
      const big = +p === 5;
      html += `<section class="section part" id="part-${p}">
        ${!deepPage && PART_ART[p] ? `<img class="part-banner" src="${root}assets/img/${PART_ART[p]}" alt="" loading="lazy">` : ''}
        ${deepPage ? '' : `<div class="section-head"><p class="kicker">Part ${p}</p><h2>${esc(part.title)}</h2><p>${esc(part.intro)}</p></div>`}`;
      if (big) {
        html += '<div class="beyond-grid">' + items.map(e => `
          <a class="big-card" href="${url(e)}">
            <span class="bg-deco">${e.id === 'history' ? '1950' : String(e.num).padStart(2, '0')}</span>
            <span class="num-sm">${String(e.num).padStart(2, '0')}</span>
            <h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p><span class="meta">Open →</span>
          </a>`).join('') + '</div>';
      } else {
        html += '<ol class="route-list">' + items.map(e => `
          <li class="stop ${e.type === 'game' ? 'game' : ''}">
            <a href="${url(e)}">
              <span class="num">${e.type === 'game' ? '▶' : String(e.num).padStart(2, '0')}</span>
              <div>${e.type === 'game' ? '<span class="game-tag">Game</span>' : ''}<h3>${esc(e.title)}</h3><p>${esc(e.blurb)}</p></div>
              <span class="go">→</span>
            </a>
          </li>`).join('') + '</ol>';
      }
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

  return { here, next, prev, url };
})();
