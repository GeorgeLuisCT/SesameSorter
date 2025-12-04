// 1. Mantenemos tu interfaz (Le agregué 'price' porque el backend lo devuelve y es útil)
export interface AnalysisResult {
  category: "Premium" | "Estándar" | "Inferior"
  confidence: number
  uniformity: number
  impurities: number
  size: number
  recommendations: string[]
  unitPrice?: number // <-- Nuevo campo opcional para el precio
  producer: string
  originZone: string
  weight: number
  timestamp: Date
}

// 2. Nueva función ASÍNCRONA que conecta con tu API Python
export async function analyzeImageWithAI(imageFile: File): Promise<Omit<AnalysisResult, "producer" | "originZone" | "weight" | "timestamp">> {
  
  // A. Preparamos el formulario para enviar la imagen
  const formData = new FormData();
  formData.append("file", imageFile);

  try {
    // B. Hacemos la petición al Backend (Asegúrate de que main.py esté corriendo)
    const response = await fetch("http://localhost:8000/predict", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.statusText}`);
    }

    // C. Recibimos el JSON real del Python
    const data = await response.json();

    // D. Mapeamos la respuesta del Backend a tu Interfaz del Frontend
    // Backend (metrics) -> Frontend (tus campos)
    return {
      category: data.category, // "Premium", "Estándar", etc.
      confidence: Math.round(data.confidence_score * 100), // Convertimos 0.98 a 98
      uniformity: data.metrics.uniformity,
      impurities: data.metrics.impurities,
      size: data.metrics.grain_size_mm,
      unitPrice: data.unit_price_pen, // Mapeamos el precio que calcula Python
      recommendations: data.recommendations,
    };

  } catch (error) {
    console.error("Error conectando con la IA:", error);
    // En caso de error (servidor apagado), lanzamos alerta o devolvemos datos vacíos
    throw error;
  }
}