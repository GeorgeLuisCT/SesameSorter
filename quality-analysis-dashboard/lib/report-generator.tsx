import type { AnalysisResult } from "./analysis"

const CATEGORY_PRICES: Record<string, number> = {
  Premium: 12,
  Estándar: 11,
  Inferior: 10,
}

export function generatePDF(result: AnalysisResult): Blob {
  const categoryPrice = CATEGORY_PRICES[result.category]
  const totalPayment = result.weight * categoryPrice

  const html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reporte de Análisis - PACAS FOODS</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
          line-height: 1.6;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 20px;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 3px solid #059669;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .header h1 {
          font-size: 28px;
          color: #059669;
        }
        .header-info {
          text-align: right;
          font-size: 12px;
          color: #666;
        }
        .company-name {
          font-size: 14px;
          font-weight: bold;
          color: #059669;
        }
        .timestamp {
          margin-top: 5px;
          font-size: 11px;
        }
        .verdict-section {
          background: #f0fdf4;
          border-left: 5px solid #059669;
          padding: 20px;
          margin-bottom: 30px;
          border-radius: 4px;
        }
        .verdict-badge {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 20px;
          font-weight: bold;
          font-size: 16px;
          margin-bottom: 10px;
        }
        .verdict-premium {
          background: #ecfdf5;
          color: #065f46;
          border: 2px solid #059669;
        }
        .verdict-standard {
          background: #fffbeb;
          color: #78350f;
          border: 2px solid #d97706;
        }
        .verdict-inferior {
          background: #fef2f2;
          color: #7f1d1d;
          border: 2px solid #dc2626;
        }
        .verdict-content {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 15px;
          margin-top: 15px;
        }
        .verdict-item {
          background: white;
          padding: 12px;
          border-radius: 4px;
          border: 1px solid #e5e7eb;
        }
        .verdict-label {
          font-size: 11px;
          color: #666;
          text-transform: uppercase;
          margin-bottom: 5px;
        }
        .verdict-value {
          font-size: 16px;
          font-weight: bold;
          color: #059669;
        }
        .metrics-section {
          margin-bottom: 30px;
        }
        .section-title {
          font-size: 16px;
          font-weight: bold;
          color: #059669;
          border-bottom: 2px solid #059669;
          padding-bottom: 8px;
          margin-bottom: 15px;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 15px;
        }
        .metric-card {
          background: #f9fafb;
          padding: 15px;
          border-radius: 4px;
          border: 1px solid #e5e7eb;
        }
        .metric-name {
          font-size: 12px;
          color: #666;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .metric-value {
          font-size: 20px;
          font-weight: bold;
          color: #059669;
          margin-bottom: 8px;
        }
        .progress-bar {
          width: 100%;
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: #059669;
          border-radius: 3px;
        }
        .producer-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          padding: 15px;
          background: #f9fafb;
          border-radius: 4px;
          margin-bottom: 20px;
          border: 1px solid #e5e7eb;
        }
        .info-item {
          font-size: 12px;
        }
        .info-label {
          color: #666;
          text-transform: uppercase;
          margin-bottom: 4px;
        }
        .info-value {
          font-weight: bold;
          font-size: 14px;
          color: #059669;
        }
        .recommendations {
          background: #fef9e7;
          border-left: 4px solid #d97706;
          padding: 15px;
          border-radius: 4px;
          margin-bottom: 30px;
        }
        .recommendations-title {
          font-weight: bold;
          color: #92400e;
          margin-bottom: 10px;
          font-size: 14px;
        }
        .recommendations ul {
          list-style: none;
          padding-left: 0;
        }
        .recommendations li {
          padding: 6px 0;
          padding-left: 20px;
          position: relative;
          font-size: 13px;
          color: #78350f;
        }
        .recommendations li:before {
          content: "✓";
          position: absolute;
          left: 0;
          color: #d97706;
          font-weight: bold;
        }
        .footer {
          border-top: 2px solid #e5e7eb;
          margin-top: 40px;
          padding-top: 20px;
          text-align: center;
          font-size: 11px;
          color: #999;
        }
        .page-break {
          page-break-after: always;
        }
        @media print {
          body {
            padding: 0;
          }
          .container {
            padding: 20px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div>
            <h1>Reporte de Análisis de Calidad</h1>
            <p style="color: #666; font-size: 13px; margin-top: 5px;">Sésamo</p>
          </div>
          <div class="header-info">
            <div class="company-name">PACAS FOODS S.A.C.</div>
            <div class="timestamp">${result.timestamp.toLocaleString("es-PE")}</div>
          </div>
        </div>

        <div class="producer-info">
          <div class="info-item">
            <div class="info-label">Productor</div>
            <div class="info-value">${result.producer}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Zona de Origen</div>
            <div class="info-value">${result.originZone}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Peso</div>
            <div class="info-value">${result.weight} Kg</div>
          </div>
          <div class="info-item">
            <div class="info-label">Precio Unitario</div>
            <div class="info-value">S/. ${categoryPrice.toFixed(2)}</div>
          </div>
        </div>

        <div class="verdict-section">
          <span class="verdict-badge verdict-${result.category === "Premium" ? "premium" : result.category === "Estándar" ? "standard" : "inferior"}">
            ${result.category}
          </span>
          <div class="verdict-content">
            <div class="verdict-item">
              <div class="verdict-label">Pago Total</div>
              <div class="verdict-value">S/. ${totalPayment.toFixed(2)}</div>
            </div>
            <div class="verdict-item">
              <div class="verdict-label">Confianza</div>
              <div class="verdict-value">${result.confidence}%</div>
            </div>
            <div class="verdict-item">
              <div class="verdict-label">Estado</div>
              <div class="verdict-value">${result.category}</div>
            </div>
          </div>
        </div>

        <div class="metrics-section">
          <div class="section-title">Métricas de Calidad</div>
          <div class="metrics-grid">
            <div class="metric-card">
              <div class="metric-name">Uniformidad</div>
              <div class="metric-value">${result.uniformity.toFixed(1)}%</div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: ${result.uniformity}%"></div>
              </div>
            </div>
            <div class="metric-card">
              <div class="metric-name">Impurezas</div>
              <div class="metric-value">${result.impurities.toFixed(2)}%</div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: ${Math.min(result.impurities * 10, 100)}%"></div>
              </div>
            </div>
            <div class="metric-card">
              <div class="metric-name">Tamaño</div>
              <div class="metric-value">${result.size.toFixed(2)} mm</div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: ${(result.size / 3.2) * 100}%"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="recommendations">
          <div class="recommendations-title">Recomendaciones Diagnósticas</div>
          <ul>
            ${result.recommendations.map((rec) => `<li>${rec}</li>`).join("")}
          </ul>
        </div>

        <div class="footer">
          <p>Este reporte fue generado automáticamente por el Sistema de Análisis de Calidad de PACAS FOODS S.A.C.</p>
          <p>Para consultas, contactar al equipo de control de calidad.</p>
        </div>
      </div>
    </body>
    </html>
  `

  return new Blob([html], { type: "text/html;charset=utf-8" })
}

export function downloadReport(result: AnalysisResult) {
  const blob = generatePDF(result)
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `Reporte_Sesamo_${result.producer}_${result.timestamp.getTime()}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function printReport(result: AnalysisResult) {
  const blob = generatePDF(result)
  const url = URL.createObjectURL(blob)
  const printWindow = window.open(url, "_blank")
  if (printWindow) {
    printWindow.addEventListener("load", () => {
      printWindow.print()
    })
  }
}
