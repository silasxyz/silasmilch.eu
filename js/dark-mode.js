(function () {
  var toggleBtn = document.getElementById('dark-mode-toggle');
  var storageKey = 'darkMode';

  function isDarkMode() {
    return document.documentElement.classList.contains('dark-mode');
  }

  function updateButton() {
    if (!toggleBtn) return;
    var dark = isDarkMode();
    var icon = toggleBtn.querySelector('span');
    if (icon) {
      icon.innerHTML = dark ? '&#9728;' : '&#9790;';
    }
    toggleBtn.setAttribute('aria-label', dark ? 'Hellen Modus aktivieren' : 'Dunkelmodus aktivieren');
    toggleBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  function setDarkMode(enabled) {
    document.documentElement.classList.toggle('dark-mode', enabled);
    try {
      localStorage.setItem(storageKey, enabled ? 'true' : 'false');
    } catch (e) {}
    updateButton();
  }

  if (toggleBtn) {
    updateButton();
    toggleBtn.addEventListener('click', function () {
      setDarkMode(!isDarkMode());
    });
  }
})();
