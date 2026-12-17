// Language selector: Google Translate, loaded only once a visitor picks a language.
(function () {
  var HOST = location.hostname.replace(/^www\./, '');
  function current() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : 'en';
  }
  function setCookie(v) {
    var exp = v ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    var val = 'googtrans=' + (v ? '/en/' + v : '') + exp + '; path=/';
    document.cookie = val;
    document.cookie = val + '; domain=' + HOST;
    document.cookie = val + '; domain=.' + HOST;
  }
  // keep names (brand, BBL clubs) in English
  var KEEP = '.mark, .bar h1, .pill, .site-lang';
  var CLUBS = /^(?:(?:adelaide|brisbane|hobart|melbourne|perth|sydney)\s+)?(?:strikers|heat|hurricanes|renegades|stars|scorchers|sixers|thunder)$/i;
  function keep(root) {
    if (!root.querySelectorAll) return;
    root.querySelectorAll(KEEP).forEach(function (el) { el.classList.add('notranslate'); });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue.trim();
      if (t && t.length < 60 && t.split(/\s+v(?:s\.?)?\s+/i).every(function (x) { return CLUBS.test(x.trim()); }) && n.parentElement) n.parentElement.classList.add('notranslate');
    }
  }
  function start() {
    var sel = document.getElementById('site-lang-select');
    if (!sel) return;
    var lang = current();
    sel.value = [].some.call(sel.options, function (o) { return o.value === lang; }) ? lang : 'en';
    var code = document.querySelector('.site-lang-code');
    if (code) code.textContent = sel.value.slice(0, 2).toUpperCase();
    sel.addEventListener('change', function () {
      setCookie(sel.value === 'en' ? '' : sel.value);
      location.reload();
    });
    if (lang === 'en') return;
    document.documentElement.lang = lang;
    keep(document);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { keep(n);  } }); });
    }).observe(document.body, { childList: true, subtree: true });
    window.googleTranslateInit = function () {
      new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
    };
    // if Google doesn't offer the chosen language, go back to English
    var tries = 0, check = setInterval(function () {
      var combo = document.querySelector('.goog-te-combo');
      if (combo && combo.options.length > 1) {
        clearInterval(check);
        if (![].some.call(combo.options, function (o) { return o.value === lang; })) { setCookie(''); location.reload(); }
      } else if (++tries > 40) clearInterval(check);
    }, 250);
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateInit';
    s.async = true;
    document.head.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
