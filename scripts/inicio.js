(function () {
  var ui = window.CC_UI;
  var listaNoticias = document.getElementById("lista-noticias-recentes");
  var semNoticias = document.getElementById("sem-noticias-recentes");
  if (!ui || !listaNoticias) return;

  var noticias = ui.ordenarPorData(ui.lista("CC_NOTICIAS"), "desc").slice(0, 2);
  var secaoLocais = document.getElementById("secao-noticias-locais");
  if (!noticias.length && secaoLocais) secaoLocais.hidden = true;
  noticias.forEach(function (noticia) {
    listaNoticias.appendChild(ui.criarCartaoNoticia(noticia, 3));
  });
  if (semNoticias) semNoticias.hidden = noticias.length > 0;
})();
