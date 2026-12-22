/* Explorador de ofertas por sector (empleo-semanal.html).
   Filtra por sector. Para ver una oferta o la lista completa hay que registrarse:
   abre el mismo formulario de siempre (#semanal-abrir-modal). */
(function () {
  var s = document.querySelector('.ex'); if (!s) return;
  function suscrito() {
    try { var g = JSON.parse(localStorage.getItem('ubuntuEmpleoSuscrito') || 'null'); return !!(g && g.email); } catch (e) { return false; }
  }
  function registro() { var b = document.getElementById('semanal-abrir-modal'); if (b) b.click(); }
  s.querySelectorAll('.ex-tile').forEach(function (b) {
    b.addEventListener('click', function () {
      s.querySelectorAll('.ex-tile').forEach(function (x) { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
      s.querySelectorAll('.ex-panel').forEach(function (p) { p.hidden = p.getAttribute('data-g') !== b.getAttribute('data-g'); });
    });
  });
  s.addEventListener('click', function (e) {
    var a = e.target.closest('.ex-ver');
    if (a && !suscrito()) { e.preventDefault(); registro(); return; }
    if (e.target.closest('.ex-lock__b')) registro();
  });
})();
