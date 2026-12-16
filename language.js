/* =========================================================
   LANGUAGE SWITCH (English / 한국어)
   The button sits above the volume slider. The choice is remembered.
   The Korean texts are in korean.js. The narrator's voice stays English;
   the subtitles change language.

     t(text, vars, key)      the text in the current language.
                             vars fills in {year} and so on;
                             key is its name in korean.js (the text itself if left out)
     Language.subtitles(…)   the Korean lines for a narration, or null
     Language.onChange(fn)   called after the language changes
   Texts written in index.html carry data-i18n="their name in korean.js".
   ========================================================= */

const Language = (function () {
  const button = document.getElementById('language');
  const fixedTexts = [...document.querySelectorAll('[data-i18n]')];
  const english = new Map(fixedTexts.map(node => [node, node.innerHTML]));
  const englishTitle = document.title;
  const listeners = [];

  let lang = 'en';
  try {
    if (localStorage.getItem('penjajahan-language') === 'ko') lang = 'ko';
  } catch (e) { /* storage blocked */ }

  function translate(text, vars, key = text) {
    let out = (lang === 'ko' && KO[key]) || text;
    Object.entries(vars || {}).forEach(([name, value]) => { out = out.replaceAll(`{${name}}`, value); });
    return out;
  }

  // Narrations are named after their recording, or after their date if there is none
  function subtitles(item, key, count) {
    if (lang !== 'ko') return null;
    const name = item.voice ? item.voice.split('/').pop().replace('.mp3', '') : key;
    const lines = KO_SUBTITLES[name];
    return lines && lines.length === count ? lines : null;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.title = translate(englishTitle, null, 'page:title');
    fixedTexts.forEach(node => {
      node.innerHTML = translate(english.get(node), null, node.dataset.i18n);
    });
    button.textContent = lang === 'ko' ? 'English' : '한국어';
    button.lang = lang === 'ko' ? 'en' : 'ko';
  }

  button.addEventListener('click', () => {
    lang = lang === 'ko' ? 'en' : 'ko';
    try { localStorage.setItem('penjajahan-language', lang); } catch (e) { /* storage blocked */ }
    apply();
    listeners.forEach(fn => fn());
  });

  apply();

  return { translate, subtitles, current: () => lang, onChange: fn => listeners.push(fn) };
})();

const t = Language.translate;
