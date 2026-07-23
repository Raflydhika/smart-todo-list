import os
import joblib
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

from statsmodels.stats.outliers_influence import variance_inflation_factor

print("===== MEMBACA DATASET =====")

dataset_path = "dataset/global_benchmark_tasks.csv"

df = pd.read_csv(
    dataset_path,
    sep=";"
)

print(df.head())

print("===== KOLOM DATASET =====")
print(df.columns.tolist())

required_columns = [
    "difficulty",
    "user_estimated_time",
    "actual_time"
]

missing = [col for col in required_columns if col not in df.columns]

if missing:
    raise ValueError(
        f"Kolom berikut tidak ditemukan pada dataset: {missing}"
    )


print("\n===== MISSING VALUE =====")

print(df.isnull().sum())


feature_columns = [
    "difficulty",
    "user_estimated_time"
]

target_column = "actual_time"

X = df[feature_columns]

y = df[target_column]


print("\n===== CORRELATION =====")

print(df[
    [
        "difficulty",
        "user_estimated_time",
        "actual_time"
    ]
].corr())


print("\n===== VIF =====")

vif = pd.DataFrame()

vif["Feature"] = X.columns

vif["VIF"] = [

    variance_inflation_factor(
        X.values,
        i
    )

    for i in range(len(X.columns))

]

print(vif)


X_train, X_test, y_train, y_test = train_test_split(

    X,

    y,

    test_size=0.20,

    random_state=42

)

print("\n===== DATA SPLIT =====")

print("Training :", len(X_train))

print("Testing :", len(X_test))


print("\n===== TRAINING MODEL =====")

model = LinearRegression()

model.fit(

    X_train,

    y_train

)

print("Training selesai.")

prediction = model.predict(

    X_test

)


mae = mean_absolute_error(

    y_test,

    prediction

)

mse = mean_squared_error(

    y_test,

    prediction

)

rmse = mse ** 0.5

r2 = r2_score(

    y_test,

    prediction

)

print("\n===== EVALUASI MODEL =====")

print(f"Mean Absolute Error (MAE): {mae:.4f}")

print(f"Mean Squared Error (MSE): {mse:.4f}")

print(f"Root Mean Squared Error (RMSE): {rmse:.4f}")

print(f"R2 Score: {r2:.4f}")


print("\n===== PERSAMAAN REGRESI =====")

print("Intercept :")

print(model.intercept_)

print("\nKoefisien :")

for feature, coef in zip(

    feature_columns,

    model.coef_

):

    print(

        f"{feature} : {coef:.4f}"

    )

os.makedirs(

    "models",

    exist_ok=True

)

joblib.dump(

    model,

    "models/linear_regression_model.joblib"

)

print("\nModel berhasil disimpan.")

joblib.dump(

    feature_columns,

    "models/feature_columns.joblib"

)

print("Feature berhasil disimpan.")

print("\n===== EXPORT BERHASIL =====")

print("Model : models/linear_regression_model.joblib")

print("Feature : models/feature_columns.joblib")