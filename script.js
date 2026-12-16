/* =========================================================
   PENJAJAHAN — interactive map
   Reads RULERS, STATES, BRUNEI, KEY_MOMENTS from data.js
   ========================================================= */

const SVG_NS = 'http://www.w3.org/2000/svg';
const MIN_YEAR = 1500;
const MAX_YEAR = 1963;
const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Map projection: turns [latitude, longitude] into x/y pixels on the SVG.
// East Malaysia (Borneo) is moved 4 degrees west so both parts fit side by side.
const SCALE = 60;
const LON_LEFT = 98.2, LON_RIGHT = 115.45; // extra sea on the left holds the west-coast tags
const LAT_TOP = 7.3, LAT_BOTTOM = 0.7;
const BORNEO_SHIFT = 4.0;
const WIDTH = (LON_RIGHT - LON_LEFT) * SCALE;
const HEIGHT = (LAT_TOP - LAT_BOTTOM) * SCALE;

function project([lat, lon]) {
  if (lon > 108) lon -= BORNEO_SHIFT;
  return [(lon - LON_LEFT) * SCALE, (LAT_TOP - lat) * SCALE];
}

function ringToPath(ring) {
  return ring.map((point, i) => {
    const [x, y] = project(point);
    return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
  }).join(' ') + ' Z';
}

// ---------- Slider scale ----------
// The key moments are spread evenly along the slider, so a long era (like the
// 130 Portuguese years) takes the same room as a short one. Between two stops
// the years run evenly. Slider positions go from 0 to SLIDER_MAX.
const SLIDER_MAX = 1000;
const STOPS = [MIN_YEAR, ...KEY_MOMENTS.map(m => m.year).filter(y => y > MIN_YEAR)];
if (STOPS[STOPS.length - 1] < MAX_YEAR) STOPS.push(MAX_YEAR);
const SEGMENT = SLIDER_MAX / (STOPS.length - 1);

function yearToPos(y) {
  for (let i = 1; i < STOPS.length; i++) {
    if (y <= STOPS[i]) {
      const t = (y - STOPS[i - 1]) / (STOPS[i] - STOPS[i - 1]);
      return (i - 1 + Math.max(0, t)) * SEGMENT;
    }
  }
  return SLIDER_MAX;
}

function posToYear(pos) {
  const i = Math.min(Math.floor(pos / SEGMENT), STOPS.length - 2);
  const t = (pos - i * SEGMENT) / SEGMENT;
  return Math.round(STOPS[i] + t * (STOPS[i + 1] - STOPS[i]));
}

// ---------- Page elements ----------
const svg = document.getElementById('map');
const slider = document.getElementById('slider');
let yearEl = null; // the big year number, created inside the map by buildMap()
const legendEl = document.getElementById('legend');
const panel = document.getElementById('panel');
const tooltip = document.getElementById('tooltip');
const playBtn = document.getElementById('play');
const ticksEl = document.getElementById('ticks');
const mapCard = document.querySelector('.map-card');

// ---------- State of the page ----------
let year = MIN_YEAR;
let selectedId = null;
let playTimer = null;

const stateEls = {}; // id -> { group, paths, label }

// ---------- Helpers ----------
function periodAt(state, y) {
  let index = 0;
  state.periods.forEach((p, i) => { if (p[0] <= y) index = i; });
  const [from, ruler, note] = state.periods[index];
  const next = state.periods[index + 1];
  return { index, from, to: next ? next[0] : null, ruler, note };
}

// Dark text on light colours, light text on dark colours
function textColorFor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 140 ? '#111111' : '#F2F2F2';
}

// Striped rulers (tributary, partial British, Thai) use an SVG pattern on the map
// and a CSS stripe on swatches; the others are a plain colour.
function fillFor(key) {
  return RULERS[key].stripe ? `url(#pattern-${key})` : RULERS[key].color;
}

function swatchBg(key) {
  const r = RULERS[key];
  if (r.stripe2) {
    return `repeating-linear-gradient(45deg, ${r.stripe} 0 2px, ${r.stripe2} 2px 4px, ${r.color} 4px 6px)`;
  }
  return r.stripe
    ? `repeating-linear-gradient(45deg, ${r.stripe} 0 2px, ${r.color} 2px 5px)`
    : r.color;
}

