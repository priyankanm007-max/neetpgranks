# MS General Surgery — All-India Government Medical Colleges Explorer

A focused **MS General Surgery (`SURG`)** cutoff and counselling explorer exclusively covering **Government Medical Colleges (`G`) across India**, organized **state-wise** with **Round 1, Round 2, and Round 3** closing ranks for **2024, 2025, and 2026** (with **2026 Round 3** explicitly marked as `Not Yet Done`).

## Features

- **Government Medical Colleges Only:** Zero Private, Deemed, or DNB entries; every record is a recognized Government Medical College (`college_type: "G"`).
- **All-India State-Wise View:** Every Indian state and UT renders sequentially state-by-state by default, with a **State / UT Filter** (`All States` + individual states), **Quota / Category** filter (`All`, `AIQ`, `GM / Open`, `OBC`, `SC`), and live **College / City Search**.
- **Year & Round Selector:**
  - **2026 (R1–R2):** Displays `College Name`, `Quota`, `Round 1 AIR`, `Round 2 AIR`, `Round 3 (Not Yet Done)`, and `Action`.
  - **2025 (R1–R3)** & **2024 (R1–R3):** Displays `College Name`, `Quota`, `Round 1 AIR`, `Round 2 AIR`, `Round 3 AIR`, and `Action` (unconfirmed round numbers show `—`).
- **Bulk MCC Import (`POST /api/v1/cutoffs/bulk-import`):** Upsert official MCC PDF/CSV round-wise extractions directly into MongoDB Atlas.
- **AIQ Trends, Overview & Shortlist:** 2025 vs. 2026 AIQ state comparisons, specialty metadata, state stipend/bond directory, and MongoDB-backed college shortlisting with CSV/JSON export.

## Run Locally

### 1. Start the FastAPI + MongoDB Backend (Port 8001)

Configure `backend/.env` from `backend/.env.example`, seed the database once (idempotent), and start Uvicorn:

```sh
backend/.venv/bin/python -m backend.app.seed
backend/.venv/bin/uvicorn backend.app.main:app --port 8001
```

Verify API health at [http://127.0.0.1:8001/api/health](http://127.0.0.1:8001/api/health) and interactive docs at [http://127.0.0.1:8001/docs](http://127.0.0.1:8001/docs).

### 2. Start the Frontend Server (Port 8000)

From this root folder, start a static HTTP server in a second terminal:

```sh
python3 -m http.server 8000
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) (or [http://localhost:8000](http://localhost:8000)). The header badge shows **MongoDB Live** when connected to `127.0.0.1:8001`, or **Offline Cache** if running standalone.
