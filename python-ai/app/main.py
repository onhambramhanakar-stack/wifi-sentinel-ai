from __future__ import annotations

from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


class SignalFeatures(BaseModel):
    room_name: str = Field(..., examples=["R&D Lab"])
    motion_score: float = Field(..., ge=0, le=100)
    occupancy: int = Field(..., ge=0)
    signal_strength: float = Field(..., ge=0, le=100)
    signal_values: list[float] = Field(default_factory=list)
    signal_variance: float | None = None


class PredictionResponse(BaseModel):
    label: str
    probability: float
    horizon: str
    recommended_action: str
    metadata: dict[str, Any]


app = FastAPI(
    title="Guardian Wi-Fi AI Service",
    description="Heuristic FastAPI inference layer for Wi-Fi signal-based motion, occupancy, anomaly, fall, and forecast models.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def clamp(value: float, min_value: float, max_value: float) -> float:
    return max(min_value, min(max_value, value))


def probability_from_features(features: SignalFeatures, bias: float = 0.0) -> float:
    rssi_component = 0.0
    if features.signal_values:
        rssi_span = abs(max(features.signal_values) - min(features.signal_values))
        rssi_component = min(0.18, rssi_span / 100)

    csi_component = min(0.16, (features.signal_variance or 0) / 100)
    score = 0.28 + features.motion_score / 140 + features.occupancy / 120 + (100 - features.signal_strength) / 180
    return round(clamp(score + rssi_component + csi_component + bias, 0.08, 0.97), 2)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "guardian-ai"}


@app.post("/predict/motion", response_model=PredictionResponse)
def predict_motion(features: SignalFeatures) -> PredictionResponse:
    probability = probability_from_features(features)
    label = "high-motion signature" if features.motion_score > 70 else "routine movement"

    return PredictionResponse(
        label=label,
        probability=probability,
        horizon="Immediate",
        recommended_action=(
            "Escalate operator review and correlate with cameras."
            if probability > 0.7
            else "Continue monitoring the room."
        ),
        metadata={"intensity": features.motion_score, "room": features.room_name},
    )


@app.post("/predict/occupancy", response_model=PredictionResponse)
def predict_occupancy(features: SignalFeatures) -> PredictionResponse:
    probability = probability_from_features(features, bias=-0.04)
    label = "crowding-risk" if features.occupancy >= 10 or features.motion_score > 68 else "stable occupancy"

    return PredictionResponse(
        label=label,
        probability=probability,
        horizon="Next 10 minutes",
        recommended_action=(
            "Prepare overflow guidance and staff redistribution."
            if features.occupancy >= 10
            else "Occupancy remains within expected range."
        ),
        metadata={"occupancy": features.occupancy, "room": features.room_name},
    )


@app.post("/predict/activity", response_model=PredictionResponse)
def predict_activity(features: SignalFeatures) -> PredictionResponse:
    probability = probability_from_features(features, bias=0.03)

    if features.motion_score > 80:
        label = "rapid traversal"
    elif features.motion_score > 55:
        label = "clustered walking"
    else:
        label = "low-intensity movement"

    return PredictionResponse(
        label=label,
        probability=probability,
        horizon="Immediate",
        recommended_action="Use this label to enrich the live monitoring timeline.",
        metadata={"room": features.room_name},
    )


@app.post("/predict/fall", response_model=PredictionResponse)
def predict_fall(features: SignalFeatures) -> PredictionResponse:
    probability = probability_from_features(features, bias=-0.08)
    label = "fall-risk detected" if features.motion_score > 88 and features.signal_strength < 82 else "no fall pattern"

    return PredictionResponse(
        label=label,
        probability=probability,
        horizon="Immediate",
        recommended_action=(
            "Send welfare check and validate with a nearby camera."
            if label == "fall-risk detected"
            else "No intervention required."
        ),
        metadata={"room": features.room_name},
    )


@app.post("/predict/anomaly", response_model=PredictionResponse)
def predict_anomaly(features: SignalFeatures) -> PredictionResponse:
    probability = probability_from_features(features, bias=0.05)
    label = "anomalous pathing" if probability > 0.72 else "within learned baseline"

    return PredictionResponse(
        label=label,
        probability=probability,
        horizon="Immediate",
        recommended_action=(
            "Create or update a security incident."
            if label == "anomalous pathing"
            else "Continue baseline observation."
        ),
        metadata={"room": features.room_name},
    )


@app.post("/predict/forecast", response_model=PredictionResponse)
def predict_forecast(features: SignalFeatures) -> PredictionResponse:
    probability = probability_from_features(features, bias=0.02)

    if features.motion_score > 72:
        label = "Elevated intrusion probability"
        horizon = "Next 15 minutes"
        action = "Dispatch guard patrol and validate camera feed."
    elif features.occupancy > 12:
        label = "Occupancy crest expected"
        horizon = "Next 30 minutes"
        action = "Prepare overflow queueing and additional staffing."
    else:
        label = "Signal instability likely"
        horizon = "Next 20 minutes"
        action = "Review signal coverage and interference sources."

    return PredictionResponse(
        label=label,
        probability=probability,
        horizon=horizon,
        recommended_action=action,
        metadata={"room": features.room_name},
    )