// The one colour that stands for a power on its tag border and ship's flag
function accentFor(key) {
  const r = RULERS[key];
  return r.accent || r.stripe || r.color;
}

function latestMoment(y) {
  let found = START_MOMENT;
  KEY_MOMENTS.forEach(m => { if (m.year <= y) found = m; });
  return found;
}

function el(tag, attrs = {}, parent) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  if (parent) parent.appendChild(node);
  return node;
}

// ---------- Build the map (runs once) ----------
function buildMap() {
  svg.setAttribute('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);

  // Diagonal stripe patterns for the striped rulers
  const defs = el('defs', {}, svg);
  Object.entries(RULERS).forEach(([key, r]) => {
    if (!r.stripe) return;
    const pattern = el('pattern', {
      id: `pattern-${key}`, patternUnits: 'userSpaceOnUse',
      width: 6, height: 6, patternTransform: 'rotate(45)'
    }, defs);
    el('rect', { width: 6, height: 6, fill: r.color }, pattern);
    el('rect', { width: r.stripe2 ? 2 : 2.2, height: 6, fill: r.stripe }, pattern);
    if (r.stripe2) el('rect', { x: 2, width: 2, height: 6, fill: r.stripe2 }, pattern);
  });

  // Sea label + dashed line showing the shortened gap
  const sea = el('text', { class: 'sea-label', x: project([5.7, 106.4])[0], y: project([5.7, 106.4])[1] }, svg);
  sea.textContent = t('South China Sea');
  const [gx, gy1] = project([3.4, 105.0]);
  const [, gy2] = project([0.9, 105.0]);
  el('line', { class: 'gap-line', x1: gx, y1: gy1, x2: gx, y2: gy2 }, svg);

  // Big year number in the empty corner below Sabah and right of Sarawak.
  // Right edge sits under Sabah's east coast; baseline near the bottom of the map.
  yearEl = el('text', {
    id: 'year', class: 'map-year', x: WIDTH - 12, y: HEIGHT - 22
  }, svg);

  const statesGroup = el('g', { class: 'states' }, svg);

  // Brunei (context only) — drawn on top of Sarawak
  const brunei = el('g', { class: 'neutral', 'aria-hidden': 'true' }, svg);
  BRUNEI.shape.forEach(ring => el('path', { d: ringToPath(ring) }, brunei));
  const [bx, by] = project(BRUNEI.label);
  el('text', { class: 'brunei-label', x: bx, y: by }, brunei).textContent = t('Brunei');

  const labelsGroup = el('g', { class: 'labels' }, svg);

  STATES.forEach(state => {
    const group = el('g', {
      class: 'state',
      tabindex: '0',
      role: 'button',
      'data-id': state.id
    }, statesGroup);

    const paths = state.shape.map(ring => el('path', { d: ringToPath(ring) }, group));

    // Small states get a bigger invisible circle so they are easy to tap
    if (state.small) {
      const pts = state.shape[0].map(project);
      const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
      const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      el('circle', { class: 'hit', cx, cy, r: 14 }, group);
    }

    const [lx, ly] = project(state.label);
    const label = el('text', { x: lx, y: ly }, labelsGroup);
    label.textContent = t(state.shortName || state.name);
    if (state.labelAnchor) label.style.textAnchor = state.labelAnchor;
    if (state.labelSize) label.style.fontSize = state.labelSize + 'px';
    if (state.small || state.labelOutside) label.classList.add('outside');

    // Interactions
    group.addEventListener('click', () => selectState(state.id));
    group.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectState(state.id); }
    });
    group.addEventListener('mousemove', e => showTooltip(state, e));
    group.addEventListener('mouseleave', hideTooltip);
    group.addEventListener('focus', () => showTooltip(state));
    group.addEventListener('blur', hideTooltip);

    stateEls[state.id] = { group, paths, label, tag: null, ruler: null };
  });

  // Coloniser-name tags: a bordered box in the sea beside each state,
  // with a thin dotted line pointing to the state's coast
  const tagsGroup = el('g', { class: 'ruler-tags' }, svg);
  STATES.forEach(state => {
    if (!state.tag) return;
    const g = el('g', { class: 'ruler-tag', 'aria-hidden': 'true' }, tagsGroup);
    const line = el('line', { class: 'tag-line' }, g);
    const rect = el('rect', { class: 'tag-box', rx: 2.5, ry: 2.5 }, g);
    const [tx, ty] = project(state.tag.at);
    const text = el('text', { class: 'tag-text', x: tx, y: ty }, g);
    text.style.textAnchor = state.tag.align || 'middle';
    stateEls[state.id].tag = { g, line, rect, text };
  });

  // Layer for the arrival ships (drawn above the labels)
  shipsLayer = el('g', { class: 'ships' }, svg);

  // Small ship for the opening voyage (hidden until it sails)
  voyageShip = el('g', { class: 'voyage-ship', 'aria-hidden': 'true' }, svg);
  const bob = el('g', { class: 'voyage-bob' }, voyageShip);
  el('use', { href: '#ship', x: -24, y: -31, width: 48, height: 36 }, bob);
}

