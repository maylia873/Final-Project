/* =========================================================
   SOUND
   - Music: the flute song (Assets/flute.mp3), looping in the background
   - Ocean: two layers of filtered noise that swell like waves
   - Bell: a ship's bell, rung when the ship reaches Melaka
   The waves and bell are made in the browser with the Web Audio API.
   Sound.start() is called as soon as the first screen shows. If the browser
   blocks sound until a click, tap or key press, it is called again then.
   The volume slider and mute button (bottom-right) control everything.
   ========================================================= */

const Sound = (function () {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let ctx = null;
  let master = null;    // overall volume + mute for waves and bell
  let oceanBus = null;  // ocean volume
  let fxBus = null;     // bell volume
  let oceanDuck = null; // lowers the waves while the narrator speaks
  let muted = false;
  let volume = 0.8;     // the volume slider, 0 to 1

  try {
    muted = localStorage.getItem('penjajahan-muted') === '1';
    const saved = localStorage.getItem('penjajahan-volume');
    if (saved !== null) volume = Math.min(1, Math.max(0, Number(saved)));
  } catch (e) { /* storage blocked */ }

  // ---------- Music ----------
  // A plain <audio> element (not Web Audio), so it also works when index.html
  // is opened straight from the folder by double-clicking it.
  const MUSIC_LEVEL = 0.5;            // volume on the opening screens (0 to 1)
  const music = new Audio('Assets/flute.mp3');
  music.loop = true;
  music.preload = 'auto';
  music.volume = 0;
  music.muted = muted;
  let musicLevel = 0;                 // where the fade is (before the volume slider)
  let musicTarget = MUSIC_LEVEL;
  let musicFade = null;
  let duckLevel = 1;                  // 1 normally, lower while the narrator speaks
  let duckFade = null;
  const DUCKED = 0.3;
  let ducked = false;                 // the narrator is speaking
  let hushed = false;                 // a video is playing

  // The music's real volume = fade level × ducking × volume slider
  function applyMusicVolume() {
    music.volume = Math.min(1, Math.max(0, musicLevel * duckLevel * volume));
  }

  // Lower the music and waves while the narrator speaks, and bring them back after
  function duck(on) { ducked = on; applyDuck(); }

  // Silence them while a video plays (explore.js)
  function hush(on) {
    if (on === hushed) return;
    hushed = on;
    applyDuck();
  }

  function applyDuck() {
    const target = hushed ? 0 : ducked ? DUCKED : 1;
    clearInterval(duckFade);
    const start = duckLevel;
    let i = 0;
    duckFade = setInterval(() => {
      i++;
      duckLevel = start + (target - start) * (i / 10);
      applyMusicVolume();
      if (i >= 10) clearInterval(duckFade);
    }, 40);
    if (ctx) oceanDuck.gain.setTargetAtTime(target, ctx.currentTime, 0.15);
  }

  // Fade the music to a level over a number of seconds
  function fadeMusicTo(level, seconds) {
    musicTarget = level;
    clearInterval(musicFade);
    const start = musicLevel;
    const steps = Math.max(1, Math.round(seconds * 20));
    let i = 0;
    musicFade = setInterval(() => {
      i++;
      musicLevel = start + (level - start) * (i / steps);
      applyMusicVolume();
      if (i >= steps) clearInterval(musicFade);
    }, 50);
  }

  function startMusic() {
    if (!music.paused) return;
    // play() is refused until the visitor has clicked, tapped or pressed a key;
    // if that happens, the next call to Sound.start() tries again.
    music.play().then(() => fadeMusicTo(musicTarget, 3)).catch(() => {});
  }

  // level: 0 (silent) to 1 (loudest); seconds: how long the fade takes
  function setMusic(level, seconds = 2) {
    musicTarget = level;
    if (!music.paused) fadeMusicTo(level, seconds);
  }

  // A few seconds of soft "brown" noise that loops without a click
  function makeNoise(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }
    const drift = data[len - 1] - data[0];
    for (let i = 0; i < len; i++) data[i] -= drift * (i / len); // make the ends meet
    return buffer;
  }

  // One layer of waves: noise -> low-pass filter -> slow swell in volume and brightness
  function addWaveLayer(noise, rate, pan) {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    filter.Q.value = 0.7;

    const swell = ctx.createGain();
    swell.gain.value = 0.5;

    const lfo = ctx.createOscillator(); // the slow "in and out" of each wave
    lfo.frequency.value = rate;
    const lfoVolume = ctx.createGain();
    lfoVolume.gain.value = 0.45;
    const lfoBright = ctx.createGain();
    lfoBright.gain.value = 380;
    lfo.connect(lfoVolume).connect(swell.gain);
    lfo.connect(lfoBright).connect(filter.frequency);

    src.connect(filter).connect(swell);
    if (ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = pan;
      swell.connect(panner).connect(oceanBus);
    } else {
      swell.connect(oceanBus);
    }

    src.start(0, Math.random() * noise.duration);
    lfo.start();
  }

  function start() {
    startMusic();
    showControls();
    if (!AudioCtx) return;
    if (!ctx) {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : volume;
      master.connect(ctx.destination);

      oceanDuck = ctx.createGain();
      oceanDuck.gain.value = duckLevel;
      oceanDuck.connect(master);

      oceanBus = ctx.createGain();
      oceanBus.gain.value = 0;
      oceanBus.connect(oceanDuck);

      fxBus = ctx.createGain();
      fxBus.gain.value = 0.4;
      fxBus.connect(master);

      const noise = makeNoise(6);
      addWaveLayer(noise, 0.11, -0.5);
      addWaveLayer(noise, 0.07, 0.5);
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  // level: 0 (silent) to 1 (loudest); seconds: how long the fade takes
  function setOcean(level, seconds = 1.5) {
    if (!ctx) return;
    oceanBus.gain.setTargetAtTime(level * 0.45, ctx.currentTime, seconds / 3);
  }

  // A ship's bell: a few sine tones that ring and die away. Rings twice.
  function bell(strikes = 2) {
    if (!ctx) return;
    const partials = [[1, 0.5], [2.0, 0.25], [2.76, 0.18], [5.4, 0.07]];
    for (let s = 0; s < strikes; s++) {
      const t0 = ctx.currentTime + s * 0.6;
      partials.forEach(([ratio, amp]) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = 560 * ratio;
        const env = ctx.createGain();
        const ring = ratio > 2 ? 1.6 : 3.2;
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.exponentialRampToValueAtTime(amp, t0 + 0.008);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + ring);
        osc.connect(env).connect(fxBus);
        osc.start(t0);
        osc.stop(t0 + ring + 0.1);
      });
    }
  }

  // ---------- Volume slider + mute button (bottom-right) ----------
  const controls = document.getElementById('sound-controls');
  const slider = document.getElementById('volume');
  const toggle = document.getElementById('sound-toggle');

  function save() {
    try {
      localStorage.setItem('penjajahan-muted', muted ? '1' : '0');
      localStorage.setItem('penjajahan-volume', String(volume));
    } catch (e) { /* storage blocked */ }
  }

  // Push the current volume / mute to every sound and update the controls
  function applyAll() {
    if (ctx) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.05);
    music.muted = muted;
    applyMusicVolume();

    const silent = muted || volume === 0;
    listeners.forEach(fn => fn(silent ? 0 : volume));
    slider.value = Math.round(volume * 100);
    slider.style.setProperty('--vp', (muted ? 0 : volume * 100) + '%');
    slider.setAttribute('aria-valuetext', silent ? 'Muted' : Math.round(volume * 100) + '%');
    controls.classList.toggle('muted', silent);
    toggle.setAttribute('aria-pressed', String(silent));
    toggle.setAttribute('aria-label', silent ? 'Turn sound on' : 'Mute sound');
  }

  function showControls() {
    controls.hidden = false;
    applyAll();
  }

  slider.addEventListener('input', () => {
    volume = Number(slider.value) / 100;
    if (volume > 0) muted = false;   // moving the slider up turns sound back on
    applyAll();
    save();
  });

  toggle.addEventListener('click', () => {
    if (muted || volume === 0) {
      muted = false;
      if (volume === 0) volume = 0.5;
    } else {
      muted = true;
    }
    applyAll();
    save();
  });

  // For the narrator: the current volume (0 when muted), and a way to hear
  // when the volume slider or mute button changes it
  const listeners = [];
  function level() { return muted ? 0 : volume; }
  function onChange(fn) { listeners.push(fn); }

  return { start, setOcean, setMusic, bell, duck, hush, level, onChange };
})();
