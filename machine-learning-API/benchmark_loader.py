import pandas as pd

from config import get_connection


def load_benchmark_dataset():
    conn = get_connection()

    query = """
        SELECT
            difficulty,
            user_estimated_time,
            actual_time
        FROM global_benchmark_dataset
    """

    df = pd.read_sql(query, conn)

    conn.close()

    return df