// ---------- Legend, slider ticks, key moments (run once) ----------
function buildLegend() {
  Object.entries(RULERS).forEach(([key, r]) => {
    const li = document.createElement('li');
    li.dataset.ruler = key;
    li.innerHTML = `<span class="swatch" style="background:${swatchBg(key)}"></span>${t(r.label)}`;
    legendEl.appendChild(li);
  });
}

function buildTicks() {
  KEY_MOMENTS.forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tick';
    btn.dataset.year = m.year;
    btn.style.left = (yearToPos(m.year) / SLIDER_MAX * 100) + '%';
    nameTick(btn, m);
    btn.addEventListener('click', () => {
      stopPlay(); cancelVoyage();
      const delay = shipDelay(year, m.year);
      setYear(m.year);
      narrate(`moment-${m.year}`);
      showPhotos(`moment-${m.year}`, delay);
    });
    ticksEl.appendChild(btn);
  });
}

function nameTick(btn, m) {
  const name = `${m.year}: ${momentText(m)}`;
  btn.title = name;
  btn.setAttribute('aria-label', name);
}

// ---------- Switching language (language.js) ----------
function momentText(m) { return t(m.text, null, `moment:${m.year}`); }

// Some notes are shared by several states, so they have one translation each
const SHARED_NOTES = new Map([
  [POSTWAR, 'note:postwar'], [MERDEKA, 'note:merdeka'], [THAI, 'note:thai'], [TREATY_1909, 'note:treaty']
]);
function noteText(state, from, note) {
  return t(note, null, SHARED_NOTES.get(note) || `note:${state.id}-${from}`);
}

Language.onChange(() => {
  svg.querySelector('.sea-label').textContent = t('South China Sea');
  svg.querySelector('.brunei-label').textContent = t('Brunei');
  STATES.forEach(s => {
    stateEls[s.id].label.textContent = t(s.shortName || s.name);
    stateEls[s.id].ruler = null;      // makes render() rewrite the coloniser tags
  });
  legendEl.innerHTML = '';
  buildLegend();
  ticksEl.querySelectorAll('.tick').forEach((btn, i) => nameTick(btn, KEY_MOMENTS[i]));
  render();
  const playing = Narrator.current();
  if (playing) Narrator.refresh(narrationFor(playing).title);
});

// ---------- Update everything for the current year ----------

function render() {
  yearEl.textContent = year;
  // While playing, keep the exact position so the thumb glides smoothly
  const pos = playTimer ? playPos : yearToPos(year);
  slider.value = pos;
  slider.setAttribute('aria-valuetext', String(year));
  slider.style.setProperty('--p', (pos / SLIDER_MAX * 100) + '%');

  const present = new Set();

  STATES.forEach(state => {
    const { ruler } = periodAt(state, year);
    const color = RULERS[ruler].color;
    const els = stateEls[state.id];
    const { group, paths, label } = els;
    present.add(ruler);

    paths.forEach(p => p.style.fill = fillFor(ruler));
    if (!state.small && !state.labelOutside) {
      const ink = textColorFor(color);
      // Light text gets a dark outline, dark text a light one
      label.style.fill = ink;
      label.style.stroke = ink === '#111111' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.55)';
      // White stripes (Siam, Thailand) need a solid, thicker outline
      const busy = RULERS[ruler].stripe === '#F2EEE6';
      label.style.strokeWidth = busy ? '4px' : '';
      if (busy) label.style.stroke = '#111111';
    }

    // When the ruler changes, update the coloniser tag beside the state
    if (els.ruler !== ruler) {
      updateTag(state, els, ruler);
      els.ruler = ruler;
    }
    group.setAttribute('aria-label', `${t(state.name)}: ${t(RULERS[ruler].label)}, ${year}`);
  });

  legendEl.querySelectorAll('li').forEach(li => {
    li.classList.toggle('absent', !present.has(li.dataset.ruler));
  });

  ticksEl.querySelectorAll('.tick').forEach(t => {
    t.classList.toggle('passed', Number(t.dataset.year) <= year);
  });

  renderPanel(latestMoment(year));
}

