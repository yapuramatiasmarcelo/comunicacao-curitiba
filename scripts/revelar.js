(function () {
  var seletor = ".revelar";

  function atraso(el) {
    var pai = el.parentElement;
    if (!pai) return 0;
    var irmaos = pai.querySelectorAll(":scope > " + seletor);
    var i;
    for (i = 0; i < irmaos.length; i += 1) {
      if (irmaos[i] === el) return Math.min(i * 80, 240);
    }
    return 0;
  }

  function marcar(el) {
    el.style.setProperty("--revelar-atraso", atraso(el) + "ms");
    el.classList.add("revelado");
  }

  function preparar(el, observar) {
    if (!el || el.nodeType !== 1 || !el.classList.contains("revelar") || el.dataset.revelar) return;
    el.dataset.revelar = "1";
    if (observar) observar(el);
    else marcar(el);
  }

  function varrer(raiz, observar) {
    if (!raiz || raiz.nodeType !== 1) return;
    if (raiz.classList.contains("revelar")) preparar(raiz, observar);
    if (!raiz.querySelectorAll) return;
    var lista = raiz.querySelectorAll(seletor);
    var i;
    for (i = 0; i < lista.length; i += 1) preparar(lista[i], observar);
  }

  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzido || !window.IntersectionObserver) {
    varrer(document.documentElement, null);
    return;
  }

  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      marcar(entrada.target);
      io.unobserve(entrada.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  function observar(el) {
    io.observe(el);
  }

  varrer(document.documentElement, observar);
  var mudancas = new MutationObserver(function (registros) {
    registros.forEach(function (registro) {
      var i;
      for (i = 0; i < registro.addedNodes.length; i += 1) varrer(registro.addedNodes[i], observar);
    });
  });
  mudancas.observe(document.body, { childList: true, subtree: true });
})();
