"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { pillars } from "@/data/pillars";

interface RodaRadarProps {
  scores: { [key: number]: number };
}

export default function RodaRadar({ scores }: RodaRadarProps) {
  const data = pillars.map((pillar) => ({
    name: pillar.name,
    value: scores[pillar.id],
    fullMark: 10,
  }));

  return (
    <div className="w-full h-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <PolarGrid
            stroke="rgba(200, 200, 200, 0.3)"
            gridType="polygon"
          />
          <PolarAngleAxis
            dataKey="name"
            stroke="rgba(100, 100, 100, 0.6)"
            tick={{ fill: "#666", fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            stroke="rgba(150, 150, 150, 0.4)"
            tick={{ fill: "#999", fontSize: 11 }}
          />
          <Radar
            name="Seu Equilíbrio"
            dataKey="value"
            stroke="#a855f7"
            fill="#a855f7"
            fillOpacity={0.4}
            dot={{ fill: "#a855f7", r: 5 }}
            activeDot={{ r: 7 }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: "20px",
              color: "#666",
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
