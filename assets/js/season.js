/* Live season data from the free Jolpica F1 API (successor to Ergast).
   If the API can't be reached, falls back to the snapshot saved in /data. */
(async () => {
  const API = 'https://api.jolpi.ca/ergast/f1/current';
  const LOCAL = '../data/';
  const SOURCES = {
    schedule:     ['.json', 'schedule.json'],
    drivers:      ['/driverStandings.json', 'drivers.json'],
    constructors: ['/constructorStandings.json', 'constructors.json'],
    last:         ['/last/results.json', 'last.json'],
    winners:      ['/results/1.json?limit=100', 'winners.json'],
  };
  const TEAM = {
    mercedes: '#27f4d2', ferrari: '#e8002d', red_bull: '#3671c6', mclaren: '#ff8000',
    aston_martin: '#229971', alpine: '#ff87bc', williams: '#64c4ff', rb: '#6692ff',
    haas: '#b6babd', audi: '#bb0a30', cadillac: '#e6e6e6',
  };
  const color = id => TEAM[id] || '#888';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let usedFallback = false;

  async function get(key) {
    const [path, file] = SOURCES[key];
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
      const r = await fetch(API + path, { signal: ctl.signal });
      clearTimeout(t);
      if (!r.ok) throw new Error(r.status);
      return (await r.json()).MRData;
    } catch (e) {
      usedFallback = true;
      return (await (await fetch(LOCAL + file)).json()).MRData;
    }
  }

  let data;
  try {
    const keys = Object.keys(SOURCES);
    const vals = await Promise.all(keys.map(get));
    data = Object.fromEntries(keys.map((k, i) => [k, vals[i]]));
  } catch (e) {
    document.querySelectorAll('.loading').forEach(el => el.textContent = "Couldn't load season data right now. Please try again later.");
    $('src').textContent = 'Season data is unavailable at the moment.';
    return;
  }

  const races = data.schedule.RaceTable.Races;
  const season = data.schedule.RaceTable.season;
  const when = (d, t) => new Date(`${d}T${t || '12:00:00Z'}`);
  const fmt = (date, opts) => date.toLocaleString(undefined, opts);
  const winners = Object.fromEntries((data.winners.RaceTable.Races || []).map(r => [r.round, r.Results[0]]));
  const now = Date.now();

  document.querySelectorAll('[data-season]').forEach(el => el.textContent = season);
  const sl = data.drivers.StandingsTable.StandingsLists[0];
  const asOf = sl ? `standings after round ${sl.round} of ${races.length}` : 'no races run yet';
  const lr = data.last.RaceTable.Races[0];
  $('src').textContent = usedFallback
    ? `Couldn't reach the database, so this is a saved copy (${asOf}${lr ? `, ${lr.raceName}` : ''}). It may be out of date.`
    : `Data from Jolpica F1 · ${season} season · ${asOf}${lr ? ` (latest: ${lr.raceName})` : ''}`;

  /* ----- next race + countdown ----- */
  const next = races.find(r => when(r.date, r.time).getTime() > now - 2 * 3600e3);
  if (next) {
    const start = when(next.date, next.time);
    const quali = next.Qualifying ? when(next.Qualifying.date, next.Qualifying.time) : null;
    const L = next.Circuit.Location;
    $('next-race').innerHTML = `
      <h3 style="font-size:clamp(1.4rem,4vw,2rem);font-weight:900">${esc(next.raceName)} ${next.Sprint ? '<span class="tag">SPRINT</span>' : ''}</h3>
      <p>${esc(next.Circuit.circuitName)} · ${esc(L.locality)}, ${esc(L.country)} · Round ${esc(next.round)} of ${races.length}</p>
      <div class="countdown" id="cd"></div>
      <p><strong>Race:</strong> ${esc(fmt(start, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }))}<br>
      ${quali ? `<strong>Qualifying:</strong> ${esc(fmt(quali, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }))}` : ''}</p>
      ${+next.round === races.length ? '<p class="note">🏁 This is the <strong>final race</strong> of the season.</p>' : ''}`;
    const cd = $('cd');
    const tick = () => {
      let s = Math.max(0, Math.floor((start - Date.now()) / 1000));
      if (s === 0) { cd.innerHTML = '<div><b>🔴</b><span>Racing now</span></div>'; return; }
      const parts = [[Math.floor(s / 86400), 'days'], [Math.floor(s % 86400 / 3600), 'hours'], [Math.floor(s % 3600 / 60), 'min'], [s % 60, 'sec']];
      cd.innerHTML = parts.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('');
    };
    tick(); setInterval(tick, 1000);
  } else {
    $('next-race').innerHTML = `<p>The <strong>${esc(season)} season is over!</strong> The cars are being rebuilt for next year. Pre-season testing usually starts in February, and the first race is normally in March. Next season's calendar will show up here once it has been added to the database.</p>`;
  }

  /* ----- last race podium ----- */
  const lastRace = data.last.RaceTable.Races[0];
  if (lastRace) {
    $('last-title').innerHTML = `${esc(lastRace.raceName.replace(' Grand Prix', ''))} <em>Grand Prix</em>`;
    const p = lastRace.Results.slice(0, 3);
    const step = (r, cls) => r ? `<div class="${cls}"><b>${esc(r.Driver.givenName)} ${esc(r.Driver.familyName)}</b><small>${esc(r.Constructor.name)}</small>
      <div class="step" style="--c:${color(r.Constructor.constructorId)}">${esc(r.position)}</div></div>` : '<div></div>';
    $('last-race').innerHTML = `
      <p>Round ${esc(lastRace.round)} · ${esc(fmt(when(lastRace.date, lastRace.time), { day: 'numeric', month: 'long', year: 'numeric' }))}</p>
      <div class="podium">${step(p[1], 'p2')}${step(p[0], 'p1')}${step(p[2], 'p3')}</div>
      <p class="note">The top three stand on the podium after every race. The winner's national anthem is played, and the champagne comes out.</p>`;
  } else {
    $('last-race').innerHTML = '<p>No races have been run yet this season. Check back after round 1!</p>';
  }

  /* ----- standings ----- */
  function rows(list, el, nameOf, subOf, teamOf) {
    if (!list.length) { el.innerHTML = '<p>No points scored yet this season.</p>'; return; }
    const max = +list[0].points || 1;
    el.innerHTML = list.map((s, k) => `
      <div class="st-row ${k >= 10 ? 'extra' : ''}" style="--c:${color(teamOf(s))}">
        <span class="pos">${esc(s.positionText || s.position)}</span>
        <span class="who"><b>${esc(nameOf(s))}</b><small>${esc(subOf(s))}</small></span>
        <span class="barw"><i style="width:${(+s.points / max * 100).toFixed(1)}%"></i></span>
        <span class="pts">${esc(s.points)}</span>
      </div>`).join('');
  }

  const dList = data.drivers.StandingsTable.StandingsLists[0];
  const ds = dList ? dList.DriverStandings : [];
  rows(ds, $('drivers'), s => `${s.Driver.givenName} ${s.Driver.familyName}`,
       s => `${s.Constructors.at(-1)?.name || ''} · ${s.wins} win${s.wins === '1' ? '' : 's'}`,
       s => s.Constructors.at(-1)?.constructorId);
  if (ds.length > 10) {
    const btn = $('show-all'); btn.hidden = false;
    btn.onclick = () => { const all = $('drivers').classList.toggle('all'); btn.textContent = all ? 'Show top 10' : 'Show all drivers'; };
  }

  // Is the title already decided? Compare the gap with the points still available.
  if (ds.length > 1) {
    const doneRound = +dList.round;
    const left = races.filter(r => +r.round > doneRound);
    const maxLeft = left.reduce((a, r) => a + 25 + (r.Sprint ? 8 : 0), 0);
    const lead = ds[0], gap = +ds[0].points - +ds[1].points;
    const name = `${lead.Driver.givenName} ${lead.Driver.familyName}`;
    const box = $('title-box'); box.hidden = false;
    if (gap > maxLeft) {
      box.classList.add('won');
      box.innerHTML = `🏆 <strong>${esc(name)}</strong> is the ${esc(season)} World Champion${left.length ? `, with ${left.length} race${left.length > 1 ? 's' : ''} still to go` : ''}! Their lead of ${gap} points is more than the ${maxLeft} points left to win.`;
    } else {
      const alive = ds.filter(s => +lead.points - +s.points <= maxLeft).length;
      box.innerHTML = `⚔️ The title is <strong>still open</strong>. ${esc(name)} leads by ${gap} points, with ${maxLeft} points still available over ${left.length} race${left.length > 1 ? 's' : ''}. ${alive} drivers can still mathematically win it.`;
    }
  }

  const cList = data.constructors.StandingsTable.StandingsLists[0];
  rows(cList ? cList.ConstructorStandings : [], $('teams'), s => s.Constructor.name,
       s => `${s.wins} win${s.wins === '1' ? '' : 's'}`, s => s.Constructor.constructorId);

  /* ----- calendar ----- */
  $('calendar').innerHTML = races.map(r => {
    const w = winners[r.round], isNext = next && r.round === next.round;
    return `<div class="race ${w ? 'done' : ''} ${isNext ? 'next' : ''}">
      <span class="r">Round ${esc(r.round)}${r.Sprint ? ' <span class="tag">SPRINT</span>' : ''}</span>
      <b>${esc(r.raceName.replace(' Grand Prix', ''))}</b>
      <span>${esc(fmt(when(r.date, r.time), { day: 'numeric', month: 'short' }))}</span><br>
      ${w ? `<span class="win">🏆 ${esc(w.Driver.familyName)}</span>` : isNext ? '<span class="win">⏭ Next up</span>' : '<span class="small">Upcoming</span>'}
    </div>`;
  }).join('');
})();
