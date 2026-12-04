(function () {
  'use strict';

  // Mobile navigation drawer
  var toggle = document.querySelector('[data-nav-toggle]');
  var drawer = document.querySelector('[data-mobile-menu]');
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      drawer.hidden = expanded;
      if (!expanded) {
        var firstLink = drawer.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
        toggle.focus();
      }
    });
  }

  // Reveal observer
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-in');
    });
  }

  // Services page category filter
  var filterButtons = document.querySelectorAll('[data-filter-btn]');
  var serviceCards = document.querySelectorAll('[data-service-category]');
  var filterStatus = document.querySelector('[data-filter-status]');

  if (filterButtons.length && serviceCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter-btn');
        filterButtons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });

        var shown = 0;
        serviceCards.forEach(function (card) {
          var cat = card.getAttribute('data-service-category');
          var match = selected === 'all' || cat === selected;
          card.hidden = !match;
          if (match) shown += 1;
        });

        if (filterStatus) {
          filterStatus.textContent = 'Showing ' + shown + (shown === 1 ? ' treatment' : ' treatments');
        }
      });
    });
  }

  // Appointment page: prefill WhatsApp enquiry text if ?service= is present
  var waBooking = document.querySelector('[data-wa-booking]');
  if (waBooking && window.URLSearchParams) {
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('service');
    if (requested) {
      waBooking.href =
        'https://wa.me/919876543210?text=' +
        encodeURIComponent('Hello SmileCraft Dental Clinic, I would like to enquire about ' + requested + '.');
    }
  }
})();
