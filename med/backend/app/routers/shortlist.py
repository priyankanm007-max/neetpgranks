"""College shortlist / wishlist CRUD and CSV/JSON export endpoints."""

import csv
from datetime import datetime, timezone
import io
import json
import re
from typing import Any, Literal, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status

from ..database import parse_object_id, require_db
from ..schemas import (
    DeleteResponse,
    ShortlistCreate,
    ShortlistListResponse,
    ShortlistResponse,
)

router = APIRouter(prefix="/api/v1/shortlist", tags=["Shortlist"])


@router.get("", response_model=ShortlistListResponse)
async def list_shortlist(db: Any = Depends(require_db)) -> ShortlistListResponse:
    """Return all shortlisted MS General Surgery colleges."""
    cursor = db["shortlist"].find({}).sort([("created_at", -1)])
    docs = await cursor.to_list(length=500)
    items = [ShortlistResponse.model_validate(doc) for doc in docs]
    return ShortlistListResponse(total=len(items), items=items)


@router.get("/export")
async def export_shortlist(
    format: Literal["csv", "json"] = Query(
        default="csv",
        description="Export format: csv or json",
    ),
    db: Any = Depends(require_db),
) -> Response:
    """Download the college shortlist as a CSV or JSON file."""
    cursor = db["shortlist"].find({}).sort([("created_at", -1)])
    docs = await cursor.to_list(length=500)
    items = [ShortlistResponse.model_validate(doc) for doc in docs]

    if format == "json":
        payload = [item.model_dump(mode="json") for item in items]
        return Response(
            content=json.dumps(payload, indent=2),
            media_type="application/json",
            headers={
                "Content-Disposition": (
                    'attachment; filename="ms_general_surgery_shortlist.json"'
                )
            },
        )

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(
        [
            "ID",
            "College",
            "College Type",
            "Quota",
            "Year",
            "State",
            "Closing Rank",
            "Notes",
            "Created At",
        ]
    )
    for item in items:
        writer.writerow(
            [
                item.id,
                item.college,
                item.college_type or "",
                item.quota,
                item.year or "",
                item.state or "",
                item.closing_rank or "",
                item.notes or "",
                item.created_at.isoformat(),
            ]
        )

    return Response(
        content=output.getvalue(),
        media_type="text/csv; charset=utf-8",
        headers={
            "Content-Disposition": (
                'attachment; filename="ms_general_surgery_shortlist.csv"'
            )
        },
    )


@router.post("", response_model=ShortlistResponse, status_code=status.HTTP_201_CREATED)
async def add_to_shortlist(
    payload: ShortlistCreate,
    db: Any = Depends(require_db),
) -> ShortlistResponse:
    """Bookmark a college into the shortlist, preventing duplicate entries."""
    college_clean = payload.college.strip()
    quota_clean = payload.quota.strip()

    existing = await db["shortlist"].find_one(
        {
            "college": {"$regex": f"^{re.escape(college_clean)}$", "$options": "i"},
            "quota": {"$regex": f"^{re.escape(quota_clean)}$", "$options": "i"},
            "year": payload.year,
        }
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This college, quota, and year combination is already shortlisted",
        )

    doc = payload.model_dump()
    doc["college"] = college_clean
    doc["quota"] = quota_clean
    doc["college_type"] = "G"
    doc["created_at"] = datetime.now(timezone.utc)

    result = await db["shortlist"].insert_one(doc)
    created = await db["shortlist"].find_one({"_id": result.inserted_id})
    return ShortlistResponse.model_validate(created)


@router.delete("/{shortlist_id}", response_model=DeleteResponse)
async def remove_from_shortlist(
    shortlist_id: str,
    db: Any = Depends(require_db),
) -> DeleteResponse:
    """Remove a shortlisted college by ObjectId."""
    obj_id = parse_object_id(shortlist_id)
    result = await db["shortlist"].delete_one({"_id": obj_id})
    if result.deleted_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Shortlist item '{shortlist_id}' not found",
        )
    return DeleteResponse(deleted=True, id=shortlist_id)
