"""Offline FastAPI TestClient suite for Govt-only State-wise MS General Surgery API."""

import asyncio
import csv
import io
import json
import re
from types import SimpleNamespace
from typing import Any, Optional

from bson import ObjectId
from fastapi.testclient import TestClient
import pytest

from backend.app.database import get_db
from backend.app.main import app
from backend.app.seed import seed_database


def _get_nested(doc: dict[str, Any], dotted_key: str) -> tuple[bool, Any]:
    """Resolve dot-notation paths like 'cutoffs_by_year.2026.round_1'."""
    curr: Any = doc
    for part in dotted_key.split("."):
        if isinstance(curr, dict) and part in curr:
            curr = curr[part]
        else:
            return False, None
    return True, curr


class InMemoryCursor:
    """Minimal async cursor supporting sort() and to_list()."""

    def __init__(self, docs: list[dict[str, Any]]) -> None:
        self._docs = docs

    def sort(self, key_specs: list[tuple[str, int]]) -> "InMemoryCursor":
        for field, direction in reversed(key_specs):
            reverse = direction < 0
            self._docs.sort(
                key=lambda d: (
                    _get_nested(d, field)[1] is None,
                    _get_nested(d, field)[1]
                    if _get_nested(d, field)[1] is not None
                    else "",
                ),
                reverse=reverse,
            )
        return self

    async def to_list(self, length: int = 1000) -> list[dict[str, Any]]:
        return [dict(doc) for doc in self._docs[:length]]


def _matches_query(doc: dict[str, Any], query: dict[str, Any]) -> bool:
    """Evaluate MongoDB equality, $and, $or, $in, $ne, $exists, $gte/$lte, and $regex."""
    for field, condition in query.items():
        if field == "$and":
            if not all(_matches_query(doc, sub) for sub in condition):
                return False
            continue
        if field == "$or":
            if not any(_matches_query(doc, sub) for sub in condition):
                return False
            continue

        exists, val = _get_nested(doc, field)
        if isinstance(condition, dict):
            if "$exists" in condition and exists != bool(condition["$exists"]):
                return False
            if "$ne" in condition and val == condition["$ne"]:
                return False
            if "$in" in condition and val not in condition["$in"]:
                return False
            if "$nin" in condition and val in condition["$nin"]:
                return False
            if "$gte" in condition:
                if val is None or val < condition["$gte"]:
                    return False
            if "$lte" in condition:
                if val is None or val > condition["$lte"]:
                    return False
            if "$regex" in condition:
                flags = re.IGNORECASE if "i" in condition.get("$options", "") else 0
                if val is None or not re.search(condition["$regex"], str(val), flags):
                    return False
        else:
            if val != condition:
                return False
    return True


class InMemoryCollection:
    """In-memory async collection emulating PyMongo's AsyncCollection API."""

    def __init__(self) -> None:
        self.docs: list[dict[str, Any]] = []
        self.indexes: list[Any] = []

    async def create_index(self, keys: Any, **kwargs: Any) -> str:
        self.indexes.append((keys, kwargs))
        return "idx"

    def find(self, query: dict[str, Any]) -> InMemoryCursor:
        matched = [dict(d) for d in self.docs if _matches_query(d, query)]
        return InMemoryCursor(matched)

    async def find_one(self, query: dict[str, Any]) -> Optional[dict[str, Any]]:
        for doc in self.docs:
            if _matches_query(doc, query):
                return dict(doc)
        return None

    async def insert_one(self, doc: dict[str, Any]) -> SimpleNamespace:
        stored = dict(doc)
        stored.setdefault("_id", ObjectId())
        self.docs.append(stored)
        return SimpleNamespace(inserted_id=stored["_id"])

    async def update_one(
        self,
        filter_q: dict[str, Any],
        update_q: dict[str, Any],
        upsert: bool = False,
    ) -> SimpleNamespace:
        payload = update_q.get("$set", {})
        for idx, existing in enumerate(self.docs):
            if _matches_query(existing, filter_q):
                updated = dict(existing)
                updated.update(payload)
                self.docs[idx] = updated
                return SimpleNamespace(matched_count=1, modified_count=1, upserted_id=None)

        if upsert:
            new_doc = dict(filter_q)
            new_doc.update(payload)
            new_doc["_id"] = ObjectId()
            self.docs.append(new_doc)
            return SimpleNamespace(matched_count=0, modified_count=0, upserted_id=new_doc["_id"])

        return SimpleNamespace(matched_count=0, modified_count=0, upserted_id=None)

    async def delete_one(self, filter_q: dict[str, Any]) -> SimpleNamespace:
        for idx, doc in enumerate(self.docs):
            if _matches_query(doc, filter_q):
                self.docs.pop(idx)
                return SimpleNamespace(deleted_count=1)
        return SimpleNamespace(deleted_count=0)

    async def delete_many(self, filter_q: dict[str, Any]) -> SimpleNamespace:
        before = len(self.docs)
        self.docs = [d for d in self.docs if not _matches_query(d, filter_q)]
        return SimpleNamespace(deleted_count=before - len(self.docs))


