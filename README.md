# 🌱 SesameSorter - Sistema de Clasificación de Calidad de Ajonjolí

**SesameSorter** es una solución integral para que automatiza el análisis de calidad de granos de ajonjolí utilizando Inteligencia Artificial.

El sistema permite clasificar muestras, calcular métricas físicas (pureza, tamaño, color) y generar valoraciones económicas en tiempo real.

## 🏗️ Arquitectura del Sistema

El proyecto está dividido en dos componentes principales:

### 1. 🧠 Backend (`backend-ajonjoli`)
*   **Tecnología:** Python, FastAPI, TensorFlow/Keras.
*   **Función:** Procesa las imágenes, ejecuta el modelo **ResNet50**, y devuelve la clasificación y métricas.
*   **Nota:** Para obtener el modelo ya entrenado, se debe contactar con el desarrollador.
*   [Ver documentación del Backend](./backend-ajonjoli/README.md)

### 2. 🖥️ Frontend (`quality-analysis-dashboard`)
*   **Tecnología:** Next.js 16, React 19, Tailwind CSS.
*   **Función:** Interfaz de usuario para subir imágenes, visualizar resultados (gráficos de radar) y gestionar reportes.
*   [Ver documentación del Frontend](./quality-analysis-dashboard/README.md)

## 🚀 Guía de Inicio Rápido

Para ejecutar todo el sistema localmente, necesitarás dos terminales:

### Terminal 1: Backend

```bash
cd backend-ajonjoli
# Activar entorno virtual (si aplica)
# .\venv\Scripts\Activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Terminal 2: Frontend

```bash
cd quality-analysis-dashboard
npm run dev
```

Una vez ambos servicios estén corriendo, abre tu navegador en `http://localhost:3000` para usar la aplicación.

## 🤝 Contribución

1.  Asegúrate de tener las dependencias instaladas en ambos proyectos.
2.  Sigue las reglas de estilo de código (ESLint para frontend, PEP8 para backend).
3.  Usa ramas para nuevas características (`git checkout -b feature/nueva-funcionalidad`).
