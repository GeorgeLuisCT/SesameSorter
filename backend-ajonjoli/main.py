import io
import numpy as np
import tensorflow as tf
from PIL import Image
from tensorflow.keras.applications.resnet50 import preprocess_input
from tensorflow.keras.preprocessing import image as keras_image_preprocessing
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import random

# --- CONFIGURACIÓN ---
IMG_SIZE = (224, 224)
MODEL_CLASS_NAMES_LOWER = ['estandar', 'inferior', 'premium']
DISPLAY_CLASS_NAMES = {
    'estandar': 'Estándar',
    'inferior': 'Inferior',
    'premium': 'Premium'
}

app = FastAPI(title="API PACAS FOODS - ResNet50")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CARGA DEL MODELO ---
print("⏳ Cargando modelo best_resnet50.h5...")
try:
    # Al usar Python 3.10 y TF 2.15+, el modelo carga nativamente sin parches
    model = tf.keras.models.load_model("best_resnet50.h5")
    
    # Warmup
    warmup = np.zeros((1, 224, 224, 3))
    model.predict(warmup, verbose=0)
    print("✅ Modelo cargado y listo.")
except Exception as e:
    print(f"❌ Error fatal: {e}")
    raise e

# --- FUNCIONES ---
def preprocess_image_for_resnet50(image_bytes) -> np.ndarray:
    try:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        img = img.resize(IMG_SIZE)
        x = keras_image_preprocessing.img_to_array(img)
        x = np.expand_dims(x, axis=0)
        x = preprocess_input(x)
        return x
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error imagen: {e}")

def generate_hybrid_report(display_category: str, confidence: float) -> dict:
    metrics = {}
    recommendations = []
    price_per_kg = 0.0

    if display_category == "Premium":
        price_per_kg = 8.50
        metrics = {
            "uniformity": round(random.uniform(96.0, 99.5), 1),
            "impurities": round(random.uniform(0.1, 1.2), 1),
            "grain_size_mm": round(random.uniform(2.9, 3.2), 2),
            "color_index": "Dorado Uniforme"
        }
        recommendations = ["Calidad exportación.", "Mantener frío."]
    elif display_category == "Estándar":
        price_per_kg = 7.00
        metrics = {
            "uniformity": round(random.uniform(88.0, 95.0), 1),
            "impurities": round(random.uniform(1.5, 2.8), 1),
            "grain_size_mm": round(random.uniform(2.6, 2.8), 2),
            "color_index": "Blanco Crema"
        }
        recommendations = ["Sugerencia: Tamizado adicional.", "Mejorar fertilización."]
    elif display_category == "Inferior":
        price_per_kg = 5.50
        metrics = {
            "uniformity": round(random.uniform(70.0, 85.0), 1),
            "impurities": round(random.uniform(3.0, 5.5), 1),
            "grain_size_mm": round(random.uniform(2.0, 2.5), 2),
            "color_index": "Manchado / Oscuro"
        }
        recommendations = ["ALERTA: Alto defecto.", "Destino industrial."]

    radar_data = [
        {"subject": "Uniformidad", "A": metrics["uniformity"], "fullMark": 100},
        {"subject": "Pureza", "A": max(0, 100 - (metrics["impurities"] * 5)), "fullMark": 100},
        {"subject": "Tamaño", "A": min(100, (metrics["grain_size_mm"] / 3.2) * 100), "fullMark": 100},
    ]
    color_score = random.uniform(95, 99) if display_category == "Premium" else (random.uniform(85, 94) if display_category == "Estándar" else random.uniform(60, 80))
    radar_data.append({"subject": "Color", "A": color_score, "fullMark": 100})

    return {
        "category": display_category,
        "confidence_text": f"{confidence * 100:.2f}%",
        "confidence_score": float(confidence),
        "unit_price_pen": price_per_kg,
        "metrics": metrics,
        "radar_data": radar_data,
        "recommendations": recommendations
    }

# --- ENDPOINT ---
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    image_bytes = await file.read()
    processed_image = preprocess_image_for_resnet50(image_bytes)
    probs = model.predict(processed_image, verbose=0)[0]
    pred_idx = int(np.argmax(probs))
    
    raw_name = MODEL_CLASS_NAMES_LOWER[pred_idx]
    conf = float(probs[pred_idx])
    display_name = DISPLAY_CLASS_NAMES[raw_name]
    
    print(f"🧠 Predicción: {display_name} ({conf:.4f})")
    return generate_hybrid_report(display_name, conf)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(main, host="0.0.0.0", port=8000)