class InMemoryDatabase:
    """In-memory async database emulating AsyncDatabase."""

    def __init__(self, healthy: bool = True) -> None:
        self.healthy = healthy
        self.collections: dict[str, InMemoryCollection] = {}

    def __getitem__(self, name: str) -> InMemoryCollection:
        if name not in self.collections:
            self.collections[name] = InMemoryCollection()
        return self.collections[name]

    async def command(self, cmd: str) -> dict[str, int]:
        if not self.healthy:
            raise ConnectionError("Simulated MongoDB outage")
        return {"ok": 1}


@pytest.fixture()
def mock_db() -> InMemoryDatabase:
    """Provide a freshly seeded in-memory async MongoDB database."""
    db = InMemoryDatabase(healthy=True)
    asyncio.run(seed_database(db))
    return db


@pytest.fixture()
def client(mock_db: InMemoryDatabase):
    """Provide a FastAPI TestClient wired to the offline in-memory DB."""
    app.dependency_overrides[get_db] = lambda: mock_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def test_health_connected_and_disconnected(mock_db: InMemoryDatabase) -> None:
    app.dependency_overrides[get_db] = lambda: mock_db
    with TestClient(app) as test_client:
        res = test_client.get("/api/health")
        assert res.status_code == 200
        assert res.json()["database"] == "connected"

    disconnected_db = InMemoryDatabase(healthy=False)
    app.dependency_overrides[get_db] = lambda: disconnected_db
    with TestClient(app) as test_client:
        res = test_client.get("/api/health")
        assert res.status_code == 200
        assert res.json()["database"] == "disconnected"
    app.dependency_overrides.clear()


def test_seed_is_govt_only_and_idempotent(mock_db: InMemoryDatabase) -> None:
    cutoffs = mock_db["surgery_cutoffs"].docs
    rank_band = mock_db["rank_band_colleges"].docs
    states = {c["state"] for c in cutoffs}

    assert len(cutoffs) >= 280
    assert len(cutoffs) == 286
    assert len(states) == 33
    assert len(rank_band) == 0
    assert all(c["college_type"] == "G" for c in cutoffs)
    assert all(
        c["cutoffs_by_year"]["2026"]["round_3"] is None
        and c["cutoffs_by_year"]["2026"]["round_3_status"] == "Not Yet Done"
        and "OBC" in c["cutoffs_by_year"]["2026"]["by_category"]
        for c in cutoffs
    )

    asyncio.run(seed_database(mock_db))
    assert len(mock_db["surgery_cutoffs"].docs) == 286
    assert len(mock_db["rank_band_colleges"].docs) == 0


def test_states_and_grouped_cutoffs(client: TestClient) -> None:
    states_res = client.get("/api/v1/states")
    assert states_res.status_code == 200
    states_body = states_res.json()
    assert states_body["total_colleges"] == 286
    state_names = [s["state"] for s in states_body["states"]]
    assert len(state_names) == 33
    assert "Maharashtra" in state_names
    assert "Karnataka" in state_names
    assert "Delhi" in state_names
    assert "Andaman & Nicobar Islands" in state_names

    # Default All view (Delhi sorted by Round 1 AIR ascending)
    grouped_res = client.get("/api/v1/cutoffs?grouped_by_state=true&state=Delhi&year=2026")
    assert grouped_res.status_code == 200
    grouped = grouped_res.json()
    assert grouped["total_states"] == 1
    assert grouped["states"][0]["state"] == "Delhi"
    delhi_cols = grouped["states"][0]["colleges"]
    assert [c["college_id"] for c in delhi_cols[:6]] == [
        "DL-ABVIMS-DEL",
        "DL-VMMC-DEL",
        "DL-MAMC-DEL",
        "DL-LHMC-DEL",
        "DL-UCMS-DEL",
        "DL-ESIC-BAS",
    ]
    vmmc = next(c for c in delhi_cols if c["college_id"] == "DL-VMMC-DEL")
    assert vmmc["cutoffs_by_year"]["2024"]["round_1"] == 258
    assert vmmc["cutoffs_by_year"]["2024"]["by_category"]["OBC"]["round_1"] == 588
    assert vmmc["cutoffs_by_year"]["2025"]["round_1"] == 322
    assert vmmc["cutoffs_by_year"]["2025"]["round_2"] == 349
    assert vmmc["cutoffs_by_year"]["2025"]["round_3"] == 451
    assert vmmc["cutoffs_by_year"]["2025"]["by_category"]["OBC"]["round_1"] == 1072
    assert vmmc["cutoffs_by_year"]["2026"]["round_1"] == 526
    assert vmmc["cutoffs_by_year"]["2026"]["round_2"] == 625
    assert vmmc["cutoffs_by_year"]["2026"]["by_category"]["OBC"]["round_2"] == 1219
    assert vmmc["cutoffs_by_year"]["2026"]["by_category"]["EWS"]["round_2"] == 1727
    assert vmmc["cutoffs_by_year"]["2026"]["by_category"]["SC"]["round_2"] == 12214
    assert vmmc["cutoffs_by_year"]["2026"]["round_3"] is None
    assert vmmc["cutoffs_by_year"]["2026"]["round_3_status"] == "Not Yet Done"

    # Selecting OBC keeps ALL 33 states and ALL 286 GMCs visible and sorts by OBC ranks
    obc_all = client.get("/api/v1/cutoffs?grouped_by_state=true&quota=OBC&year=2026")
    assert obc_all.status_code == 200
    obc_body = obc_all.json()
    assert obc_body["total_colleges"] == 286
    assert obc_body["total_states"] == 33
    tn_group = next(s for s in obc_body["states"] if s["state"] == "Tamil Nadu")
    assert [c["college_id"] for c in tn_group["colleges"][:3]] == [
        "TN-SMC-CHN",
        "TN-MMC-MDU",
        "TN-MMC-CHN",
    ]


