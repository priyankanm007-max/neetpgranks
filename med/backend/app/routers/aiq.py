"""State-wise AIQ 2025 vs. 2026 comparison endpoint for MS General Surgery."""

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status

from ..database import require_db
from ..schemas import AiqComparisonResponse

router = APIRouter(prefix="/api/v1/aiq-comparisons", tags=["AIQ Comparisons"])


@router.get("", response_model=AiqComparisonResponse)
async def get_aiq_comparisons(db: Any = Depends(require_db)) -> AiqComparisonResponse:
    """Return 2025 vs. 2026 AIQ closing ranks, overall context, and state trends."""
    doc = await db["aiq_comparisons"].find_one({"branch_name": "MS General Surgery"})
    if not doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="AIQ comparison data for MS General Surgery has not been seeded yet",
        )

    return AiqComparisonResponse.model_validate(doc)
