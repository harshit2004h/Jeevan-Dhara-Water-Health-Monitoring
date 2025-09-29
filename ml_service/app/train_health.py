import os
from collections import Counter, defaultdict
from typing import Dict, List, Tuple

import joblib
import pandas as pd


BASE_DIR = os.path.dirname(os.path.dirname(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
MODELS_DIR = os.path.join(BASE_DIR, "models")
os.makedirs(MODELS_DIR, exist_ok=True)


def load_symptom_dataset() -> pd.DataFrame:
	path = os.path.join(DATA_DIR, "DiseaseAndSymptomsCleaned.csv")
	df = pd.read_csv(path)

	df.columns = [c.strip() for c in df.columns]
	df["Disease"] = df["Disease"].astype(str).str.strip()
	for col in df.columns:
		if col.startswith("Symptom_"):
			df[col] = df[col].astype(str).str.strip().str.lower()
	return df


def build_disease_symptom_map(df: pd.DataFrame) -> Dict[str, Counter]:
	disease_to_symptom_counts: Dict[str, Counter] = defaultdict(Counter)
	symptom_cols = [c for c in df.columns if c.startswith("Symptom_")]
	for _, row in df.iterrows():
		disease = row["Disease"]
		for col in symptom_cols:
			sym = row[col]
			if isinstance(sym, str) and sym and sym != "nan":
				disease_to_symptom_counts[disease][sym] += 1
	return disease_to_symptom_counts


def train_and_save_model() -> str:
	df = load_symptom_dataset()
	disease_to_symptom_counts = build_disease_symptom_map(df)
	model_path = os.path.join(MODELS_DIR, "disease_symptom_counts.joblib")
	joblib.dump({"symptom_counts": disease_to_symptom_counts}, model_path)
	return model_path


if __name__ == "__main__":
	path = train_and_save_model()
	print(f"Saved disease model to {path}")