def test_year_rank_band_search_and_bulk_import(client: TestClient) -> None:
    # Rank band 20k-29k in 2025 matches KEA State Govt (20,500 GM / 23,100 OBC) & MCC AIQ OBC (20,768)
    band_res = client.get("/api/v1/cutoffs?year=2025&min_rank=20000&max_rank=29000&grouped_by_state=true")
    assert band_res.status_code == 200
    band_data = band_res.json()
    assert band_data["total_colleges"] >= 1
    band_ids = {c["college_id"] for s in band_data["states"] for c in s["colleges"]}
    assert "KA-KEA-STATE" in band_ids

    obc_band = client.get("/api/v1/cutoffs?year=2025&quota=OBC&min_rank=20000&max_rank=29000&grouped_by_state=true")
    assert obc_band.status_code == 200
    obc_ids = {c["college_id"] for s in obc_band.json()["states"] for c in s["colleges"]}
    assert "ALL-INDIA-MCC-AIQ" in obc_ids
    assert "KA-KEA-STATE" in obc_ids

    # Search by city
    city_res = client.get("/api/v1/cutoffs?search=Hubballi")
    assert city_res.status_code == 200
    assert city_res.json()["total"] == 1
    assert city_res.json()["items"][0]["city"] == "Hubballi"

    # Bulk import official MCC round-wise + category ranks
    bulk_res = client.post(
        "/api/v1/cutoffs/bulk-import",
        json=[
            {
                "college_id": "DL-MAMC-DEL",
                "college_name": "Maulana Azad Medical College (MAMC)",
                "city": "New Delhi",
                "state": "Delhi",
                "college_type": "G",
                "quota": "AIQ",
                "cutoffs_by_year": {
                    "2024": {"round_1": 110, "round_2": 890, "round_3": None},
                    "2025": {"round_1": 125, "round_2": None, "round_3": None},
                    "2026": {
                        "round_1": 140,
                        "round_2": 520,
                        "round_3": 999,
                        "by_category": {
                            "OPEN": {"round_1": 140, "round_2": 520},
                            "OBC": {"round_1": 610, "round_2": 980},
                        },
                    },
                },
                "source_note": "MCC test import",
            }
        ],
    )
    assert bulk_res.status_code == 200
    assert bulk_res.json()["total_processed"] == 1

    # Verify 2026 round_3 is still enforced as null / Not Yet Done
    check_mamc = client.get("/api/v1/cutoffs?search=Maulana Azad").json()["items"][0]
    assert check_mamc["cutoffs_by_year"]["2024"]["round_1"] == 110
    assert check_mamc["cutoffs_by_year"]["2026"]["by_category"]["OBC"]["round_1"] == 610
    assert check_mamc["cutoffs_by_year"]["2026"]["round_3"] is None
    assert check_mamc["cutoffs_by_year"]["2026"]["round_3_status"] == "Not Yet Done"


def test_aiq_overview_and_shortlist(client: TestClient) -> None:
    aiq = client.get("/api/v1/aiq-comparisons")
    assert aiq.status_code == 200
    assert "Not Yet Done" in aiq.json()["overall_context"]

    ov = client.get("/api/v1/overview")
    assert ov.status_code == 200
    assert len(ov.json()["state_bonds"]) == 12

    payload = {
        "college": "Bangalore Medical College & Research Institute (BMCRI)",
        "college_type": "G",
        "quota": "AIQ",
        "year": 2026,
        "state": "Karnataka",
        "closing_rank": 11439,
    }
    post = client.post("/api/v1/shortlist", json=payload)
    assert post.status_code == 201
    sid = post.json()["id"]
    assert client.post("/api/v1/shortlist", json=payload).status_code == 409

    csv_res = client.get("/api/v1/shortlist/export?format=csv")
    assert csv_res.status_code == 200
    rows = list(csv.reader(io.StringIO(csv_res.text)))
    assert rows[1][1] == payload["college"]

    assert client.delete(f"/api/v1/shortlist/{sid}").status_code == 200
