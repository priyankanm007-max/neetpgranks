"""MS General Surgery branch metadata and state-wise bond/stipend directory."""

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status

from ..database import require_db
from ..schemas import BranchOverviewResponse

router = APIRouter(prefix="/api/v1/overview", tags=["Overview & Bonds"])


@router.get("", response_model=BranchOverviewResponse)
async def get_branch_overview(db: Any = Depends(require_db)) -> BranchOverviewResponse:
    """Return MS General Surgery clinical metadata and state bond/stipend rules."""
    doc = await db["branch_overview"].find_one({"branch_code": "SURG"})
    if not doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Branch overview for MS General Surgery has not been seeded yet",
        )

    return BranchOverviewResponse.model_validate(doc)
