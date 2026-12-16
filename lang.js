/* Taalkeuze (NL / EN / PT / ES) linksonder. Vertaalt de pagina via Google Translate.
   Voor Nederlandse bezoekers wordt niets van Google geladen: het script komt pas
   bij een gekozen taal (cookie "googtrans"). */
(function () {
  var LANGS = [['nl', 'NL', 'Nederlands'], ['en', 'EN', 'English'], ['pt', 'PT', 'Português'], ['es', 'ES', 'Español']];

  function cur() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/nl\/([a-z]{2})/);
    return m && (m[1] === 'en' || m[1] === 'pt' || m[1] === 'es') ? m[1] : 'nl';
  }
  function setCookie(v) {
    var host = location.hostname, parts = host.split('.'), base = parts.length > 1 ? '.' + parts.slice(-2).join('.') : host;
    var exp = v ? '' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT';
    var val = v ? '/nl/' + v : '';
    [null, host, base].forEach(function (d) {
      document.cookie = 'googtrans=' + val + ';path=/' + (d ? ';domain=' + d : '') + exp + ';SameSite=Lax';
    });
  }

  var FLAGS = {
    nl: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 6"><path fill="#21468B" d="M0 0h9v6H0z"/><path fill="#fff" d="M0 0h9v4H0z"/><path fill="#AE1C28" d="M0 0h9v2H0z"/></svg>',
    en: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30"><clipPath id="t"><path d="M30 15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path fill="#012169" d="M0 0v30h60V0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path clip-path="url(#t)" stroke="#C8102E" stroke-width="4" d="M0 0l60 30M60 0L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg>',
    pt: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20"><path fill="#FF0000" d="M0 0h30v20H0z"/><path fill="#006600" d="M0 0h12v20H0z"/><circle cx="12" cy="10" r="4" fill="#FFCC00"/></svg>',
    es: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><path fill="#AA151B" d="M0 0h3v2H0z"/><path fill="#F1BF00" d="M0 .5h3v1H0z"/></svg>'
  };
  function flagUrl(c) { return 'url("data:image/svg+xml,' + encodeURIComponent(FLAGS[c]) + '")'; }

  var style = document.createElement('style');
  style.textContent =
    '.tp-lang{position:fixed;left:18px;bottom:18px;z-index:999998;display:flex;align-items:center;gap:5px;padding:4px;background:#fff;border:1px solid rgba(28,27,25,.12);border-radius:999px;box-shadow:0 8px 22px rgba(0,0,0,.18);font:800 10px/1 Manrope,system-ui,sans-serif}' +
    '.tp-lang button{position:relative;width:32px;height:32px;padding:0;border:0;border-radius:50%;cursor:pointer;background-color:#eee;background-size:cover;background-position:center;display:flex;align-items:center;justify-content:center;font:inherit}' +
    '.tp-lang button .tp-t{background:#fff;color:#1C1B19;padding:3px 5px;border-radius:999px;letter-spacing:.04em;line-height:1;box-shadow:0 1px 3px rgba(0,0,0,.12)}' +
    '.tp-lang button:hover{filter:brightness(1.06)}' +
    '.tp-lang .tp-cur{box-shadow:0 0 0 1.5px #fff,0 0 0 3px #1C1B19}.tp-lang:not(.open) .tp-cur{box-shadow:none}' +
    '.tp-lang .tp-opt{display:none}.tp-lang.open .tp-opt{display:flex}' +
    '@media(max-width:768px){.tp-lang{left:12px;bottom:12px}.tp-lang button{width:30px;height:30px}}' +
    'body{top:0!important}.skiptranslate>iframe,.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}' +
    '#google_translate_element{display:none}.goog-text-highlight{background:none!important;box-shadow:none!important}';
  document.head.appendChild(style);

  var active = cur();
  var bar = document.createElement('div');
  bar.className = 'tp-lang notranslate';
  bar.setAttribute('translate', 'no');
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Taal / Language / Idioma');
  var cb = document.createElement('button');
  cb.type = 'button';
  cb.className = 'tp-cur';
  cb.innerHTML = '<span class="tp-t">' + active.toUpperCase() + '</span>';
  cb.style.backgroundImage = flagUrl(active);
  cb.setAttribute('aria-haspopup', 'true');
  cb.setAttribute('aria-expanded', 'false');
  cb.title = 'Taal / Language / Idioma';
  cb.addEventListener('click', function (e) {
    e.stopPropagation();
    var o = bar.classList.toggle('open');
    cb.setAttribute('aria-expanded', String(o));
  });
  bar.appendChild(cb);
  LANGS.forEach(function (l) {
    if (l[0] === active) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tp-opt';
    b.innerHTML = '<span class="tp-t">' + l[1] + '</span>';
    b.style.backgroundImage = flagUrl(l[0]);
    b.title = l[2];
    b.setAttribute('lang', l[0]);
    b.addEventListener('click', function () {
      setCookie(l[0] === 'nl' ? '' : l[0]);
      location.reload();
    });
    bar.appendChild(b);
  });
  document.addEventListener('click', function (e) {
    if (!bar.contains(e.target)) { bar.classList.remove('open'); cb.setAttribute('aria-expanded', 'false'); }
  });
  document.body.appendChild(bar);

  if (active !== 'nl') {
    // Google vertaalt "TermijnPartner" soms verkeerd (Termiepartner, Term Partner).
    // Zonder markering vertaalt Google zinnen het best, daarom herstellen we de naam achteraf.
    var FIX = /term(?:ij|ie)?\s?partner/gi;
    var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
    var fixNode = function (n) {
      var v = n.nodeValue;
      if (!v || !/term(?:ij|ie)?\s?partner/i.test(v)) return;
      var nv = v.replace(FIX, function (m, off, str) {
        if (/[@.\/]/.test(str.charAt(off - 1)) || /^\.nl/i.test(str.substr(off + m.length, 3))) return m;
        return m === m.toUpperCase() ? 'TERMIJNPARTNER' : 'TermijnPartner';
      });
      if (nv !== v) n.nodeValue = nv;
    };
    var fixTree = function (root) {
      if (root.nodeType === 3) { fixNode(root); return; }
      if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { if (!SKIP[n.parentNode.nodeName]) fixNode(n); }
    };
    var fixTitle = function () {
      var t = document.title.replace(FIX, function (m) { return 'TermijnPartner'; });
      if (t !== document.title) document.title = t;
    };
    // Logo's waar "Termijn" en "Partner" in aparte elementen staan: niet vertalen
    [].forEach.call(document.querySelectorAll('a,p,span,div'), function (el) {
      if (/^\s*termijn\s?partner\s*$/i.test(el.textContent)) el.setAttribute('translate', 'no');
    });
    fixTree(document.body);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') fixTree(m.target);
        else [].forEach.call(m.addedNodes, fixTree);
      });
      fixTitle();
    }).observe(document, { childList: true, subtree: true, characterData: true });
    var holder = document.createElement('div');
    holder.id = 'google_translate_element';
    document.body.appendChild(holder);
    window.tpTranslateInit = function () {
      new google.translate.TranslateElement({ pageLanguage: 'nl', includedLanguages: 'nl,en,pt,es', autoDisplay: false }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=tpTranslateInit';
    s.async = true;
    document.body.appendChild(s);
  }
})();
