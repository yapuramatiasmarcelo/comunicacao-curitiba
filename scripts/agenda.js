(function () {
  var ui = window.CC_UI;
  var listaEl = document.getElementById("lista-atividades");
  var resumoEl = document.getElementById("resumo-filtros");
  var estacaEl = document.getElementById("filtro-estaca");
  var categoriaEl = document.getElementById("filtro-categoria");
  var limparEl = document.getElementById("limpar-filtros");
  var form = document.getElementById("filtros-agenda");
  if (!ui || !listaEl || !estacaEl || !categoriaEl) return;

  ui.preencherSelect(estacaEl, ui.lista("CC_ESTACAS"));
  ui.preencherSelect(categoriaEl, ui.lista("CC_CATEGORIAS"));

  function render() {
    var itens = ui.filtrarAtividades(ui.lista("CC_ATIVIDADES"), {
      estaca: estacaEl.value,
      categoria: categoriaEl.value
    });
    ui.limpar(listaEl);
    itens.forEach(function (atividade) {
      listaEl.appendChild(ui.criarCartaoAtividade(atividade, 2));
    });
    if (!resumoEl) return;
    if (itens.length === 0) {
      resumoEl.textContent = "Nenhuma atividade encontrada com esses filtros.";
      resumoEl.className = "mensagem-vazia";
      return;
    }
    resumoEl.className = "resumo-filtros";
    resumoEl.textContent = itens.length === 1
      ? "1 atividade encontrada."
      : itens.length + " atividades encontradas.";
  }

  estacaEl.addEventListener("change", render);
  categoriaEl.addEventListener("change", render);
  if (limparEl) {
    limparEl.addEventListener("click", function () {
      estacaEl.value = "";
      categoriaEl.value = "";
      render();
      estacaEl.focus();
    });
  }
  if (form) form.addEventListener("submit", function (evento) { evento.preventDefault(); });
  window.addEventListener("pageshow", render);
  render();
})();
