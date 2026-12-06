"""Pydantic v2 request and response schemas with category-aware ObjectId serialization."""

from datetime import datetime, timezone
from typing import Any, Literal, Optional

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

CATEGORIES = ("OPEN", "OBC", "EWS", "SC", "ST")


class MongoBaseModel(BaseModel):
    """Base schema that maps MongoDB `_id` (`ObjectId`) cleanly to string `id`."""

    model_config = ConfigDict(populate_by_name=True)

    @model_validator(mode="before")
    @classmethod
    def _normalize_mongo_id(cls, data: Any) -> Any:
        if isinstance(data, dict) and "_id" in data:
            copied = dict(data)
            copied["id"] = str(copied.pop("_id"))
            return copied
        return data


class HealthResponse(BaseModel):
    """Health check status payload."""

    status: Literal["ok"] = "ok"
    database: Literal["connected", "disconnected"]
    db_name: str


class CategoryRoundCutoffs(BaseModel):
    """Round 1, Round 2, and Round 3 closing ranks for a single reservation category."""

    round_1: Optional[int] = Field(default=None, ge=1)
    round_2: Optional[int] = Field(default=None, ge=1)
    round_3: Optional[int] = Field(default=None, ge=1)


class YearRoundCutoffs(BaseModel):
    """Round 1, Round 2, and Round 3 closing ranks (plus per-category breakdown) for a year."""

    round_1: Optional[int] = Field(default=None, ge=1)
    round_2: Optional[int] = Field(default=None, ge=1)
    round_3: Optional[int] = Field(default=None, ge=1)
    round_3_status: Optional[str] = None
    by_category: dict[str, CategoryRoundCutoffs] = Field(default_factory=dict)


def _normalize_cutoffs_by_year(
    raw: dict[str, Any],
) -> dict[str, YearRoundCutoffs]:
    """Ensure 2024/2025/2026 + by_category (OPEN/OBC/EWS/SC/ST) exist and 2026 R3 is Not Yet Done."""
    normalized: dict[str, YearRoundCutoffs] = {}
    for yr in ("2024", "2025", "2026"):
        val = raw.get(yr) or {}
        if isinstance(val, YearRoundCutoffs):
            yr_obj = val.model_copy(deep=True)
        else:
            yr_obj = YearRoundCutoffs.model_validate(val)

        norm_cats: dict[str, CategoryRoundCutoffs] = {}
        raw_cats = yr_obj.by_category or {}
        for cat in CATEGORIES:
            cat_val = raw_cats.get(cat) or raw_cats.get(cat.lower()) or {}
            if isinstance(cat_val, CategoryRoundCutoffs):
                norm_cats[cat] = cat_val.model_copy()
            else:
                norm_cats[cat] = CategoryRoundCutoffs.model_validate(cat_val)

        # Keep top-level Open ranks and by_category["OPEN"] synchronized
        open_cat = norm_cats["OPEN"]
        for rnd in ("round_1", "round_2", "round_3"):
            top_v = getattr(yr_obj, rnd)
            cat_v = getattr(open_cat, rnd)
            if cat_v is None and top_v is not None:
                setattr(open_cat, rnd, top_v)
            elif top_v is None and cat_v is not None:
                setattr(yr_obj, rnd, cat_v)

        if yr == "2026":
            yr_obj.round_3 = None
            yr_obj.round_3_status = "Not Yet Done"
            for cat in CATEGORIES:
                norm_cats[cat].round_3 = None

        yr_obj.by_category = norm_cats
        normalized[yr] = yr_obj
    return normalized


class GovtSurgeryCollegeCutoffCreate(BaseModel):
    """Payload to create or bulk-import a Government Medical College MS General Surgery record."""

    college_id: str = Field(..., min_length=1, max_length=80)
    college_name: str = Field(..., min_length=1, max_length=220)
    city: str = Field(..., min_length=1, max_length=100)
    state: str = Field(..., min_length=1, max_length=80)
    college_type: Literal["G"] = "G"
    quota: str = Field(default="AIQ", min_length=1, max_length=64)
    seats: Optional[int] = Field(default=None, ge=0)
    cutoffs_by_year: dict[str, YearRoundCutoffs] = Field(default_factory=dict)
    source_note: Optional[str] = Field(default=None, max_length=400)

    @field_validator("cutoffs_by_year")
    @classmethod
    def _validate_years(
        cls, value: dict[str, YearRoundCutoffs]
    ) -> dict[str, YearRoundCutoffs]:
        return _normalize_cutoffs_by_year(value)


