from fastapi import FastAPI
from pydantic import BaseModel

from predict import predict_duration

app = FastAPI(
    title="Smart Todo ML API",
    version="1.0.0"
)

class PredictionRequest(BaseModel):
    difficulty: int
    user_estimated_time: float | None = None


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "Machine Learning API Running"
    }


@app.post("/predict")
def predict(request: PredictionRequest):

    return predict_duration(
        request.difficulty,
        request.user_estimated_time
    )