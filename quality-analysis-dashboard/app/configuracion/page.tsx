"use client"

import Header from "@/components/header"
import PriceConfig from "@/components/price-config"

export default function ConfiguracionPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-foreground mb-2">Configuración del Sistema</h1>
            <p className="text-muted-foreground">
              Ajusta los precios de las categorías de calidad y otros parámetros del sistema
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <PriceConfig />
          </div>
          <div className="bg-card rounded-lg border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Información del Sistema</h2>
            <div className="space-y-4 text-sm">
              <div className="space-y-1">
                <p className="text-muted-foreground">Versión de la Plataforma</p>
                <p className="font-medium text-foreground">1.0.0</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Empresa</p>
                <p className="font-medium text-foreground">PACAS FOODS S.A.C.</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Módulo</p>
                <p className="font-medium text-foreground">Análisis de Calidad de Sésamo</p>
              </div>
              <div className="space-y-1 pt-4 border-t border-border">
                <p className="text-muted-foreground text-xs">
                  Los cambios en la configuración se guardan automáticamente
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
