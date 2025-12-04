"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Printer } from "lucide-react"
import MetricsCards from "./metrics-cards"
import QualityRadar from "./quality-radar"
import RecommendationsList from "./recommendations-list"
import VerdictBadge from "./verdict-badge"
import type { AnalysisResult } from "@/lib/analysis"
import { formatCurrency } from "@/lib/format"
import { downloadReport, printReport } from "@/lib/report-generator"
import { usePrices } from "@/context/price-context"

interface ResultsDisplayProps {
  result: AnalysisResult
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const { prices } = usePrices()

  const categoryPrice = prices[result.category] || 0
  const totalPayment = result.weight * categoryPrice

  return (
    <div className="space-y-6">
      {/* Verdict Header */}
      <Card className="border-2">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-2xl">Resultados del Análisis</CardTitle>
              <CardDescription>
                {result.producer} • {result.originZone}
              </CardDescription>
            </div>
            <VerdictBadge category={result.category} confidence={result.confidence} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Peso</p>
              <p className="text-lg font-semibold text-foreground">{result.weight} Kg</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Precio Unitario</p>
              <p className="text-lg font-semibold text-foreground">S/. {categoryPrice.toFixed(2)}</p>
            </div>
            <div className="col-span-2 pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground mb-1">Pago Total</p>
              <p className="text-2xl font-bold text-primary">{formatCurrency(totalPayment)}</p>
            </div>
          </div>
          <div className="flex gap-2 pt-4 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => downloadReport(result)}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Descargar Reporte
            </Button>
            <Button variant="outline" size="sm" onClick={() => printReport(result)} className="flex items-center gap-2">
              <Printer className="w-4 h-4" />
              Imprimir Reporte
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Metrics */}
      <MetricsCards result={result} />

      {/* Radar Chart */}
      <QualityRadar result={result} />

      {/* Recommendations */}
      <RecommendationsList recommendations={result.recommendations} />

      {/* Analysis Metadata */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Metadatos del Análisis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Marca de Tiempo</p>
              <p className="font-medium text-foreground">{result.timestamp.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ID de Análisis</p>
              <p className="font-medium text-foreground font-mono text-xs">
                {Math.random().toString(36).substring(2, 10).toUpperCase()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
