var SiteLib = (function () {
  var LANG_KEY = 'lang';
  var OFFER_END = new Date(2027, 0, 1);
  var LEGACY_SECTIONS = ['#portfolio', '#support', '#contact'];

  function mailAddress() {
    // kept in two parts so the address is not a plain string in the source for scrapers
    return ['vajdagabor1991', 'gmail.com'].join('@');
  }

  function mailtoHref(address, subject, body) {
    var encodedBody = encodeURIComponent(body).replace(/%0A/g, '%0D%0A');
    return 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodedBody;
  }

  function isOfferActive(now) {
    return now.getTime() < OFFER_END.getTime();
  }

  function normalizeLang(value) {
    return value === 'en' ? 'en' : 'hu';
  }

  function readLang(storage) {
    try {
      return normalizeLang(storage.getItem(LANG_KEY));
    } catch (e) {
      return 'hu';
    }
  }

  function saveLang(storage, lang) {
    try {
      storage.setItem(LANG_KEY, normalizeLang(lang));
    } catch (e) {
      // storage blocked: the choice just is not remembered
    }
  }

  function legacyTarget(hash) {
    if (hash === '#about') {
      return 'programming/';
    }
    return LEGACY_SECTIONS.indexOf(hash) !== -1 ? 'programming/' + hash : null;
  }

  return {
    mailAddress: mailAddress,
    mailtoHref: mailtoHref,
    isOfferActive: isOfferActive,
    normalizeLang: normalizeLang,
    readLang: readLang,
    saveLang: saveLang,
    legacyTarget: legacyTarget
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SiteLib;
} else {
  window.SiteLib = SiteLib;
}
