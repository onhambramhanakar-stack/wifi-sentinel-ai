# AI Wi-Fi Security Monitoring System

Enterprise-ready starter monorepo for device-free motion detection, room occupancy monitoring, intrusion alerts, live floor maps, analytics, AI predictions, camera integration, and system health visibility using Wi-Fi signal analysis only.

## Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, Material UI, Framer Motion
- Backend: Node.js, Express, Socket.IO, JWT authentication, in-memory live simulation
- AI Service: Python FastAPI inference service for motion, occupancy, anomaly, fall, and forecast predictions
- Analytics Basis: Wi-Fi signal strength, drift, variance, and room-level signal patterns

## Project Structure

- `frontend/` React dashboard with Material Design 3 inspired UI
- `backend/` Node.js API and realtime simulation engine
- `python-ai/` FastAPI inference microservice
- `docs/` architecture notes

## Key Modules

- Dashboard
- Live Monitoring
- Building Map
- Motion Detection
- Occupancy
- Alerts
- Cameras
- Analytics
- AI Predictions
- Reports
- Users
- Devices
- Settings
- Authentication

## Local Development

PowerShell on this machine blocks the `npm` PowerShell shim, so use `cmd /c npm.cmd ...` when installing or starting the Node projects.

### Frontend

```powershell
cd frontend
cmd /c npm.cmd install
cmd /c npm.cmd run dev
```

### Backend

```powershell
cd backend
cmd /c npm.cmd install
cmd /c npm.cmd run dev
```

### Python AI

Python was not available on `PATH` in the current environment, so install Python 3.11+ first and then run:

```powershell
cd python-ai
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

## Service Ports

- Frontend: `5173`
- Backend API + Socket.IO: `4000`
- Python AI: `8001`

## Main API Endpoints

- `POST /api/login`
- `POST /api/register`
- `GET /api/profile`
- `GET /api/dashboard`
- `GET /api/sensors`
- `GET /api/motion/live`
- `GET /api/occupancy`
- `GET /api/alerts`
- `GET /api/analytics`
- `GET /api/devices`
- `GET /api/cameras`
- `GET /api/users`

## Default Demo Credentials

- Email: `admin@guardian.local`
- Password: `SecurePass123!`

## Notes

- The backend ships with an in-memory simulation engine so the dashboard remains useful before any live signal feed is connected.
- The current implementation intentionally avoids persistent storage and hardware-side integration dependencies and keeps all analytics centered on Wi-Fi signal behavior.
- The frontend gracefully falls back to local mock data if the backend is not running.
