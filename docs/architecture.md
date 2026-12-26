# Architecture Overview

## Event Flow

1. The Wi-Fi signal layer observes room-level signal changes across the monitored environment.
2. The Node.js backend normalizes those signal windows and maintains the current live state in memory.
3. The backend forwards signal-derived features to the FastAPI AI service for model inference.
4. Motion, occupancy, anomaly, and forecast outputs are merged into a unified dashboard snapshot.
5. REST endpoints expose point-in-time monitoring data.
6. Socket.IO emits live updates to the React dashboard.

## Core Services

- `AuthService`: JWT issue/verify, seeded demo user support
- `SimulationService`: fake motion and occupancy generation for local development
- `AIClient`: calls FastAPI endpoints and falls back to local heuristics when unavailable
- `AlertService`: creates intrusion, anomaly, and device-health alerts

## Frontend Design Direction

- Material Design 3 inspired layout
- Light and dark themes with shared tokens
- Google Sans for headings and Roboto for body text
- Large rounded cards, subtle gradients, and live status accents

## Suggested Production Enhancements

- Replace seeded auth with SSO or RBAC-backed identity management
- Add object storage for report exports and camera captures
- Extend AI service with trained TensorFlow or PyTorch pipelines
- Connect a real Wi-Fi signal ingestion source in place of the development simulator
