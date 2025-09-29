import os
from typing import List, Tuple

import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier


BASE_DIR = os.path.dirname(os.path.dirname(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
MODELS_DIR = os.path.join(BASE_DIR, "models")
os.makedirs(MODELS_DIR, exist_ok=True)


def load_water_data() -> Tuple[pd.DataFrame, pd.Series]:
	path = os.path.join(DATA_DIR, "water_potability.csv")
	df = pd.read_csv(path)
	
	df.columns = [c.strip().lower() for c in df.columns]
	feature_cols: List[str] = [
		"ph",
		"hardness",
		"solids",
		"chloramines",
		"sulfate",
		"conductivity",
		"organic_carbon",
		"trihalomethanes",
		"turbidity",
	]
	X = df[feature_cols]
	y = df["potability"].astype(int)
	return X, y


def train_and_save_model(random_state: int = 42) -> str:
	X, y = load_water_data()
	X_train, X_test, y_train, y_test = train_test_split(
		X, y, test_size=0.2, random_state=random_state, stratify=y
	)

	numeric_features = list(X.columns)
	numeric_transformer = Pipeline(
		steps=[
			("imputer", SimpleImputer(strategy="median")),
			("scaler", StandardScaler()),
		]
	)

	model = RandomForestClassifier(
		n_estimators=300,
		max_depth=None,
		random_state=random_state,
		class_weight="balanced",
		n_jobs=-1,
	)

	clf = Pipeline(
		steps=[
			("preprocess", ColumnTransformer([("num", numeric_transformer, numeric_features)])),
			("model", model),
		]
	)

	clf.fit(X_train, y_train)
	proba = clf.predict_proba(X_test)[:, 1]
	try:
		auc = roc_auc_score(y_test, proba)
	except Exception:
		auc = float("nan")

	model_path = os.path.join(MODELS_DIR, "water_rf.joblib")
	joblib.dump({"pipeline": clf, "auc": auc}, model_path)
	return model_path


if __name__ == "__main__":
	path = train_and_save_model()
	print(f"Saved water model to {path}")


