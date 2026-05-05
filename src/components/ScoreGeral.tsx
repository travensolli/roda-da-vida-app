"use client";

interface ScoreGeralProps {
  scores: { [key: number]: number };
}

export default function ScoreGeral({ scores }: ScoreGeralProps) {
  const average = Math.round(
    (Object.values(scores).reduce((a, b) => a + b, 0) / 7) * 100
  ) / 100;

  let level: "low" | "medium" | "high" | "excellent";
  let levelText: string;
  let levelColor: string;
  let levelIcon: string;

  if (average < 4) {
    level = "low";
    levelText = "Atenção";
    levelColor = "from-red-500 to-orange-500";
    levelIcon = "⚠️";
  } else if (average < 5) {
    level = "medium";
    levelText = "Em Desenvolvimento";
    levelColor = "from-orange-500 to-yellow-500";
    levelIcon = "🌱";
  } else if (average < 7) {
    level = "high";
    levelText = "Bom Equilíbrio";
    levelColor = "from-yellow-500 to-green-500";
    levelIcon = "✨";
  } else {
    level = "excellent";
    levelText = "Excelência";
    levelColor = "from-green-500 to-emerald-500";
    levelIcon = "🏆";
  }

  return (
    <div className={`w-full bg-gradient-to-r ${levelColor} rounded-2xl p-8 text-white shadow-lg`}>
      <div className="text-center space-y-4">
        <div className="text-6xl">{levelIcon}</div>
        <h2 className="text-3xl sm:text-4xl font-bold">{levelText}</h2>
        <div className="space-y-2">
          <p className="text-lg sm:text-xl font-semibold">Seu Score Geral</p>
          <p className="text-5xl sm:text-6xl font-bold">{average.toFixed(1)}</p>
          <p className="text-sm sm:text-base opacity-90">/ 10</p>
        </div>
        <div className="pt-4 max-w-md mx-auto">
          <div className="w-full bg-white/20 rounded-full h-3">
            <div
              className="h-3 rounded-full bg-white transition-all duration-300"
              style={{ width: `${(average / 10) * 100}%` }}
            />
          </div>
        </div>
        <p className="text-sm opacity-90 pt-4">
          {average < 4 && "Há espaço para crescimento em vários pilares."}
          {average >= 4 && average < 5 && "Você está no caminho certo, continue desenvolvendo-se."}
          {average >= 5 && average < 7 && "Você tem um bom equilíbrio! Continue evoluindo."}
          {average >= 7 && "Parabéns! Você está em excelência pessoal."}
        </p>
      </div>
    </div>
  );
}
