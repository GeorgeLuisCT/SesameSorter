"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts"
import type { AnalysisResult } from "@/lib/analysis"

interface QualityRadarProps {
  result: AnalysisResult
}

export default function QualityRadar({ result }: QualityRadarProps) {
  // Normalize metrics to 0-100 scale for radar
  const data = [
    {
      metric: "Uniformidad",
      value: result.uniformity,
      fullMark: 100,
    },
    {
      metric: "Calidad de Tamaño",
      value: (result.size / 3.5) * 100, // Normalize to ~100
      fullMark: 100,
    },
    {
      metric: "Pureza",
      value: Math.max(0, 100 - result.impurities * 20), // Inverse: lower impurities = higher score
      fullMark: 100,
    },
    {
      metric: "Consistencia",
      value: Math.min(100, (result.uniformity + 80) / 1.8),
      fullMark: 100,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Perfil de Calidad</CardTitle>
        <CardDescription>Análisis de calidad multidimensional</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={data}>
            <PolarGrid />
            <PolarAngleAxis dataKey="metric" />
            <PolarRadiusAxis />
            <Radar
              name="Puntuación de Calidad"
              dataKey="value"
              stroke="hsl(var(--primary))"
              fill="hsl(var(--primary))"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
