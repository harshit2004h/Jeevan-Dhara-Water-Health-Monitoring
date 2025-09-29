## Jeevan-Dhara ML Service

FastAPI microservice providing ML predictions for water potability, likely disease from symptoms, disease precautions, and a health check. It is fully isolated from the existing backend and uses datasets in `ml_service/data/`.

### Requirements
- Python 3.10+ (venv created at `ml_service/venv`)
- Windows PowerShell (commands below use PowerShell)

### First-time setup (already done in repo, included for reference)
```powershell
cd "D:\Side Hustle\SIH 9\Jeevan-Dhara-Water-Health-Monitoring\ml_service"
python -m venv venv
./venv/Scripts/Activate.ps1
pip install --upgrade pip
pip install fastapi uvicorn[standard] scikit-learn pandas numpy joblib pydantic
# Train models (artifacts saved into ml_service/models)
python .\app\train_water.py
python .\app\train_health.py
```

### Start the service on a specific port (e.g., 5000)
No env file is required. Just bind to the desired port when starting Uvicorn.
```powershell
cd "D:\Side Hustle\SIH 9\Jeevan-Dhara-Water-Health-Monitoring\ml_service"
./venv/Scripts/Activate.ps1
uvicorn app.main:app --host 127.0.0.1 --port 5000
```

Optional convenience script `start-ml.ps1` contents:
```powershell
./venv/Scripts/Activate.ps1
uvicorn app.main:app --host 127.0.0.1 --port 5000
```

### Endpoints and I/O

1) POST `/predict/water-report`
- Input JSON:
```json
{
  "ph": 7.2,
  "hardness": 180.0,
  "solids": 150.0,
  "chloramines": 2.5,
  "sulfate": 320.0,
  "conductivity": 4.0,
  "organic_carbon": 12.0,
  "trihalomethanes": 8875.0,
  "turbidity": 3.5,
  "city": "Cachar",                
  "state": "Arunachal Pradesh",
  "month": "DEC"                   
}
```
- Output JSON:
```json
{
  "potability": 0,
  "confidence": 0.59,
  "risk_factors": ["High trihalomethanes level (8875.0 μg/L)"],
  "rainfall_impact": "High rainfall"
}
```
Notes:
- Numeric inputs can be null and are imputed.
- `city` is district name; `state` should match rainfall CSV; `month` is three-letter (JAN..DEC).

2) POST `/predict/health-report`
- Input JSON:
```json
{ "symptoms": ["fever", "headache", "nausea", "vomiting", "diarrhoea", "stomach_pain"] }
```
- Output JSON:
```json
{
  "disease": "Typhoid",
  "confidence": 0.5,
  "matched_symptoms": ["headache","nausea","vomiting","diarrhoea","fever"]
}
```

3) POST `/predict/disease-precaution`
- Input JSON:
```json
{ "disease": "Malaria" }
```
- Output JSON:
```json
{
  "disease": "Malaria",
  "precautions": [
    "Consult nearest hospital",
    "avoid oily food",
    "avoid non veg food",
    "keep mosquitos out"
  ]
}
```

4) POST `/health`
- Input: none
- Output:
```json
{ "status": "ok" }
```

### Testing (PowerShell)

Health:
```powershell
Invoke-RestMethod -Method POST -Uri 'http://127.0.0.1:5000/health'
```

Water report:
```powershell
$body = @'
{
  "ph": 7.2,
  "hardness": 180.0,
  "solids": 150.0,
  "chloramines": 2.5,
  "sulfate": 320.0,
  "conductivity": 4.0,
  "organic_carbon": 12.0,
  "trihalomethanes": 8875.0,
  "turbidity": 3.5,
  "city": "Cachar",
  "state": "Arunachal Pradesh",
  "month": "DEC"
}
'@
Invoke-RestMethod -Method POST -Uri 'http://127.0.0.1:5000/predict/water-report' -ContentType 'application/json' -Body $body
```

Health report:
```powershell
$body = @'
{ "symptoms": ["fever","headache","nausea","vomiting","diarrhoea","stomach_pain"] }
'@
Invoke-RestMethod -Method POST -Uri 'http://127.0.0.1:5000/predict/health-report' -ContentType 'application/json' -Body $body
```

Disease precaution:
```powershell
Invoke-RestMethod -Method POST -Uri 'http://127.0.0.1:5000/predict/disease-precaution' -ContentType 'application/json' -Body '{"disease":"Malaria"}'
```

### Files of interest
- `app/main.py`: FastAPI app and endpoints
- `app/train_water.py`: trains water potability model; saves to `models/water_rf.joblib`
- `app/train_health.py`: builds disease→symptom counts; saves to `models/disease_symptom_counts.joblib`
- `app/rainfall.py`: rainfall lookup and categorization from CSV
- `data/`: copied datasets
- `models/`: saved models

### Integration notes
- Service is stateless; start and call over HTTP.
- No environment variables required for port—pass `--port 5000` (or your choice) on startup.
- Responses are deterministic for a given input and dataset set.

