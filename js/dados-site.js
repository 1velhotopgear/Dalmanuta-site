/* ==========================================================================
   DALMANUTA PROJETOS E INTERIORES — ARQUIVO CENTRAL DE CONFIGURAÇÃO
   --------------------------------------------------------------------------
   Edite este arquivo para atualizar contatos, preços, prazos, modelos e
   perguntas frequentes em todas as páginas do site sem mexer no código.
   ========================================================================== */

window.DALMANUTA_CONFIG = {
  marca: {
    nome: "Dalmanuta Projetos e Interiores",
    nomeCurto: "Dalmanuta",
    dominio: "dalmanuta.com.br",
    atendimento: "Atendimento 100% online em todo o Brasil"
  },

  /* 1. CANAIS DE CONTATO E REGISTRO (Substitua os placeholders antes de publicar) */
  contato: {
    whatsappNumero: "5500900000000",          // Apenas números com DDI 55 + DDD (ex.: "5511999998888")
    whatsappExibicao: "(00) 90000-0000",      // Como aparece escrito no rodapé
    instagramHandle: "@dalmanutaprojetos",    // Conferir disponibilidade (@dalmanuta ou @dalmanutaprojetos)
    instagramUrl: "https://instagram.com/dalmanutaprojetos",
    email: "contato@dalmanuta.com.br",
    cnpj: "00.000.000/0001-00 (a definir)",
    responsavelTecnico: "Equipe Técnica Dalmanuta",
    registroCau: "CAU/BR PJ 00000-0 (a definir)"
  },

  /* 2. MEDIÇÃO E ANÚNCIOS (Preencha os IDs para ativar após aceite de cookies) */
  analytics: {
    ga4Id: "",          // Ex.: "G-XXXXXXXXXX"
    metaPixelId: "",    // Ex.: "123456789012345"
    googleAdsId: ""     // Ex.: "AW-XXXXXXXXX"
  },

  /* 3. PRAZOS E REVISÕES (Conforme Manual pág. 09: só ativar números fixos após validar) */
  condicoesEntrega: {
    exibirNumerosFixos: false,
    textoPadraoPrazo: "Cronograma por etapa confirmado no fechamento do pacote, conforme a metragem escolhida.",
    textoPadraoRevisoes: "Rodadas de ajuste previstas em cada etapa (estudo em 3D e projeto técnico), alinhadas antes do início.",
    prazoFixoSeAtivado: "Estudo inicial em até 15 dias úteis",
    revisoesFixasSeAtivado: "Até 2 rodadas completas de revisão por etapa"
  },

  /* 4. TABELA DE PREÇOS DECIDIDA — PROJETO DE CASA */
  pacotesCasa: [
    {
      id: "ate-100",
      rotulo: "Até 100 m²",
      faixaCurta: "Casa até 100 m²",
      areaMin: 40,
      areaMax: 100,
      precoCasa: 1999,
      adicionalInteriores: 499,
      destaque: false,
      idealPara: "Casas térreas compactas de 2 ou 3 quartos em lotes a partir de 150 m².",
      exemplos: ["Sala e cozinha integradas", "2 ou 3 quartos (1 suíte)", "Lavanderia e garagem"]
    },
    {
      id: "100-a-200",
      rotulo: "De 100 m² a 200 m²",
      faixaCurta: "Casa de 100 a 200 m²",
      areaMin: 101,
      areaMax: 200,
      precoCasa: 2499,
      adicionalInteriores: 699,
      destaque: true,
      selo: "Faixa mais procurada",
      idealPara: "Casas térreas amplas ou sobrados enxutos com área gourmet integrada.",
      exemplos: ["3 quartos com suíte e closet", "Estar, jantar e gourmet integrados", "Garagem para 2 carros"]
    },
    {
      id: "200-a-300",
      rotulo: "De 200 m² a 300 m²",
      faixaCurta: "Casa de 200 a 300 m²",
      areaMin: 201,
      areaMax: 300,
      precoCasa: 3499,
      adicionalInteriores: 999,
      destaque: false,
      idealPara: "Casas amplas ou sobrados completos com escritório, lazer e múltiplas suítes.",
      exemplos: ["3 ou 4 suítes + escritório", "Varanda gourmet ampla", "Ambientes de apoio completos"]
    }
  ],

  /* 5. TABELA DE PREÇOS DECIDIDA — AMBIENTES AVULSOS (INTERIORES)
     Regra definida: 1 a 3 ambientes usam o valor unitário padrão;
     acima de 3 ambientes (4 ou mais) aplica-se o valor com desconto. */
  pacotesAmbientes: [
    {
      id: "amb-ate-25",
      rotulo: "Até 25 m²",
      descricao: "Quarto, suíte, cozinha compacta, banheiro, home office ou lavanderia.",
      preco1a3: 249,
      preco4Mais: 199
    },
    {
      id: "amb-25-a-50",
      rotulo: "De 25 m² a 50 m²",
      descricao: "Sala integrada com cozinha, varanda gourmet ampla ou suíte master com closet.",
      preco1a3: 349,
      preco4Mais: 299
    }
  ],

  /* 6. PORTFÓLIO DE CASAS-MODELO E AMBIENTES-MODELO (Estudos em 3D) */
  modelos: [
    {
      slug: "casa-margem-88m2",
      tipo: "casa",
      faixaId: "ate-100",
      titulo: "Casa Margem — Térrea 88 m²",
      subtitulo: "Lote sugerido 10 × 20 m · 2 quartos (1 suíte)",
      metragem: "88 m²",
      precoReferencia: 1999,
      adicionalInteriores: 499,
      imagem: "assets/imagens/casa-compacta-3d.webp",
      seloImagem: "Estudo em 3D",
      resumo: "Planta enxuta sem corredores perdidos, com sala e cozinha integradas, ventilação cruzada, pérgola de entrada em madeira e vaga frontal.",
      ambientes: ["Sala e cozinha integradas (26 m²)", "Suíte casal + 1 quarto", "Banheiro social e lavanderia coberta", "Garagem com pérgola"]
    },
    {
      slug: "casa-galileia-158m2",
      tipo: "casa",
      faixaId: "100-a-200",
      titulo: "Casa Galileia — Térrea 158 m²",
      subtitulo: "Lote sugerido 12 × 25 m · 3 quartos (1 suíte) + gourmet",
      metragem: "158 m²",
      precoReferencia: 2499,
      adicionalInteriores: 699,
      imagem: "assets/imagens/casa-galileia-3d.webp",
      seloImagem: "Estudo em 3D",
      resumo: "Casa térrea brasileira com beiral em madeira natural, base em pedra, esquadrias amplas com luz natural abundante e integração direta com o jardim.",
      ambientes: ["Living integrado à cozinha e varanda", "Suíte casal com closet + 2 quartos", "Lavabo, banheiro social e despensa", "Garagem coberta para 2 veículos"]
    },
    {
      slug: "sobrado-horizonte-245m2",
      tipo: "casa",
      faixaId: "200-a-300",
      titulo: "Sobrado Horizonte — 245 m²",
      subtitulo: "Lote sugerido 12 × 30 m · 3 suítes + escritório",
      metragem: "245 m²",
      precoReferencia: 3499,
      adicionalInteriores: 999,
      imagem: "assets/imagens/casa-horizonte-3d.webp",
      seloImagem: "Estudo em 3D",
      resumo: "Sobrado contemporâneo com brises de madeira nos dormitórios superiores para conforto térmico, térreo em pedra natural e varanda acolhedora.",
      ambientes: ["Térreo social integrado + varanda com rede", "Escritório reversível no térreo", "3 suítes no pavimento superior com brise", "Garagem dupla lado a lado"]
    },
    {
      slug: "estar-cozinha-integrados-36m2",
      tipo: "interiores",
      faixaId: "amb-25-a-50",
      titulo: "Estar e Cozinha Integrados — 36 m²",
      subtitulo: "Ambiente de 25 m² a 50 m² · Marcenaria e iluminação",
      metragem: "36 m²",
      precoReferencia: 349,
      preco4Mais: 299,
      imagem: "assets/imagens/interiores-integrado-3d.webp",
      seloImagem: "Estudo em 3D",
      resumo: "Cozinha com ilha para 3 banquetas, torre quente, painéis ripados em freijó, circulação livre até a varanda e lista completa de mobiliário solto.",
      ambientes: ["Detalhamento completo da marcenaria para orçamento", "Bancada em quartzo areia com pontos hidráulicos/elétricos", "Layout de estar, jantar 4 lugares e luminotécnica"]
    },
    {
      slug: "suite-casal-18m2",
      tipo: "interiores",
      faixaId: "amb-ate-25",
      titulo: "Suíte Casal Acolhedora — 18 m²",
      subtitulo: "Ambiente até 25 m² · Cabeceira, armários e luz indireta",
      metragem: "18 m²",
      precoReferencia: 249,
      preco4Mais: 199,
      imagem: "assets/imagens/ambiente-suite-3d.webp",
      seloImagem: "Estudo em 3D",
      resumo: "Painel cabeceira com criados suspensos, sanca iluminada suave, guarda-roupa até o teto com nicho amadeirado e poltrona de leitura junto à janela.",
      ambientes: ["Vistas cotadas do guarda-roupa e cabeceira", "Pontos de tomada, interruptores paralelos e ar-condicionado", "Lista de luminárias, tecidos e acabamentos"]
    },
    {
      slug: "cozinha-planejada-14m2",
      tipo: "interiores",
      faixaId: "amb-ate-25",
      titulo: "Cozinha Planejada Funcional — 14 m²",
      subtitulo: "Ambiente até 25 m² · Aproveitamento máximo em L",
      metragem: "14 m²",
      precoReferencia: 249,
      preco4Mais: 199,
      imagem: "assets/imagens/ambiente-cozinha-3d.webp",
      seloImagem: "Estudo em 3D",
      resumo: "Bancada em L sob janela com luz natural, módulos inferiores amadeirados, superiores claros até o forro e revestimento cerâmico em Azul Lago.",
      ambientes: ["Paginação do revestimento e altura de bancadas", "Medidas internas de gavetões, torre de geladeira e depurador", "Lista de cuba, metais, puxadores e iluminação de bancada"]
    }
  ],

  /* 7. PERGUNTAS FREQUENTES (7 objeções principais do briefing + complementares) */
  faq: [
    {
      categoria: "online",
      pergunta: "Como funciona um projeto 100% online?",
      resposta: "Você escolhe o pacote com preço fixo na tela, fecha o pedido com nossa equipe pelo WhatsApp e preenche o briefing online com as medidas do seu terreno ou ambiente, fotos e referências. Nós desenvolvemos o estudo em 3D, apresentamos em chamada de vídeo para você ver cada espaço por dentro, fazemos os ajustes combinados e entregamos todos os arquivos digitais prontos para obra ou marcenaria."
    },
    {
      categoria: "prefeitura",
      pergunta: "O projeto serve para a prefeitura da minha cidade?",
      resposta: "Sim, o projeto é desenhado respeitando as medidas do seu lote e os parâmetros urbanísticos que você nos envia (recuos e taxas do município ou condomínio), acompanhado de RRT de projeto e arquivos abertos em DWG. Importante: nós não fazemos o protocolo nem o trâmite de aprovação na prefeitura — você entrega nossos arquivos e nosso guia prático para um engenheiro ou profissional da sua cidade protocolar e assumir a execução da obra."
    },
    {
      categoria: "prefeitura",
      pergunta: "Quem assina e o que é a RRT?",
      resposta: "RRT significa Registro de Responsabilidade Técnica, emitido no Conselho de Arquitetura e Urbanismo (CAU). É o documento oficial que comprova que um profissional habilitado assumiu a responsabilidade técnica pela autoria do projeto da sua casa. Todos os pacotes de casa da Dalmanuta já incluem a RRT de projeto no preço fixo."
    },
    {
      categoria: "processo",
      pergunta: "Quantas revisões tenho e em quanto tempo recebo?",
      resposta: "Trabalhamos por etapas claras (briefing, estudo preliminar com 3D, ajustes e detalhamento técnico) para você validar a casa antes de fecharmos as pranchas finais. Antes do pagamento, nossa equipe confirma por escrito o cronograma exato da sua faixa de metragem e as rodadas de revisão incluídas em cada etapa."
    },
    {
      categoria: "precos",
      pergunta: "Posso fazer só a casa agora e os interiores depois?",
      resposta: "Pode sim! Você pode contratar hoje apenas o projeto da casa (a partir de R$ 1.999 até 100 m²) e contratar ambientes avulsos no futuro. Porém, incluir os interiores de todos os ambientes junto com a casa sai muito mais em conta (+ R$ 499 até 100 m², + R$ 699 de 100 a 200 m² ou + R$ 999 de 200 a 300 m²) e já deixa pontos elétricos, hidráulicos e marcenaria 100% compatibilizados desde o início."
    },
    {
      categoria: "arquivos",
      pergunta: "Recebo os arquivos em DWG para o meu engenheiro ou marcenaria?",
      resposta: "Sim! Além do caderno completo em PDF (pronto para abrir no celular ou imprimir) e das imagens de estudo em 3D, você recebe os arquivos abertos em DWG. Assim o engenheiro da sua cidade pode desenvolver os projetos estrutural, elétrico e hidráulico executivos e protocolar na prefeitura sem precisar redesenhar nada."
    },
    {
      categoria: "legal",
      pergunta: "E se eu desistir depois de comprar?",
      resposta: "Respeitamos integralmente o Código de Defesa do Consumidor (Art. 49): em compras feitas online, você tem até 7 dias corridos após a contratação para exercer o direito de arrependimento com reembolso integral. Para cancelamentos solicitados após esse prazo, vale a regra proporcional à etapa já produzida prevista em nossos Termos de Serviço."
    },
    {
      categoria: "precos",
      pergunta: "Minha casa passa de 300 m² ou meu ambiente tem mais de 50 m². Vocês atendem?",
      resposta: "Atendemos casas e ambientes de qualquer tamanho em todo o Brasil! Para casas acima de 300 m² ou ambientes únicos acima de 50 m², basta clicar em 'Consultar no WhatsApp' na calculadora: avaliamos seu programa de necessidades e passamos um valor fechado antes de começar."
    }
  ]
};
