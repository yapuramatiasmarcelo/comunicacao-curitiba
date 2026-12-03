(function () {
  var ui = window.CC_UI;
  var painel = document.getElementById("atividade");
  var ausente = document.getElementById("atividade-ausente");
  if (!ui || !painel || !ausente) return;

  var params = new URLSearchParams(window.location.search);
  var atividade = ui.buscarAtividade(params.get("id"));

  if (!atividade) {
    ausente.hidden = false;
    document.title = "Atividade não encontrada — Comunicação Curitiba";
    return;
  }

  painel.hidden = false;
  document.title = atividade.titulo + " — Comunicação Curitiba";

  var categoria = ui.nomeCategoria(atividade.categoria);
  var kicker = document.getElementById("atividade-categoria");
  if (kicker) {
    kicker.textContent = categoria;
    kicker.hidden = !categoria;
  }
  document.getElementById("atividade-titulo").textContent = atividade.titulo;

  [
    ["data", ui.formatarDataCompleta(atividade.data)],
    ["horario", atividade.horario],
    ["local", atividade.local],
    ["endereco", atividade.endereco],
    ["estaca", ui.nomeEstaca(atividade.estaca)],
    ["publico", atividade.publico]
  ].forEach(function (par) {
    var campo = par[0];
    var texto = String(par[1] || "").trim();
    var linha = document.getElementById("linha-" + campo);
    var destino = document.getElementById("atividade-" + campo);
    if (!linha || !destino) return;
    if (!texto) {
      linha.hidden = true;
      return;
    }
    linha.hidden = false;
    ui.limpar(destino);
    if (campo === "data") {
      destino.appendChild(ui.el("time", { datetime: atividade.data }, texto));
    } else {
      destino.textContent = texto;
    }
  });

  var descricao = document.getElementById("atividade-descricao");
  var tituloDesc = document.getElementById("titulo-descricao");
  var paragrafos = Array.isArray(atividade.descricao) ? atividade.descricao : [atividade.descricao];
  ui.limpar(descricao);
  paragrafos.forEach(function (texto) {
    if (String(texto || "").trim()) descricao.appendChild(ui.el("p", {}, texto));
  });
  if (tituloDesc) tituloDesc.hidden = descricao.childNodes.length === 0;

  var galeria = document.getElementById("atividade-imagens");
  if (galeria && Array.isArray(atividade.imagens)) {
    ui.limpar(galeria);
    atividade.imagens.forEach(function (item) {
      if (!item || !item.src) return;
      var figura = ui.el("figure", { className: "revelar" });
      var imagem = ui.el("img");
      imagem.src = item.src;
      imagem.alt = item.alt || "";
      imagem.loading = "lazy";
      imagem.decoding = "async";
      figura.appendChild(imagem);
      if (item.legenda) figura.appendChild(ui.el("figcaption", {}, item.legenda));
      galeria.appendChild(figura);
    });
    galeria.hidden = galeria.childNodes.length === 0;
  }

  var acoes = document.getElementById("atividade-acoes");
  var mapa = ui.criarLink(atividade.mapa, "Ver no mapa", "botao");
  var inscricao = ui.criarLink(atividade.inscricao, "Fazer inscrição", "botao botao-secundario");
  if (mapa) acoes.appendChild(mapa);
  if (inscricao) acoes.appendChild(inscricao);
  acoes.hidden = !mapa && !inscricao;
})();