// ---------- Coloniser tags ----------
const NOT_COLONISER = ['local', 'independent'];
const TAG_PAD_X = 4, TAG_PAD_Y = 2.5;

function updateTag(state, els, ruler) {
  const tag = els.tag;
  if (!tag) return;
  const show = !NOT_COLONISER.includes(ruler);
  if (show) {
    const r = RULERS[ruler];
    tag.text.textContent = t(r.short || r.label);
    tag.rect.style.stroke = accentFor(ruler);
    layoutTag(state, tag);
    // Swapping straight from one power to another: fade the new name in
    if (els.ruler !== null && !NOT_COLONISER.includes(els.ruler) && !REDUCE_MOTION) {
      tag.g.classList.remove('changed');
      tag.g.getBoundingClientRect(); // restart the animation
      tag.g.classList.add('changed');
    }
  }
  tag.g.classList.toggle('shown', show);
}

// Size the box around the name and draw the line from the box to the coast
function layoutTag(state, tag) {
  const b = tag.text.getBBox();
  const x = b.x - TAG_PAD_X, y = b.y - TAG_PAD_Y;
  const w = b.width + TAG_PAD_X * 2, h = b.height + TAG_PAD_Y * 2;
  tag.rect.setAttribute('x', x.toFixed(1));
  tag.rect.setAttribute('y', y.toFixed(1));
  tag.rect.setAttribute('width', w.toFixed(1));
  tag.rect.setAttribute('height', h.toFixed(1));

  const [toX, toY] = project(state.tag.to);
  const align = state.tag.align || 'middle';
  let sx, sy;
  if (align === 'end') { sx = x + w; sy = y + h / 2; }          // line leaves the right side
  else if (align === 'start') { sx = x; sy = y + h / 2; }       // line leaves the left side
  else { sx = x + w / 2; sy = toY > y ? y + h : y; }            // line leaves top or bottom
  tag.line.setAttribute('x1', sx.toFixed(1));
  tag.line.setAttribute('y1', sy.toFixed(1));
  tag.line.setAttribute('x2', toX.toFixed(1));
  tag.line.setAttribute('y2', toY.toFixed(1));
}

function renderPanel(moment) {
  if (selectedId) {
    renderStatePanel(STATES.find(s => s.id === selectedId));
  } else {
    renderOverview(moment);
  }
  renderExplore();
}

// Pictures, videos and articles for the state or date on screen
// (listed in media.js, drawn by explore.js)
function renderExplore() {
  if (selectedId) {
    const state = STATES.find(s => s.id === selectedId);
    const { from, to } = periodAt(state, year);
    const years = to ? t('{from} to {to}', { from, to }) : t('from {from}', { from });
    Explore.show(`${state.id}-${from}`, `${t(state.name)}, ${years}`, stateTopic(state, from));

  } else {
    const start = Math.max(...Object.keys(TOPICS).map(Number).filter(y => y <= year));
    Explore.show(`date-${start}`, `${start} · ${t(TOPICS[start].title, null, `topic:${start}`)}`, TOPICS[start], topicText(start));
  }
}

// Pictures, videos and reading for one state in the period starting in a year
function stateTopic(state, from) {
  return { ...STATE_TOPICS[state.id][from], pictures: STATE_PICTURES[state.id][from] };
}

function topicText(y) { return t(TOPICS[y].text, null, `topic-text:${y}`); }

