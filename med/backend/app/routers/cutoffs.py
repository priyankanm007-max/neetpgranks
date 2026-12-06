"""Government Medical College MS General Surgery cutoffs, state grouping, and bulk import."""

from collections import defaultdict
import re
from typing import Any, Optional, Union

from fastapi import APIRouter, Depends, HTTPException, Query, status

from ..database import parse_object_id, require_db
from ..schemas import (
    BulkImportResponse,
    CutoffListResponse,
    DeleteResponse,
    GovtSurgeryCollegeCutoff,
    GovtSurgeryCollegeCutoffCreate,
    GroupedCutoffsResponse,
    StateCutoffGroup,
    StatesListResponse,
    StateSummary,
)

router = APIRouter(prefix="/api/v1/cutoffs", tags=["Cutoffs"])
states_router = APIRouter(prefix="/api/v1/states", tags=["States"])

_CATEGORY_ALIASES: dict[str, str] = {
    "OPEN": "OPEN",
    "GM": "OPEN",
    "UR": "OPEN",
    "GENERAL": "OPEN",
    "GM / OPEN": "OPEN",
    "OBC": "OBC",
    "2A / 2AG / OBC": "OBC",
    "EWS": "EWS",
    "SC": "SC",
    "ST": "ST",
}


def _resolve_category_key(quota: Optional[str]) -> Optional[str]:
    """Map quota query parameter to a reservation category key (OPEN/OBC/EWS/SC/ST)."""
    if not quota or not quota.strip():
        return None
    upper = quota.strip().upper()
    if upper in {"ALL", "AIQ"}:
        return "OPEN" if upper == "AIQ" else None
    return _CATEGORY_ALIASES.get(upper)


def _college_sort_key(
    col: GovtSurgeryCollegeCutoff,
    year_str: str,
    category_key: Optional[str],
) -> tuple[Any, ...]:
    """Sort colleges within a state by Round 1 closing AIR ascending (nulls last)."""
    yr_data = col.cutoffs_by_year.get(year_str)
    open_cat = yr_data.by_category.get("OPEN") if yr_data else None
    target_cat = (
        yr_data.by_category.get(category_key or "OPEN")
        if yr_data and category_key
        else open_cat
    )

    cat_r1 = target_cat.round_1 if target_cat else None
    cat_r2 = target_cat.round_2 if target_cat else None
    cat_r3 = target_cat.round_3 if target_cat else None
    open_r1 = open_cat.round_1 if open_cat else None
    open_r2 = open_cat.round_2 if open_cat else None
    open_r3 = open_cat.round_3 if open_cat else None

    return (
        cat_r1 is None,
        cat_r1 if cat_r1 is not None else 0,
        cat_r2 is None,
        cat_r2 if cat_r2 is not None else 0,
        cat_r3 is None,
        cat_r3 if cat_r3 is not None else 0,
        open_r1 is None,
        open_r1 if open_r1 is not None else 0,
        open_r2 is None,
        open_r2 if open_r2 is not None else 0,
        open_r3 is None,
        open_r3 if open_r3 is not None else 0,
        col.college_name.lower(),
    )


def _build_rank_or_clauses(
    year: Optional[int],
    min_rank: Optional[int],
    max_rank: Optional[int],
    category_key: Optional[str],
) -> list[dict[str, Any]]:
    """Build MongoDB $or clauses matching closing ranks across selected year(s) and category."""
    rank_filter: dict[str, int] = {}
    if min_rank is not None:
        rank_filter["$gte"] = min_rank
    if max_rank is not None:
        rank_filter["$lte"] = max_rank
    if not rank_filter:
        return []

    target_years = [str(year)] if year is not None else ["2024", "2025", "2026"]
    cat = category_key or "OPEN"
    clauses: list[dict[str, Any]] = []
    for yr in target_years:
        rounds = ("round_1", "round_2") if yr == "2026" else ("round_1", "round_2", "round_3")
        for rnd in rounds:
            clauses.append({f"cutoffs_by_year.{yr}.by_category.{cat}.{rnd}": dict(rank_filter)})
            if cat == "OPEN":
                clauses.append({f"cutoffs_by_year.{yr}.{rnd}": dict(rank_filter)})
    return clauses


