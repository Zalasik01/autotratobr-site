(function () {
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var topo = document.querySelector('.topo');
  function aoRolar() {
    if (topo) topo.classList.toggle('rolou', window.scrollY > 8);
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  if (reduz || !('IntersectionObserver' in window)) return;
  var itens = document.querySelectorAll('.passo, .rec, .marco');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visivel');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  itens.forEach(function (el) {
    el.classList.add('espera');
    io.observe(el);
  });
})();
