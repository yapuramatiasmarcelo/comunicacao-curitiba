/* A página inicial, a agenda e o detalhe leem esta lista.
   A inicial mostra somente datas de hoje em diante. A agenda lista todas, em ordem cronológica.
   id: letras minúsculas e hífens. Vira o endereço atividade.html?id=...
   data: AAAA-MM-DD. Deixe mapa e inscricao como "" quando não houver link.
   Substitua os textos e os links antes de publicar. */
window.CC_CATEGORIAS = [
  { id: "devocional", nome: "Devocional" },
  { id: "cultural", nome: "Cultural" },
  { id: "servico", nome: "Serviço" },
  { id: "jovens", nome: "Jovens" }
];

window.CC_ATIVIDADES = [
  {
    id: "devocional-de-natal",
    titulo: "Devocional de Natal",
    data: "2026-12-05",
    horario: "19h às 20h30",
    local: "Capela do Centro",
    endereco: "Endereço demonstrativo, 100 — Centro, Curitiba — PR",
    estaca: "curitiba-centro",
    categoria: "devocional",
    publico: "Membros, familiares e amigos",
    descricao: [
      "Um encontro de fim de ano com hinos natalinos e uma mensagem breve, pensado para famílias e amigos.",
      "Não é preciso inscrever-se. Chegue alguns minutos antes para sentar com calma."
    ],
    mapa: "https://www.google.com/maps/search/?api=1&query=Curitiba%2C%20Paran%C3%A1",
    inscricao: ""
  },
  {
    id: "noite-de-musica-natalina",
    titulo: "Noite de música natalina",
    data: "2026-12-12",
    horario: "18h30 às 20h30",
    local: "Capela do Boqueirão",
    endereco: "Endereço demonstrativo, 250 — Boqueirão, Curitiba — PR",
    estaca: "curitiba-sul",
    categoria: "cultural",
    publico: "Famílias e amigos",
    descricao: [
      "Apresentações preparadas por membros da estaca, com um momento final para cantar juntos.",
      "A entrada é livre para famílias e amigos. Basta comparecer no horário."
    ],
    mapa: "https://www.google.com/maps/search/?api=1&query=Boqueir%C3%A3o%2C%20Curitiba%20Paran%C3%A1",
    inscricao: ""
  },
  {
    id: "mutirao-de-servico",
    titulo: "Mutirão de serviço",
    data: "2027-01-16",
    horario: "8h às 12h",
    local: "Ponto de encontro do Bairro Alto",
    endereco: "Endereço demonstrativo, 80 — Bairro Alto, Curitiba — PR",
    estaca: "curitiba-norte",
    categoria: "servico",
    publico: "A partir de 16 anos",
    descricao: [
      "Uma manhã de pequenas tarefas em benefício da comunidade, com orientação no próprio local.",
      "Use roupa confortável e leve uma garrafa de água. O grupo se reúne no ponto de encontro indicado."
    ],
    mapa: "",
    inscricao: ""
  },
  {
    id: "conferencia-de-jovens",
    titulo: "Conferência de jovens",
    data: "2027-02-06",
    horario: "9h às 16h",
    local: "Capela de São José dos Pinhais",
    endereco: "Endereço demonstrativo, 40 — São José dos Pinhais — PR",
    estaca: "sao-jose-dos-pinhais",
    categoria: "jovens",
    publico: "Jovens de 14 a 18 anos",
    descricao: [
      "Um dia com oficinas, mensagens e convívio para os jovens das estacas do conselho.",
      "A inscrição desta amostra é apenas demonstrativa. Traga um lanche para o intervalo."
    ],
    mapa: "https://www.google.com/maps/search/?api=1&query=S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais%20Paran%C3%A1",
    inscricao: "https://www.instagram.com/comunicacaocuritibaoficial/"
  }
];