@router.get(
    "",
    response_model=Union[GroupedCutoffsResponse, CutoffListResponse],
)
async def list_cutoffs(
    state: Optional[str] = Query(
        default=None,
        description="Filter by Indian state/UT or 'All'",
    ),
    year: Optional[int] = Query(
        default=None,
        ge=2024,
        le=2026,
        description="Counselling year (2024, 2025, or 2026)",
    ),
    quota: Optional[str] = Query(
        default=None,
        description="Category/Quota view (All, AIQ, OPEN, GM, OBC, EWS, SC, ST, State Govt)",
    ),
    min_rank: Optional[int] = Query(
        default=None,
        ge=1,
        description="Minimum closing rank (AIR)",
    ),
    max_rank: Optional[int] = Query(
        default=None,
        ge=1,
        description="Maximum closing rank (AIR)",
    ),
    search: Optional[str] = Query(
        default=None,
        description="Case-insensitive college name or city substring search",
    ),
    grouped_by_state: bool = Query(
        default=False,
        description="When true, group results under state section objects",
    ),
    db: Any = Depends(require_db),
) -> Union[GroupedCutoffsResponse, CutoffListResponse]:
    """List Government Medical College MS General Surgery cutoffs across all states."""
    if min_rank is not None and max_rank is not None and min_rank > max_rank:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="min_rank cannot be greater than max_rank",
        )

    and_clauses: list[dict[str, Any]] = [{"college_type": "G"}]

    if state and state.strip() and state.strip().lower() != "all":
        and_clauses.append(
            {"state": {"$regex": f"^{re.escape(state.strip())}$", "$options": "i"}}
        )

    category_key = _resolve_category_key(quota)
    # Keep all Indian states & GMCs visible for category views (OPEN/GM/OBC/EWS/SC/ST/AIQ)
    if (
        quota
        and quota.strip()
        and quota.strip().lower() != "all"
        and category_key is None
    ):
        and_clauses.append(
            {"quota": {"$regex": f"^{re.escape(quota.strip())}$", "$options": "i"}}
        )

    if search and search.strip():
        pattern = re.escape(search.strip())
        and_clauses.append(
            {
                "$or": [
                    {"college_name": {"$regex": pattern, "$options": "i"}},
                    {"city": {"$regex": pattern, "$options": "i"}},
                ]
            }
        )

    rank_clauses = _build_rank_or_clauses(year, min_rank, max_rank, category_key)
    if rank_clauses:
        and_clauses.append({"$or": rank_clauses})

    query: dict[str, Any] = (
        and_clauses[0] if len(and_clauses) == 1 else {"$and": and_clauses}
    )

    cursor = db["surgery_cutoffs"].find(query).sort(
        [("state", 1), ("college_name", 1)]
    )
    docs = await cursor.to_list(length=1000)
    items = [GovtSurgeryCollegeCutoff.model_validate(doc) for doc in docs]

    active_year = str(year or 2026)

    if grouped_by_state:
        by_state: dict[str, list[GovtSurgeryCollegeCutoff]] = defaultdict(list)
        for item in items:
            by_state[item.state].append(item)

        state_groups = [
            StateCutoffGroup(
                state=state_name,
                college_count=len(colleges),
                colleges=sorted(
                    colleges,
                    key=lambda c: _college_sort_key(c, active_year, category_key),
                ),
            )
            for state_name, colleges in sorted(by_state.items(), key=lambda kv: kv[0])
        ]
        return GroupedCutoffsResponse(
            states=state_groups,
            total_colleges=len(items),
            total_states=len(state_groups),
        )

    sorted_items = sorted(
        items,
        key=lambda c: (c.state.lower(), _college_sort_key(c, active_year, category_key)),
    )
    return CutoffListResponse(total=len(sorted_items), items=sorted_items)


@router.post(
    "",
    response_model=GovtSurgeryCollegeCutoff,
    status_code=status.HTTP_201_CREATED,
)
async def create_cutoff(
    payload: GovtSurgeryCollegeCutoffCreate,
    db: Any = Depends(require_db),
) -> GovtSurgeryCollegeCutoff:
    """Create or upsert a Government Medical College MS General Surgery record."""
    doc = payload.model_dump()
    doc["college_type"] = "G"
    await db["surgery_cutoffs"].update_one(
        {"college_id": doc["college_id"]},
        {"$set": doc},
        upsert=True,
    )
    saved = await db["surgery_cutoffs"].find_one({"college_id": doc["college_id"]})
    return GovtSurgeryCollegeCutoff.model_validate(saved)


@router.post("/bulk-import", response_model=BulkImportResponse)
async def bulk_import_cutoffs(
    records: list[GovtSurgeryCollegeCutoffCreate],
    db: Any = Depends(require_db),
) -> BulkImportResponse:
    """Bulk upsert verified Government Medical College round-wise records from MCC extractions."""
    upserted = 0
    modified = 0
    for record in records:
        doc = record.model_dump()
        doc["college_type"] = "G"
        result = await db["surgery_cutoffs"].update_one(
            {"college_id": doc["college_id"]},
            {"$set": doc},
            upsert=True,
        )
        if getattr(result, "upserted_id", None) is not None:
            upserted += 1
        elif getattr(result, "modified_count", 0) > 0:
            modified += 1

    return BulkImportResponse(
        upserted=upserted,
        modified=modified,
        total_processed=len(records),
    )


@router.delete("/{cutoff_id}", response_model=DeleteResponse)
async def delete_cutoff(
    cutoff_id: str,
    db: Any = Depends(require_db),
) -> DeleteResponse:
    """Delete a Government Medical College cutoff record by ObjectId."""
    obj_id = parse_object_id(cutoff_id)
    result = await db["surgery_cutoffs"].delete_one({"_id": obj_id})
    if result.deleted_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Cutoff '{cutoff_id}' not found",
        )
    return DeleteResponse(deleted=True, id=cutoff_id)


@states_router.get("", response_model=StatesListResponse)
async def list_states(db: Any = Depends(require_db)) -> StatesListResponse:
    """Return sorted list of Indian states/UTs with Government Surgical College counts."""
    cursor = db["surgery_cutoffs"].find({"college_type": "G"}).sort(
        [("state", 1), ("college_name", 1)]
    )
    docs = await cursor.to_list(length=1000)

    counts: dict[str, int] = defaultdict(int)
    for doc in docs:
        state_name = doc.get("state")
        if state_name:
            counts[state_name] += 1

    summaries = [
        StateSummary(state=state_name, college_count=count)
        for state_name, count in sorted(counts.items(), key=lambda kv: kv[0])
    ]
    return StatesListResponse(
        total_states=len(summaries),
        total_colleges=sum(s.college_count for s in summaries),
        states=summaries,
    )
