# Milestone Progress

**Last updated:** 2026-12-27

| Milestone | Status | Evidence / notes |
|---|---|---|
| M1.1 Project audit and architecture | Complete | Full workspace inventory and all four existing files inspected. Findings recorded in `PROJECT_AUDIT.md`; no backend, database integration, model weights, datasets, or tests were present. |
| M1.2 Frontend and backend project setup | Complete | Added a Vite + React + TypeScript frontend with Tailwind CSS, a centralized API health client, real FastAPI health status UI, and `/api` development proxy. Added backend dependency manifests, run instructions, and ignores. The original static dashboard remains intact. |
| M1.3 PostgreSQL connection and initial schema | Pending | PostgreSQL 19 service accepts connections on localhost:5432, but app credentials/database/schema have not been verified or created. |
| M1.4 Dataset research and quality assessment | Pending | No dataset or annotations are present. Candidate sources and their licenses/quality have not yet been assessed. |
| M1.5 YOLO animal detection | Pending | Ultralytics and PyTorch import in the global Python environment; no weights or project detector implementation are present. |
| M1.6 Video upload and processing pipeline | Pending | Existing video selection is local browser preview only; it does not upload or process video. |
| M2.1–M2.5 Tracking and behavior | Pending | No tracking, behavior classification, activity extraction, or evaluation. |
| M3.1–M3.6 Backend and intelligence | Pending | No persistent activity, baseline, anomaly, alert, or API integration. |
| M4.1–M4.8 Frontend and complete integration | Pending | React now opens on the responsive farm overview dashboard. Sidebar links navigate to dashboard sections, local video selection previews in-browser, the notice can be dismissed, and the API health status is shown. Metrics, charts, activity distribution, and alerts are illustrative; animal management and API-backed farm monitoring remain unimplemented. |

## Current verification

- Repository inventory: four files (`index.html`, `styles.css`, `app.js`, and `README.md`).
- Local runtimes observed: Python 3.14.2, Node.js 22.16.0, npm 10.9.2.
- Import availability observed in the current Python environment: FastAPI, SQLAlchemy, Alembic, OpenCV, Ultralytics, PyTorch, pytest.
- PostgreSQL readiness check: `localhost:5432 - accepting connections`.
- `python -m pytest backend\tests -q`: 1 passed (the globally installed pytest-asyncio plugin emitted a configuration deprecation warning).
- Started Uvicorn on `127.0.0.1:8766` and requested `/api/health`: returned `{"status":"ok"}`; the temporary server was stopped afterward.
- `Set-Location frontend; npm run build`: passed (TypeScript check and Vite production build).
- `Set-Location frontend; npm run lint`: passed with no warnings after adjusting API status initialization.
- Frontend browser check at `http://127.0.0.1:5173`: rendered the React workspace and displayed the API as connected.
- `http://127.0.0.1:5173/api/health`: returned `{"status":"ok"}` through the Vite proxy to FastAPI.
- Frontend dependency installation reported 0 vulnerabilities.
- After replacing the setup shell with the dashboard, `frontend\npm run build` and `frontend\npm run lint` both passed.
- Browser validation confirmed the dashboard renders, the Alerts navigation updates the URL to `#alerts`, and the prototype notice dismisses successfully.
- Local video selection/removal has not been exercised with a sample clip in this browser session; all dashboard metrics and alerts remain sample data.

## Next milestone

M1.3 — configure and verify a real PostgreSQL application connection, then add the initial schema and migration workflow.
