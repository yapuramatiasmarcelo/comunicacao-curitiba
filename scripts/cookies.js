(function () {
  var nome = "cc_consentimento";

  function valorValido(valor) {
    return valor === "aceito" || valor === "recusado";
  }

  function lerCookie() {
    var partes = document.cookie ? document.cookie.split(";") : [];
    var i;
    for (i = 0; i < partes.length; i += 1) {
      var parte = partes[i].replace(/^\s+/, "");
      if (parte.indexOf(nome + "=") === 0) return decodeURIComponent(parte.slice(nome.length + 1));
    }
    return "";
  }

  function ler() {
    try {
      var guardado = localStorage.getItem(nome);
      if (valorValido(guardado)) return guardado;
    } catch (erro) {}
    var cookie = lerCookie();
    return valorValido(cookie) ? cookie : "";
  }

  function gravar(valor) {
    try {
      localStorage.setItem(nome, valor);
    } catch (erro) {}
    var seguro = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = nome + "=" + encodeURIComponent(valor) + "; path=/; max-age=15552000; SameSite=Lax" + seguro;
  }

  if (ler() === "aceito" || ler() === "recusado") return;

  var aviso = document.createElement("div");
  var caixa = document.createElement("div");
  var titulo = document.createElement("p");
  var texto = document.createElement("p");
  var acoes = document.createElement("div");
  var aceitar = document.createElement("button");
  var recusar = document.createElement("button");

  aviso.className = "aviso-cookies";
  aviso.setAttribute("role", "dialog");
  aviso.setAttribute("aria-modal", "true");
  aviso.setAttribute("aria-labelledby", "titulo-cookies");
  aviso.setAttribute("aria-describedby", "texto-cookies");
  caixa.className = "limite aviso-cookies-interno";
  titulo.id = "titulo-cookies";
  titulo.className = "aviso-cookies-titulo";
  titulo.textContent = "Cookies";
  texto.id = "texto-cookies";
  texto.textContent = "Guardamos um cookie neste navegador apenas para lembrar se você aceita ou recusa este aviso. O vídeo e o VLibras vêm de serviços externos.";
  acoes.className = "aviso-cookies-acoes";
  aceitar.type = "button";
  aceitar.className = "botao";
  aceitar.textContent = "Aceitar";
  recusar.type = "button";
  recusar.className = "botao botao-secundario";
  recusar.textContent = "Recusar";

  function fechar(valor) {
    gravar(valor);
    aviso.remove();
  }

  aceitar.addEventListener("click", function () { fechar("aceito"); });
  recusar.addEventListener("click", function () { fechar("recusado"); });
  aviso.addEventListener("keydown", function (evento) {
    if (evento.key !== "Tab") return;
    var foco = document.activeElement;
    if (evento.shiftKey && foco === aceitar) {
      evento.preventDefault();
      recusar.focus();
    } else if (!evento.shiftKey && foco === recusar) {
      evento.preventDefault();
      aceitar.focus();
    }
  });
  acoes.appendChild(aceitar);
  acoes.appendChild(recusar);
  caixa.appendChild(titulo);
  caixa.appendChild(texto);
  caixa.appendChild(acoes);
  aviso.appendChild(caixa);
  document.body.appendChild(aviso);
  aceitar.focus();
})();
