"""Async MongoDB connection management and indexing using PyMongo AsyncMongoClient."""

from contextlib import asynccontextmanager
import logging
from typing import Any

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import Depends, FastAPI, HTTPException, Request, status
from pymongo import ASCENDING, AsyncMongoClient

from .config import get_settings

logger = logging.getLogger(__name__)


async def ensure_indexes(db: Any) -> None:
    """Create indexes for Government-only state-wise MS General Surgery queries."""
    cutoffs = db["surgery_cutoffs"]
    await cutoffs.create_index([("college_id", ASCENDING)], unique=True, sparse=True)
    await cutoffs.create_index([("state", ASCENDING), ("college_name", ASCENDING)])
    await cutoffs.create_index([("quota", ASCENDING)])
    await cutoffs.create_index([("college_type", ASCENDING)])
    await cutoffs.create_index([("city", ASCENDING)])
    for yr in ("2024", "2025", "2026"):
        await cutoffs.create_index([(f"cutoffs_by_year.{yr}.round_1", ASCENDING)])
        await cutoffs.create_index([(f"cutoffs_by_year.{yr}.round_2", ASCENDING)])
        await cutoffs.create_index([(f"cutoffs_by_year.{yr}.by_category.OPEN.round_1", ASCENDING)])
        await cutoffs.create_index([(f"cutoffs_by_year.{yr}.by_category.OBC.round_1", ASCENDING)])
        if yr != "2026":
            await cutoffs.create_index([(f"cutoffs_by_year.{yr}.round_3", ASCENDING)])

    rank_band = db["rank_band_colleges"]
    await rank_band.create_index(
        [("year", ASCENDING), ("quota", ASCENDING), ("college_type", ASCENDING)]
    )
    await rank_band.create_index([("record_id", ASCENDING)], unique=True, sparse=True)

    aiq = db["aiq_comparisons"]
    await aiq.create_index([("branch_name", ASCENDING)], unique=True)

    overview = db["branch_overview"]
    await overview.create_index([("branch_code", ASCENDING)], unique=True)

    shortlist = db["shortlist"]
    await shortlist.create_index(
        [("college", ASCENDING), ("quota", ASCENDING), ("year", ASCENDING)]
    )


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize a shared AsyncMongoClient on startup and close it on shutdown."""
    settings = get_settings()
    client = AsyncMongoClient(
        settings.mongodb_uri,
        serverSelectionTimeoutMS=3000,
    )
    db = client[settings.mongodb_db_name]
    app.state.mongo_client = client
    app.state.db = db

    try:
        await db.command("ping")
        await ensure_indexes(db)
        logger.info("Connected to MongoDB database '%s'", settings.mongodb_db_name)
    except Exception as exc:
        logger.warning(
            "MongoDB unreachable at startup (API will still boot for /api/health): %s",
            exc,
        )

    try:
        yield
    finally:
        await client.close()


def get_db(request: Request) -> Any:
    """FastAPI dependency returning the shared async MongoDB database handle."""
    return getattr(request.app.state, "db", None)


def require_db(db: Any = Depends(get_db)) -> Any:
    """Ensure a database handle is available or raise 503 Service Unavailable."""
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database is not initialized",
        )
    return db


def parse_object_id(value: str) -> ObjectId:
    """Validate and convert a string ID to BSON ObjectId."""
    try:
        return ObjectId(value)
    except (InvalidId, TypeError) as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid ObjectId: '{value}'",
        ) from exc
