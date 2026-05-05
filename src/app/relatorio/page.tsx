"use client";

import Link from "next/link";
import { useScores } from "@/lib/ScoresContext";
import { pillars } from "@/data/pillars";
import RodaRadar from "@/components/RodaRadar";
import ScoreGeral from "@/components/ScoreGeral";
import PillarCard from "@/components/PillarCard";

export default function RelatórioPage() {
  const { scores } = useScores();

  const handleShareResult = () => {
    const scoreText = pillars
      .map((p) => `${p.name}: ${scores[p.id]}/10`)
      .join("\n");
    const average = Math.round(
      (Object.values(scores).reduce((a, b) => a + b, 0) / 7) * 100
    ) / 100;

    const text = `Meu Resultado da Roda da Vida\n\n${scoreText}\n\nScore Geral: ${average}/10\n\nAvalie seu equilíbrio em https://roda-da-vida-app.vercel.app`;

    navigator.clipboard.writeText(text).then(() => {
      alert("Resultado copiado! Você pode compartilhar agora.");
    });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 sm:px-8">
        <div className="max-w-4xl w-full space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Seu Relatório Completo
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Análise detalhada de seu equilíbrio pessoal
            </p>
          </div>

          {/* Overall Score */}
          <ScoreGeral scores={scores} />

          {/* Radar Chart */}
          <div className="bg-white/70 dark:bg-gray-800/70 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Sua Roda da Vida
            </h2>
            <RodaRadar scores={scores} />
          </div>

          {/* Pillar Cards */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
              Análise por Pilar
            </h2>
            {pillars.map((pillar) => (
              <PillarCard key={pillar.id} pillarId={pillar.id} score={scores[pillar.id]} />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4">
            <button
              onClick={handleShareResult}
              className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              📋 Compartilhar Resultado
            </button>
            <Link
              href="/teste"
              className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              🔄 Refazer o Teste
            </Link>
            <Link
              href="/"
              className="w-full px-8 py-4 text-lg font-semibold text-gray-700 dark:text-gray-300 rounded-full text-center hover:bg-white/40 dark:hover:bg-gray-700/40 transition-colors"
            >
              Voltar para Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
