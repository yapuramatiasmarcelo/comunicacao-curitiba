(function () {
  var ui = window.CC_UI;
  var listaEl = document.getElementById("lista-atividades");
  if (!ui || !listaEl) return;

  function render() {
    var itens = ui.lista("CC_ATIVIDADES").slice().sort(function (a, b) {
      return String(a.data).localeCompare(String(b.data));
    });
    ui.limpar(listaEl);
    if (!itens.length) {
      listaEl.appendChild(ui.el("p", { className: "mensagem-vazia" }, "Nenhuma atividade na agenda."));
      return;
    }
    itens.forEach(function (atividade) {
      listaEl.appendChild(ui.criarCartaoAtividade(atividade, 2));
    });
  }

  render();
})();
