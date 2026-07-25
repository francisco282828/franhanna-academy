/* Interruptor de tema claro/oscuro. La preferencia se guarda en localStorage
   y se comparte entre index.html y login.html. El tema inicial ya se aplica
   con el script en linea del <head> para evitar el parpadeo al cargar. */
(function () {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;

  function sync() {
    var isDark = document.documentElement.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }

  btn.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('franlanna-theme', next); } catch (e) { /* modo privado */ }
    sync();
  });

  sync();
})();
