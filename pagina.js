(function () {
  var raiz = document.currentScript.src, ingles = document.documentElement.lang === 'en';
  var guardado = {};
  try { guardado = JSON.parse(localStorage.getItem('pasos') || '{}'); } catch (e) {}
  function guardar() { try { localStorage.setItem('pasos', JSON.stringify(guardado)); } catch (e) {} }

  var esIphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  var esCelu = esIphone || /Android/.test(navigator.userAgent);
  document.querySelectorAll('[data-celu]').forEach(function (e) { e.hidden = !esCelu; });

  document.querySelector('.idioma').addEventListener('click', function () { guardado.idioma = this.lang; guardar(); });

  // La dirección guarda la elección: #iphone, #android, #windows o #mac.
  var idioma = document.querySelector('.idioma'), otra = idioma.getAttribute('href');
  function mostrar() {
    var vista = location.hash.slice(1);
    if (!/^(iphone|android|windows|mac)$/.test(vista)) vista = 'inicio';
    document.querySelectorAll('[data-vista]').forEach(function (e) { e.hidden = e.dataset.vista.split(' ').indexOf(vista) < 0; });
    document.querySelectorAll('[data-para]').forEach(function (e) { e.hidden = e.dataset.para !== vista; });
    idioma.href = otra + (vista === 'inicio' ? '' : '#' + vista);
    scrollTo(0, 0);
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

  fetch(new URL('apps.json', raiz)).then(function (r) { return r.json(); }).then(function (f) {
    var v = f.apps[0].versions[0], p = document.getElementById('version');
    var fecha = new Date(v.date).toLocaleDateString(ingles ? 'en-US' : 'es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
    p.textContent = ingles ? 'Version ' + v.version + ', ' + fecha : 'Versión ' + v.version + ', del ' + fecha;
    p.hidden = false;
    document.querySelectorAll('[data-ipa]').forEach(function (a) { a.href = v.downloadURL; });
  }).catch(function () {});
})();
