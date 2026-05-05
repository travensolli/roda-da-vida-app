export interface Pillar {
  id: number;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export const pillars: Pillar[] = [
  {
    id: 1,
    name: "Espiritualidade",
    icon: "🙏",
    description: "Conexão com propósito e valores pessoais",
    color: "#9b59b6",
  },
  {
    id: 2,
    name: "Mentalidade",
    icon: "🧠",
    description: "Mindset, aprendizado e desenvolvimento mental",
    color: "#3498db",
  },
  {
    id: 3,
    name: "Emocional",
    icon: "❤️",
    description: "Inteligência emocional e bem-estar mental",
    color: "#e74c3c",
  },
  {
    id: 4,
    name: "Físico",
    icon: "💪",
    description: "Saúde, exercício e energia vital",
    color: "#27ae60",
  },
  {
    id: 5,
    name: "Relacionamentos",
    icon: "🤝",
    description: "Conexões significativas e relacionamentos",
    color: "#f39c12",
  },
  {
    id: 6,
    name: "Carreira",
    icon: "💼",
    description: "Trabalho, propósito profissional e sucesso",
    color: "#2c3e50",
  },
  {
    id: 7,
    name: "Financeiro",
    icon: "💰",
    description: "Saúde financeira e segurança econômica",
    color: "#16a085",
  },
];
