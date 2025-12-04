"use client"

import { useState } from "react"
import Header from "@/components/header"
import InputForm from "@/components/input-form"
import ResultsDisplay from "@/components/results-display"
import { type AnalysisResult, analyzeImageWithAI } from "@/lib/analysis"
import PriceConfig from "@/components/price-config"

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleAnalyze = async (data: {
    producer: string
    originZone: string
    weight: number
    image?: File
  }) => {
    if (!data.image) {
      alert("Por favor seleccione una imagen para analizar")
      return
    }

    setIsLoading(true)

    try {
      const analysis = await analyzeImageWithAI(data.image)
      
      setResult({
        ...analysis,
        producer: data.producer,
        originZone: data.originZone,
        weight: data.weight,
        timestamp: new Date(),
      })
    } catch (error) {
      console.error(error)
      alert("Error al conectar con el servidor de análisis. Verifique que el backend esté activo.")
    } finally {
      setIsLoading(false)
    }
  }

 return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <InputForm onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {result ? (
              <ResultsDisplay result={result} />
            ) : (
              <div className="bg-card rounded-lg border border-border p-8 text-center h-full flex items-center justify-center">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-muted rounded-full mx-auto flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m0 0h6m0 0h-6m0 0h-6"
                      />
                    </svg>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Envíe datos de muestra de sésamo para comenzar el análisis
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}