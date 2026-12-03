(function () {
  var ui = window.CC_UI;
  var listaEl = document.getElementById("lista-noticias");
  var vazia = document.getElementById("sem-noticias");
  if (!ui || !listaEl) return;

  function urlOficial(valor) {
    try {
      var destino = new URL(valor);
      return destino.protocol === "https:" && destino.hostname === "noticias-br.aigrejadejesuscristo.org" && destino.pathname !== "/";
    } catch (erro) {
      return false;
    }
  }

  function urlImagem(valor) {
    try {
      var destino = new URL(valor);
      var permitidos = {
        "noticias-br.aigrejadejesuscristo.org": true,
        "newsroom.churchofjesuschrist.org": true,
        "www.churchofjesuschrist.org": true,
        "assets.churchofjesuschrist.org": true
      };
      return destino.protocol === "https:" && permitidos[destino.hostname] && /\.(jpe?g|png|webp|gif|avif)$/i.test(destino.pathname);
    } catch (erro) {
      return false;
    }
  }

  function cartaoIgreja(item) {
    var article = ui.el("article", { className: "cartao-noticia-igreja revelar" });
    var movimento = ui.el("div", { className: "cartao-movimento" });
    var corpo = ui.el("div", { className: "cartao-noticia-corpo" });
    var link = ui.el("a", {
      href: item.url,
      target: "_blank",
      rel: "noopener noreferrer"
    }, "Ler na Sala de Imprensa");
    if (urlImagem(item.imagem)) {
      var imagem = ui.el("img", { src: item.imagem, alt: "", loading: "lazy", decoding: "async" });
      var midia = ui.el("div", { className: "cartao-midia" });
      imagem.addEventListener("error", function () { midia.remove(); });
      midia.appendChild(imagem);
      movimento.appendChild(midia);
    }
    corpo.appendChild(ui.el("time", { datetime: item.data }, ui.formatarData(item.data)));
    corpo.appendChild(ui.el("h2", {}, item.titulo));
    link.appendChild(ui.el("span", { className: "somente-leitor" }, " (abre em uma nova aba)"));
    corpo.appendChild(link);
    movimento.appendChild(corpo);
    article.appendChild(movimento);
    return article;
  }

  var locais = ui.ordenarPorData(ui.lista("CC_NOTICIAS"), "desc");
  locais.forEach(function (noticia) {
    listaEl.appendChild(ui.criarCartaoNoticia(noticia, 2));
  });

  var pacote = window.CC_NOTICIAS_IGREJA;
  var igreja = pacote && Array.isArray(pacote.noticias) ? pacote.noticias : [];
  var oficiais = 0;
  igreja.forEach(function (item) {
    if (!item || !item.titulo || !/^\d{4}-\d{2}-\d{2}$/.test(item.data) || !urlOficial(item.url)) return;
    listaEl.appendChild(cartaoIgreja(item));
    oficiais += 1;
  });

  if (vazia) vazia.hidden = locais.length + oficiais > 0;
})();
