const fs = require("fs");
const path = require("path");

const FONTE = process.env.FONTE_RSS || "https://noticias-br.aigrejadejesuscristo.org/comunicados-da-imprensa/rss";
const LISTAGEM = "https://noticias-br.aigrejadejesuscristo.org/comunicados-da-imprensa";
const DESTINO = path.join(__dirname, "..", "dados", "noticias-igreja.json");
const DESTINO_JS = path.join(__dirname, "..", "dados", "noticias-igreja.js");
const LIMITE = 25;

function lerAtual() {
  try {
    const dados = JSON.parse(fs.readFileSync(DESTINO, "utf8"));
    if (!dados || !Array.isArray(dados.noticias) || dados.noticias.length === 0) return null;
    return dados;
  } catch (erro) {
    return null;
  }
}

function textoXml(valor) {
  return String(valor || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, numero) => String.fromCharCode(Number(numero)))
    .replace(/&#x([0-9a-f]+);/gi, (_, numero) => String.fromCharCode(parseInt(numero, 16)))
    .replace(/&quot;/g, "\"")
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function campo(bloco, nome) {
  const encontrado = bloco.match(new RegExp("<" + nome + ">([\\s\\S]*?)</" + nome + ">", "i"));
  return encontrado ? textoXml(encontrado[1]) : "";
}

function dataIso(valor) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) return valor;
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return "";
  const mes = String(data.getUTCMonth() + 1).padStart(2, "0");
  const dia = String(data.getUTCDate()).padStart(2, "0");
  return data.getUTCFullYear() + "-" + mes + "-" + dia;
}

function urlOficial(valor) {
  let url = textoXml(valor);
  if (url.startsWith("http://noticias-br.aigrejadejesuscristo.org/")) {
    url = "https://" + url.slice("http://".length);
  }
  try {
    const destino = new URL(url);
    if (destino.protocol !== "https:" || destino.hostname !== "noticias-br.aigrejadejesuscristo.org") return "";
    if (!destino.pathname || destino.pathname === "/") return "";
    return destino.href;
  } catch (erro) {
    return "";
  }
}

function urlImagem(bloco) {
  const html = bloco
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");
  const encontrado = html.match(/<img\b[^>]*\bsrc\s*=\s*['"]([^'"]+)['"]/i);
  if (!encontrado) return "";
  let url = encontrado[1].replace(/&amp;/g, "&").trim();
  if (url.startsWith("//")) url = "https:" + url;
  else if (url.startsWith("http://")) url = "https://" + url.slice("http://".length);
  else if (url.startsWith("/")) url = "https://noticias-br.aigrejadejesuscristo.org" + url;
  try {
    const destino = new URL(url);
    const permitidos = [
      "noticias-br.aigrejadejesuscristo.org",
      "newsroom.churchofjesuschrist.org",
      "www.churchofjesuschrist.org",
      "assets.churchofjesuschrist.org"
    ];
    if (destino.protocol !== "https:" || !permitidos.includes(destino.hostname)) return "";
    if (!/\.(jpe?g|png|webp|gif|avif)$/i.test(destino.pathname)) return "";
    return destino.href;
  } catch (erro) {
    return "";
  }
}

function extrair(xml) {
  const blocos = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  return blocos.map((bloco, ordem) => ({
    titulo: campo(bloco, "title"),
    data: dataIso(campo(bloco, "pubDate")),
    url: urlOficial(campo(bloco, "link")),
    imagem: urlImagem(bloco),
    ordem: ordem
  })).filter((item) => item.titulo && item.data && item.url);
}

function selecionar(itens) {
  const vistos = new Set();
  const unicos = itens.filter((item) => {
    if (vistos.has(item.url)) return false;
    vistos.add(item.url);
    return true;
  });
  unicos.sort((a, b) => {
    if (a.data === b.data) return a.ordem - b.ordem;
    return a.data < b.data ? 1 : -1;
  });
  return unicos.slice(0, LIMITE).map((item) => {
    const noticia = { titulo: item.titulo, data: item.data, url: item.url };
    if (item.imagem) noticia.imagem = item.imagem;
    return noticia;
  });
}

