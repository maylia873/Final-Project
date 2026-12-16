/* =========================================================
   EXPLORE
   The "Pictures, videos and reading" section under the story panel.
   What it shows comes from media.js. script.js calls
     Explore.show(key, heading, topic, text)
   every time the year or state changes. It only redraws when the key is a
   new one, so small moves of the slider don't reload pictures or cut off a video.

   A video is just a picture with a play button until it is clicked. Then
   YouTube's player loads, and the music, waves and narrator go quiet.
   ========================================================= */

const Explore = (function () {
  const section = document.getElementById('explore');
  const YT_ORIGIN = 'https://www.youtube-nocookie.com';
  let currentKey = null;
  let currentTopic = null;

  // ---------- Building the section ----------
  function pictureCard(name) {
    const p = PICTURES[name];
    const page = picturePage(p);
    const caption = t(p.caption, null, `pic:${name}`);
    return `<figure class="explore-item${p.colour ? ' in-colour' : ''}">
        <button type="button" class="explore-frame" data-photo="${name}" aria-label="${caption}">
          <img src="${pictureUrl(p)}" alt="" loading="lazy">
        </button>
        <figcaption>${caption}
          <span class="photo-credit">${p.credit}. <a href="${page}" target="_blank" rel="noopener">${t('Wikimedia Commons')}</a></span></figcaption>
      </figure>`;
  }

  function videoCard(name) {
    const v = VIDEOS[name];
    return `<div class="explore-item explore-video">
        <button type="button" class="explore-frame" data-video="${name}" aria-label="Play video: ${v.title}">
          <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy">
          <span class="play-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>
          </span>
          <span class="video-length">${v.length}</span>
        </button>
        <p class="video-title"><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${v.title}</a></p>
        <p class="video-by">${v.by}${v.note ? ` · ${t(v.note)}` : ''}</p>
      </div>`;
  }

  function readLink(title) {
    const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
    return `<li><a href="${url}" target="_blank" rel="noopener">${title}</a></li>`;
  }

  function show(key, heading, topic, text) {
    key += Language.current();     // redraw when the language changes
    if (key === currentKey) return;
    currentKey = key;
    currentTopic = topic;
    closeVideo();
    section.hidden = !topic;
    if (!topic) return;
    const { pictures, videos, read } = topic;
    section.innerHTML = `
      <p class="eyebrow">${t('Pictures, videos and reading')}</p>
      <h2>${heading}</h2>
      ${text ? `<p class="explore-text">${text}</p>` : ''}
      ${pictures.length ? `<h3>${t('Pictures')}</h3><div class="explore-grid">${pictures.map(pictureCard).join('')}</div>` : ''}
      ${videos.length ? `<h3>${t('Videos')}</h3><div class="explore-grid">${videos.map(videoCard).join('')}</div>` : ''}
      <h3>${t('Read more on Wikipedia')}</h3>
      <ul class="explore-read">${read.map(readLink).join('')}</ul>`;
  }

  section.addEventListener('load', e => {
    if (e.target.tagName === 'IMG') e.target.classList.add('loaded');
  }, true);

  // If a picture can't load (no internet, for example), leave just its caption
  section.addEventListener('error', e => {
    if (e.target.tagName === 'IMG') e.target.closest('.explore-frame').classList.add('missing');
  }, true);

  // ---------- Playing a video ----------
  let player = null;   // { card, box, frame } while a video is open

  function openVideo(name, card) {
    const v = VIDEOS[name];
    // YouTube's player doesn't run when index.html is opened straight from the
    // folder (by double-clicking it), so open the video on YouTube instead
    if (location.protocol === 'file:') {
      window.open(`https://www.youtube.com/watch?v=${v.id}`, '_blank', 'noopener');
      return;
    }
    closeVideo();
    Narrator.stop();
    Sound.hush(true);

    const box = document.createElement('div');
    box.className = 'explore-player';
    box.innerHTML = `
      <iframe src="${YT_ORIGIN}/embed/${v.id}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}"
        title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <button type="button" class="back" data-action="close-video">${t('Close video')}</button>`;
    card.classList.add('playing');
    card.prepend(box);
    const frame = box.querySelector('iframe');
    player = { card, box, frame };
    // Ask the player to report when it plays, pauses and ends
    frame.addEventListener('load', () => send({ event: 'listening', id: v.id }));
    box.querySelector('button').focus({ preventScroll: true });
    box.scrollIntoView({ behavior: REDUCE_MOTION ? 'auto' : 'smooth', block: 'center' });
  }

  function closeVideo() {
    if (!player) return;
    player.box.remove();
    player.card.classList.remove('playing');
    player = null;
    Sound.hush(false);
  }

  function send(message) {
    if (player) player.frame.contentWindow.postMessage(JSON.stringify(message), YT_ORIGIN);
  }

  // The music comes back while the video is paused or finished
  window.addEventListener('message', e => {
    if (!player || e.origin !== YT_ORIGIN || e.source !== player.frame.contentWindow) return;
    let data;
    try { data = JSON.parse(e.data); } catch (err) { return; }
    const state = data.event === 'onStateChange' ? data.info : data.info && data.info.playerState;
    if (state === 1) Sound.hush(true);
    else if (state === 0 || state === 2) Sound.hush(false);
  });

  // Starting a narration pauses the video
  Narrator.onChange(key => {
    if (key) send({ event: 'command', func: 'pauseVideo', args: [] });
  });

  section.addEventListener('click', e => {
    const photo = e.target.closest('[data-photo]');
    if (photo) {
      PhotoPopup.open(currentTopic.pictures, { start: currentTopic.pictures.indexOf(photo.dataset.photo) });
      return;
    }
    const open = e.target.closest('[data-video]');
    if (open) { openVideo(open.dataset.video, open.closest('.explore-video')); return; }
    if (e.target.closest('[data-action="close-video"]')) {
      const { card } = player;
      closeVideo();
      card.querySelector('[data-video]').focus();
    }
  });

  return { show };
})();
