"""Curated 20,000 - 29,000 AIR Government Medical College rank-band endpoints."""

from typing import Any, Optional

from fastapi import APIRouter, Depends, Query

from ..database import require_db
from ..schemas import RankBandCollegeResponse, RankBandListResponse

router = APIRouter(prefix="/api/v1/rank-band", tags=["Rank Band 20k-29k"])


def _normalize_rank_band_quota(quota: str) -> str:
    """Map quota variants such as '2A / 2AG / OBC' to the rank-band key 'OBC'."""
    norm = quota.strip().upper()
    if "OBC" in norm or "2A" in norm:
        return "OBC"
    if norm in {"GM", "OPEN", "UR"}:
        return "GM"
    return norm


@router.get("", response_model=RankBandListResponse)
async def list_rank_band_colleges(
    year: Optional[int] = Query(default=None, ge=2024, le=2026),
    quota: Optional[str] = Query(
        default=None,
        description="Filter by quota: GM or OBC",
    ),
    state: Optional[str] = Query(
        default=None,
        description="Filter by state",
    ),
    db: Any = Depends(require_db),
) -> RankBandListResponse:
    """Return 20k-29k AIR Government Medical Colleges for MS General Surgery."""
    query: dict[str, Any] = {"college_type": "G"}
    if year is not None:
        query["year"] = year
    if quota and quota.strip() and quota.strip().lower() != "all":
        query["quota"] = _normalize_rank_band_quota(quota)
    if state and state.strip() and state.strip().lower() != "all":
        query["state"] = state.strip()

    cursor = db["rank_band_colleges"].find(query).sort(
        [("year", -1), ("quota", 1), ("college", 1)]
    )
    docs = await cursor.to_list(length=200)
    items = [RankBandCollegeResponse.model_validate(doc) for doc in docs]
    return RankBandListResponse(total=len(items), items=items)
