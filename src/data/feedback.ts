export interface FeedbackRange {
  range: "low" | "medium" | "high";
  title: string;
  tips: string[];
  reflection: string;
}

export interface PillarFeedback {
  pillarId: number;
  feedback: FeedbackRange[];
}

export const feedbackData: PillarFeedback[] = [
  {
    pillarId: 1,
    feedback: [
      {
        range: "low",
        title: "Atenção - Desconexão Espiritual",
        tips: [
          "Dedique 5 minutos diários para meditação ou reflexão",
          "Explore práticas que ressignifiquem sua vida",
          "Busque atividades que te conectem com algo maior",
        ],
        reflection: "Qual é o seu propósito de vida neste momento?",
      },
      {
        range: "medium",
        title: "Em Desenvolvimento - Espiritualidade Moderada",
        tips: [
          "Aprofunde suas práticas espirituais atuais",
          "Conecte-se com comunidades de valores similares",
          "Explore o significado mais profundo de suas ações",
        ],
        reflection: "Como suas práticas espirituais influenciam suas decisões?",
      },
      {
        range: "high",
        title: "Excelência - Espiritualidade Sólida",
        tips: [
          "Compartilhe sua sabedoria e práticas com outros",
          "Explore dimensões espirituais mais profundas",
          "Use sua conexão espiritual para servir a comunidade",
        ],
        reflection: "Como você pode evoluir ainda mais em sua jornada espiritual?",
      },
    ],
  },
  {
    pillarId: 2,
    feedback: [
      {
        range: "low",
        title: "Atenção - Mentalidade Limitante",
        tips: [
          "Comece com um livro de desenvolvimento pessoal",
          "Identifique suas crenças limitantes",
          "Pratique a reformulação de pensamentos negativos",
        ],
        reflection: "Quais são as crenças que te limitam?",
      },
      {
        range: "medium",
        title: "Em Desenvolvimento - Mentalidade em Crescimento",
        tips: [
          "Mantenha a curiosidade intelectual ativa",
          "Procure desafios que expandam seus conhecimentos",
          "Reflita regularmente sobre seu crescimento mental",
        ],
        reflection: "O que você aprendeu recentemente que mudou sua perspectiva?",
      },
      {
        range: "high",
        title: "Excelência - Mentalidade de Crescimento",
        tips: [
          "Ensine o que aprendeu para outras pessoas",
          "Abra-se a desafios intelectuais mais complexos",
          "Desenvolva expertise em áreas que te interessam",
        ],
        reflection: "Como você pode usar seu conhecimento para impactar outros?",
      },
    ],
  },
  {
    pillarId: 3,
    feedback: [
      {
        range: "low",
        title: "Atenção - Desequilíbrio Emocional",
        tips: [
          "Procure apoio profissional com psicólogo ou terapeuta",
          "Pratique técnicas básicas de respiração e relaxamento",
          "Identifique seus gatilhos emocionais principais",
        ],
        reflection: "Qual emoção mais te desafia atualmente?",
      },
      {
        range: "medium",
        title: "Em Desenvolvimento - Inteligência Emocional Moderada",
        tips: [
          "Amplie sua capacidade de reconhecer emoções alheias",
          "Desenvolva resiliência frente aos desafios",
          "Pratique empatia em suas relações",
        ],
        reflection: "Como você pode ser mais empático com você mesmo e com outros?",
      },
      {
        range: "high",
        title: "Excelência - Inteligência Emocional",
        tips: [
          "Mentorize outros em desenvolvimento emocional",
          "Cultive sua resiliência através de novos desafios",
          "Use sua inteligência emocional para mediar conflitos",
        ],
        reflection: "Como você pode usar sua inteligência emocional para liderar?",
      },
    ],
  },
  {
    pillarId: 4,
    feedback: [
      {
        range: "low",
        title: "Atenção - Saúde Física Negligenciada",
        tips: [
          "Comece com caminhadas de 20-30 minutos diárias",
          "Revise sua alimentação e hidratação",
          "Estabeleça uma rotina básica de sono",
        ],
        reflection: "Qual é a primeira ação que você pode tomar pela sua saúde?",
      },
      {
        range: "medium",
        title: "Em Desenvolvimento - Saúde Física Moderada",
        tips: [
          "Aumente a intensidade de seus exercícios gradualmente",
          "Invista em nutrição adequada às suas necessidades",
          "Considere práticas como ioga ou stretching",
        ],
        reflection: "Como você pode manter a consistência em sua rotina física?",
      },
      {
        range: "high",
        title: "Excelência - Saúde Física Ótima",
        tips: [
          "Explore novos esportes ou atividades desafiadoras",
          "Mentorize outros em hábitos de saúde",
          "Mantenha-se inspirado com objetivos cada vez maiores",
        ],
        reflection: "Como você pode ajudar outros a alcançarem saúde física?",
      },
    ],
  },
  {
    pillarId: 5,
    feedback: [
      {
        range: "low",
        title: "Atenção - Isolamento Relacional",
        tips: [
          "Inicie pequenas conversas com pessoas próximas",
          "Participe de grupos ou comunidades de interesse",
          "Procure ressignificar seu medo de conexão",
        ],
        reflection: "O que te afasta das pessoas que você ama?",
      },
      {
        range: "medium",
        title: "Em Desenvolvimento - Relacionamentos Moderados",
        tips: [
          "Aprofunde suas conexões atuais com qualidade de tempo",
          "Pratique escuta ativa nas conversas",
          "Estabeleça limites saudáveis em seus relacionamentos",
        ],
        reflection: "Como você pode fortalecer seus relacionamentos existentes?",
      },
      {
        range: "high",
        title: "Excelência - Relacionamentos Saudáveis",
        tips: [
          "Seja um catalisador de conexões entre outras pessoas",
          "Cultive relacionamentos que transcendem superficialidade",
          "Participe ativamente de sua comunidade",
        ],
        reflection: "Como você pode ser uma pessoa que agrega em relacionamentos?",
      },
    ],
  },
  {
    pillarId: 6,
    feedback: [
      {
        range: "low",
        title: "Atenção - Insatisfação Profissional",
        tips: [
          "Reflita sobre o que realmente te motivaria profissionalmente",
          "Explore novas áreas de interesse e habilidades",
          "Procure mentoria de alguém na carreira desejada",
        ],
        reflection: "Qual trabalho te faria acordar feliz todos os dias?",
      },
      {
        range: "medium",
        title: "Em Desenvolvimento - Carreira em Progresso",
        tips: [
          "Defina metas claras de desenvolvimento profissional",
          "Invista em aprendizado contínuo e certificações",
          "Busque oportunidades de liderança ou projetos desafiadores",
        ],
        reflection: "Qual é o próximo passo em sua evolução profissional?",
      },
      {
        range: "high",
        title: "Excelência - Carreira Alinhada",
        tips: [
          "Considere mentorizar profissionais em desenvolvimento",
          "Explore inovação e liderança em sua área",
          "Crie impacto significativo através de seu trabalho",
        ],
        reflection: "Como seu trabalho pode deixar um legado positivo?",
      },
    ],
  },
  {
    pillarId: 7,
    feedback: [
      {
        range: "low",
        title: "Atenção - Insegurança Financeira",
        tips: [
          "Crie um orçamento básico de receitas e despesas",
          "Elimine dívidas de alto custo gradualmente",
          "Eduque-se sobre finanças pessoais com recursos gratuitos",
        ],
        reflection: "Qual é seu maior medo financeiro?",
      },
      {
        range: "medium",
        title: "Em Desenvolvimento - Saúde Financeira Moderada",
        tips: [
          "Estabeleça uma reserva de emergência",
          "Comece a investir pequenas quantidades regularmente",
          "Estude estratégias de crescimento patrimonial",
        ],
        reflection: "Como você pode aumentar sua segurança financeira?",
      },
      {
        range: "high",
        title: "Excelência - Liberdade Financeira",
        tips: [
          "Diversifique seus investimentos estrategicamente",
          "Planeje aposentadoria confortável",
          "Ajude outros a alcançarem saúde financeira",
        ],
        reflection: "Como você pode usar sua segurança financeira para servir?",
      },
    ],
  },
];
