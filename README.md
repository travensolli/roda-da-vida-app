# Roda da Vida — Self-Knowledge Test App

A personal development assessment tool based on the 7 Pillars of Personal Growth.

## Features (V0 MVP)

- Interactive slider-based assessment (0-10 scale) for 7 life pillars
- Visual radar chart showing overall balance
- Practical tips and reflection questions for each pillar
- Responsive mobile-first design

## Tech Stack

- **Framework:** Next.js 14 + TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Deployment:** Vercel

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── teste/page.tsx        # Test form with sliders
│   └── relatorio/page.tsx    # Report with radar chart
├── components/
│   ├── RodaRadar.tsx         # Radar chart component
│   ├── ScoreGeral.tsx        # Overall score component
│   └── PillarCard.tsx        # Individual pillar card
├── data/
│   ├── pillars.ts            # Pillar definitions
│   └── feedback.ts           # Static feedback content
└── lib/
```

## The 7 Pillars

1. 🙏 Spirituality
2. 🧠 Mindset
3. ❤️ Emotional
4. 💪 Physical
5. 🤝 Relationships
6. 💼 Career
7. 💰 Financial

## Future Versions

- **V1:** AI-powered feedback via Google Gemini
- **V2:** Authentication, PostgreSQL database, history tracking, PDF export

## License

MIT
