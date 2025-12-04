"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DollarSign, RotateCcw } from "lucide-react"
import { usePrices } from "@/context/price-context"

export default function PriceConfig() {
  const { prices, updatePrice, resetPrices } = usePrices()
  const [isExpanded, setIsExpanded] = useState(false)
  const [editingPrices, setEditingPrices] = useState(prices)

  const handleSave = () => {
    Object.entries(editingPrices).forEach(([category, price]) => {
      updatePrice(category, price)
    })
    setIsExpanded(false)
  }

  const handleReset = () => {
    setEditingPrices(prices)
    resetPrices()
    setIsExpanded(false)
  }

  return (
    <Card className="border-dashed">
      <CardHeader
        className="cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-amber-600" />
            <div>
              <CardTitle className="text-base">Configuración de Precios</CardTitle>
              <CardDescription>Ajuste los precios por categoría</CardDescription>
            </div>
          </div>
          <svg
            className={`w-5 h-5 text-muted-foreground transition-transform ${isExpanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="space-y-4 border-t border-border pt-4">
          {Object.entries(editingPrices).map(([category, price]) => (
            <div key={category} className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">{category}</label>
                <span className="text-xs text-muted-foreground">S/. por Kg</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">S/.</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={price}
                  onChange={(e) =>
                    setEditingPrices((prev) => ({
                      ...prev,
                      [category]: Number.parseFloat(e.target.value) || 0,
                    }))
                  }
                  className="flex-1 px-3 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          ))}

          <div className="flex gap-2 pt-4 border-t border-border">
            <Button variant="default" size="sm" onClick={handleSave} className="flex-1">
              Guardar Precios
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="flex items-center gap-2 bg-transparent"
            >
              <RotateCcw className="w-4 h-4" />
              Restablecer
            </Button>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
