# LivestockCare AI Project Roadmap

**Target:** Small-scale, locally runnable MVP in four weeks.  
**Current stage:** Week 1 — foundation and detection.  
**Roadmap rule:** A milestone is complete only after its relevant behavior is exercised and its result is recorded in `MILESTONE_PROGRESS.md`.

## Week 1 — Foundation and detection

| Milestone | Work | Completion evidence |
|---|---|---|
| M1.1 Project audit and architecture | Inventory the repository, current behavior, tools, data, and risks; agree on a staged architecture. | `PROJECT_AUDIT.md` reflects the complete starting repository and verified local environment. |
| M1.2 Frontend and backend project setup | Add maintainable project structure, run instructions, dependency declarations, environment examples, and a repeatable local development/test workflow. Preserve the current dashboard. | Frontend and backend start from documented commands; focused checks pass. |
| M1.3 PostgreSQL connection and initial schema | Configure environment-based PostgreSQL access, SQLAlchemy models, and Alembic migration workflow. | A migration can be applied against the configured development database and basic persistence is tested. |
| M1.4 Dataset research and quality assessment | Identify candidate cattle/video datasets and document provenance, access/license, labels, coverage, and limitations. | `DATASET_REPORT.md` records sources and suitability; no dataset is described as available until obtained and inspected. |
| M1.5 YOLO animal detection | Select a compatible pretrained model only after verifying its supported classes and license; detect cattle in representative frames/video. | Model/version and limitations are documented; a sample run and measurable evaluation are recorded. |
| M1.6 Video upload and processing pipeline | Accept validated recorded video, track processing status, process safely, and make results/errors retrievable. | Automated upload, invalid-file, status, and processing tests pass; no successful result is returned for failed processing. |

**Week 1 gate:** Demonstrate a recorded-video upload and cattle detection with honest limitations. If suitable data or model licensing is unresolved, record the blocker rather than claiming validated cattle performance.

## Week 2 — Tracking and behavior

| Milestone | Work | Completion evidence |
|---|---|---|
| M2.1 ByteTrack integration | Add tracking to the supported detection pipeline. | Tracking configuration and representative clip output are reproducible. |
| M2.2 Animal tracking | Measure continuity and temporary ID changes. Keep tracking IDs distinct from registered animal identities. | Track continuity evidence and known failure cases are documented. |
| M2.3 Walking, standing, and resting classification | Define label criteria and implement only classes supported by available evidence. | Evaluation on labeled clips; uncertain cases return unknown. |
| M2.4 Activity extraction | Aggregate observations into intervals instead of treating every frame as an event. | Stored interval summaries are checked against representative video. |
| M2.5 Detection and behavior evaluation | Evaluate detection and supported behavior outputs on held-out footage. | Metrics, sample size, false-positive/negative analysis, and limitations are recorded. |

## Week 3 — Backend and intelligence

| Milestone | Work | Completion evidence |
|---|---|---|
| M3.1 Activity storage | Persist real video, tracking, and activity records with migrations and constraints. | CRUD and persistence tests pass against PostgreSQL. |
| M3.2 Historical activity baselines | Establish minimum-history rules and per-animal/activity aggregation. | Tests cover insufficient history and baseline calculations. |
| M3.3 Anomaly detection | Use transparent statistical baselines first; do not alert from one unreliable frame. | Tests cover normal, unusual, and insufficient-history inputs. |
| M3.4 Alert generation | Create explainable behavioral review alerts with acknowledgement status. | Alert reason, timestamp, severity/priority, and status are persisted and tested. |
| M3.5 FastAPI integration | Expose validated, documented routes with pagination/filtering and explicit errors. | API tests cover success, invalid input, missing records, and processing errors. |
| M3.6 PostgreSQL/API testing | Verify database transactions, migrations, and endpoint persistence together. | Integration suite passes using a configured development/test database. |

## Week 4 — Frontend and complete integration

| Milestone | Work | Completion evidence |
|---|---|---|
| M4.1 Public pages | Implement Home, About, Features, How It Works, and Contact; label unavailable functionality honestly. | Navigation and form behavior are tested. |
| M4.2 Reusable header and footer | Build consistent, responsive shared public-site components. | Desktop/mobile navigation and active states are verified. |
| M4.3 Dashboard | Replace sample metrics with API-backed records and complete loading/empty/error states. | Dashboard values match API/database fixtures and no production-facing mock data remains. |
| M4.4 Animal management | Add animal listing, registration, profile, search, and filtering. | Animal CRUD and UI validation are verified end-to-end. |
| M4.5 Video monitoring | Connect upload, processing status, processed output, tracking, and errors. | Recorded-video workflow passes from UI through API and persistence. |
| M4.6 Analytics and alerts | Display supported activity aggregates and acknowledgeable behavioral alerts. | Values match persisted records; alert states round-trip through the API. |
| M4.7 Frontend/backend integration | Centralize API configuration and implement refresh/loading/error handling. | Integration checks cover API failure and successful refresh. |
| M4.8 End-to-end testing | Test the documented local workflow, fix defects, and record remaining limitations. | Repeatable end-to-end evidence and final reports are present. |

## Priority risks and decisions

1. **Dataset availability and representativeness:** No dataset or labeled footage currently exists in the project. Data licensing, label quality, camera angles, occlusion, and barn conditions must be assessed before model claims.
2. **Behavior recognition feasibility:** A detection box alone does not establish feeding, drinking, walking, standing, or resting. These labels need a defined evidence source, zones/temporal signals, and validation; otherwise use unknown.
3. **Backend and database integration:** PostgreSQL is locally available, but application credentials and a project database are not configured. Store secrets only in local environment configuration.
4. **Model distribution and performance:** The current environment has AI libraries but no model weights. Verify supported classes, model license, hardware requirements, and performance before selecting weights or downloading large files.
5. **Current dashboard data:** Existing values and alerts are illustrative. Keep them clearly marked until real records back each metric.
6. **Scope and schedule:** The four-week target is a constraint, not evidence that each feature is feasible. Defer live cameras and unsupported recognition if necessary; do not relax validation or safety language.

## Current deliverables

- `PROJECT_AUDIT.md` — starting repository and environment audit.
- `MILESTONE_PROGRESS.md` — verified status and evidence by milestone.
- `README.md` — current prototype run instructions; update as real setup is introduced.
