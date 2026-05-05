"use client";

import Link from "next/link";
import { useScores } from "@/lib/ScoresContext";
import { pillars } from "@/data/pillars";

export default function TestePage() {
  const { scores, updateScore } = useScores();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 sm:px-8">
        <div className="max-w-2xl w-full space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Avalie seu Equilíbrio
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Defina de 0 a 10 seu nível em cada pilar
            </p>
          </div>

          {/* Sliders Container */}
          <div className="space-y-6 bg-white/60 dark:bg-gray-800/60 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="space-y-3">
                {/* Label with emoji and score */}
                <div className="flex items-center justify-between">
                  <label className="text-lg font-semibold text-gray-900 dark:text-white">
                    <span className="text-2xl mr-2">{pillar.icon}</span>
                    {pillar.name}
                  </label>
                  <div className="text-2xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-full min-w-[60px] text-center">
                    {scores[pillar.id]}
                  </div>
                </div>

                {/* Slider */}
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={scores[pillar.id]}
                  onChange={(e) =>
                    updateScore(pillar.id, parseInt(e.target.value))
                  }
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #ec4899 0%, #ec4899 ${
                      (scores[pillar.id] / 10) * 100
                    }%, #e5e7eb ${(scores[pillar.id] / 10) * 100}%, #e5e7eb 100%)`,
                  }}
                />

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex flex-col gap-4">
            <Link
              href="/relatorio"
              className="inline-block w-full px-8 py-4 text-lg sm:text-xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Ver meu Relatório →
            </Link>
            <Link
              href="/"
              className="inline-block w-full px-8 py-4 text-lg font-semibold text-gray-700 dark:text-gray-300 rounded-full text-center hover:bg-white/40 dark:hover:bg-gray-700/40 transition-colors"
            >
              Voltar
            </Link>
          </div>
        </div>
      </div>

      {/* Custom slider styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed 0%, #ec4899 100%);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          transition: all 0.2s;
        }

        .slider::-webkit-slider-thumb:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          transform: scale(1.1);
        }

        .slider::-moz-range-thumb {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed 0%, #ec4899 100%);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          transition: all 0.2s;
        }

        .slider::-moz-range-thumb:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          transform: scale(1.1);
        }

        .slider {
          transition: background 0.15s ease-out;
        }
      `}</style>
    </div>
  );
}
