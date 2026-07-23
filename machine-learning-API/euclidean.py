import numpy as np

from benchmark_loader import load_benchmark_dataset


class EuclideanEstimator:

    def __init__(self):
        self.dataset = load_benchmark_dataset()

    def estimate_time(self, difficulty, k=5):

        data = self.dataset.copy()

        data["distance"] = np.sqrt(
            (data["difficulty"] - difficulty) ** 2
        )

        nearest = (
            data
            .sort_values("distance")
            .head(k)
        )

        estimated_time = nearest["user_estimated_time"].mean()

        return int(round(estimated_time))