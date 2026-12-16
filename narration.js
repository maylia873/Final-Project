/* =========================================================
   NARRATOR
   Reads a date or a state's story aloud, with subtitles at the bottom
   of the screen, one line at a time.

   - The voice is the browser's own text-to-speech for now. If an item
     in data.js has a recorded file (voice: 'Assets/voice/….mp3'), that
     plays instead, and the subtitles follow it.
   - The music and waves get quieter while the narrator speaks.
   - The volume slider and mute button control the voice too. When the
     sound is muted the subtitles still play on their own.

   Used by script.js:
     Narrator.play(key, title, lines, item)   start (stops anything playing)
     Narrator.stop()
     Narrator.current()                       key of what is playing, or null
     Narrator.refresh(title)                  redraws the subtitle after the language changes
     Narrator.onChange(fn)                    called when it starts or stops
     Narrator.onTime(fn)                      called with (item, seconds) while a recording plays
   ========================================================= */

const Narrator = (function () {
  const synth = window.speechSynthesis || null;
  const RATE = 0.95;          // speaking speed (1 is normal)
  const LINE_GAP = 350;       // pause between lines, in ms

  // ---------- Subtitle box ----------
  const box = document.createElement('div');
  box.className = 'captions';
  box.hidden = true;
  box.innerHTML = `
    <p class="captions-title"></p>
    <p class="captions-line"></p>
    <button type="button" class="captions-stop" aria-label="Stop narration">
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
        <path d="M2 2 L10 10 M10 2 L2 10" stroke="currentColor" stroke-width="1.4" fill="none"/>
      </svg>
    </button>`;
  document.body.appendChild(box);
  const titleEl = box.querySelector('.captions-title');
  const lineEl = box.querySelector('.captions-line');
  box.querySelector('.captions-stop').addEventListener('click', () => stop());

  let hideTimer = null;

  function showBox(title) {
    clearTimeout(hideTimer);
    titleEl.textContent = title;
    lineEl.textContent = '';
    box.hidden = false;
    box.getBoundingClientRect();        // let the fade-in start from hidden
    box.classList.add('shown');
  }

  function hideBox() {
    box.classList.remove('shown');
    hideTimer = setTimeout(() => { box.hidden = true; }, 800);
  }

  function showLine(text) {
    lineEl.classList.remove('in');
    if (box.classList.contains('finale')) { showWords(text); return; }
    lineEl.textContent = text;
    lineEl.getBoundingClientRect();     // restart the fade
    lineEl.classList.add('in');
  }

  // For the independence narration: one span per word, so the words can appear
  // one after another (see .captions-word in styles.css)
  function showWords(text) {
    const line = document.createElement('span');
    text.split(/\s+/).forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'captions-word';
      span.style.setProperty('--i', i);
      span.textContent = word;
      if (i) line.append(' ');
      line.append(span);
    });
    lineEl.replaceChildren(line);
  }

  // A line in the language on screen (the voice itself stays English)
  function lineAt(i) {
    const { item, key, lines } = current;
    return (Language.subtitles(item, key, lines.length) || lines)[i];
  }

  function refresh(title) {
    if (!current) return;
    titleEl.textContent = title;
    showLine(lineAt(current.index));
  }

  // ---------- Choosing a voice ----------

  // Prefer the smoother "Natural" voices (Edge), then British English, then any English.
  let voice = null;
  function pickVoice() {
    if (!synth) return;
    const all = synth.getVoices().filter(v => /^en/i.test(v.lang));
    const tests = [
      v => /natural/i.test(v.name) && /en-GB/i.test(v.lang),
      v => /natural/i.test(v.name),
      v => /google/i.test(v.name) && /en-GB/i.test(v.lang),
      v => /en-GB/i.test(v.lang),
      () => true
    ];
    for (const test of tests) {
      const found = all.find(test);
      if (found) { voice = found; return; }
    }
  }
  if (synth) {
    pickVoice();
    synth.addEventListener('voiceschanged', pickVoice);
  }

  // ---------- Playing ----------
  let current = null;   // { key, lines, item, index }
  let token = 0;        // changes on every start/stop, so old callbacks are ignored
  let timer = null;     // subtitle timer (silent mode) or safety timer
  let audio = null;     // a recorded voice, if the item has one
  const listeners = [];
  const timeListeners = [];

  function notify() { listeners.forEach(fn => fn(current ? current.key : null)); }

  // Rough time to read a line aloud, for silent mode and as a safety net
  function readingTime(text) {
    const words = text.split(/\s+/).length;
    return Math.max(2200, words * 400);
  }

  function play(key, title, lines, item = {}) {
    stop(true);
    if (!lines || !lines.length) return;
    Sound.start();                      // this runs from a click, so sound is allowed
    Sound.duck(true);
    // A recording with timed subtitles uses those; otherwise shorten long lines
    if (item.voice && item.subtitles) lines = item.subtitles.map(s => s[1]);
    else lines = lines.flatMap(splitLongLine);
    current = { key, lines, item, index: 0 };
    box.classList.toggle('finale', !!item.finale);
    showBox(title);
    notify();
    const t = token;
    if (item.voice) playRecording(t);
    else setTimeout(() => { if (t === token) speakLine(t, 0); }, 60); // Chrome needs a moment after cancel()
  }

  // Browser voice: one line at a time, so the subtitle changes with the voice
  function speakLine(t, i) {
    if (t !== token) return;
    if (i >= current.lines.length) { finish(); return; }
    current.index = i;
    const text = current.lines[i];
    showLine(lineAt(i));

    // A full pause after a sentence, only a short one mid-sentence
    const gap = /[.!?…"”’)]$/.test(text) ? LINE_GAP : 80;
    const next = () => {
      if (t !== token) return;
      clearTimeout(timer);
      timer = setTimeout(() => speakLine(t, i + 1), gap);
    };

    const level = Sound.level();
    if (!synth || level === 0) {        // no voice or muted: subtitles only
      timer = setTimeout(next, readingTime(text));
      return;
    }

    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : 'en-GB';
    u.rate = RATE;
    u.volume = level;
    // If the line was over too fast to have been spoken (no working voice on this
    // computer), leave time to read the subtitle
    const from = performance.now();
    u.onend = u.onerror = () => {
      if (t !== token) return;
      if (performance.now() - from > text.length * 25) { next(); return; }
      clearTimeout(timer);
      timer = setTimeout(next, readingTime(text));
    };
    current.utterance = u;              // keep a reference, or Chrome may drop the events
    synth.speak(u);
    // Safety net: some browsers occasionally never report the end of a line
    timer = setTimeout(next, readingTime(text) * 2 + 3000);
  }

  // Recorded voice: the subtitles follow the recording's time
  function playRecording(t) {
    const { item, lines } = current;
    audio = new Audio(item.voice);
    audio.volume = Sound.level();

    // The second each line starts: from the timed subtitles, or spread by length
    let starts = item.subtitles ? item.subtitles.map(s => s[0]) : null;
    audio.addEventListener('loadedmetadata', () => {
      if (starts) return;
      const total = lines.reduce((n, l) => n + l.length, 0);
      let at = 0;
      starts = lines.map(l => { const s = at; at += l.length / total * audio.duration; return s; });
    });
    audio.addEventListener('timeupdate', () => {
      if (t !== token || !starts) return;
      timeListeners.forEach(fn => fn(item, audio.currentTime));
      let i = 0;
      starts.forEach((s, n) => { if (audio.currentTime >= s) i = n; });
      if (i !== current.index || !lineEl.textContent) {
        current.index = i;
        showLine(lineAt(i));
      }
    });
    audio.addEventListener('ended', () => { if (t === token) finish(); });
    // If the file is missing, fall back to the browser's voice
    audio.addEventListener('error', () => { if (t === token) { audio = null; speakLine(t, 0); } });
    current.index = 0;
    showLine(lineAt(0));
    audio.play().catch(() => {});
  }

  // Muting or changing the volume while the narrator speaks
  Sound.onChange(level => {
    if (audio) audio.volume = level;
    if (!current || audio || !synth) return;
    if (level === 0 && synth.speaking) {
      // Stop the voice mid-line; the subtitles carry on by themselves
      const t = ++token;
      const i = current.index;
      synth.cancel();
      clearTimeout(timer);
      timer = setTimeout(() => speakLine(t, i + 1), readingTime(current.lines[i]) / 2);
    }
  });

  // Reached the end
  function finish() {
    token++;
    clearTimeout(timer);
    current = null;
    Sound.duck(false);
    hideTimer = setTimeout(hideBox, 600);   // a new narration cancels this
    notify();
  }

  // quiet: true when another narration starts straight away
  function stop(quiet) {
    token++;
    clearTimeout(timer);
    if (synth) synth.cancel();
    if (audio) { audio.pause(); audio = null; }
    if (!current) return;
    current = null;
    if (!quiet) {
      Sound.duck(false);
      hideBox();
      notify();
    }
  }

  return {
    play,
    refresh,
    stop: () => stop(false),
    current: () => (current ? current.key : null),
    onChange: fn => listeners.push(fn),
    onTime: fn => timeListeners.push(fn)
  };
})();

