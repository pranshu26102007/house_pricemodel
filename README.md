<<<<<<< HEAD
# house_pricemodel
=======
# Haven — House Price Prediction App

A complete React + FastAPI application using your uploaded `mymodel.pkl` file.

## Project structure
- `backend/main.py` — FastAPI API and model loading
- `backend/mymodel.pkl` — your trained scikit-learn model
- `frontend/` — React + Vite user interface

## Requirements
- Python 3.10+
- Node.js 18+

## 1. Start the backend

Open a terminal in the project folder:

```bash
cd backend
python -m venv .venv
```

Activate the environment:

**Windows PowerShell**
```powershell
.venv\Scripts\Activate.ps1
```

**Windows CMD**
```bat
.venv\Scripts\activate
```

Install dependencies and run:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at `http://127.0.0.1:8000`.
Interactive API docs: `http://127.0.0.1:8000/docs`.

## 2. Start the React frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Model input order
The API sends four values to the model in this exact order:
1. House Size (sqft)
2. Number of Bedrooms
3. Number of Bathrooms
4. Number of Floors

The model file provided is a scikit-learn `LinearRegression` estimator with four input features. The displayed result is the raw numeric output of the model. The currency/unit and target scale must match the `Price` column used when training the model.

## Important notes
- Keep `mymodel.pkl` in the `backend` folder.
- The pickle file must come from a trusted source. Pickle loading can execute code.
- The provided model was serialized with scikit-learn 1.6.1, so the requirements pin that version for compatibility.
- If the model was trained with preprocessing or a feature transformer outside this saved estimator, that preprocessing must also be included before prediction. This app assumes the uploaded file is the complete fitted estimator.
>>>>>>> d609e5d (Initial project commit)
