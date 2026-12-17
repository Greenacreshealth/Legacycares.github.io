// Header style on scroll, mobile menu, footer year
(function () {
  var header = document.getElementById('site-header');
  var isHome = document.body.classList.contains('home');
  function setHeader() {
    if (!header) return;
    var solid = !isHome || window.scrollY > 40 || (nav && nav.classList.contains('open'));
    header.classList.toggle('solid', solid);
  }

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      setHeader();
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        setHeader();
      }
    });
  }

  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
