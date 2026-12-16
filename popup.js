/* =========================================================
   PHOTO POP-UP
   Darkens the screen and floats a photo on top, with its caption and
   credit. Opens when a date or state is clicked (script.js), or when a
   picture in the section under the map is clicked (explore.js).

   The narrator's subtitles stay readable underneath the photo. If there
   is more than one photo, they change by themselves while the narrator
   speaks, until the visitor uses the arrows.

     PhotoPopup.open(names, { start, delay, auto })   names from PICTURES in media.js
     PhotoPopup.close()
     PhotoPopup.isOpen()
   ========================================================= */

const PhotoPopup = (function () {
  const SLIDE_MS = 8000;      // how long each photo stays while the narrator speaks

  const popup = document.createElement('div');
  popup.className = 'photo-popup';
  popup.hidden = true;
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-label', 'Photos');
  popup.innerHTML = `
    <button type="button" class="popup-btn popup-close" aria-label="Close photo">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>
    </button>
    <button type="button" class="popup-btn popup-prev" aria-label="Previous photo">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <button type="button" class="popup-btn popup-next" aria-label="Next photo">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="popup-float"><figure class="popup-photo"></figure></div>`;
  document.body.appendChild(popup);
  const figure = popup.querySelector('.popup-photo');
  const closeBtn = popup.querySelector('.popup-close');

  let names = [];
  let index = 0;
  let openTimer = null;   // waiting to open (while a ship sails in)
  let hideTimer = null;   // fading out
  let slideTimer = null;  // changing photos by itself
  let opener = null;      // where keyboard focus goes back to

  function showPhoto(i) {
    index = (i + names.length) % names.length;
    const p = PICTURES[names[index]];
    const caption = t(p.caption, null, `pic:${names[index]}`);
    const count = names.length > 1 ? `<span class="popup-count">${t('{n} of {total}', { n: index + 1, total: names.length }, '{n} / {total}')}</span>` : '';
    figure.classList.toggle('in-colour', !!p.colour);
    figure.innerHTML = `
      <img src="${pictureUrl(p)}" alt="${caption}">
      <figcaption>${caption}
        <span class="photo-credit">${p.credit}. <a href="${picturePage(p)}" target="_blank" rel="noopener">${t('Wikimedia Commons')}</a></span>
        ${count}
      </figcaption>`;
    // Small old photos are enlarged a little, but not so much that they blur
    const img = figure.querySelector('img');
    img.addEventListener('load', () => {
      if (img.naturalWidth < 480) img.style.width = img.naturalWidth * 1.5 + 'px';
    });
    img.addEventListener('error', () => { img.hidden = true; });
    figure.classList.remove('in');
    figure.getBoundingClientRect();     // restart the fade
    figure.classList.add('in');
  }

  function stopSlides() { clearInterval(slideTimer); }

  function open(list, { start = 0, delay = 0, auto = false } = {}) {
    close();
    if (!list || !list.length) return;
    list.forEach(n => { new Image().src = pictureUrl(PICTURES[n]); });   // load them ahead
    openTimer = setTimeout(() => {
      openTimer = null;
      clearTimeout(hideTimer);
      names = list;
      const active = document.activeElement;
      opener = active && active.matches(':focus-visible') ? active : null;
      popup.classList.toggle('single', names.length < 2);
      showPhoto(start);
      popup.hidden = false;
      popup.getBoundingClientRect();    // let the fade-in start from hidden
      popup.classList.add('shown');
      document.body.classList.add('photo-open');
      hideTooltip();
      closeBtn.focus({ preventScroll: true });
      if (auto && names.length > 1 && !REDUCE_MOTION) {
        slideTimer = setInterval(() => {
          if (Narrator.current()) showPhoto(index + 1);
          else stopSlides();
        }, SLIDE_MS);
      }
    }, delay);
  }

  Language.onChange(() => { if (isOpen()) showPhoto(index); });

  function isOpen() { return popup.classList.contains('shown'); }

  function close() {
    clearTimeout(openTimer);
    stopSlides();
    if (!isOpen()) return;
    popup.classList.remove('shown');
    document.body.classList.remove('photo-open');
    hideTimer = setTimeout(() => { popup.hidden = true; }, 400);
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    else document.activeElement.blur();
    opener = null;
  }

  function step(by) { stopSlides(); showPhoto(index + by); }

  closeBtn.addEventListener('click', close);
  popup.querySelector('.popup-prev').addEventListener('click', () => step(-1));
  popup.querySelector('.popup-next').addEventListener('click', () => step(1));

  // Clicking the dark area closes it; clicking the photo or caption doesn't
  popup.addEventListener('click', e => {
    if (!e.target.closest('button, .popup-photo')) close();
  });

  document.addEventListener('keydown', e => {
    if (!isOpen() || names.length < 2 || e.target.matches('input')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  // The page behind stays still while a photo is open (pinch to zoom still works)
  popup.addEventListener('wheel', e => { if (!e.ctrlKey) e.preventDefault(); }, { passive: false });
  popup.addEventListener('touchmove', e => { if (e.touches.length === 1) e.preventDefault(); }, { passive: false });

  return { open, close, isOpen };
})();
