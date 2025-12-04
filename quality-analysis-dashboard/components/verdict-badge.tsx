interface VerdictBadgeProps {
  category: string
  confidence: number
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Premium: {
    bg: "bg-emerald-50 dark:bg-emerald-950",
    text: "text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-300 dark:border-emerald-700",
  },
  Estándar: {
    bg: "bg-amber-50 dark:bg-amber-950",
    text: "text-amber-700 dark:text-amber-300",
    border: "border-amber-300 dark:border-amber-700",
  },
  Inferior: {
    bg: "bg-red-50 dark:bg-red-950",
    text: "text-red-700 dark:text-red-300",
    border: "border-red-300 dark:border-red-700",
  },
}

export default function VerdictBadge({ category, confidence }: VerdictBadgeProps) {
  const colors = CATEGORY_COLORS[category] || CATEGORY_COLORS["Estándar"]

  return (
    <div className={`rounded-lg border-2 px-4 py-3 ${colors.bg} ${colors.border}`}>
      <p className={`text-xs font-semibold uppercase tracking-wider ${colors.text}`}>Veredicto</p>
      <p className={`text-2xl font-bold ${colors.text} mt-1`}>{category}</p>
      <p className={`text-xs ${colors.text} mt-2 opacity-80`}>{confidence}% de Confianza</p>
    </div>
  )
}