function mesmoConteudo(anterior, noticias) {
  if (!anterior || !Array.isArray(anterior.noticias) || anterior.noticias.length !== noticias.length) return false;
  return anterior.noticias.every((item, indice) => {
    const novo = noticias[indice];
    return item.titulo === novo.titulo && item.data === novo.data && item.url === novo.url && (item.imagem || "") === (novo.imagem || "");
  });
}

async function imagemDoArtigo(url) {
  const resposta = await fetch(url, {
    headers: { "User-Agent": "ComunicacaoCuritiba/1.0", "Accept": "text/html" },
    signal: AbortSignal.timeout(20000),
    redirect: "follow"
  });
  if (!resposta.ok) return "";
  const final = new URL(resposta.url);
  if (final.hostname !== "noticias-br.aigrejadejesuscristo.org") return "";
  const html = await resposta.text();
  const foto = html.match(/<img\b[^>]*\bsrc\s*=\s*["'](https?:\/\/newsroom\.churchofjesuschrist\.org\/media\/[^"']+\.(?:jpe?g|png|webp|gif|avif))["']/i);
  if (foto) return foto[1].replace(/^http:\/\//i, "https://");
  const og = html.match(/<meta\b[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["'][^>]*>/i)
    || html.match(/<meta\b[^>]*content=["']([^"']+)["'][^>]*property=["']og:image["'][^>]*>/i);
  return og ? urlImagem("<img src='" + og[1] + "'>") : "";
}

async function completarImagens(noticias) {
  for (const noticia of noticias) {
    if (noticia.imagem) continue;
    try {
      const imagem = await imagemDoArtigo(noticia.url);
      if (imagem) noticia.imagem = imagem;
    } catch (erro) {
      continue;
    }
  }
  return noticias;
}

async function consultar() {
  const resposta = await fetch(FONTE, {
    headers: { "User-Agent": "ComunicacaoCuritiba/1.0", "Accept": "application/rss+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(20000),
    redirect: "follow"
  });
  if (!resposta.ok) throw new Error("HTTP " + resposta.status);
  const final = new URL(resposta.url);
  if (final.hostname !== "noticias-br.aigrejadejesuscristo.org") throw new Error("Resposta fora da Sala de Imprensa");
  const xml = await resposta.text();
  if (!/<rss[\s>]/i.test(xml) || !/<item\b/i.test(xml)) throw new Error("Resposta sem RSS válido");
  const noticias = await completarImagens(selecionar(extrair(xml)));
  if (noticias.length === 0) throw new Error("Nenhuma notícia válida");
  return noticias;
}

function conservar(motivo) {
  const anterior = lerAtual();
  console.error("Fonte indisponível ou inválida: " + motivo);
  if (anterior) {
    console.log("JSON anterior conservado.");
    process.exit(0);
  }
  console.error("Não há JSON válido anterior.");
  process.exit(1);
}

async function main() {
  let noticias;
  try {
    noticias = await consultar();
  } catch (erro) {
    conservar(erro.message);
    return;
  }
  const anterior = lerAtual();
  if (mesmoConteudo(anterior, noticias)) {
    if (!fs.existsSync(DESTINO_JS)) gravar(anterior);
    console.log("As notícias já estão atualizadas.");
    return;
  }
  const saida = {
    fonte: "https://noticias-br.aigrejadejesuscristo.org/comunicados-da-imprensa/rss",
    listagem: LISTAGEM,
    atualizadoEm: new Date().toISOString(),
    noticias: noticias
  };
  gravar(saida);
  noticias.forEach((item) => console.log(item.data + " | " + item.titulo));
}

function gravar(saida) {
  fs.writeFileSync(DESTINO, JSON.stringify(saida, null, 2) + "\n", "utf8");
  fs.writeFileSync(DESTINO_JS, "window.CC_NOTICIAS_IGREJA = " + JSON.stringify(saida).replace(/</g, "\\u003c") + ";\n", "utf8");
}

main().catch((erro) => conservar(erro.message));
