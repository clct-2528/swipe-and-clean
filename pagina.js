(function () {
  var raiz = document.currentScript.src, ingles = document.documentElement.lang === 'en';
  var guardado = {};
  try { guardado = JSON.parse(localStorage.getItem('pasos') || '{}'); } catch (e) {}
  function guardar() { try { localStorage.setItem('pasos', JSON.stringify(guardado)); } catch (e) {} }

  var esIphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  document.getElementById('agregar').hidden = !esIphone;
  document.getElementById('agregar-no').hidden = esIphone;
  document.getElementById('qr').hidden = esIphone;

  document.querySelector('.idioma').addEventListener('click', function () { guardado.idioma = this.lang; guardar(); });

  function elegir(cual) {
    document.querySelectorAll('[data-para]').forEach(function (e) { e.hidden = e.dataset.para !== cual; });
    document.querySelectorAll('[data-elegir]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.elegir === cual); });
    guardado.compu = cual;
  }
  document.querySelectorAll('[data-elegir]').forEach(function (b) {
    b.addEventListener('click', function () { elegir(b.dataset.elegir); guardar(); });
  });
  elegir(guardado.compu || (/Macintosh/.test(navigator.userAgent) && !esIphone ? 'mac' : 'windows'));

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
    document.getElementById('ipa').href = v.downloadURL;
  }).catch(function () {});
})();