// Overview: how many states each power held this year
function renderOverview(moment) {
  const counts = {};
  STATES.forEach(s => {
    const r = periodAt(s, year).ruler;
    counts[r] = (counts[r] || 0) + 1;
  });
  const total = STATES.length;
  const order = Object.keys(RULERS).filter(k => counts[k]);

  const bar = order.map(k =>
    `<span style="width:${counts[k] / total * 100}%;background:${swatchBg(k)}"></span>`
  ).join('');

  const list = order.map(k =>
    `<li><span class="swatch" style="background:${swatchBg(k)}"></span>${t(RULERS[k].label)}
       <span class="count">${t('{n} of {total}', { n: counts[k], total })}</span></li>`
  ).join('');

  panel.innerHTML = `
    <p class="eyebrow">${t('Overview')}</p>
    <h2>${t('Who ruled in {year}', { year })}</h2>
    <div class="panel-grid">
      <div>
        <div class="stack" role="img" aria-label="Share of states by ruler">${bar}</div>
        <ul class="counts">${list}</ul>
      </div>
      <div>
        <div class="event-card">
          <span class="event-year">${moment.year}</span>
          <p>${momentText(moment)}</p>
          ${listenButton(`moment-${moment.year}`)}
        </div>
        ${photo(moment.image)}
        <p class="hint">${t('Tap a date under the slider or a state on the map to hear its story.')}</p>
      </div>
    </div>`;
}

// ---------- Narration (voice + subtitles, see narration.js) ----------
// Each date and state has a key: "moment-1511", "state-perak"
function narrationFor(key) {
  const [kind, id] = key.split('-');
  if (kind === 'moment') {
    const m = [START_MOMENT, ...KEY_MOMENTS].find(x => String(x.year) === id);
    return m && { title: `${m.year} · ${momentText(m)}`, lines: m.narration, item: m };
  }
  const s = STATES.find(x => x.id === id);
  if (!s) return s;
  // Some states have a narration of their own for the period on screen
  const { from } = periodAt(s, year);
  const era = s.eras && s.eras[from];
  if (era) return { title: era.title ? t(era.title) : `${t(s.name)} · ${from}`, lines: era.subtitles.map(l => l[1]), item: era };
  return { title: t(s.name), lines: s.narration || splitSentences(s.story), item: s };
}

function narrate(key) {
  const n = narrationFor(key);
  if (n && n.lines) Narrator.play(key, n.title, n.lines, n.item);
}

// Float the photos for a date or state over the darkened screen (popup.js).
// Keys are the same as for the narration.
function showPhotos(key, delay = 250) {
  const [kind, id] = key.split('-');
  const state = STATES.find(s => s.id === id);
  const topic = kind === 'moment' ? TOPICS[id] : stateTopic(state, periodAt(state, year).from);
  PhotoPopup.open(topic && topic.pictures, { delay, auto: true });
}

// If moving forward sends a ship in, the photo waits until it has nearly arrived
function shipDelay(fromYear, toYear) {
  const sailing = !REDUCE_MOTION && VOYAGES.some(v => v.year > fromYear && v.year <= toYear);
  return sailing ? ARRIVAL_MS - 400 : 250;
}

// The "Listen" button in the panel; it turns into "Stop" while that story plays
function listenButton(key) {
  const n = narrationFor(key);
  if (!n || !n.lines) return '';
  const on = Narrator.current() === key;
  return `<button type="button" class="listen" data-action="listen" data-key="${key}" aria-pressed="${on}">
      <span class="listen-icon" aria-hidden="true">${on ? '■' : '▶'}</span>${t(on ? 'Stop' : 'Listen')}</button>`;
}

Narrator.onChange(key => {
  panel.querySelectorAll('[data-action="listen"]').forEach(btn => {
    const on = btn.dataset.key === key;
    btn.setAttribute('aria-pressed', String(on));
    btn.innerHTML = `<span class="listen-icon" aria-hidden="true">${on ? '■' : '▶'}</span>${t(on ? 'Stop' : 'Listen')}`;
  });
});

// A picture with its caption and credit, if one has been added in data.js
function photo(image) {
  if (!image || !image.src) return '';
  const credit = image.credit ? ` <span class="photo-credit">${image.credit}</span>` : '';
  return `<figure class="panel-photo">
      <img src="${image.src}" alt="${image.alt || image.caption || ''}" loading="lazy">
      ${image.caption || credit ? `<figcaption>${image.caption || ''}${credit}</figcaption>` : ''}
    </figure>`;
}

