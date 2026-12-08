export interface LicenseOption {
  id: string;
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  featured?: boolean;
}

export interface DifferentialItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: "compass" | "shield-check" | "message-circle" | "award";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const navigationLinks = [
  { label: "Habilitações", href: "#habilitacoes" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Processo", href: "#processo" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export const heroContent = {
  eyebrow: "Centro de Formação de Condutores • Itajaí, SC",
  headline: "Sua próxima conquista começa com a liberdade de dirigir.",
  subheadline:
    "Na Golden Pro, você encontra orientação, preparação e acompanhamento para conquistar sua habilitação com mais confiança.",
  primaryCta: {
    label: "QUERO COMEÇAR MINHA CNH",
    whatsappMessage:
      "Olá, equipe CFC Golden Pro! Gostaria de receber orientação para iniciar minha CNH em Itajaí.",
  },
  secondaryCta: {
    label: "FALAR COM UM CONSULTOR",
    whatsappMessage:
      "Olá! Gostaria de falar com um consultor da CFC Golden Pro para tirar dúvidas sobre matrícula e categorias.",
  },
  highlights: [
    "Formação de condutores",
    "Atendimento profissional",
    "Preparação para dirigir",
  ],
};

export const licenseSection = {
  eyebrow: "Categorias e opções",
  title: "Qual é o seu próximo passo?",
  subtitle: "Encontre a opção de habilitação que faz sentido para sua rotina.",
  cards: [
    {
      id: "primeira-habilitacao",
      tag: "Início de jornada",
      title: "PRIMEIRA HABILITAÇÃO",
      description:
        "Comece sua jornada para conquistar a liberdade de dirigir. Conheça as etapas e tenha orientação durante seu processo.",
      ctaLabel: "QUERO MINHA PRIMEIRA CNH",
      whatsappMessage:
        "Olá, CFC Golden Pro! Tenho interesse na Primeira Habilitação e gostaria de saber como iniciar o processo.",
      featured: true,
    },
    {
      id: "categoria-a",
      tag: "Duas rodas",
      title: "CATEGORIA A",
      description:
        "Quer conquistar sua habilitação para motocicletas? Conheça as etapas de formação e preparação.",
      ctaLabel: "QUERO HABILITAÇÃO DE MOTO",
      whatsappMessage:
        "Olá, CFC Golden Pro! Tenho interesse na habilitação Categoria A (moto) e gostaria de mais informações.",
    },
    {
      id: "categoria-b",
      tag: "Quatro rodas",
      title: "CATEGORIA B",
      description:
        "Prepare-se para dirigir automóveis e conquistar mais autonomia no seu dia a dia.",
      ctaLabel: "QUERO HABILITAÇÃO DE CARRO",
      whatsappMessage:
        "Olá, CFC Golden Pro! Tenho interesse na habilitação Categoria B (carro) e gostaria de mais informações.",
    },
  ] satisfies LicenseOption[],
  professionalCards: [
    {
      id: "categoria-c",
      tag: "Carga e transporte",
      title: "CATEGORIA C",
      description:
        "Quer ampliar suas oportunidades com habilitação para caminhões e veículos de carga? Conheça os requisitos e etapas de formação.",
      ctaLabel: "QUERO CNH DE CAMINHÃO",
      whatsappMessage:
        "Olá, CFC Golden Pro! Tenho interesse na habilitação Categoria C (caminhão) e gostaria de informações sobre requisitos e matrícula.",
    },
    {
      id: "categoria-d",
      tag: "Transporte de passageiros",
      title: "MUDANÇA PARA CATEGORIA D",
      description:
        "Quer dirigir veículos de transporte de passageiros, como vans e ônibus? Consulte os requisitos e etapas para mudar para a categoria D.",
      ctaLabel: "QUERO MUDAR PARA CATEGORIA D",
      whatsappMessage:
        "Olá, CFC Golden Pro! Tenho interesse na mudança para a Categoria D (transporte de passageiros) e gostaria de informações sobre requisitos e matrícula.",
    },
  ] satisfies LicenseOption[],
  comboOption: {
    id: "categorias-ab",
    tag: "Formação completa",
    title: "CATEGORIAS A + B",
    description:
      "Quer dirigir carro e moto? Consulte as possibilidades para conquistar as duas categorias.",
    ctaLabel: "CONSULTAR CATEGORIAS A + B",
    whatsappMessage:
      "Olá, CFC Golden Pro! Gostaria de consultar as possibilidades e condições para conquistar as Categorias A + B (carro e moto).",
  } satisfies LicenseOption,
};

export const differentialsSection = {
  eyebrow: "Padrão Golden Pro",
  title: "Mais do que conquistar uma CNH. Uma formação que acompanha você.",
  items: [
    {
      id: "orientacao",
      number: "01",
      title: "ORIENTAÇÃO EM CADA ETAPA",
      description:
        "Entenda o processo de habilitação e saiba quais são os próximos passos.",
      iconName: "compass",
    },
    {
      id: "acompanhamento",
      number: "02",
      title: "ACOMPANHAMENTO PROFISSIONAL",
      description:
        "Conte com profissionais preparados para orientar sua formação.",
      iconName: "shield-check",
    },
    {
      id: "atendimento",
      number: "03",
      title: "ATENDIMENTO PRÓXIMO",
      description:
        "Tenha suporte para esclarecer dúvidas e organizar seu processo.",
      iconName: "message-circle",
    },
    {
      id: "formacao",
      number: "04",
      title: "FOCO NA FORMAÇÃO",
      description:
        "Desenvolva conhecimentos e habilidades importantes para uma condução responsável.",
      iconName: "award",
    },
  ] satisfies DifferentialItem[],
};

export const processSection = {
  eyebrow: "Jornada do candidato",
  title: "Do primeiro contato à conquista da sua habilitação.",
  disclaimer:
    "Importante: a sequência e os prazos das etapas variam conforme as normas vigentes do órgão de trânsito e a situação individual de cada candidato.",
  steps: [
    {
      step: "01",
      title: "ENTRE EM CONTATO",
      description: "Conheça as opções e tire suas dúvidas.",
    },
    {
      step: "02",
      title: "FAÇA SUA MATRÍCULA",
      description: "Receba as orientações para iniciar seu processo.",
    },
    {
      step: "03",
      title: "CUMPRA AS ETAPAS DE FORMAÇÃO",
      description:
        "Realize os procedimentos, aulas e avaliações aplicáveis à sua categoria.",
    },
    {
      step: "04",
      title: "REALIZE AS AVALIAÇÕES",
      description:
        "Prepare-se para as provas e cumpra os requisitos necessários.",
    },
    {
      step: "05",
      title: "CONQUISTE SUA HABILITAÇÃO",
      description:
        "Após a aprovação e a conclusão das etapas exigidas, siga para a emissão do documento.",
    },
  ] satisfies ProcessStep[],
};

export const faqSection = {
  eyebrow: "Dúvidas frequentes",
  title: "Respostas diretas para você dar o próximo passo.",
  items: [
    {
      id: "faq-1",
      question: "Quanto custa tirar a primeira CNH?",
      answer:
        "O investimento depende da categoria, dos serviços contratados e das taxas aplicáveis. Entre em contato com nossa equipe para consultar as condições atualizadas.",
    },
    {
      id: "faq-2",
      question: "Quanto tempo demora para tirar a CNH?",
      answer:
        "O prazo pode variar conforme as etapas do processo, a disponibilidade de horários e o cumprimento dos requisitos.",
    },
    {
      id: "faq-3",
      question: "Posso tirar carteira de carro e moto?",
      answer:
        "Sim. É possível buscar as categorias A e B, cumprindo os requisitos e as etapas correspondentes.",
    },
    {
      id: "faq-4",
      question: "Já tenho CNH de moto. Posso incluir carro?",
      answer:
        "Sim. Você pode solicitar a inclusão da categoria B, observando os requisitos legais aplicáveis.",
    },
    {
      id: "faq-5",
      question: "Já tenho categoria B. Posso mudar para Categoria C (caminhão)?",
      answer:
        "Sim. Candidatos habilitados na categoria B podem solicitar a mudança para a categoria C, observando os requisitos e o tempo de habilitação exigidos pela legislação vigente.",
    },
    {
      id: "faq-6",
      question: "Como funciona a mudança para a Categoria D?",
      answer:
        "A mudança para a categoria D (transporte de passageiros) depende da categoria atual da sua CNH, do tempo mínimo de habilitação e dos demais requisitos legais vigentes. Fale com nossa equipe pelo WhatsApp para consultar o seu caso.",
    },
    {
      id: "faq-7",
      question: "Como faço para começar?",
      answer:
        "Entre em contato com a Golden Pro pelo WhatsApp e receba orientação sobre como iniciar sua habilitação.",
    },
    {
      id: "faq-8",
      question: "Como posso consultar os valores?",
      answer:
        "Nossa equipe pode apresentar as condições de contratação e explicar o que está incluído no processo.",
    },
  ] satisfies FaqItem[],
};

export const conversionCtaSection = {
  eyebrow: "Comece hoje",
  headline: "Seu próximo destino começa com uma decisão.",
  text: "Não deixe sua vontade de dirigir para depois. Converse com nossa equipe, tire suas dúvidas e descubra como começar sua habilitação.",
  primaryCta: {
    label: "QUERO COMEÇAR AGORA",
    whatsappMessage:
      "Olá, CFC Golden Pro! Quero começar minha habilitação agora. Como devo proceder?",
  },
  secondaryCta: {
    label: "FALAR PELO WHATSAPP",
    whatsappMessage:
      "Olá, equipe CFC Golden Pro! Gostaria de falar pelo WhatsApp sobre a CNH em Itajaí.",
  },
};

export const whatsappQuickTopics = [
  "Primeira habilitação",
  "Categoria A (Moto)",
  "Categoria B (Carro)",
  "Categoria C (Caminhão)",
  "Mudança para Categoria D",
  "Categorias A + B",
  "Inclusão de categoria",
] as const;

export type WhatsAppQuickTopic = (typeof whatsappQuickTopics)[number];
