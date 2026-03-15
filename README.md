# 🔍 Fake News Detector with Source Credibility Scoring

An AI-powered web application that detects fake news using BERT (Bidirectional Encoder Representations from Transformers) and evaluates source credibility.

## 🚀 Features

- **AI-Powered Detection** — Fine-tuned BERT model trained on LIAR dataset
- **Probability Scores** — Shows fake/real percentage for each statement
- **Source Credibility Scoring** — Evaluates news source URLs (0-100 score)
- **Beautiful UI** — Modern glassmorphism React frontend
- **REST API** — FastAPI backend with Swagger documentation

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| AI Model | BERT (bert-base-uncased) |
| Backend | FastAPI + Python |
| Frontend | React + Vite |
| Dataset | LIAR Dataset (10,240 samples) |
| Training | Google Colab (T4 GPU) |

## 📁 Project Structure
```
fake-news-detector/
├── backend/
│   ├── model/          # Trained BERT model
│   ├── api.py          # FastAPI server
│   └── credibility.py  # Source credibility engine
├── frontend/
│   └── src/
│       └── App.jsx     # React UI
├── dataset/
│   └── clean_train.csv
└── notebooks/
    └── explore_data.ipynb
```

## ⚙️ How to Run

### Backend
```bash
cd backend
uvicorn api:app --reload
```

### Frontend
```bash
cd frontend
npm run dev
```

## 📊 Model Performance

- **Dataset:** LIAR Dataset
- **Training Samples:** 8,192
- **Validation Samples:** 2,048
- **Validation Accuracy:** ~62%
- **Model:** BERT fine-tuned for binary classification

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/predict` | Detect fake/real news |
| POST | `/credibility` | Get source credibility score |
| GET | `/docs` | Swagger API documentation |

## 👨‍💻 Developer

**Ratnesh Singh**
B.Tech Computer Science
Bhilai Institute of Technology, Raipur