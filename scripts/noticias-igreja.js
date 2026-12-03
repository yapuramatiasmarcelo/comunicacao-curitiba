(function () {
  var carrossel = document.getElementById("carrossel-noticias-igreja");
  var lista = document.getElementById("lista-noticias-igreja");
  var vazio = document.getElementById("noticias-igreja-vazio");
  var anterior = document.getElementById("noticias-igreja-anterior");
  var proximo = document.getElementById("noticias-igreja-proximo");
  var pontos = document.getElementById("noticias-igreja-pontos");
  var pausaBotao = document.getElementById("noticias-igreja-pausa");
  if (!carrossel || !lista) return;

  function mostrarVazio() {
    parar();
    carrossel.hidden = true;
    if (vazio) vazio.hidden = false;
  }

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

  function montar(dados) {
    var itens = dados && Array.isArray(dados.noticias) ? dados.noticias : [];
    var validos = itens.filter(function (item) {
      return item && item.titulo && /^\d{4}-\d{2}-\d{2}$/.test(item.data) && urlOficial(item.url);
    });
    if (!validos.length) {
      mostrarVazio();
      return;
    }
    validos.forEach(function (item, indice) {
      var artigo = document.createElement("article");
      var movimento = document.createElement("div");
      var corpo = document.createElement("div");
      var data = document.createElement("time");
      var titulo = document.createElement("h3");
      var link = document.createElement("a");
      var aviso = document.createElement("span");
      var ponto = document.createElement("button");
      artigo.className = "cartao-noticia-igreja revelar";
      movimento.className = "cartao-movimento";
      artigo.setAttribute("aria-roledescription", "slide");
      artigo.setAttribute("aria-label", (indice + 1) + " de " + validos.length);
      if (urlImagem(item.imagem)) {
        var imagem = document.createElement("img");
        imagem.src = item.imagem;
        imagem.alt = "";
        imagem.loading = "lazy";
        imagem.decoding = "async";
        var midia = document.createElement("div");
        midia.className = "cartao-midia";
        imagem.addEventListener("error", function () { midia.remove(); });
        midia.appendChild(imagem);
        movimento.appendChild(midia);
      }
      corpo.className = "cartao-noticia-corpo";
      data.dateTime = item.data;
      data.textContent = window.CC_UI ? window.CC_UI.formatarData(item.data) : item.data;
      titulo.textContent = item.titulo;
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.appendChild(document.createTextNode("Ler na Sala de Imprensa"));
      aviso.className = "somente-leitor";
      aviso.textContent = " (abre em uma nova aba)";
      link.appendChild(aviso);
      corpo.appendChild(data);
      corpo.appendChild(titulo);
      corpo.appendChild(link);
      movimento.appendChild(corpo);
      artigo.appendChild(movimento);
      lista.appendChild(artigo);
      ponto.type = "button";
      ponto.className = "carrossel-ponto";
      ponto.setAttribute("role", "tab");
      ponto.setAttribute("aria-label", "Notícia " + (indice + 1) + " de " + validos.length);
      ponto.addEventListener("click", function () {
        mostrar(indice);
        iniciar();
      });
      pontos.appendChild(ponto);
    });
    carrossel.hidden = false;
    mostrar(0);
    iniciar();
  }

  var pagina = 0;
  var contador = document.getElementById("noticias-igreja-contador");

  function porPagina() {
    if (window.matchMedia("(min-width: 1000px)").matches) return 3;
    if (window.matchMedia("(min-width: 700px)").matches) return 2;
    return 1;
  }

  function limiteInicio() {
    return Math.max(0, lista.children.length - porPagina());
  }

  function mostrar(inicio) {
    var total = lista.children.length;
    if (!total) return;
    var maximo = limiteInicio();
    if (inicio < 0) inicio = 0;
    if (inicio > maximo) inicio = maximo;
    pagina = inicio;
    var fim = Math.min(total, pagina + porPagina());
    var i;
    for (i = 0; i < total; i += 1) lista.children[i].hidden = i < pagina || i >= fim;
    marcar(pagina, fim, total);
  }

  function marcar(inicio, fim, total) {
    var botoes = pontos.querySelectorAll(".carrossel-ponto");
    var i;
    for (i = 0; i < botoes.length; i += 1) {
      if (i >= inicio && i < fim) botoes[i].setAttribute("aria-current", "true");
      else botoes[i].removeAttribute("aria-current");
    }
    if (contador) {
      contador.textContent = fim - inicio <= 1
        ? (inicio + 1) + " de " + total
        : (inicio + 1) + "–" + fim + " de " + total;
    }
    var umaPagina = limiteInicio() === 0;
    anterior.disabled = umaPagina;
    proximo.disabled = umaPagina;
  }

  function avancar(direcao) {
    var maximo = limiteInicio();
    if (!maximo) return;
    var salto = porPagina();
    var destino;
    if (direcao > 0) {
      if (pagina >= maximo) destino = 0;
      else destino = Math.min(maximo, pagina + salto);
    } else if (pagina <= 0) {
      destino = maximo;
    } else {
      destino = Math.max(0, pagina - salto);
    }
    mostrar(destino);
    iniciar();
  }

  var timer = 0;
  var pausas = { ponteiro: false, toque: false, foco: false, oculto: false, manual: false };

  function atualizarPausa() {
    if (!pausaBotao) return;
    var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pausaBotao.hidden = reduzido || limiteInicio() === 0;
    pausaBotao.setAttribute("aria-pressed", pausas.manual ? "true" : "false");
    pausaBotao.textContent = pausas.manual ? "Continuar" : "Pausar";
  }

  function parar() {
    if (!timer) return;
    window.clearInterval(timer);
    timer = 0;
  }

  function deveRodar() {
    return limiteInicio() > 0 && !pausas.manual && !pausas.ponteiro && !pausas.toque && !pausas.foco && !pausas.oculto && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function iniciar() {
    parar();
    atualizarPausa();
    if (!deveRodar()) return;
    timer = window.setInterval(function () { avancar(1); }, 6000);
  }

  if (pausaBotao) {
    pausaBotao.addEventListener("click", function () {
      pausas.manual = !pausas.manual;
      iniciar();
    });
  }

  anterior.addEventListener("click", function () { avancar(-1); });
  proximo.addEventListener("click", function () { avancar(1); });
  carrossel.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      avancar(-1);
    }
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      avancar(1);
    }
  });
  var toqueX = 0;
  lista.addEventListener("touchstart", function (evento) {
    toqueX = evento.changedTouches[0].clientX;
    pausas.toque = true;
    parar();
  }, { passive: true });
  lista.addEventListener("touchend", function (evento) {
    var delta = evento.changedTouches[0].clientX - toqueX;
    pausas.toque = false;
    if (Math.abs(delta) >= 40) avancar(delta < 0 ? 1 : -1);
    else iniciar();
  }, { passive: true });
  lista.addEventListener("touchcancel", function () {
    pausas.toque = false;
    iniciar();
  }, { passive: true });
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    carrossel.addEventListener("mouseenter", function () {
      pausas.ponteiro = true;
      parar();
    });
    carrossel.addEventListener("mouseleave", function () {
      pausas.ponteiro = false;
      iniciar();
    });
  }
  function focoPausa() {
    var ativo = document.activeElement;
    pausas.foco = !!(ativo && ativo !== pausaBotao && carrossel.contains(ativo));
    if (pausas.foco) parar();
    else iniciar();
  }
  carrossel.addEventListener("focusin", focoPausa);
  carrossel.addEventListener("focusout", function () {
    window.setTimeout(focoPausa, 0);
  });
  document.addEventListener("visibilitychange", function () {
    pausas.oculto = document.hidden;
    iniciar();
  });
  window.addEventListener("resize", function () {
    mostrar(pagina);
    iniciar();
  });
  ["(min-width: 700px)", "(min-width: 1000px)", "(prefers-reduced-motion: reduce)"].forEach(function (consulta) {
    var media = window.matchMedia(consulta);
    var atualizar = function () {
      mostrar(pagina);
      iniciar();
    };
    if (media.addEventListener) media.addEventListener("change", atualizar);
    else if (media.addListener) media.addListener(atualizar);
  });

  if (window.CC_NOTICIAS_IGREJA) {
    montar(window.CC_NOTICIAS_IGREJA);
    return;
  }

  fetch("dados/noticias-igreja.json", { cache: "no-store" })
    .then(function (resposta) {
      if (!resposta.ok) throw new Error("JSON indisponível");
      return resposta.json();
    })
    .then(montar)
    .catch(mostrarVazio);
})();
