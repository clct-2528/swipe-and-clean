(function () {
  var raiz = document.currentScript.src, ingles = document.documentElement.lang === 'en';
  var guardado = {};
  try { guardado = JSON.parse(localStorage.getItem('pasos') || '{}'); } catch (e) {}
  function guardar() { try { localStorage.setItem('pasos', JSON.stringify(guardado)); } catch (e) {} }

  var esIphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  var esCelu = esIphone || /Android/.test(navigator.userAgent);
  document.querySelectorAll('[data-celu]').forEach(function (e) { e.hidden = !esCelu; });
  document.querySelectorAll('[data-compu]').forEach(function (e) { e.hidden = esCelu; });

  document.querySelector('.idioma').addEventListener('click', function () { guardado.idioma = this.lang; guardar(); });

  var versiones = {};
  function pintarVersion(vista) {
    var v = versiones[vista === 'android' ? 'android' : 'iphone'], p = document.getElementById('version');
    p.hidden = !v || vista === 'inicio';
    if (p.hidden) return;
    var fecha = new Date(v.date).toLocaleDateString(ingles ? 'en-US' : 'es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
    p.textContent = ingles ? 'Version ' + v.version + ', ' + fecha : 'Versión ' + v.version + ', del ' + fecha;
  }
  function traer(archivo, leer, cual, botones) {
    fetch(new URL(archivo, raiz)).then(function (r) { return r.json(); }).then(function (f) {
      versiones[cual] = leer(f);
      document.querySelectorAll(botones).forEach(function (a) { a.href = versiones[cual].downloadURL; });
      mostrar(true);
    }).catch(function () {});
  }

  // La dirección guarda la elección: #iphone, #android, #windows o #mac.
  var idioma = document.querySelector('.idioma'), otra = idioma.getAttribute('href');
  function mostrar(quieto) {
    var vista = location.hash.slice(1);
    if (!/^(iphone|android|windows|mac)$/.test(vista)) vista = 'inicio';
    document.querySelectorAll('[data-vista]').forEach(function (e) { e.hidden = e.dataset.vista.split(' ').indexOf(vista) < 0; });
    document.querySelectorAll('[data-para]').forEach(function (e) { e.hidden = e.dataset.para !== vista; });
    pintarVersion(vista);
    idioma.href = otra + (vista === 'inicio' ? '' : '#' + vista);
    if (quieto !== true) scrollTo(0, 0);
  }
  addEventListener('hashchange', mostrar);
  mostrar();

  document.querySelectorAll('[data-ir]').forEach(function (a) {
    a.addEventListener('click', function (ev) { ev.preventDefault(); document.getElementById(a.dataset.ir).scrollIntoView(); });
  });

  document.querySelectorAll('.pasos input').forEach(function (c) {
    function pintar() { c.closest('li').classList.toggle('hecho', c.checked); }
    c.checked = !!guardado[c.id]; pintar();
    c.addEventListener('change', function () { guardado[c.id] = c.checked; guardar(); pintar(); });
  });

  traer('apps.json', function (f) { return f.apps[0].versions[0]; }, 'iphone', '[data-ipa]');
  traer('android.json', function (f) { return f; }, 'android', '[data-apk]');
})();