// What happened in this period: the words of its narration, to read.
// (The independence narration is the same everywhere, so it isn't repeated here.)
function eraText(state, from) {
  const era = state.eras && state.eras[from];
  if (!era || era.finale) return '';
  const lines = Language.subtitles(era, '', era.subtitles.length) || era.subtitles.map(l => l[1]);
  return `<h3>${t('In this era')}</h3><p class="story">${lines.join(' ')}</p>`;
}

// How people were ruled and lived (facts.js)
const FACT_TITLES = { want: 'What they wanted', rule: 'How it was ruled', life: 'Work and daily life', left: 'What it left behind' };
function factsList(name) {
  const facts = FACTS[name];
  const rows = Object.keys(FACT_TITLES).filter(k => facts[k]).map(k =>
    `<dt>${t(FACT_TITLES[k])}</dt><dd>${t(facts[k], null, `fact:${name}-${k}`)}</dd>`).join('');
  const source = facts.source
    ? `<p class="facts-source">${t('Source:')} <a href="${facts.source[1]}" target="_blank" rel="noopener">${facts.source[0]}</a></p>` : '';
  return `<h3>${t('Life in this era')}</h3><dl class="facts">${rows}</dl>${source}`;
}

// One state's story and timeline
function renderStatePanel(state) {
  const now = periodAt(state, year);
  const ruler = RULERS[now.ruler];

  const rows = state.periods.map((p, i) => {
    const next = state.periods[i + 1];
    const years = next ? `${p[0]}–${next[0]}` : t('from {from}', { from: p[0] });
    const r = RULERS[p[1]];
    return `<li><button type="button" data-year="${p[0]}" class="${i === now.index ? 'current' : ''}" title="${noteText(state, p[0], p[2])}">
        <span class="swatch" style="background:${swatchBg(p[1])}"></span>
        <span class="p-years">${years}</span>
        <span class="p-label">${t(r.label)}</span>
      </button></li>`;
  }).join('');

  panel.innerHTML = `
    <button type="button" class="back" data-action="back">${t('← All states')}</button>
    <p class="eyebrow">${t('State')}</p>
    <h2>${t(state.name)}</h2>
    <div class="panel-grid">
      <div>
        <p class="ruler-now"><span class="swatch" style="background:${swatchBg(now.ruler)}"></span>
          <span>${t('In {year}:', { year })} <strong>${t(ruler.label)}</strong></span></p>
        <p class="period-note">${noteText(state, now.from, now.note)}</p>
        ${eraText(state, now.from)}
        ${listenButton(`state-${state.id}`)}
        ${photo(state.image)}
        <h3>${t('The whole story')}</h3>
        <p class="story">${t(state.story, null, `story:${state.id}`)}</p>
      </div>
      <div>
        <h3>${t('Timeline')}</h3>
        <ol class="periods">${rows}</ol>
        ${factsList(factsName(state, now.from, now.ruler))}
      </div>
    </div>`;
}

// Clicks inside the panel (back button, timeline rows)
panel.addEventListener('click', e => {
  const back = e.target.closest('[data-action="back"]');
  if (back) { selectState(null); return; }
  const listen = e.target.closest('[data-action="listen"]');
  if (listen) {
    const key = listen.dataset.key;
    if (Narrator.current() === key) Narrator.stop();
    else { narrate(key); showPhotos(key); }
    return;
  }
  const row = e.target.closest('button[data-year]');
  if (row) {
    stopPlay(); cancelVoyage(); setYear(Number(row.dataset.year));
    showPhotos(`state-${selectedId}`);
  }
});

// ---------- Selecting a state ----------
function selectState(id) {
  if (selectedId) stateEls[selectedId].group.classList.remove('selected');
  selectedId = (id === selectedId) ? null : id; // clicking again closes it

  if (selectedId) {
    const { group } = stateEls[selectedId];
    group.classList.add('selected');
    group.parentNode.appendChild(group); // bring to front so the outline shows fully
  }
  // Tell the state's story aloud; closing the state stops it
  if (selectedId) {
    narrate(`state-${selectedId}`);
    showPhotos(`state-${selectedId}`);
  } else {
    PhotoPopup.close();
    if ((Narrator.current() || '').startsWith('state-')) Narrator.stop();
  }

  // The map stays in view while the story is told; the written story is in
  // the panel below, for anyone who scrolls down to read more
  renderPanel(latestMoment(year));
}

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (Film.isOpen()) Film.close();
  else if (PhotoPopup.isOpen()) PhotoPopup.close();
  else if (Narrator.current()) Narrator.stop();
  else if (selectedId) selectState(null);
});

