# 🔄 Roda da Vida — Teste de Autoconhecimento

Uma aplicação web interativa para avaliar seu equilíbrio pessoal nos 7 Pilares do Desenvolvimento Pessoal. Responda um breve teste e receba um relatório visual completo com análise e dicas personalizadas.

## ✨ Features (V0)

- 🎯 **Teste Interativo:** Avalie sua situação em 7 áreas vitais usando sliders intuitivos (0-10)
- 📊 **Gráfico Radar:** Visualização do seu equilíbrio pessoal em tempo real
- 📈 **Score Geral:** Classificação com feedback motivacional
- 💡 **Dicas Personalizadas:** Recomendações específicas por faixa de score para cada pilar
- 📱 **Design Responsivo:** Experiência perfeita em desktop, tablet e mobile
- 🎨 **Interface Moderna:** Gradientes, animações e tema claro/escuro

## 🎮 Como Usar

1. **Landing Page:** Conheça a aplicação
2. **Teste:** Defina suas pontuações de 0 a 10 em cada pilar
3. **Relatório:** Veja seu gráfico, score geral e análise detalhada por pilar

## 🛠️ Tech Stack

| Aspecto      | Tecnologia                          |
| ------------ | ----------------------------------- |
| **Framework** | Next.js 14 + TypeScript             |
| **Estilo**    | Tailwind CSS                        |
| **Gráficos**  | Recharts (Radar Chart)              |
| **Estado**    | React Context API                   |
| **Deploy**    | Vercel                              |

## 🚀 Getting Started

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
git clone https://github.com/seu-usuario/roda-da-vida-app.git
cd roda-da-vida-app
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3003](http://localhost:3003) no navegador (ou a porta configurada).

### Build para Produção

```bash
npm run build
npm run start
```

## 📚 Os 7 Pilares

1. **🙏 Espiritualidade** — Conexão com propósito e valores pessoais
2. **🧠 Mentalidade** — Mindset, aprendizado e desenvolvimento mental
3. **❤️ Emocional** — Inteligência emocional e bem-estar mental
4. **💪 Físico** — Saúde, exercício e energia vital
5. **🤝 Relacionamentos** — Conexões significativas e relacionamentos
6. **💼 Carreira** — Trabalho, propósito profissional e sucesso
7. **💰 Financeiro** — Saúde financeira e segurança econômica

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── teste/page.tsx        # Página de teste com sliders
│   ├── relatorio/page.tsx    # Página de relatório completo
│   ├── layout.tsx            # Layout raiz com ScoresProvider
│   └── globals.css           # Estilos globais
├── components/
│   ├── RodaRadar.tsx         # Gráfico radar Recharts
│   ├── ScoreGeral.tsx        # Componente de score geral
│   └── PillarCard.tsx        # Card individual do pilar
├── data/
│   ├── pillars.ts            # Definição dos 7 pilares
│   └── feedback.ts           # Feedback estático (21 blocos)
└── lib/
    └── ScoresContext.tsx     # Context para gerenciar scores
```

## 🔮 Versões Futuras

- **V1:** Integração com Google Gemini para feedback gerado por IA
- **V2:** Autenticação, banco de dados PostgreSQL, histórico de resultados, export PDF

## 📝 Licença

MIT

## 👨‍💻 Desenvolvido com ❤️

Para feedback e sugestões, abra uma issue ou contribua via pull request!
