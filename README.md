# Fake News Detector

Fake News Detector is an AI-powered web application that classifies news text as fake or real and adds a source credibility score for the submitted URL.

The project combines a FastAPI backend, a BERT sequence classification model, and a React/Vite frontend.

## Highlights

- BERT-based fake/real news classification.
- Fake and real probability scores returned by the API.
- Source credibility scoring based on domain reputation, HTTPS usage, and domain type.
- React frontend for submitting a news statement and optional source URL.
- FastAPI backend with CORS support.
- Dataset and notebooks included for exploration and model training.

## Tech Stack

| Area | Tools |
| --- | --- |
| AI model | BERT, Transformers, PyTorch |
| Backend | FastAPI, Pydantic, Uvicorn |
| Frontend | React, Vite |
| Data and training | pandas, scikit-learn, Jupyter notebooks |

## Project Structure

```text
fake-news-detector/
├── backend/
│   ├── api.py              # FastAPI prediction and credibility routes
│   ├── credibility.py      # Source credibility scoring logic
│   └── model/              # Expected local BERT model directory
├── dataset/                # LIAR-style train, test, validation, and cleaned data
├── frontend/
│   ├── src/App.jsx         # React UI
│   └── package.json
├── notebooks/              # Data exploration and training notebooks
├── requirements.txt
└── README.md
```

## Backend Setup

```bash
git clone https://github.com/rs9313399-dot/fake-news-detector.git
cd fake-news-detector
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

For macOS/Linux:

```bash
source .venv/bin/activate
```

Make sure the trained BERT model files are available in:

```text
backend/model/
```

Run the API:

```bash
cd backend
uvicorn api:app --reload
```

The backend runs at:

```text
http://127.0.0.1:8000
```

API documentation is available at:

```text
http://127.0.0.1:8000/docs
```

## Frontend Setup

Open a second terminal:

```bash
cd fake-news-detector/frontend
npm install
npm run dev
```

The frontend will print the local Vite URL in the terminal.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | API health message |
| `POST` | `/predict` | Classify submitted news text |
| `POST` | `/credibility` | Score submitted source URL |

## Model Notes

- The backend expects a locally available Hugging Face model directory at `backend/model/`.
- The credibility score is a heuristic helper, not a replacement for editorial verification.
- Model quality depends on training data, preprocessing, and fine-tuning configuration.

## Author

Built by [Ratnesh Singh](https://github.com/rs9313399-dot).

