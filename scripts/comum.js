(function () {
  function lista(nome) {
    var valor = window[nome];
    return Array.isArray(valor) ? valor : [];
  }

  function porId(itens, id) {
    var i;
    for (i = 0; i < itens.length; i += 1) {
      if (itens[i].id === id) return itens[i];
    }
    return null;
  }

  function parseData(iso) {
    var partes = String(iso || "").split("-");
    var ano = Number(partes[0]);
    var mes = Number(partes[1]);
    var dia = Number(partes[2]);
    if (!ano || !mes || !dia) return null;
    return new Date(ano, mes - 1, dia);
  }

  function isoLocal(data) {
    var mes = String(data.getMonth() + 1);
    var dia = String(data.getDate());
    if (mes.length < 2) mes = "0" + mes;
    if (dia.length < 2) dia = "0" + dia;
    return data.getFullYear() + "-" + mes + "-" + dia;
  }

  function formatarData(iso) {
    var data = parseData(iso);
    if (!data) return "";
    return new Intl.DateTimeFormat("pt-BR", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(data);
  }

  function formatarDataCompleta(iso) {
    var data = parseData(iso);
    if (!data) return "";
    return new Intl.DateTimeFormat("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(data);
  }

  function partesData(iso) {
    var data = parseData(iso);
    if (!data) return { dia: "--", mes: "", ano: "" };
    var mes = new Intl.DateTimeFormat("pt-BR", { month: "short" }).format(data).replace(".", "");
    var dia = String(data.getDate());
    if (dia.length < 2) dia = "0" + dia;
    return { dia: dia, mes: mes, ano: String(data.getFullYear()) };
  }

  function ordenarPorData(itens, direcao) {
    var fator = direcao === "desc" ? -1 : 1;
    return itens.slice().sort(function (a, b) {
      if (a.data === b.data) {
        return String(a.titulo).localeCompare(String(b.titulo), "pt-BR");
      }
      if (a.data < b.data) return -1 * fator;
      if (a.data > b.data) return 1 * fator;
      return 0;
    });
  }

  function futuras(itens, hoje) {
    var limite = hoje || isoLocal(new Date());
    return ordenarPorData(itens.filter(function (item) {
      return item.data >= limite;
    }));
  }

  function filtrarAtividades(itens, filtros) {
    var estaca = filtros && filtros.estaca ? filtros.estaca : "";
    var categoria = filtros && filtros.categoria ? filtros.categoria : "";
    return ordenarPorData(itens.filter(function (item) {
      return (!estaca || item.estaca === estaca) && (!categoria || item.categoria === categoria);
    }));
  }

  function buscarAtividade(id) {
    if (!id) return null;
    return porId(lista("CC_ATIVIDADES"), id);
  }

  function nomeEstaca(id) {
    var estaca = porId(lista("CC_ESTACAS"), id);
    return estaca ? estaca.nome : "Estaca não informada";
  }

  function nomeCategoria(id) {
    var categoria = porId(lista("CC_CATEGORIAS"), id);
    return categoria ? categoria.nome : "";
  }

  function urlSegura(valor) {
    var url = String(valor || "").trim();
    if (!url) return "";
    if (/^https?:\/\//i.test(url)) return url;
    if (/^[a-z0-9][a-z0-9./-]*$/i.test(url) && url.indexOf("..") === -1) return url;
    return "";
  }

  function limpar(elemento) {
    while (elemento.firstChild) elemento.removeChild(elemento.firstChild);
  }

  function el(tag, atributos, texto) {
    var no = document.createElement(tag);
    if (atributos) {
      Object.keys(atributos).forEach(function (chave) {
        if (chave === "className") no.className = atributos[chave];
        else no.setAttribute(chave, atributos[chave]);
      });
    }
    if (texto != null) no.textContent = texto;
    return no;
  }

  function criarLink(url, texto, classe) {
    var segura = urlSegura(url);
    if (!segura) return null;
    var ancora = el("a", { className: classe || "botao", href: segura }, texto);
    if (/^https?:\/\//i.test(segura)) {
      ancora.setAttribute("target", "_blank");
      ancora.setAttribute("rel", "noopener noreferrer");
      ancora.appendChild(el("span", { className: "somente-leitor" }, " (abre em uma nova aba)"));
    }
    return ancora;
  }

  function preencherSelect(select, itens) {
    itens.slice().sort(function (a, b) {
      return String(a.nome).localeCompare(String(b.nome), "pt-BR");
    }).forEach(function (item) {
      var option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.nome;
      select.appendChild(option);
    });
  }

  window.CC_UI = {
    lista: lista,
    formatarData: formatarData,
    formatarDataCompleta: formatarDataCompleta,
    partesData: partesData,
    ordenarPorData: ordenarPorData,
    futuras: futuras,
    filtrarAtividades: filtrarAtividades,
    buscarAtividade: buscarAtividade,
    nomeEstaca: nomeEstaca,
    nomeCategoria: nomeCategoria,
    urlSegura: urlSegura,
    limpar: limpar,
    el: el,
    criarLink: criarLink,
    preencherSelect: preencherSelect
  };
})();
