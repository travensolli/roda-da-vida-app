"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 sm:px-8">
        <div className="max-w-2xl text-center space-y-8 animate-fade-in">
          {/* Hero Title */}
          <div className="space-y-4">
            <div className="text-6xl sm:text-7xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              🔄 Roda da Vida
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Conheça seu Equilíbrio Pessoal
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-xl mx-auto">
            Avalie-se nos 7 Pilares do Desenvolvimento Pessoal e descubra onde está sua força e onde há espaço para crescimento.
          </p>

          {/* Pillars Preview */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 py-8 justify-center">
            {["🙏", "🧠", "❤️", "💪", "🤝", "💼", "💰"].map((emoji, i) => (
              <div
                key={i}
                className="text-3xl sm:text-4xl p-3 sm:p-4 rounded-lg bg-white/80 dark:bg-gray-800/80 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
              >
                {emoji}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <Link
              href="/teste"
              className="inline-block px-8 sm:px-12 py-4 text-lg sm:text-xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Fazer o Teste Agora →
            </Link>
          </div>

          {/* Footer Text */}
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 pt-8">
            Leva apenas 2 minutos | Resultados instantâneos | 100% privado
          </p>
        </div>
      </div>
    </div>
  );
}
