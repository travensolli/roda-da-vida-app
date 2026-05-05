"use client";

import { feedbackData } from "@/data/feedback";
import { pillars } from "@/data/pillars";

interface PillarCardProps {
  pillarId: number;
  score: number;
}

export default function PillarCard({ pillarId, score }: PillarCardProps) {
  const pillar = pillars.find((p) => p.id === pillarId);
  const pillarFeedback = feedbackData.find((f) => f.pillarId === pillarId);

  if (!pillar || !pillarFeedback) return null;

  let feedbackRange: "low" | "medium" | "high";
  if (score < 4) {
    feedbackRange = "low";
  } else if (score < 7) {
    feedbackRange = "medium";
  } else {
    feedbackRange = "high";
  }

  const feedback = pillarFeedback.feedback.find((f) => f.range === feedbackRange);
  if (!feedback) return null;

  return (
    <div className="w-full bg-white/70 dark:bg-gray-800/70 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-4xl">{pillar.icon}</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {pillar.name}
            </h3>
          </div>
          <p className="text-gray-600 dark:text-gray-400">{pillar.description}</p>
        </div>
        <div
          className="text-right"
          style={{
            color: pillar.color,
          }}
        >
          <p className="text-4xl font-bold">{score}</p>
          <p className="text-xs font-semibold opacity-75">/10</p>
        </div>
      </div>

      {/* Feedback Title */}
      <h4 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
        {feedback.title}
      </h4>

      {/* Tips */}
      <div className="mb-6 space-y-2">
        <p className="font-semibold text-gray-800 dark:text-gray-200">💡 Dicas:</p>
        <ul className="space-y-2">
          {feedback.tips.map((tip, index) => (
            <li
              key={index}
              className="text-sm sm:text-base text-gray-700 dark:text-gray-300 flex gap-2"
            >
              <span className="text-pink-600 font-bold min-w-5">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Reflection Question */}
      <div
        className="p-4 rounded-lg"
        style={{
          backgroundColor: pillar.color + "15",
          borderLeft: `4px solid ${pillar.color}`,
        }}
      >
        <p className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
          🤔 Reflexão:
        </p>
        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 italic">
          {feedback.reflection}
        </p>
      </div>
    </div>
  );
}
