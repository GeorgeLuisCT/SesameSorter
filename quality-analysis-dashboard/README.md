# 🖥️ Frontend - Dashboard de Análisis de Calidad

Dashboard moderno desarrollado en **Next.js 16** y **React 19** para visualizar los resultados del análisis de calidad de ajonjolí.

## 📋 Características

*   **Interfaz Moderna:** Diseño limpio y responsivo utilizando **Tailwind CSS 4** y **Shadcn/ui**.
*   **Visualización de Datos:** Gráficos de radar y métricas detalladas con **Recharts**.
*   **Gestión de Formularios:** Validación robusta con **React Hook Form** y **Zod**.
*   **Generación de Reportes:** Capacidad para generar reportes de análisis (PDF/Vista).
*   **Modo Oscuro/Claro:** Soporte nativo con `next-themes`.

## 🛠️ Tecnologías Principales

*   **Framework:** Next.js 16 (App Router)
*   **Lenguaje:** TypeScript
*   **Estilos:** Tailwind CSS 4
*   **Componentes:** Radix UI / Shadcn
*   **Gráficos:** Recharts
*   **Iconos:** Lucide React

## 🚀 Instalación y Configuración

### 1. Requisitos Previos
*   Node.js 18+ (Se recomienda LTS)
*   npm o pnpm

### 2. Instalar Dependencias

```bash
npm install
# o
pnpm install
```

### 3. Ejecutar en Desarrollo

```bash
npm run dev
```

El dashboard estará disponible en: `http://localhost:3000`

## 📂 Estructura del Proyecto

```text
quality-analysis-dashboard/
│
├── app/                # Rutas y páginas (App Router)
├── components/         # Componentes reutilizables (UI, Gráficos)
├── context/            # Contextos de React (ej. PriceContext)
├── hooks/              # Custom Hooks
├── lib/                # Utilidades y constantes
├── public/             # Archivos estáticos
└── styles/             # Estilos globales
```

## 🔗 Integración

Este frontend está diseñado para consumir la API del backend (`backend-ajonjoli`). Asegúrate de que el backend esté corriendo en el puerto 8000 (o configura la URL correspondiente si es diferente).
