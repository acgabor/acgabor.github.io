(function () {
  var storage = null;
  try {
    storage = window.localStorage;
  } catch (e) {
    // storage blocked: the page just stays Hungarian
  }

  // old single-page links (/#portfolio, /#support, ...) now live under /programming/
  var target = SiteLib.legacyTarget(location.hash);
  if (target) {
    location.replace(target);
    return;
  }

  var root = document.documentElement;
  root.lang = SiteLib.readLang(storage);

  document.addEventListener('DOMContentLoaded', function () {
    var switcher = document.querySelector('.langs');
    var buttons = document.querySelectorAll('[data-set-lang]');

    function refresh() {
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.setLang === root.lang));
      });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        root.lang = SiteLib.normalizeLang(b.dataset.setLang);
        SiteLib.saveLang(storage, root.lang);
        refresh();
      });
    });

    switcher.hidden = false;
    refresh();
  });
})();
