"""FastAPI application entrypoint for MS General Surgery NEET PG Explorer API."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .database import lifespan
from .routers import aiq, cutoffs, health, overview, rank_band, shortlist

settings = get_settings()

app = FastAPI(
    title="MS General Surgery NEET PG Counselling & Cutoff API",
    description=(
        "Standalone REST JSON API backed by MongoDB for MS General Surgery "
        "cutoffs, 20k-29k rank-band allotments, AIQ 2025 vs. 2026 comparisons, "
        "state bond/stipend data, and college shortlist management."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(cutoffs.router)
app.include_router(cutoffs.states_router)
app.include_router(rank_band.router)
app.include_router(aiq.router)
app.include_router(overview.router)
app.include_router(shortlist.router)
