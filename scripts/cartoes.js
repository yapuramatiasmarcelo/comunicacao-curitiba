(function () {
  var ui = window.CC_UI;
  if (!ui) return;

  ui.criarCartaoAtividade = function (atividade, nivel) {
    var tagTitulo = nivel === 2 ? "h2" : "h3";
    var partes = ui.partesData(atividade.data);
    var article = ui.el("article", { className: "cartao-atividade" });
    var time = ui.el("time", { className: "cartao-data", datetime: atividade.data });
    time.setAttribute("aria-label", ui.formatarData(atividade.data));
    time.appendChild(ui.el("span", { className: "cartao-dia" }, partes.dia));
    time.appendChild(ui.el("span", { className: "cartao-mes" }, partes.mes));
    time.appendChild(ui.el("span", { className: "cartao-ano" }, partes.ano));

    var corpo = ui.el("div", { className: "cartao-corpo" });
    var categoria = ui.nomeCategoria(atividade.categoria);
    if (categoria) corpo.appendChild(ui.el("p", { className: "kicker" }, categoria));
    corpo.appendChild(ui.el(tagTitulo, { className: "cartao-titulo" }, atividade.titulo));
    corpo.appendChild(ui.el("p", { className: "cartao-horario" }, "Horário: " + (atividade.horario || "a confirmar")));

    var local = ui.el("p", { className: "cartao-local" });
    local.appendChild(ui.el("span", { className: "rotulo-inline" }, "Local"));
    local.appendChild(ui.el("strong", {}, atividade.local || "A confirmar"));
    corpo.appendChild(local);
    corpo.appendChild(ui.el("p", { className: "cartao-extra" }, "Estaca: " + ui.nomeEstaca(atividade.estaca)));
    corpo.appendChild(ui.el("p", { className: "cartao-extra" }, "Público: " + (atividade.publico || "A confirmar")));

    var acao = ui.el("div", { className: "cartao-acao" });
    acao.appendChild(ui.el("a", {
      className: "botao botao-pequeno",
      href: "atividade.html?id=" + encodeURIComponent(atividade.id)
    }, "Ver detalhes"));

    article.appendChild(time);
    article.appendChild(corpo);
    article.appendChild(acao);
    return article;
  };

  ui.criarCartaoNoticia = function (noticia, nivel) {
    var tagTitulo = nivel === 2 ? "h2" : "h3";
    var article = ui.el("article", { className: "cartao-noticia" });
    article.appendChild(ui.el("time", { datetime: noticia.data }, ui.formatarData(noticia.data)));
    article.appendChild(ui.el(tagTitulo, {}, noticia.titulo));
    article.appendChild(ui.el("p", {}, noticia.resumo));
    return article;
  };
})();
