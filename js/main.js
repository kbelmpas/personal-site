(function () {
  var button = document.getElementById('menu-btn');
  var nav = document.getElementById('top-nav');
  if (!button || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού');
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
})();

(function () {
  var nav = document.getElementById('top-nav');
  var path = window.location.pathname;
  if (!nav || (path !== '/' && path !== '/index.html')) return;

  var map = { services: '/#services', 'resources-teaser': '/resources.html', contact: '/#contact' };
  var links = {};
  Object.keys(map).forEach(function (id) {
    links[id] = nav.querySelector('a[href="' + map[id] + '"]');
  });

  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section'));
  var head = document.querySelector('.site-head');
  if (!sections.length) return;

  function update() {
    var line = (head ? head.offsetHeight : 0) + 40;
    var current = '';
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
    Object.keys(links).forEach(function (id) {
      var link = links[id];
      if (!link) return;
      var on = id === current;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      update();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
