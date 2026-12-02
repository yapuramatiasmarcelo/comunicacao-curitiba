(function () {
  var ui = window.CC_UI;
  var listaEl = document.getElementById("lista-noticias");
  var vazia = document.getElementById("sem-noticias");
  if (!ui || !listaEl) return;

  var noticias = ui.ordenarPorData(ui.lista("CC_NOTICIAS"), "desc");
  noticias.forEach(function (noticia) {
    listaEl.appendChild(ui.criarCartaoNoticia(noticia, 2));
  });
  if (vazia) vazia.hidden = noticias.length > 0;
})();
