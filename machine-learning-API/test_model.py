import joblib
from pathlib import Path

# Lokasi folder project ML
BASE_DIR = Path(__file__).resolve().parent

# Load model
model = joblib.load(
    BASE_DIR / "models" / "linear_regression_model.joblib"
)

# Load urutan feature
feature_columns = joblib.load(
    BASE_DIR / "models" / "feature_columns.joblib"
)

print("===== MODEL BERHASIL DIMUAT =====")
print(model)

print("\n===== FEATURE =====")
print(feature_columns)