// Split a paragraph into sentences for the subtitles.
// Doesn't split after initials such as "J.W.W. Birch".
function splitSentences(text) {
  return text
    .split(/(?<=[.!?])(?<![A-Z]\.[A-Z]\.)\s+(?=["“‘'A-Z0-9])/)
    .map(s => s.trim())
    .filter(Boolean);
}

// Long sentences are too much for one subtitle, so break them at commas or
// before words that start a new clause, keeping each piece under MAX_SUBTITLE
// characters where possible.
const MAX_SUBTITLE = 120;
const CLAUSE_BREAK = /,\s+|\s+(?=(?:which|who|leading|until|though|while|because|bypassing|appointing|resisting|eventually|rather than|in exchange for|and serving)\b)/g;

function splitLongLine(line) {
  if (line.length <= MAX_SUBTITLE) return [line];
  const parts = [];
  let last = 0;
  line.replace(CLAUSE_BREAK, (match, offset) => {
    const end = offset + match.length;
    parts.push(line.slice(last, end).trim());
    last = end;
    return match;
  });
  parts.push(line.slice(last).trim());

  // Join neighbouring pieces back together while they still fit
  const out = [];
  parts.filter(Boolean).forEach(p => {
    const joined = out.length ? out[out.length - 1] + ' ' + p : '';
    if (out.length && joined.length <= MAX_SUBTITLE) out[out.length - 1] = joined;
    else out.push(p);
  });
  return out.flatMap(halve);
}

// A piece still too long, with no comma or clause word to break at:
// split it near the middle, before a small word like "to" or "with" if there is one
function halve(piece) {
  if (piece.length <= MAX_SUBTITLE) return [piece];
  const mid = piece.length / 2;
  const spaces = [];
  piece.replace(/\s+/g, (m, offset) => { spaces.push(offset); return m; });
  const small = spaces.filter(i => /^\s+(?:to|with|and|of|for|from|in|on|by)\s/.test(piece.slice(i)) &&
                                  Math.abs(i - mid) < piece.length * 0.25);
  const pool = small.length ? small : spaces;
  if (!pool.length) return [piece];
  const at = pool.reduce((best, i) => (Math.abs(i - mid) < Math.abs(best - mid) ? i : best));
  return [piece.slice(0, at).trim(), piece.slice(at).trim()];
}
