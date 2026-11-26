from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path
import json
import csv

app = FastAPI(
    title="MineWatch AI API",
    version="1.0.0",
    description="Experimental environmental monitoring system"
)

DATA = Path(__file__).resolve().parent.parent / "public" / "data"

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://minewatch-ai-research.vercel.app"
    ],
    allow_methods=["GET"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {
        "service": "MineWatch AI",
        "status": "online",
        "mode": "precomputed research results"
    }

@app.get("/api/summary")
def summary():
    return json.loads(
        (DATA / "change_summary.json").read_text()
    )

@app.get("/api/statistics")
def statistics():
    with open(DATA / "land_cover_statistics.csv") as f:
        return list(csv.DictReader(f))

@app.get("/api/agents")
def agents():
    return json.loads(
        (DATA / "agent_results.json").read_text()
    )

@app.get("/api/training")
def training():
    with open(DATA / "advanced_training_history.csv") as f:
        return list(csv.DictReader(f))

@app.get("/api/report")
def report():
    return {
        "report": (DATA / "environmental_report.md").read_text()
    }

app.mount("/data", StaticFiles(directory=DATA), name="data")
