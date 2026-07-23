import sys
import json
import joblib
from pathlib import Path
import pandas as pd

from euclidean import EuclideanEstimator

BASE_DIR = Path(__file__).resolve().parent


# LOAD MODEL
model = joblib.load(
    BASE_DIR / "models" / "linear_regression_model.joblib"
)

feature_columns = joblib.load(
    BASE_DIR / "models" / "feature_columns.joblib"
)

# FUNGSI PREDIKSI
def predict_duration(difficulty, estimated_input):

    difficulty = float(difficulty)

    # Cold Start Problem
    if estimated_input is None:

        estimator = EuclideanEstimator()

        user_estimated_time = estimator.estimate_time(difficulty)

        estimation_source = "euclidean"

    else:

        user_estimated_time = float(estimated_input)

        estimation_source = "user"

    input_data = pd.DataFrame(
        [[difficulty, user_estimated_time]],
        columns=feature_columns
    )

    prediction = model.predict(input_data)

    predicted_time = round(float(prediction[0]), 2)

    return {
        "status": "success",
        "predicted_time": predicted_time,
        "estimated_time": user_estimated_time,
        "source": estimation_source,
    }



# MODE CLI
if __name__ == "__main__":

    if len(sys.argv) != 3:
        print(json.dumps({
            "status": "error",
            "message": "Gunakan: python predict.py <difficulty> <user_estimated_time>"
        }))
        sys.exit()

    try:

        difficulty = float(sys.argv[1])

        estimated_input = sys.argv[2]

        if estimated_input.lower() == "null":
            estimated_input = None

        else:
            estimated_input = float(estimated_input)

    except ValueError:

        print(json.dumps({
            "status": "error",
            "message": "Input tidak valid."
        }))

        sys.exit()

    result = predict_duration(
        difficulty,
        estimated_input
    )

    print(json.dumps(result))