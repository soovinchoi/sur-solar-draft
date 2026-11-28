// SUR Solar — small, dependency-free site script
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('open', !open);
      document.body.style.overflow = open ? '' : 'hidden';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); document.body.style.overflow = ''; }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) btn.click();
    });
  }

  var header = document.querySelector('.site-header');
  var onScroll = function () { header && header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Draft contact form: validates on the device. Connect a form service (e.g. Formspree) before launch.
  var form = document.getElementById('quote-form');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (input) {
        var valid = input.value.trim() !== '' && (input.type !== 'email' || /.+@.+\..+/.test(input.value));
        input.closest('.field').classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (form.getAttribute('action') === '#') {
        e.preventDefault();
        status.className = 'form-status ' + (ok ? 'ok' : 'err');
        status.textContent = ok ? 'Thanks! (Draft preview: this form is not connected yet.)' : 'Please fill in your name, phone and a valid email.';
      } else if (!ok) {
        e.preventDefault();
        status.className = 'form-status err';
        status.textContent = 'Please fill in your name, phone and a valid email.';
      }
    });
  }
})();
