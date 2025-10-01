  // Always reload and go to home when clicking the header or footer logo
  function setupLogoReload(selector) {
    var logo = document.querySelector(selector);
    if (logo) {
      logo.addEventListener('click', function(e) {
        e.preventDefault();
        // If already on home, force reload. If not, go to home.
        if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '/index.html') {
          window.location.reload();
        } else {
          window.location.href = './index.html';
        }
      });
    }
  }
  setupLogoReload('header .logo');
  setupLogoReload('footer .footer-logo');
(function () {
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  try {
    var mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      ['.card.featured::after', '.logo-holder::before', '.float']
        .forEach(function(sel){
          var els = document.querySelectorAll(sel);
          els.forEach(function(el){ if (el && el.style) el.style.animation = 'none'; });
        });
    }
  } catch (e) {}

  // Reveal on scroll for plan cards
  try {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.cards .card').forEach(function (el, idx) {
      el.classList.add('reveal');
      setTimeout(function(){ observer.observe(el); }, 60 * idx);
    });
  } catch (e) {}
})();


