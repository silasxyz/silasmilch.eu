(function () {
  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  var links = document.querySelectorAll('.nav-links a');
  var revealItems = document.querySelectorAll('.reveal');
  var sections = document.querySelectorAll('main section[id]');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (item) {
        item.classList.remove('active');
      });
      link.classList.add('active');
      if (navLinks) {
        navLinks.classList.remove('open');
      }
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Menü öffnen');
      }
    });
  });

  function reveal() {
    var point = window.innerHeight - 120;
    revealItems.forEach(function (item) {
      if (item.getBoundingClientRect().top < point) {
        item.classList.add('active-reveal');
      }
    });
  }

  function updateActiveSection() {
    var position = window.scrollY + 180;
    sections.forEach(function (section) {
      if (position >= section.offsetTop && position < section.offsetTop + section.offsetHeight) {
        links.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + section.id);
        });
      }
    });
  }

  window.addEventListener('scroll', function () {
    reveal();
    updateActiveSection();
  });
  window.addEventListener('resize', reveal);
  reveal();
  updateActiveSection();
})();