// Dragging the slider or pressing play moves away from the date being told,
// so stop that date's narration (a state's story keeps going)
function stopMomentNarration() {
  if ((Narrator.current() || '').startsWith('moment-')) Narrator.stop();
}

// ---------- Tooltip ----------
function showTooltip(state, event) {
  const { ruler } = periodAt(state, year);
  const r = RULERS[ruler];
  tooltip.innerHTML = `<strong>${t(state.name)}</strong>
    <span><span class="swatch" style="background:${swatchBg(ruler)}"></span>${t(r.label)}</span>`;
  tooltip.hidden = false;

  const cardBox = mapCard.getBoundingClientRect();
  let x, y;
  if (event) {
    x = event.clientX - cardBox.left;
    y = event.clientY - cardBox.top;
  } else {
    const box = stateEls[state.id].group.getBoundingClientRect();
    x = box.left + box.width / 2 - cardBox.left;
    y = box.top - cardBox.top;
  }
  const tipW = tooltip.offsetWidth;
  const left = Math.min(Math.max(x - tipW / 2, 8), cardBox.width - tipW - 8);
  tooltip.style.left = left + 'px';
  tooltip.style.top = (y - tooltip.offsetHeight - 14) + 'px';
}

function hideTooltip() { tooltip.hidden = true; }

// ---------- Slider + play button ----------
function setYear(y) {
  const prev = year;
  year = Math.max(MIN_YEAR, Math.min(MAX_YEAR, y));
  // Moving forward past an arrival year sends that power's ship in
  // (the opening voyage runs its own ship, so skip while it is sailing)
  if (year > prev && !voyageFrame) sendArrivals(prev, year);
  render();
}

slider.addEventListener('input', () => {
  stopPlay(); cancelVoyage(); stopMomentNarration(); PhotoPopup.close();
  setYear(posToYear(Number(slider.value)));
});

// Play moves along the slider at a steady speed, so each era gets equal time
let playPos = 0;

function startPlay() {
  cancelVoyage();
  stopMomentNarration();
  PhotoPopup.close();
  if (year >= MAX_YEAR) setYear(MIN_YEAR);
  playPos = yearToPos(year);
  playBtn.textContent = '❚❚';
  playBtn.setAttribute('aria-label', 'Pause');
  playTimer = setInterval(() => {
    if (playPos >= SLIDER_MAX) { stopPlay(); render(); return; }
    playPos = Math.min(SLIDER_MAX, playPos + 4);
    setYear(posToYear(playPos));
  }, 70);
}

function stopPlay() {
  clearInterval(playTimer);
  playTimer = null;
  playBtn.textContent = '▶';
  playBtn.setAttribute('aria-label', 'Play through time');
}

playBtn.addEventListener('click', () => (playTimer ? stopPlay() : startPlay()));

// ---------- Ship routes (shared by the opening voyage and the arrival ships) ----------
// Turns a list of [lat, lon] points into a function that gives the x/y point
// a fraction t (0 to 1) of the way along the route.
function makeRoute(latLonPoints) {
  const pts = latLonPoints.map(project);
  const legs = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const len = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    legs.push(len);
    total += len;
  }
  return function pointAt(t) {
    let dist = t * total;
    for (let i = 0; i < legs.length; i++) {
      if (dist <= legs[i]) {
        const f = dist / legs[i];
        return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
      }
      dist -= legs[i];
    }
    return pts[pts.length - 1];
  };
}

// Slow start, slow stop
function easeInOut(k) {
  return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
}

// ---------- Opening voyage: a ship sails down the Strait of Melaka to Melaka (1500 → 1511) ----------
const VOYAGE_ROUTE = [[5.7, 99.15], [5.0, 99.75], [4.0, 100.3], [3.0, 100.9], [2.4, 101.6], [2.14, 102.16]];
const VOYAGE_MS = 5000;
let voyageShip = null;
let voyageFrame = null;
let voyageTimer = null;