class GovtSurgeryCollegeCutoff(MongoBaseModel):
    """Serialized Government Medical College MS General Surgery cutoff record."""

    id: str
    college_id: str
    college_name: str
    city: str
    state: str
    college_type: Literal["G"] = "G"
    quota: str
    seats: Optional[int] = None
    cutoffs_by_year: dict[str, YearRoundCutoffs]
    source_note: Optional[str] = None

    @field_validator("cutoffs_by_year", mode="before")
    @classmethod
    def _ensure_year_keys(
        cls, value: Any
    ) -> dict[str, YearRoundCutoffs]:
        return _normalize_cutoffs_by_year(value or {})


class CutoffListResponse(BaseModel):
    """Flat list response for Government Medical College cutoffs."""

    total: int
    items: list[GovtSurgeryCollegeCutoff]


class StateCutoffGroup(BaseModel):
    """State-wise group of Government Medical Colleges."""

    state: str
    college_count: int
    colleges: list[GovtSurgeryCollegeCutoff]


class GroupedCutoffsResponse(BaseModel):
    """State-grouped response for MS General Surgery Government Medical Colleges."""

    states: list[StateCutoffGroup]
    total_colleges: int
    total_states: int


class StateSummary(BaseModel):
    """State/UT count summary."""

    state: str
    college_count: int


class StatesListResponse(BaseModel):
    """Sorted list of Indian states/UTs and Government Surgical College counts."""

    total_states: int
    total_colleges: int
    states: list[StateSummary]


class BulkImportResponse(BaseModel):
    """Result summary for bulk upserting Government Medical College cutoff records."""

    upserted: int
    modified: int
    total_processed: int


class DeleteResponse(BaseModel):
    """Standard delete confirmation response."""

    deleted: bool
    id: str


class RankBandCollegeResponse(MongoBaseModel):
    """Legacy rank-band response model."""

    id: str
    record_id: Optional[str] = None
    branch_name: str = "MS General Surgery"
    rank_band: str = "20k-29k"
    year: int
    quota: str
    state: str = "Karnataka"
    college: str
    college_type: Literal["G"] = "G"


class RankBandListResponse(BaseModel):
    """Legacy rank-band list response model."""

    total: int
    items: list[RankBandCollegeResponse]


class AiqStateComparison(BaseModel):
    """State-level AIQ 2025 vs. 2026 comparison row."""

    state: str
    closing_2025: str
    closing_2026: str
    trend: str


class AiqComparisonResponse(MongoBaseModel):
    """AIQ 2025 vs. 2026 comparison document for MS General Surgery."""

    id: str
    branch_name: str = "MS General Surgery"
    title: str
    subtitle: str
    note: str
    overall_context: str
    states: list[AiqStateComparison]


class StateBondItem(BaseModel):
    """State-wise PG stipend and compulsory service bond details."""

    state: str
    stipend: str
    bond_duration: str
    notes: str


class BranchOverviewResponse(MongoBaseModel):
    """MS General Surgery metadata and state bond directory."""

    id: str
    branch_code: str = "SURG"
    branch_name: str = "MS General Surgery"
    type: str
    category_group: str
    description: str
    lifestyle: str
    emergency_load: str
    ss_scope: str
    private_practice: str
    state_bonds: list[StateBondItem] = Field(default_factory=list)


class ShortlistCreate(BaseModel):
    """Payload to bookmark a Government Medical College into the surgery shortlist."""

    college: str = Field(..., min_length=1, max_length=220)
    college_type: Literal["G"] = "G"
    quota: str = Field(..., min_length=1, max_length=64)
    year: Optional[int] = Field(default=None, ge=2024, le=2026)
    state: Optional[str] = Field(default=None, max_length=80)
    closing_rank: Optional[int] = Field(default=None, ge=1)
    notes: Optional[str] = Field(default=None, max_length=400)


class ShortlistResponse(MongoBaseModel):
    """Serialized shortlist entry."""

    id: str
    college: str
    college_type: Literal["G"] = "G"
    quota: str
    year: Optional[int] = None
    state: Optional[str] = None
    closing_rank: Optional[int] = None
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ShortlistListResponse(BaseModel):
    """Response wrapper for shortlisted Government colleges."""

    total: int
    items: list[ShortlistResponse]
