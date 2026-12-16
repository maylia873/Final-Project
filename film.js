/* =========================================================
   MERDEKA FILM
   During the independence narration, when the narrator says "Merdeka!",
   the real film from Stadium Merdeka plays, starting at the first shout.
   The narration carries on over it. Which film and when is set in voices.js
   (INDEPENDENCE.film).

   - The player is loaded when the narration starts, and plays at film.at.
   - The music goes quiet for the shouts. After film.soundUntil the film
     goes silent (its own narrator starts talking) and the music comes back.
   - If YouTube can't play it (no internet, the page opened by double-clicking,
     or an advert first), the film is dropped and the photo stays instead.
   ========================================================= */

const Film = (function () {
  const YT_ORIGIN = 'https://www.youtube-nocookie.com';
  const SHOUT_VOLUME = 0.55;  // the film's loudness next to the narrator (0 to 1)
  const PATIENCE = 6000;      // give up if the film hasn't started after this long, in ms

  let layer = null;           // the dark screen with the player in it
  let frame = null;
  let film = null;            // the settings from voices.js
  let state = 'none';         // none, loaded, starting, showing, dropped
  let playing = false;
  let volume = SHOUT_VOLUME;
  let fade = null;
  let patience = null;

  function send(func, args = []) {
    if (frame) frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), YT_ORIGIN);
  }

  function setVolume() {
    const v = Math.round(Sound.level() * volume * 100);
    send('setVolume', [v]);
    send(v ? 'unMute' : 'mute');
  }

  // Put the player on the page, ready but not playing or visible yet
  function load(settings) {
    film = settings;
    volume = SHOUT_VOLUME;
    playing = false;
    state = 'loaded';
    layer = document.createElement('div');
    layer.className = 'film';
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-label', 'Film of the declaration of independence');
    layer.innerHTML = `
      <button type="button" class="popup-btn popup-close" aria-label="Close film">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>
      </button>
      <figure>
        <iframe src="${YT_ORIGIN}/embed/${film.id}?start=${film.start}&controls=0&rel=0&playsinline=1&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(location.origin)}"
          title="${film.caption}" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe>
        <figcaption>${t(film.caption, null, 'film:caption')}
          <span class="photo-credit">${film.credit}. <a href="https://www.youtube.com/watch?v=${film.id}&t=${film.start}s" target="_blank" rel="noopener">${t('Watch the whole film')}</a></span>
        </figcaption>
      </figure>`;
    layer.inert = true;       // can't be reached until it is showing
    document.body.appendChild(layer);
    frame = layer.querySelector('iframe');
    frame.addEventListener('load', () => {
      frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: film.id }), YT_ORIGIN);
    });
    layer.querySelector('button').addEventListener('click', drop);
    layer.addEventListener('click', e => { if (e.target === layer) drop(); });
  }

  function start() {
    state = 'starting';
    setVolume();
    send('playVideo');
    patience = setTimeout(drop, PATIENCE);
  }

  // The film is really running: swap the photo for it
  function reveal() {
    state = 'showing';
    clearTimeout(patience);
    Sound.hush(true);
    layer.inert = false;
    layer.classList.add('shown');
    document.body.classList.add('photo-open');   // moves the words below the film
    // Keep the photo behind until the film has faded in, so the map doesn't flash through
    setTimeout(() => {
      PhotoPopup.close();
      if (state === 'showing') document.body.classList.add('photo-open');
    }, 800);
  }

  // The shouts are over: fade the film's sound out and bring the music back
  function quieten() {
    Sound.hush(false);
    fade = setInterval(() => {
      volume = Math.max(0, volume - 0.05);
      setVolume();
      if (!volume) clearInterval(fade);
    }, 150);
  }

  // Take the film away; the narration carries on without it
  function drop() {
    clearTimeout(patience);
    clearInterval(fade);
    fade = null;
    if (state === 'showing') {
      Sound.hush(false);
      document.body.classList.remove('photo-open');
    }
    if (layer) {
      const old = layer;
      send('pauseVideo');
      old.inert = true;
      old.classList.remove('shown');
      setTimeout(() => old.remove(), 800);
    }
    layer = frame = null;
    state = 'dropped';
  }

  // The player reports its state and time
  window.addEventListener('message', e => {
    if (!frame || e.origin !== YT_ORIGIN || e.source !== frame.contentWindow) return;
    let data;
    try { data = JSON.parse(e.data); } catch (err) { return; }
    if (data.event === 'onError') { drop(); return; }
    const info = data.info || {};
    if (data.event === 'onStateChange') playing = data.info === 1;
    else if ('playerState' in info) playing = info.playerState === 1;
    const time = info.currentTime;
    if (state === 'starting' && playing && time > film.start + 0.1) reveal();
    if (state === 'showing' && !fade && time > film.soundUntil) quieten();
  });

  // Follow the narrator
  Narrator.onTime((item, seconds) => {
    if (!item.film || location.protocol === 'file:') return;
    if (state === 'none') load(item.film);
    if (state === 'loaded' && seconds >= item.film.at) start();
  });

  Narrator.onChange(() => {     // a narration started, ended or was stopped
    if (layer) drop();
    state = 'none';
  });

  Sound.onChange(() => { if (state === 'starting' || state === 'showing') setVolume(); });

  return { close: drop, isOpen: () => state === 'showing' };
})();
