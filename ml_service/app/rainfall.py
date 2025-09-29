import os
from typing import Optional, Tuple

import pandas as pd


DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
RAINFALL_CSV = os.path.join(DATA_DIR, "district wise rainfall normal.csv")

MONTH_MAP = {
	"JAN": "JAN",
	"FEB": "FEB",
	"MAR": "MAR",
	"APR": "APR",
	"MAY": "MAY",
	"JUN": "JUN",
	"JUL": "JUL",
	"AUG": "AUG",
	"SEP": "SEP",
	"OCT": "OCT",
	"NOV": "NOV",
	"DEC": "DEC",
}


def _load_rainfall_df() -> pd.DataFrame:
	if not os.path.exists(RAINFALL_CSV):
		raise FileNotFoundError(f"Rainfall file not found at {RAINFALL_CSV}")
	df = pd.read_csv(RAINFALL_CSV)

	df.columns = [c.strip().upper() for c in df.columns]
	
	df["STATE_UT_NAME"] = df["STATE_UT_NAME"].astype(str).str.strip().str.upper()
	df["DISTRICT"] = df["DISTRICT"].astype(str).str.strip().str.upper()
	return df


_RAINFALL_DF: Optional[pd.DataFrame] = None


def get_monthly_rainfall(state: str, district: str, month: str) -> Optional[float]:
	global _RAINFALL_DF
	if _RAINFALL_DF is None:
		_RAINFALL_DF = _load_rainfall_df()

	state_key = (state or "").strip().upper()
	district_key = (district or "").strip().upper()
	month_key = (month or "").strip().upper()
	month_col = MONTH_MAP.get(month_key)
	if month_col is None:
		return None

	
	mask = (
		(_RAINFALL_DF["STATE_UT_NAME"].str.contains(state_key, na=False))
		& (_RAINFALL_DF["DISTRICT"] == district_key)
	)
	if mask.any():
		val = _RAINFALL_DF.loc[mask, month_col].head(1).values[0]
		return float(val) if pd.notna(val) else None

	
	mask2 = _RAINFALL_DF["DISTRICT"] == district_key
	if mask2.any():
		val = _RAINFALL_DF.loc[mask2, month_col].head(1).values[0]
		return float(val) if pd.notna(val) else None

	return None


def categorize_rainfall(amount_mm: Optional[float]) -> str:
	if amount_mm is None:
		return "Unknown rainfall"

	if amount_mm >= 300:
		return "High rainfall"
	if amount_mm >= 100:
		return "Moderate rainfall"
	return "Low rainfall"


def rainfall_impact(state: str, district: str, month: str) -> Tuple[str, Optional[float]]:
	amount = get_monthly_rainfall(state, district, month)
	category = categorize_rainfall(amount)
	return category, amount


