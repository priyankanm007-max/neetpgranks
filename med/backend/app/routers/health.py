"""Health check endpoint reporting MongoDB connectivity."""

from typing import Any

from fastapi import APIRouter, Depends

from ..config import Settings, get_settings
from ..database import get_db
from ..schemas import HealthResponse

router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health", response_model=HealthResponse)
async def health_check(
    db: Any = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> HealthResponse:
    """Ping MongoDB and report API & database health status."""
    db_status = "disconnected"
    if db is not None:
        try:
            await db.command("ping")
            db_status = "connected"
        except Exception:
            db_status = "disconnected"

    return HealthResponse(
        status="ok",
        database=db_status,
        db_name=settings.mongodb_db_name,
    )
