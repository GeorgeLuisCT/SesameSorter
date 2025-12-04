"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

interface PriceContextType {
  prices: Record<string, number>
  updatePrice: (category: string, price: number) => void
  resetPrices: () => void
}

const DEFAULT_PRICES = {
  Premium: 12,
  Estándar: 11,
  Inferior: 10,
}

const PriceContext = createContext<PriceContextType | undefined>(undefined)

export function PriceProvider({ children }: { children: React.ReactNode }) {
  const [prices, setPrices] = useState(DEFAULT_PRICES)

  const updatePrice = (category: string, price: number) => {
    setPrices((prev) => ({
      ...prev,
      [category]: price,
    }))
  }

  const resetPrices = () => {
    setPrices(DEFAULT_PRICES)
  }

  return <PriceContext.Provider value={{ prices, updatePrice, resetPrices }}>{children}</PriceContext.Provider>
}

export function usePrices() {
  const context = useContext(PriceContext)
  if (!context) {
    throw new Error("usePrices must be used within PriceProvider")
  }
  return context
}
