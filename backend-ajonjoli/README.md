# 🛠️ Backend - Sistema Inteligente de Clasificación de Ajonjolí

[cite_start]Backend desarrollado en **Python** con **FastAPI** para el sistema de clasificación de calidad de ajonjolí [cite: 5, 25].

[cite_start]Este servicio expone una API REST que recibe imágenes, las procesa mediante un modelo de Deep Learning (**ResNet50**) [cite: 28, 75] y devuelve una clasificación técnica (Premium, Estándar, Inferior) junto con métricas detalladas y valoración económica.

## 📋 Características Técnicas

* **Framework:** FastAPI (Alto rendimiento y documentación automática).
* **Modelo IA:** TensorFlow/Keras (Carga de modelo `.h5` pre-entrenado).
* [cite_start]**Preprocesamiento:** Adaptado específicamente para ResNet50 (conversión de canales y normalización `preprocess_input`)[cite: 690].
* **Lógica Híbrida:** Integra predicción real de clases con simulación estadística de métricas físicas (tamaño, impurezas) basada en la categoría detectada.

## 🚀 Instalación y Configuración

### 1. Requisitos Previos
* Python 3.9 o superior.
* El archivo del modelo entrenado `best_resnet50.h5` debe estar en la raíz de esta carpeta.

### 2. Configurar Entorno Virtual (Recomendado)

Para mantener las dependencias aisladas:

# Crear el entorno virtual
python -m venv venv

# Activar el entorno:
# En Windows:
.\venv\Scripts\Activate
# En Mac/Linux:
source venv/bin/activate
````

### 3\. Instalar Dependencias

```bash
pip install -r requirements.txt
```

*Contenido de requirements.txt:*

  * `fastapi`
  * `uvicorn[standard]`
  * `python-multipart`
  * `tensorflow`
  * `pillow`
  * `numpy`

## 🏃‍♂️ Ejecución del Servidor

Para iniciar el servidor en modo desarrollo (con recarga automática):

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

El servidor estará disponible en: `http://localhost:8000`

## 📡 Documentación de la API

FastAPI genera documentación interactiva automáticamente. Una vez corriendo, visita:

  * **Swagger UI:** `http://localhost:8000/docs`
  * **ReDoc:** `http://localhost:8000/redoc`

### Endpoint Principal: `/predict`

  * **Método:** `POST`
  * **Body:** `form-data` con campo `file` (imagen JPG/PNG).
  * **Respuesta (JSON):**

<!-- end list -->

```json
{
  "category": "Estándar",
  "confidence_text": "94.50%",
  "confidence_score": 0.945,
  "unit_price_pen": 7.00,
  "metrics": {
    "uniformity": 91.2,
    "impurities": 2.1,
    "grain_size_mm": 2.65,
    "color_index": "Blanco Crema"
  },
  "radar_data": [
    { "subject": "Uniformidad", "A": 91.2, "fullMark": 100 },
    { "subject": "Pureza", "A": 89.5, "fullMark": 100 },
    { "subject": "Tamaño", "A": 82.8, "fullMark": 100 },
    { "subject": "Color", "A": 90.0, "fullMark": 100 }
  ],
  "recommendations": [
    "Presencia leve de impurezas. Se sugiere una segunda pasada de tamizado."
  ]
}
```

## 📂 Estructura del Proyecto

```text
backend-ajonjoli/
│
├── best_resnet50.h5      # Modelo entrenado (Binary)
├── main.py               # Lógica del servidor y endpoints
├── requirements.txt      # Dependencias del proyecto
├── README.md             # Documentación
└── venv/                 # Entorno virtual (no subir a git)
```

## ⚠️ Notas sobre el Modelo

El modelo espera imágenes preprocesadas con la función `preprocess_input` de `keras.applications.resnet50`. El backend se encarga automáticamente de:

1.  Redimensionar a **224x224 px**.
2.  Convertir a array RGB.
3.  Aplicar la normalización específica (Mean subtraction/Scaling).
