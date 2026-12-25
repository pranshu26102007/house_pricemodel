from pathlib import Path
import pickle
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "mymodel.pkl"

app = FastAPI(title="House Price Prediction API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

try:
    with MODEL_PATH.open("rb") as file:
        model = pickle.load(file)
except Exception as exc:
    model = None
    MODEL_ERROR = str(exc)
else:
    MODEL_ERROR = None

class HouseFeatures(BaseModel):
    house_size: float = Field(gt=0, le=100000)
    bedrooms: int = Field(ge=0, le=50)
    bathrooms: float = Field(ge=0, le=50)
    floors: int = Field(ge=1, le=100)

@app.get("/")
def home():
    return {"message": "House Price Prediction API is running"}

@app.get("/health")
def health():
    return {"status": "ok" if model is not None else "model_error",
            "model_loaded": model is not None,
            "model_error": MODEL_ERROR}

@app.post("/predict")
def predict(features: HouseFeatures):
    if model is None:
        raise HTTPException(status_code=500, detail=f"Model could not be loaded: {MODEL_ERROR}")
    values = np.array([[
        features.house_size,
        features.bedrooms,
        features.bathrooms,
        features.floors
    ]], dtype=float)
    try:
        prediction = float(np.asarray(model.predict(values)).reshape(-1)[0])
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {exc}")
    return {"predicted_price": round(prediction, 2), "currency": "model_units"}
