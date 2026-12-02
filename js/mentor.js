(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var active = SiteLib.isOfferActive(new Date());

    document.querySelectorAll('[data-offer]').forEach(function (el) {
      el.hidden = !active;
    });

    document.querySelectorAll('[data-cta-label]').forEach(function (el) {
      el.textContent = active ? el.dataset.labelActive : el.dataset.labelAfter;
    });

    document.querySelectorAll('#mentorMenu a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        $('#mentorMenu').collapse('hide');
      });
    });
  });
})();
