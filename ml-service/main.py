"""
Optional ML microservice for advanced sentiment/emotion analysis.
Backend can call this when ML_SERVICE_URL is set.
"""
import nltk
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional, Union

app = FastAPI(title="MindReader ML Service")

# Ensure NLTK data exists (run once: nltk.download('vader_lexicon'))
try:
    nltk.data.find('sentiment/vader_lexicon')
except LookupError:
    nltk.download('vader_lexicon', quiet=True)

from nltk.sentiment.vader import SentimentIntensityAnalyzer
sia = SentimentIntensityAnalyzer()


class AnswerItem(BaseModel):
    questionId: str
    type: str
    value: Optional[Union[str, int, float]] = None


class AnalyzeRequest(BaseModel):
    answers: List[AnswerItem]


@app.post("/analyze")
def analyze(req: AnalyzeRequest):
    """Returns sentiment and simple emotion cues from text answers."""
    texts = [str(a.value) for a in req.answers if a.type == "open" and a.value]
    combined = " ".join(texts) if texts else ""
    scores = sia.polarity_scores(combined)
    return {
        "sentiment": scores,
        "compound": scores["compound"],
        "label": "positive" if scores["compound"] > 0.05 else "negative" if scores["compound"] < -0.05 else "neutral",
    }


@app.get("/health")
def health():
    return {"ok": True}
