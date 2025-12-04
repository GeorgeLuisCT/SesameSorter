"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Image as ImageIcon, X, Check, ChevronsUpDown } from "lucide-react"
import { ORIGIN_ZONES, PRODUCERS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface InputFormProps {
  onAnalyze: (data: {
    producer: string
    originZone: string
    weight: number
    image?: File
  }) => void
  isLoading: boolean
}

export default function InputForm({ onAnalyze, isLoading }: InputFormProps) {
  const [producer, setProducer] = useState("")
  const [originZone, setOriginZone] = useState("")
  const [weight, setWeight] = useState("")
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleFile = (file: File) => {
    setImage(file)
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setImage(null)
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (producer && originZone && weight) {
      onAnalyze({
        producer,
        originZone,
        weight: Number.parseFloat(weight),
        image: image || undefined,
      })
      setProducer("")
      setOriginZone("")
      setWeight("")
      setImage(null)
      setPreview(null)
    }
  }

  const isFormValid = producer && originZone && weight

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Entrada de Análisis</CardTitle>
        <CardDescription>Ingrese detalles de la muestra e imagen</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Productor</label>
            <Combobox
              options={PRODUCERS}
              value={producer}
              onChange={setProducer}
              placeholder="Seleccione productor..."
              searchPlaceholder="Buscar productor..."
              emptyText="No se encontró el productor."
              limit={10}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Zona de Origen</label>
            <Combobox
              options={ORIGIN_ZONES}
              value={originZone}
              onChange={setOriginZone}
              placeholder="Seleccione zona..."
              searchPlaceholder="Buscar zona..."
              emptyText="No se encontró la zona."
              limit={3}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Peso (Kg)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Ingrese el peso en kilogramos"
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Imagen de Muestra</label>
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative h-48 rounded-lg border-2 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center ${dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
            >
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

              {preview ? (
                <div className="relative w-full h-full group">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white font-medium text-sm">Clic para cambiar</p>
                  </div>
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors z-10"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="text-center p-6 space-y-2 pointer-events-none">
                  <div className="w-10 h-10 mx-auto rounded-full bg-muted flex items-center justify-center">
                    <ImageIcon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Suelte imagen o explore
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG o GIF hasta 10MB
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <Button type="submit" disabled={!isFormValid || isLoading} className="w-full mt-6" size="lg">
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analizando...
              </>
            ) : (
              "Ejecutar Diagnóstico AI"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

interface ComboboxProps {
  options: string[]
  value: string
  onChange: (value: string) => void
  placeholder: string
  searchPlaceholder: string
  emptyText: string
  limit: number
}

function Combobox({
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder,
  emptyText,
  limit,
}: ComboboxProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(search.toLowerCase())
  )

  const displayedOptions = filteredOptions.slice(0, limit)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between font-normal bg-background text-foreground border-border"
        >
          {value
            ? options.find((option) => option === value)
            : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput placeholder={searchPlaceholder} value={search} onValueChange={setSearch} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {displayedOptions.map((option) => (
                <CommandItem
                  key={option}
                  value={option}
                  onSelect={() => {
                    onChange(option === value ? "" : option)
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === option ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}