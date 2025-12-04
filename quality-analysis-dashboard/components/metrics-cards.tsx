import { Card, CardContent } from "@/components/ui/card"
import type { AnalysisResult } from "@/lib/analysis"

interface MetricsCardsProps {
  result: AnalysisResult
}

const METRIC_COLORS: Record<string, { bg: string; text: string; accent: string }> = {
  uniformity: {
    bg: "bg-blue-50 dark:bg-blue-950",
    text: "text-blue-900 dark:text-blue-100",
    accent: "text-blue-600 dark:text-blue-400",
  },
  impurities: {
    bg: "bg-amber-50 dark:bg-amber-950",
    text: "text-amber-900 dark:text-amber-100",
    accent: "text-amber-600 dark:text-amber-400",
  },
  size: {
    bg: "bg-emerald-50 dark:bg-emerald-950",
    text: "text-emerald-900 dark:text-emerald-100",
    accent: "text-emerald-600 dark:text-emerald-400",
  },
}

export default function MetricsCards({ result }: MetricsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Uniformity */}
      <Card>
        <CardContent className="pt-6">
          <div className={`rounded-lg p-4 mb-3 ${METRIC_COLORS.uniformity.bg}`}>
            <div className="flex items-center justify-between">
              <span className={`text-sm font-semibold ${METRIC_COLORS.uniformity.text}`}>Uniformidad</span>
              <svg className={`w-5 h-5 ${METRIC_COLORS.uniformity.accent}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 3v1H5v2h1v14a2 2 0 002 2h8a2 2 0 002-2V6h1V4h-4V3H9zm0 5h6v10H9V8z" />
              </svg>
            </div>
          </div>
          <p className={`text-3xl font-bold ${METRIC_COLORS.uniformity.accent}`}>{result.uniformity.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground mt-2">Medida de consistencia de semillas</p>
          <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${METRIC_COLORS.uniformity.accent.replace("text-", "bg-")}`}
              style={{ width: `${result.uniformity}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Impurities */}
      <Card>
        <CardContent className="pt-6">
          <div className={`rounded-lg p-4 mb-3 ${METRIC_COLORS.impurities.bg}`}>
            <div className="flex items-center justify-between">
              <span className={`text-sm font-semibold ${METRIC_COLORS.impurities.text}`}>Impurezas</span>
              <svg className={`w-5 h-5 ${METRIC_COLORS.impurities.accent}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
            </div>
          </div>
          <p className={`text-3xl font-bold ${METRIC_COLORS.impurities.accent}`}>{result.impurities.toFixed(2)}%</p>
          <p className="text-xs text-muted-foreground mt-2">Nivel de material extraño</p>
          <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${METRIC_COLORS.impurities.accent.replace("text-", "bg-")}`}
              style={{ width: `${Math.min(result.impurities * 10, 100)}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Size */}
      <Card>
        <CardContent className="pt-6">
          <div className={`rounded-lg p-4 mb-3 ${METRIC_COLORS.size.bg}`}>
            <div className="flex items-center justify-between">
              <span className={`text-sm font-semibold ${METRIC_COLORS.size.text}`}>Tamaño</span>
              <svg className={`w-5 h-5 ${METRIC_COLORS.size.accent}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
              </svg>
            </div>
          </div>
          <p className={`text-3xl font-bold ${METRIC_COLORS.size.accent}`}>{result.size.toFixed(2)}mm</p>
          <p className="text-xs text-muted-foreground mt-2">Diámetro promedio de semilla</p>
          <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${METRIC_COLORS.size.accent.replace("text-", "bg-")}`}
              style={{ width: `${(result.size / 3.5) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
