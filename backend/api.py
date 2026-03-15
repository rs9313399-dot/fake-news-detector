from fastapi import FastAPI
from pydantic import BaseModel
from transformers import BertTokenizer, BertForSequenceClassification
import torch
from fastapi.middleware.cors import CORSMiddleware
from credibility import get_credibility_score

app = FastAPI()

# CORS allow karo (React frontend ke liye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Model load karo
print("Loading model...")
tokenizer = BertTokenizer.from_pretrained('./model')
model = BertForSequenceClassification.from_pretrained('./model', low_cpu_mem_usage=True)
model.eval()
print("Model loaded!")

class NewsInput(BaseModel):
    text: str

@app.post("/predict")
def predict(news: NewsInput):
    inputs = tokenizer(
        news.text,
        return_tensors='pt',
        max_length=128,
        truncation=True,
        padding='max_length'
    )

    with torch.no_grad():
        outputs = model(**inputs)
        probs = torch.softmax(outputs.logits, dim=1)
        fake_prob = round(probs[0][0].item() * 100, 2)
        real_prob = round(probs[0][1].item() * 100, 2)
        prediction = "FAKE" if fake_prob > real_prob else "REAL"

    return {
        "prediction": prediction,
        "fake_probability": fake_prob,
        "real_probability": real_prob
    }

@app.get("/")
def home():
    return {"message": "Fake News Detector API is running!"}


@app.post("/credibility")
def credibility(data: dict):
    url = data.get("url", "")
    if not url:
        return {"error": "URL required"}
    return get_credibility_score(url)