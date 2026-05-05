"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface Scores {
  [key: number]: number;
}

interface ScoresContextType {
  scores: Scores;
  setScores: (scores: Scores) => void;
  updateScore: (pillarId: number, value: number) => void;
}

const ScoresContext = createContext<ScoresContextType | undefined>(undefined);

export function ScoresProvider({ children }: { children: ReactNode }) {
  const [scores, setScores] = useState<Scores>({
    1: 5,
    2: 5,
    3: 5,
    4: 5,
    5: 5,
    6: 5,
    7: 5,
  });

  const updateScore = (pillarId: number, value: number) => {
    setScores((prev) => ({
      ...prev,
      [pillarId]: Math.max(0, Math.min(10, value)),
    }));
  };

  return (
    <ScoresContext.Provider value={{ scores, setScores, updateScore }}>
      {children}
    </ScoresContext.Provider>
  );
}

export function useScores() {
  const context = useContext(ScoresContext);
  if (!context) {
    throw new Error("useScores must be used within ScoresProvider");
  }
  return context;
}
