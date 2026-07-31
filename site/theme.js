// Shared across every page. The pre-paint theme application is inlined in each
// <head> so there's no flash; this file only handles the toggle and the year.
(function () {
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var root = document.documentElement;
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('okie-theme', next); } catch (e) {}
    });
  }

  var y = String(new Date().getFullYear());
  document.querySelectorAll('.year').forEach(function (el) { el.textContent = y; });
})();
