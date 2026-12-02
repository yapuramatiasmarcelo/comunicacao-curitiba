(function () {
  var ui = window.CC_UI;
  var listaProximas = document.getElementById("lista-proximas");
  var semProximas = document.getElementById("sem-proximas");
  var listaNoticias = document.getElementById("lista-noticias-recentes");
  var semNoticias = document.getElementById("sem-noticias-recentes");
  if (!ui || !listaProximas || !listaNoticias) return;

  var futuras = ui.futuras(ui.lista("CC_ATIVIDADES")).slice(0, 3);
  futuras.forEach(function (atividade) {
    listaProximas.appendChild(ui.criarCartaoAtividade(atividade, 3));
  });
  if (semProximas) semProximas.hidden = futuras.length > 0;

  var noticias = ui.ordenarPorData(ui.lista("CC_NOTICIAS"), "desc").slice(0, 2);
  noticias.forEach(function (noticia) {
    listaNoticias.appendChild(ui.criarCartaoNoticia(noticia, 3));
  });
  if (semNoticias) semNoticias.hidden = noticias.length > 0;
})();
