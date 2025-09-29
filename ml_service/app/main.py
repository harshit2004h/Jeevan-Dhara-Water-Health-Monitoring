import os
from typing import List, Optional

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel, Field

from .rainfall import rainfall_impact


BASE_DIR = os.path.dirname(os.path.dirname(__file__))
MODELS_DIR = os.path.join(BASE_DIR, "models")


app = FastAPI(title="Jeevan-Dhara ML Service")


class WaterReportIn(BaseModel):
	ph: Optional[float]
	hardness: Optional[float]
	solids: Optional[float]
	chloramines: Optional[float]
	sulfate: Optional[float]
	conductivity: Optional[float]
	organic_carbon: Optional[float]
	trihalomethanes: Optional[float]
	turbidity: Optional[float]
	city: str
	state: str
	month: str = Field(..., description="Three-letter month like JAN, FEB, ...")


class HealthReportIn(BaseModel):
	symptoms: List[str]


class DiseasePrecautionIn(BaseModel):
	disease: str


def _load_water_model():
	path = os.path.join(MODELS_DIR, "water_rf.joblib")
	if not os.path.exists(path):
		raise FileNotFoundError("Water model not found. Train it first.")
	obj = joblib.load(path)
	return obj["pipeline"], float(obj.get("auc", float("nan")))


def _load_disease_model():
	path = os.path.join(MODELS_DIR, "disease_symptom_counts.joblib")
	if not os.path.exists(path):
		raise FileNotFoundError("Disease model not found. Train it first.")
	obj = joblib.load(path)
	return obj["symptom_counts"]


def _predict_disease(symptoms: List[str]):
	symptoms_norm = [s.strip().lower() for s in symptoms if isinstance(s, str)]
	counts = _load_disease_model()
	best_disease = None
	best_score = -1
	matched = []
	for disease, counter in counts.items():
		
		score = 0
		cur_match = []
		for s in symptoms_norm:
			if s in counter:
				score += counter[s]
				cur_match.append(s)
		if score > best_score:
			best_score = score
			best_disease = disease
			matched = cur_match
	if best_disease is None:
		return None, 0.0, []

	conf = 1 - np.exp(-best_score / max(1, len(symptoms_norm)))
	return best_disease, float(conf), matched


@app.post("/predict/water-report")
def predict_water(input: WaterReportIn):
	model, _ = _load_water_model()
	X = pd.DataFrame([
		{
			"ph": input.ph,
			"hardness": input.hardness,
			"solids": input.solids,
			"chloramines": input.chloramines,
			"sulfate": input.sulfate,
			"conductivity": input.conductivity,
			"organic_carbon": input.organic_carbon,
			"trihalomethanes": input.trihalomethanes,
			"turbidity": input.turbidity,
		}
	])
	prob = model.predict_proba(X)[0, 1]
	potability = 1 if prob >= 0.5 else 0

	# Risk factors (simple thresholds for demo)
	risk_factors = []
	if input.trihalomethanes is not None and input.trihalomethanes > 80:
		risk_factors.append(f"High trihalomethanes level ({input.trihalomethanes} μg/L)")
	if input.turbidity is not None and input.turbidity > 5:
		risk_factors.append(f"High turbidity ({input.turbidity} NTU)")
	if input.ph is not None and (input.ph < 6.5 or input.ph > 8.5):
		risk_factors.append(f"Out-of-range pH ({input.ph})")

	rf_category, _ = rainfall_impact(input.state, input.city, input.month)
	return {
		"potability": potability,
		"confidence": float(prob if potability == 1 else (1 - prob)),
		"risk_factors": risk_factors,
		"rainfall_impact": rf_category,
	}


@app.post("/predict/health-report")
def predict_health(input: HealthReportIn):
	disease, conf, matched = _predict_disease(input.symptoms)
	return {
		"disease": disease if disease else "Unknown",
		"confidence": conf,
		"matched_symptoms": matched,
	}



_PRECAUTIONS = None


def _load_precautions_df():
	global _PRECAUTIONS
	if _PRECAUTIONS is None:
		path = os.path.join(BASE_DIR, "data", "DiseasePrecautionCleaned.csv")
		if not os.path.exists(path):
			raise FileNotFoundError(f"Precautions file not found at {path}")
		# First try default header
		df = pd.read_csv(path)
		# If it looks like the first row contains true headers (Column1, Column2 present), re-read
		if "Disease" not in df.columns and "Column1" in df.columns:
			df = pd.read_csv(path, header=1)
		# Normalize
		df.columns = [c.strip() for c in df.columns]
		if "Disease" not in df.columns:
			raise ValueError("Precautions CSV does not contain a 'Disease' column after normalization")
		df["Disease"] = df["Disease"].astype(str).str.strip()
		_PRECAUTIONS = df
	return _PRECAUTIONS


@app.post("/predict/disease-precaution")
def disease_precaution(input: DiseasePrecautionIn):
	df = _load_precautions_df()
	row = df[df["Disease"].str.lower() == input.disease.strip().lower()].head(1)
	if row.empty:
		return {"disease": input.disease, "precautions": []}
	vals = [
		row.iloc[0].get("Precaution_1"),
		row.iloc[0].get("Precaution_2"),
		row.iloc[0].get("Precaution_3"),
		row.iloc[0].get("Precaution_4"),
	]
	prec = [str(v) for v in vals if isinstance(v, str) and v and v != "nan"]
	return {"disease": input.disease, "precautions": prec}


@app.post("/health")
def health_check():
	return {"status": "ok"}


