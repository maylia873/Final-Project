/* =========================================================
   OPENING SCREENS
   Scroll down through:  1. Sound notice  ->  2. Quote  ->  3. Ship
   "Set sail" on screen 3: the ship sails off to the right, the screens
   fade, and a small ship sails down the Strait of Melaka on the map
   (startVoyage() lives in script.js).
   Esc or "Skip intro" jumps straight to the map.
   ========================================================= */

(function () {
  const opening = document.getElementById('opening');      // holds all three screens
  const screens = [...opening.querySelectorAll('.screen')];
  const intro = document.getElementById('intro');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let started = false;   // true once "Set sail" or "Skip" is pressed

  // How loud the waves are on each screen, and which button gets keyboard focus
  const OCEAN_LEVEL = { 'sound-screen': 0, 'quote-screen': 0.3, 'intro': 0.8 };
  document.body.classList.add('intro-open');

  // ---------- Scrolling between screens ----------
  // Even a small scroll moves a whole screen, so the page never feels stuck.
  let scrollLock = false;
  let lastWheel = 0;

  function currentIndex() {
    return Math.round(opening.scrollTop / opening.clientHeight);
  }

  function goToScreen(index) {
    if (scrollLock || started) return;
    index = Math.max(0, Math.min(screens.length - 1, index));
    if (index === currentIndex()) return;
    scrollLock = true;
    opening.scrollTo({ top: screens[index].offsetTop, behavior: reduceMotion ? 'auto' : 'smooth' });
    unlockWhenQuiet();
  }

  // Trackpads keep sending scroll events for a moment after a swipe;
  // wait until they stop so one swipe moves only one screen.
  function unlockWhenQuiet() {
    setTimeout(() => {
      if (performance.now() - lastWheel < 250) unlockWhenQuiet();
      else scrollLock = false;
    }, 900);
  }

  opening.addEventListener('wheel', e => {
    e.preventDefault();
    lastWheel = performance.now();
    if (Math.abs(e.deltaY) < 1) return;
    goToScreen(currentIndex() + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  document.addEventListener('keydown', e => {
    if (started || !document.body.classList.contains('intro-open')) return;
    if (e.target.closest && e.target.closest('#sound-controls')) return; // let arrow keys move the volume slider
    if (['ArrowDown', 'PageDown'].includes(e.key)) { e.preventDefault(); goToScreen(currentIndex() + 1); }
    if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); goToScreen(currentIndex() - 1); }
  });

  // "Scroll to continue" arrows scroll for you
  opening.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => goToScreen(currentIndex() + 1));
  });

  // ---------- Sound ----------
  // The sound tries to start as soon as the first screen shows (see the observer
  // below). Most browsers block sound until the visitor clicks, taps or presses a
  // key (scrolling with the mouse wheel doesn't count), so if it was blocked it
  // starts on the first one of those instead.
  ['pointerdown', 'keydown', 'touchend'].forEach(type => {
    document.addEventListener(type, () => Sound.start(), { once: true });
  });

  // When a screen scrolls into view: fade its content in and set the waves' volume.
  // On the ship screen, keyboard focus moves to "Set sail".
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || started) return;
      const id = entry.target.id;
      entry.target.classList.add('in-view');
      Sound.start();
      Sound.setOcean(OCEAN_LEVEL[id], id === 'intro' ? 2.5 : 3);
      if (id === 'intro') document.getElementById('set-sail').focus({ preventScroll: true });
    });
  }, { root: opening, threshold: 0.6 });
  screens.forEach(s => observer.observe(s));

  // ---------- Leaving the opening ----------
  // Scroll so the map card sits at the top of the screen
  function scrollToMap() {
    const card = document.querySelector('.map-card');
    window.scrollTo(0, card.getBoundingClientRect().top + window.scrollY - 16);
  }

  function closeAll() {
    opening.hidden = true;
    document.body.classList.remove('intro-open');
    slider.focus({ preventScroll: true });
  }

  function setSail() {
    if (started) return;
    started = true;

    if (reduceMotion) { skip(); return; }

    intro.classList.add('sailing');          // 1. ship sails away (CSS transition)
    Sound.start();
    Sound.setOcean(1, 0.6);                  //    waves surge as it sets off

    setTimeout(() => {                       // 2. fade the screens, show the map
      Sound.setOcean(0.2, 4);                //    sea drops to a quiet background
      Sound.setMusic(0.3, 4);                //    music softens so the map is calm
      document.body.classList.remove('intro-open');
      scrollToMap();
      opening.classList.add('leaving');
      startVoyage();                         // 3. the ship sails into Melaka on the map
    }, 1800);

    setTimeout(closeAll, 2600);
  }

  function skip() {
    started = true;
    Sound.start();
    Sound.setOcean(0.2, 1.5);
    Sound.setMusic(0.3, 1.5);
    closeAll();
    setYear(1511);
  }

  document.getElementById('set-sail').addEventListener('click', setSail);
  document.getElementById('skip-intro').addEventListener('click', skip);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !started && document.body.classList.contains('intro-open')) skip();
  });
})();
