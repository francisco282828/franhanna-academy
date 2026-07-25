/* Comportamiento del formulario de acceso.
   Esta pagina es una maqueta de diseno: no envia credenciales a ningun servidor. */
(function () {
  var toggle = document.getElementById('togglePass');
  var password = document.getElementById('password');

  if (toggle && password) {
    toggle.addEventListener('click', function () {
      var willShow = password.type === 'password';
      password.type = willShow ? 'text' : 'password';
      toggle.textContent = willShow ? 'Ocultar' : 'Ver';
      toggle.setAttribute('aria-pressed', String(willShow));
      password.focus();
    });
  }

  var form = document.getElementById('loginForm');
  var btn = document.getElementById('loginBtn');

  if (form && btn) {
    var pending = null;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (pending) return;
      var original = btn.textContent;
      btn.textContent = 'Esto es una maqueta de diseno';
      pending = setTimeout(function () {
        btn.textContent = original;
        pending = null;
      }, 2400);
    });
  }
})();