function startVoyage() {
  cancelVoyage();
  stopPlay();
  setYear(MIN_YEAR);

  const pointAt = makeRoute(VOYAGE_ROUTE);
  let startTime = null;
  voyageShip.classList.add('sailing');

  function step(now) {
    if (startTime === null) startTime = now;
    const k = Math.min(1, (now - startTime) / VOYAGE_MS);
    const eased = easeInOut(k);
    const [x, y] = pointAt(eased);
    voyageShip.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);

    const shownYear = MIN_YEAR + Math.floor(eased * 11); // years tick from 1500 towards 1511
    if (shownYear !== year) setYear(shownYear);

    if (k < 1) {
      voyageFrame = requestAnimationFrame(step);
    } else {
      setYear(1511);       // arrive: Melaka turns Portuguese (while voyageFrame is still set,
      voyageFrame = null;  // so no second "arrival" ship is sent)
      Sound.bell();        // ship's bell on arrival
      voyageTimer = setTimeout(() => voyageShip.classList.remove('sailing'), 3500);
    }
  }
  voyageFrame = requestAnimationFrame(step);
}

// ---------- Arrival ships ----------
// Each time the timeline moves forward past a year in VOYAGES (data.js),
// a ship flying that power's colour sails in to the coast, then fades away.
const ARRIVAL_MS = 3200;
let shipsLayer = null;

function sendArrivals(fromYear, toYear) {
  if (REDUCE_MOTION || !shipsLayer) return;
  // Only the last few if a big jump skips past many years at once
  VOYAGES.filter(v => v.year > fromYear && v.year <= toYear).slice(-3).forEach(sailArrival);
}

function sailArrival(voyage) {
  const ship = el('g', { class: 'arrival-ship', 'aria-hidden': 'true' }, shipsLayer);
  const bob = el('g', { class: 'voyage-bob' }, ship);
  el('use', { href: '#ship', x: -24, y: -31, width: 48, height: 36 }, bob);
  // A flag in the power's colour on top of the mainmast
  el('line', { x1: -2.4, y1: -28.5, x2: -2.4, y2: -39, class: 'arrival-pole' }, bob);
  el('path', { d: 'M-2.4 -39 L-15 -35.5 L-2.4 -32 Z', fill: accentFor(voyage.ruler), class: 'arrival-flag' }, bob);

  const pointAt = makeRoute(voyage.route);
  let startTime = null;

  function step(now) {
    if (startTime === null) { startTime = now; ship.classList.add('sailing'); }
    const k = Math.min(1, (now - startTime) / ARRIVAL_MS);
    const [x, y] = pointAt(easeInOut(k));
    ship.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    if (k < 1) {
      requestAnimationFrame(step);
    } else {
      // Rest at the coast for a moment, then fade out and remove
      setTimeout(() => {
        ship.classList.remove('sailing');
        setTimeout(() => ship.remove(), 700);
      }, 1400);
    }
  }
  requestAnimationFrame(step);
}

function cancelVoyage() {
  if (voyageFrame) cancelAnimationFrame(voyageFrame);
  clearTimeout(voyageTimer);
  voyageFrame = null;
  if (voyageShip) voyageShip.classList.remove('sailing');
}

// "Scroll down for more information" under the slider
document.getElementById('scroll-more').addEventListener('click', () => {
  panel.scrollIntoView({ behavior: REDUCE_MOTION ? 'auto' : 'smooth', block: 'start' });
});

document.getElementById('back-to-map').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: REDUCE_MOTION ? 'auto' : 'smooth' });
});

// ---------- Start ----------

buildMap();
buildLegend();
buildTicks();
setYear(MIN_YEAR);

// Tag boxes are sized to their text, so re-measure once the fonts have loaded
function layoutAllTags() {
  STATES.forEach(s => { const els = stateEls[s.id]; if (els.tag && els.tag.text.textContent) layoutTag(s, els.tag); });
}
document.fonts.ready.then(layoutAllTags);
document.fonts.addEventListener('loadingdone', layoutAllTags);   // the Korean fonts load when first used
