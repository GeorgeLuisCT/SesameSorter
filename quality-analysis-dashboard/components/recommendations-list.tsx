import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface RecommendationsListProps {
  recommendations: string[]
}

const RECOMMENDATION_ICONS: Record<string, string> = {
  Excellent: "✓",
  Suggest: "!",
  Check: "⚠",
  High: "✗",
  Requires: "⚡",
  Maintain: "→",
}

export default function RecommendationsList({ recommendations }: RecommendationsListProps) {
  const getIcon = (text: string) => {
    for (const [key, icon] of Object.entries(RECOMMENDATION_ICONS)) {
      if (text.includes(key)) return icon
    }
    return "•"
  }

  const getSeverity = (text: string) => {
    if (text.includes("Excellent") || text.includes("Maintain")) return "success"
    if (text.includes("High") || text.includes("Requires")) return "error"
    return "warning"
  }

  const severityColors = {
    success: "border-l-4 border-l-green-500 bg-green-50 dark:bg-green-950",
    warning: "border-l-4 border-l-amber-500 bg-amber-50 dark:bg-amber-950",
    error: "border-l-4 border-l-red-500 bg-red-50 dark:bg-red-950",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recomendaciones AI</CardTitle>
        <CardDescription>Hallazgos de diagnóstico y elementos de acción</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {recommendations.map((rec, idx) => {
            const severity = getSeverity(rec)
            return (
              <li key={idx} className={`p-3 rounded-md ${severityColors[severity as keyof typeof severityColors]}`}>
                <div className="flex items-start gap-3">
                  <span className="text-lg font-bold text-muted-foreground mt-0.5">{getIcon(rec)}</span>
                  <span className="text-sm text-foreground">{rec}</span>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
