# LivestockCare AI

LivestockCare AI is being developed in stages as a livestock monitoring MVP. The current farm dashboard at the project root is a visual prototype: its metrics, charts, herd distribution, and alerts are illustrative. Selecting a video previews it locally in the browser; it does not upload or analyze the video.

## Run the application locally

Start the backend and frontend in separate PowerShell terminals.

### 1. Start the FastAPI backend

From the project root:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements-dev.txt
python -m uvicorn app.main:app --app-dir backend --reload --port 8001
```

The backend API is at [http://127.0.0.1:8001](http://127.0.0.1:8001). Its health check is `/api/health`; interactive API documentation is at `/docs`.

### 2. Start the React frontend

Use Node.js 22.12 or later. From the project root:

```powershell
Set-Location frontend
npm ci
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The Vite development server proxies `/api` requests to the backend at `127.0.0.1:8001`. The frontend checks the real API health endpoint and displays loading, connected, and error states. Copy `frontend\.env.example` to `frontend\.env` only if you need to override the API base URL.

### Optional: open the original static dashboard

From another terminal at the project root:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). This existing prototype remains separate from the React application and continues to use illustrative sample values.

## Verify the setup

From the project root:

```powershell
python -m pytest backend\tests -q
Set-Location frontend
npm run build
npm run lint
```

## Current scope

The FastAPI service currently provides only a health check. It is not connected to PostgreSQL and does not accept or process video. The React app is the application foundation; it does not yet provide animal management or monitoring workflows.

No animal detection, tracking, behavior recognition, anomaly detection, or health analysis is implemented. Behavioral flags, when implemented, will be prompts for human review and not disease diagnoses; veterinary assessment is required for health concerns.

## Project status and plan

- [Project audit](PROJECT_AUDIT.md): starting architecture, verified environment, and risks.
- [Four-week roadmap](PROJECT_ROADMAP.md): milestones and completion evidence.
- [Milestone progress](MILESTONE_PROGRESS.md): completed, active, and pending work.
