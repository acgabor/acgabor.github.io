(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var address = SiteLib.mailAddress();

    document.querySelectorAll('[data-mail]').forEach(function (link) {
      link.href = SiteLib.mailtoHref(address, link.dataset.subject || '', link.dataset.body || '');
    });

    document.querySelectorAll('[data-mail-text]').forEach(function (el) {
      el.textContent = address;
    });
  });
})();
