# LivestockCare AI

LivestockCare AI is a prototype for monitoring livestock activity and helping farmers review unusual behavioral changes. The project is being built incrementally, starting with a responsive dashboard and a local development API.

> **Prototype status:** Dashboard metrics, activity charts, herd distribution, and alerts are illustrative sample data. Video selection currently provides a browser-only preview. No video is uploaded or analyzed, and the system does not diagnose animal health conditions.

## Dashboard preview

### Farm overview

![LivestockCare AI farm overview dashboard](docs/images/dashboard-overview.png)

### Activity and alerts

![LivestockCare AI herd activity and recent alerts](docs/images/dashboard-activity-alerts.png)

## Current features

- Responsive farm overview dashboard with navigation to camera preview, herd activity, and alerts.
- Local video selection, browser preview, and remove-video control. Selected files stay in the browser.
- FastAPI connection status displayed in the dashboard.
- Clearly labeled illustrative metrics, charts, activity summaries, and alerts.
- Behavioral alert disclaimer: alerts are for human review, not diagnoses.

## Tech stack

| Component | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS and dashboard styles |
| Backend | Python, FastAPI |
| API integration | REST; Vite proxies `/api` to FastAPI |

## Architecture

### Current prototype

The React dashboard and FastAPI service run separately during development. Vite forwards API requests to FastAPI. A selected video is previewed locally by the browser and is not sent to the backend.

```mermaid
flowchart LR
    Farmer --> React["React dashboard<br/>Vite + Tailwind"]
    React -->|"Page and section navigation"| Farmer
    React -->|"Browser-local file preview"| LocalVideo["Selected video"]
    React -->|"/api proxy"| FastAPI["FastAPI<br/>GET /api/health"]
    FastAPI -->|Health response| React
```

### Target MVP architecture

The following is the planned architecture, not functionality currently available in the prototype.

```mermaid
flowchart LR
    Farmer --> Dashboard["React dashboard"]
    Camera["Recorded video"] --> Upload["FastAPI upload and validation"]
    Dashboard --> Upload
    Upload --> Processing["Video processing service"]
    Processing --> OpenCV["OpenCV frame extraction"]
    OpenCV --> YOLO["YOLO animal detection"]
    YOLO --> Tracker["ByteTrack"]
    Tracker --> Behavior["Supported behavior analysis"]
    Behavior --> Activity["Aggregated activity records"]
    Activity --> Database[("PostgreSQL")]
    Database --> Baseline["Historical baseline and anomaly rules"]
    Baseline --> Alerts["Behavioral review alerts"]
    Database --> Dashboard
    Alerts --> Dashboard
    Farmer --> Review["Human review"]
    Dashboard --> Review
```

## Workflow

### Available now

1. Start the FastAPI backend and React development server.
2. The dashboard checks the backend health endpoint through Vite's `/api` proxy.
3. Navigate between Overview, Camera & video, Herd activity, and Alerts.
4. Select a video to preview it in the browser. Remove it when finished; the file is not uploaded.
5. Review the sample dashboard metrics, chart, herd distribution, and alerts as illustrative UI only.

### Planned recorded-video monitoring

1. Upload a recorded farm video to the backend.
2. Validate the file and report upload/processing status and any errors.
3. Extract video frames and run animal detection.
4. Track detections over time; tracking IDs are temporary and are not permanent animal identities.
5. Produce only behavior observations supported by available evidence; mark uncertain observations as unknown.
6. Aggregate activity records, persist them, and compare observations with historical baselines when sufficient history exists.
7. Show explainable behavioral alerts for human review. Alerts are not disease diagnoses.

## Run locally

### Requirements

- Python 3.11 or later
- Node.js 22.12 or later and npm

### 1. Start the backend

From the repository root, create and activate a virtual environment, install backend dependencies, and start FastAPI:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements-dev.txt
python -m uvicorn app.main:app --app-dir backend --reload --port 8001
```

The API health endpoint is [http://127.0.0.1:8001/api/health](http://127.0.0.1:8001/api/health). Interactive API documentation is available at [http://127.0.0.1:8001/docs](http://127.0.0.1:8001/docs).

### 2. Start the frontend

In a second PowerShell terminal:

```powershell
Set-Location frontend
npm ci
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The frontend proxies API requests to the backend on port `8001`.

### Optional: run the original static prototype

The original standalone HTML prototype is still available from the repository root:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Verify the project

Run backend tests from the repository root:

```powershell
python -m pytest backend\tests -q
```

Run frontend checks from the `frontend` directory:

```powershell
npm run build
npm run lint
```

## Current limitations

- Dashboard values and alerts are not retrieved from a database.
- PostgreSQL connection, application schema, and migrations are not set up yet.
- Video preview is local only; server upload and processing are not implemented.
- Animal detection, tracking, behavior recognition, and anomaly detection are not implemented.
- Animal management and historical reports are not implemented.

Behavioral changes, when implemented, will be prompts for human review and not confirmed diseases. Consult a veterinarian for health concerns.

## Project documents

- [Project audit](PROJECT_AUDIT.md)
- [Development roadmap](PROJECT_ROADMAP.md)
- [Milestone progress](MILESTONE_PROGRESS.md)
