/* A página inicial, a agenda e o detalhe leem esta lista.
   id: letras minúsculas e hífens. Vira o endereço atividade.html?id=...
   data: AAAA-MM-DD. */
window.CC_CATEGORIAS = [
  { id: "cultural", nome: "Cultural" }
];

window.CC_ATIVIDADES = [
  {
    id: "cantata-de-natal-pequeno-principe",
    titulo: "Cantata de Natal no Hospital Pequeno Príncipe",
    data: "2026-12-15",
    horario: "19h às 20h",
    local: "Hospital Pequeno Príncipe",
    endereco: "Rua Desembargador Motta, 1070 — Água Verde, Curitiba — PR",
    estaca: "multiestacas-curitiba",
    categoria: "cultural",
    publico: "Venha cantar você também",
    descricao: [
      "6ª edição da Cantata de Natal no Hospital Pequeno Príncipe, de Mãos que Ajudam — Multiestacas Curitiba, de A Igreja de Jesus Cristo dos Santos dos Últimos Dias.",
      "O que doar: giz de cera, caderno de pintura e fraldas descartáveis de todos os tamanhos.",
      "Para cantar, acesse o QR code do cartaz e baixe as músicas da cantata."
    ],
    mapa: "https://www.google.com/maps/search/?api=1&query=Rua%20Desembargador%20Motta%2C%201070%2C%20%C3%81gua%20Verde%2C%20Curitiba%20PR",
    inscricao: "",
    imagens: [
      {
        src: "imagens/convite cantata.jpeg",
        alt: "Convite da 6ª edição da Cantata de Natal no Hospital Pequeno Príncipe. Terça-feira, 15 de dezembro de 2026, das 19h às 20h, na Rua Desembargador Motta, 1070, Água Verde, Curitiba.",
        legenda: "Convite"
      },
      {
        src: "imagens/doar cantata.jpeg",
        alt: "O que doar na Cantata de Natal: giz de cera, caderno de pintura e fraldas descartáveis de todos os tamanhos.",
        legenda: "O que doar"
      },
      {
        src: "imagens/baixe as musicas.jpeg",
        alt: "Cartaz com o QR code para baixar as músicas da Cantata de Natal no Hospital Pequeno Príncipe.",
        legenda: "Baixe as músicas"
      }
    ]
  }
];
