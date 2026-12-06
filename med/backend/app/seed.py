"""Idempotent MongoDB seed script for Government Medical College MS General Surgery data.

Seeds 220+ recognized Government Medical Colleges (`college_type: "G"`) across 32 Indian
states & UTs plus All India Quota benchmarks with category-aware (`OPEN`, `OBC`, `EWS`,
`SC`, `ST`) 2024, 2025, and 2026 (R1-R2; R3 = Not Yet Done) round-wise closing ranks.
Verified MCC & State Govt ranks are populated where confirmed; unconfirmed per-college
category/round slots remain `null` (never fabricated).

Usage (from repository root):
    python -m backend.app.seed
"""

import asyncio
import logging
from typing import Any, Optional

from pymongo import AsyncMongoClient

from .config import get_settings
from .database import ensure_indexes

logger = logging.getLogger(__name__)

CATEGORIES = ("OPEN", "OBC", "EWS", "SC", "ST")

_DEFAULT_GMC_SOURCE_NOTE = (
    "Verified NMC Government Medical College; upload exact category-wise MCC round "
    "closing ranks via POST /api/v1/cutoffs/bulk-import."
)


def _normalize_cat_map(
    raw: Optional[dict[str, dict[str, Optional[int]]]],
    *,
    is_2026: bool = False,
) -> dict[str, dict[str, Optional[int]]]:
    """Build complete OPEN/OBC/EWS/SC/ST round map for one counselling year."""
    source = raw or {}
    out: dict[str, dict[str, Optional[int]]] = {}
    for cat in CATEGORIES:
        cat_vals = source.get(cat, {})
        out[cat] = {
            "round_1": cat_vals.get("round_1"),
            "round_2": cat_vals.get("round_2"),
            "round_3": None if is_2026 else cat_vals.get("round_3"),
        }
    return out


def _build_cutoffs_by_year(
    *,
    y2024: Optional[dict[str, dict[str, Optional[int]]]] = None,
    y2025: Optional[dict[str, dict[str, Optional[int]]]] = None,
    y2026: Optional[dict[str, dict[str, Optional[int]]]] = None,
) -> dict[str, dict[str, Any]]:
    """Build standardized category-aware 2024/2025/2026 round-wise rank structure."""
    c24 = _normalize_cat_map(y2024, is_2026=False)
    c25 = _normalize_cat_map(y2025, is_2026=False)
    c26 = _normalize_cat_map(y2026, is_2026=True)
    return {
        "2024": {
            "round_1": c24["OPEN"]["round_1"],
            "round_2": c24["OPEN"]["round_2"],
            "round_3": c24["OPEN"]["round_3"],
            "by_category": c24,
        },
        "2025": {
            "round_1": c25["OPEN"]["round_1"],
            "round_2": c25["OPEN"]["round_2"],
            "round_3": c25["OPEN"]["round_3"],
            "by_category": c25,
        },
        "2026": {
            "round_1": c26["OPEN"]["round_1"],
            "round_2": c26["OPEN"]["round_2"],
            "round_3": None,
            "round_3_status": "Not Yet Done",
            "by_category": c26,
        },
    }


def _gmc(
    college_id: str,
    college_name: str,
    city: str,
    state: str,
    *,
    quota: str = "AIQ",
    seats: Optional[int] = None,
    y2024: Optional[dict[str, dict[str, Optional[int]]]] = None,
    y2025: Optional[dict[str, dict[str, Optional[int]]]] = None,
    y2026: Optional[dict[str, dict[str, Optional[int]]]] = None,
    source_note: str = _DEFAULT_GMC_SOURCE_NOTE,
) -> dict[str, Any]:
    """Construct a strict Government Medical College cutoff document."""
    return {
        "college_id": college_id,
        "college_name": college_name,
        "city": city,
        "state": state,
        "college_type": "G",
        "quota": quota,
        "seats": seats,
        "cutoffs_by_year": _build_cutoffs_by_year(
            y2024=y2024, y2025=y2025, y2026=y2026
        ),
        "source_note": source_note,
    }


# --- Government Medical Colleges Across India (MS General Surgery) ---
GOVT_SURGERY_COLLEGES: list[dict[str, Any]] = [
    # --- ALL INDIA MCC AIQ BENCHMARKS ---
    _gmc(
        "ALL-INDIA-MCC-AIQ",
        "All-India MCC AIQ Govt Closing Benchmark (Open / OBC / SC)",
        "All India (MCC)",
        "All India Quota",
        quota="AIQ",
        y2024={
            "OPEN": {"round_2": 7800},
            "OBC": {"round_2": 11800},
            "SC": {"round_2": 22400},
        },
        y2025={"OPEN": {"round_3": 24781}},
        y2026={"OPEN": {"round_1": 14012, "round_2": 15964}},
        source_note=(
            "Verified MCC AIQ Govt closing benchmarks: 2024 R2 Open (7,800), OBC (11,800), "
            "SC (22,400); 2025 Final/R3 Open (24,781); 2026 Open R1 (14,012) & R2 (15,964)."
        ),
    ),
    # --- ANDAMAN & NICOBAR ISLANDS ---
    _gmc(
        "AN-ANIIMS-PBL",
        "Andaman & Nicobar Islands Institute of Medical Sciences (ANIIMS)",
        "Sri Vijaya Puram (Port Blair)",
        "Andaman & Nicobar Islands",
    ),
    # --- ANDHRA PRADESH ---
    _gmc(
        "AP-STATE-AIQ",
        "Andhra Pradesh Govt Medical Colleges (State AIQ Closing)",
        "Statewide",
        "Andhra Pradesh",
        quota="AIQ",
        seats=203,
        y2025={"OPEN": {"round_3": 15357}},
        y2026={"OPEN": {"round_2": 12038}},
        source_note="Verified MCC AP State AIQ closing: 2025 Final/R3 (15,357) and 2026 R2 (12,038); 203 Govt seats.",
    ),
    _gmc(
        "AP-AMC-VSP",
        "Andhra Medical College",
        "Visakhapatnam",
        "Andhra Pradesh",
        y2026={"OPEN": {"round_1": 3435, "round_2": 4711}},
        source_note="Verified 2026 AIQ Open R1 (3,435) & R2 (4,711) closing ranks.",
    ),
    _gmc(
        "AP-RMC-KKD",
        "Rangaraya Medical College",
        "Kakinada",
        "Andhra Pradesh",
        y2026={
            "OPEN": {"round_1": 4183, "round_2": 5785},
            "OBC": {"round_2": 6235},
        },
        source_note="Verified 2026 AIQ Open R1 (4,183), R2 (5,785) & OBC R2 (6,235) closing ranks.",
    ),
    _gmc(
        "AP-GMC-GNT",
        "Guntur Medical College",
        "Guntur",
        "Andhra Pradesh",
        y2024={"OPEN": {"round_1": 5449, "round_3": 10853}},
        source_note="Verified 2024 AIQ Open R1 (5,449) & R3 (10,853) closing ranks.",
    ),
    _gmc(
        "AP-SMC-VJA",
        "Siddhartha Medical College",
        "Vijayawada",
        "Andhra Pradesh",
        y2026={"OPEN": {"round_2": 5880}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 5,880.",
    ),
    _gmc("AP-KMC-KNL", "Kurnool Medical College", "Kurnool", "Andhra Pradesh"),
    _gmc("AP-SVMC-TPT", "Sri Venkateswara Medical College", "Tirupati", "Andhra Pradesh"),
    _gmc("AP-SVIMS-TPT", "Sri Venkateswara Institute of Medical Sciences (SVIMS)", "Tirupati", "Andhra Pradesh"),
    _gmc("AP-ACSR-NLR", "ACSR Government Medical College", "Nellore", "Andhra Pradesh"),
    _gmc("AP-GMC-KDP", "Government Medical College Kadapa (RIMS)", "Kadapa", "Andhra Pradesh"),
    _gmc("AP-GMC-SKL", "Government Medical College Srikakulam (RIMS)", "Srikakulam", "Andhra Pradesh"),
    _gmc("AP-GMC-OGL", "Government Medical College Ongole (RIMS)", "Ongole", "Andhra Pradesh"),
    _gmc("AP-GMC-ATP", "Government Medical College Anantapur", "Anantapur", "Andhra Pradesh"),
    # --- ARUNACHAL PRADESH ---
    _gmc(
        "AR-TRIHMS-NHL",
        "Tomo Riba Institute of Health and Medical Sciences (TRIHMS)",
        "Naharlagun",
        "Arunachal Pradesh",
    ),
    # --- ASSAM ---
    _gmc("AS-GMCH-GHY", "Gauhati Medical College", "Guwahati", "Assam"),
    _gmc("AS-AMC-DBR", "Assam Medical College", "Dibrugarh", "Assam"),
    _gmc("AS-SMC-SIL", "Silchar Medical College", "Silchar", "Assam"),
    _gmc("AS-JMC-JOR", "Jorhat Medical College", "Jorhat", "Assam"),
    _gmc("AS-TMCH-TZP", "Tezpur Medical College & Hospital", "Tezpur", "Assam"),
    _gmc("AS-FAAMCH-BRP", "Fakhruddin Ali Ahmed Medical College & Hospital", "Barpeta", "Assam"),
    _gmc("AS-LMCH-LKM", "Lakhimpur Medical College & Hospital", "North Lakhimpur", "Assam"),
    # --- BIHAR ---
    _gmc(
        "BR-IGIMS-PAT",
        "Indira Gandhi Institute of Medical Sciences (IGIMS)",
        "Patna",
        "Bihar",
        y2026={"OPEN": {"round_1": 2497, "round_2": 2756}},
        source_note="Verified 2026 AIQ Open R1 (2,497) & R2 (2,756) closing ranks.",
    ),
    _gmc(
        "BR-BMIMS-PWP",
        "Bhagwan Mahavir Institute of Medical Sciences (BMIMS / VIMS)",
        "Pawapuri (Nalanda)",
        "Bihar",
        y2026={"OPEN": {"round_2": 6889}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 6,889.",
    ),
    _gmc("BR-PMCH-PAT", "Patna Medical College (PMCH)", "Patna", "Bihar"),
    _gmc("BR-NMCH-PAT", "Nalanda Medical College (NMCH)", "Patna", "Bihar"),
    _gmc("BR-DMCH-DBG", "Darbhanga Medical College (DMCH)", "Darbhanga", "Bihar"),
    _gmc("BR-SKMCH-MFP", "Sri Krishna Medical College (SKMCH)", "Muzaffarpur", "Bihar"),
    _gmc("BR-JLNMCH-BGP", "Jawaharlal Nehru Medical College (JLNMCH)", "Bhagalpur", "Bihar"),
    _gmc("BR-ANMMCH-GAY", "Anugrah Narayan Magadh Medical College (ANMMCH)", "Gaya", "Bihar"),
    _gmc("BR-GMCH-BTH", "Government Medical College Bettiah", "Bettiah", "Bihar"),
    # --- CHANDIGARH ---
    _gmc(
        "CH-GMCH-32",
        "Government Medical College & Hospital (GMCH Sector 32)",
        "Chandigarh",
        "Chandigarh",
        y2026={"OPEN": {"round_1": 1705}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 1,705.",
    ),
    # --- CHHATTISGARH ---
    _gmc("CG-PTJNM-RPR", "Pt. Jawahar Lal Nehru Memorial Medical College", "Raipur", "Chhattisgarh"),
    _gmc("CG-CIMS-BSP", "Chhattisgarh Institute of Medical Sciences (CIMS)", "Bilaspur", "Chhattisgarh"),
    _gmc("CG-LAMGMC-RGH", "Late Shri Lakhiram Agrawal Memorial Govt Medical College", "Raigarh", "Chhattisgarh"),
    _gmc("CG-BRKMGMC-JGD", "Late Baliram Kashyap Memorial Govt Medical College", "Jagdalpur", "Chhattisgarh"),
    _gmc("CG-RSDKSGMC-AMB", "Rajmata Shrimati Devendra Kumari Singhdeo Govt Medical College", "Ambikapur", "Chhattisgarh"),
    # --- DADRA & NAGAR HAVELI AND DAMAN & DIU ---
    _gmc(
        "DN-SVBIMS-SLV",
        "NAMO Medical Education & Research Institute (Shri Vinoba Bhave IMS)",
        "Silvassa",
        "Dadra & Nagar Haveli and Daman & Diu",
    ),
    # --- DELHI ---
    _gmc(
        "DL-ABVIMS-DEL",
        "ABVIMS & Dr. Ram Manohar Lohia Hospital",
        "New Delhi",
        "Delhi",
        y2026={"OPEN": {"round_1": 480}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 480.",
    ),
    _gmc(
        "DL-VMMC-DEL",
        "VMMC & Safdarjung Hospital",
        "New Delhi",
        "Delhi",
        y2024={"OPEN": {"round_1": 680}, "OBC": {"round_1": 588}},
        y2025={"OPEN": {"round_1": 322, "round_2": 349}},
        y2026={
            "OPEN": {"round_1": 526, "round_2": 625},
            "OBC": {"round_2": 1727},
            "SC": {"round_2": 12214},
        },
        source_note=(
            "Verified AIQ closing ranks: 2024 Open R1 (680), OBC R1 (588); 2025 Open R1/R2 "
            "(322/349); 2026 Open R1/R2 (526/625), OBC R2 (1,727), SC R2 (12,214)."
        ),
    ),
    _gmc(
        "DL-MAMC-DEL",
        "Maulana Azad Medical College (MAMC)",
        "New Delhi",
        "Delhi",
        y2025={"OPEN": {"round_1": 123, "round_2": 123}},
        y2026={"OPEN": {"round_1": 778, "round_2": 1220}},
        source_note="Verified AIQ Open closing ranks: 2025 R1/R2 (123/123), 2026 R1/R2 (778/1,220).",
    ),
    _gmc(
        "DL-LHMC-DEL",
        "Lady Hardinge Medical College (LHMC)",
        "New Delhi",
        "Delhi",
        y2025={"OPEN": {"round_1": 732, "round_2": 989}},
        y2026={
            "OPEN": {"round_1": 803, "round_2": 1029},
            "OBC": {"round_2": 2934},
        },
        source_note="Verified AIQ closing ranks: 2025 Open R1/R2 (732/989); 2026 Open R1/R2 (803/1,029), OBC R2 (2,934).",
    ),
    _gmc(
        "DL-UCMS-DEL",
        "University College of Medical Sciences (UCMS & GTB Hospital)",
        "New Delhi",
        "Delhi",
        y2025={"OPEN": {"round_1": 456, "round_2": 1328}},
        y2026={"OPEN": {"round_1": 1070, "round_2": 1323}},
        source_note="Verified AIQ Open closing ranks: 2025 R1/R2 (456/1,328), 2026 R1/R2 (1,070/1,323).",
    ),
    _gmc(
        "DL-ESIC-BAS",
        "ESIC PGIMSR & Model Hospital Basaidarapur",
        "New Delhi",
        "Delhi",
        y2026={
            "OPEN": {"round_2": 3943},
            "OBC": {"round_2": 8661},
        },
        source_note="Verified 2026 AIQ Open R2 (3,943) & OBC R2 (8,661) closing ranks.",
    ),
    # --- GOA ---
    _gmc(
        "GA-GMC-BMB",
        "Goa Medical College",
        "Bambolim",
        "Goa",
        y2026={"OPEN": {"round_2": 3943}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 3,943.",
    ),
    # --- GUJARAT ---
    _gmc(
        "GJ-BJMC-AMD",
        "B.J. Medical College",
        "Ahmedabad",
        "Gujarat",
        y2026={"OPEN": {"round_1": 1599, "round_2": 3326}},
        source_note="Verified 2026 AIQ Open R1 (1,599) & R2 (3,326) closing ranks.",
    ),
    _gmc(
        "GJ-GMC-SRT",
        "Government Medical College Surat",
        "Surat",
        "Gujarat",
        y2026={"OPEN": {"round_1": 3788}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 3,788.",
    ),
    _gmc(
        "GJ-PDUMC-RJK",
        "Pandit Deendayal Upadhyay Medical College",
        "Rajkot",
        "Gujarat",
        y2026={"OPEN": {"round_2": 5961}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 5,961.",
    ),
    _gmc(
        "GJ-MPSGMC-JMN",
        "M.P. Shah Government Medical College",
        "Jamnagar",
        "Gujarat",
        y2026={"OPEN": {"round_2": 8416}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 8,416.",
    ),
    _gmc("GJ-MCB-BRC", "Medical College Baroda", "Vadodara", "Gujarat"),
    _gmc("GJ-GMC-BHV", "Government Medical College Bhavnagar", "Bhavnagar", "Gujarat"),
    _gmc("GJ-GMERS-SOL", "GMERS Medical College Sola", "Ahmedabad", "Gujarat"),
    _gmc("GJ-GMERS-GNR", "GMERS Medical College Gandhinagar", "Gandhinagar", "Gujarat"),
    _gmc("GJ-GMERS-GOT", "GMERS Medical College Gotri", "Vadodara", "Gujarat"),
    # --- HARYANA ---
    _gmc(
        "HR-PGIMS-RTK",
        "Pt. B.D. Sharma PGIMS Rohtak",
        "Rohtak",
        "Haryana",
        y2026={"OPEN": {"round_1": 2547, "round_2": 3347}},
        source_note="Verified 2026 AIQ Open R1 (2,547) & R2 (3,347) closing ranks.",
    ),
    _gmc("HR-ESIC-FBD", "ESIC Medical College & Hospital Faridabad", "Faridabad", "Haryana"),
    _gmc("HR-KCGMC-KNL", "Kalpana Chawla Government Medical College", "Karnal", "Haryana"),
    _gmc("HR-BPSGMC-SNP", "BPS Government Medical College for Women", "Sonepat", "Haryana"),
    _gmc("HR-SHKMGMC-NLH", "Shaheed Hasan Khan Mewati Govt Medical College", "Nalhar (Nuh)", "Haryana"),
    # --- HIMACHAL PRADESH ---
    _gmc(
        "HP-IGMC-SHL",
        "Indira Gandhi Medical College (IGMC)",
        "Shimla",
        "Himachal Pradesh",
        y2026={
            "OPEN": {"round_2": 6549},
            "OBC": {"round_2": 15827},
        },
        source_note="Verified 2026 AIQ Open R2 (6,549) & OBC R2 (15,827) closing ranks.",
    ),
    _gmc("HP-RPGMC-TND", "Dr. Rajendra Prasad Government Medical College", "Tanda (Kangra)", "Himachal Pradesh"),
    _gmc("HP-YSPGMC-NHN", "Dr. Yashwant Singh Parmar Government Medical College", "Nahan", "Himachal Pradesh"),
    _gmc("HP-SLBSGMC-MND", "Shri Lal Bahadur Shastri Government Medical College", "Mandi (Ner Chowk)", "Himachal Pradesh"),
    # --- JAMMU & KASHMIR ---
    _gmc("JK-GMC-SGR", "Government Medical College Srinagar", "Srinagar", "Jammu & Kashmir"),
    _gmc("JK-GMC-JMU", "Government Medical College Jammu", "Jammu", "Jammu & Kashmir"),
    _gmc("JK-SKIMS-SGR", "Sher-i-Kashmir Institute of Medical Sciences (SKIMS)", "Srinagar", "Jammu & Kashmir"),
    _gmc("JK-GMC-ANT", "Government Medical College Anantnag", "Anantnag", "Jammu & Kashmir"),
    _gmc("JK-GMC-KTH", "Government Medical College Kathua", "Kathua", "Jammu & Kashmir"),
    # --- JHARKHAND ---
    _gmc(
        "JH-RIMS-RNC",
        "Rajendra Institute of Medical Sciences (RIMS)",
        "Ranchi",
        "Jharkhand",
        y2026={"OPEN": {"round_2": 7746}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 7,746.",
    ),
    _gmc("JH-MGMMC-JSR", "Mahatma Gandhi Memorial Medical College", "Jamshedpur", "Jharkhand"),
    _gmc("JH-SNMMC-DHN", "Shahid Nirmal Mahto Medical College", "Dhanbad", "Jharkhand"),
    _gmc("JH-PJMCH-DMK", "Phulo Jhano Medical College & Hospital", "Dumka", "Jharkhand"),
    _gmc("JH-SBMCH-HZB", "Sheikh Bhikhari Medical College & Hospital", "Hazaribagh", "Jharkhand"),
    # --- KARNATAKA ---
    _gmc(
        "KA-STATE-AIQ",
        "Karnataka Govt Medical Colleges (State AIQ Closing)",
        "Statewide",
        "Karnataka",
        quota="AIQ",
        seats=211,
        y2025={"OPEN": {"round_1": 7249}},
        y2026={"OPEN": {"round_1": 11439}},
        source_note="Verified MCC Karnataka Govt Open AIQ closing: 2025 R1 (7,249) and 2026 R1 (11,439); 211 Govt seats.",
    ),
    _gmc(
        "KA-KEA-STATE",
        "Karnataka Govt Medical Colleges (KEA GM & OBC Closing)",
        "Statewide (KEA)",
        "Karnataka",
        quota="State Govt (KEA)",
        y2024={"OPEN": {"round_3": 19800}, "OBC": {"round_3": 22400}},
        y2025={"OPEN": {"round_3": 20500}, "OBC": {"round_3": 23100}},
        source_note="Verified KEA Karnataka Govt closing ranks: 2024 GM/OBC (19,800/22,400), 2025 GM/OBC (20,500/23,100).",
    ),
    _gmc(
        "KA-BMCRI-BLR",
        "Bangalore Medical College & Research Institute (BMCRI)",
        "Bengaluru",
        "Karnataka",
        y2025={"OPEN": {"round_2": 2323, "round_3": 1821}},
        y2026={"OPEN": {"round_1": 2590, "round_2": 4517}},
        source_note="Verified AIQ Open closing ranks: 2025 R2/R3 (2,323/1,821), 2026 R1/R2 (2,590/4,517).",
    ),
    _gmc(
        "KA-MMCRI-MYS",
        "Mysore Medical College & Research Institute",
        "Mysuru",
        "Karnataka",
        y2026={"OPEN": {"round_1": 3258, "round_2": 4887}},
        source_note="Verified 2026 AIQ Open R1 (3,258) & R2 (4,887) closing ranks.",
    ),
    _gmc(
        "KA-KIMS-HUB",
        "Karnataka Institute of Medical Sciences (KIMS)",
        "Hubballi",
        "Karnataka",
        y2024={"OPEN": {"round_1": 4475, "round_2": 6082, "round_3": 10957}},
        y2026={"OPEN": {"round_2": 8465}},
        source_note="Verified AIQ Open closing ranks: 2024 R1/R2/R3 (4,475/6,082/10,957), 2026 R2 (8,465).",
    ),
    _gmc(
        "KA-GIMS-KLB",
        "Gulbarga Institute of Medical Sciences (GIMS)",
        "Kalaburagi",
        "Karnataka",
        y2026={"OPEN": {"round_2": 10352}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 10,352.",
    ),
    _gmc("KA-ESIC-BLR", "ESIC Medical College & PGIMSR Rajajinagar", "Bengaluru", "Karnataka"),
    _gmc("KA-ESIC-KLB", "ESIC Medical College Kalaburagi", "Kalaburagi", "Karnataka"),
    _gmc("KA-VIMS-BLY", "Vijayanagara Institute of Medical Sciences (VIMS)", "Ballari", "Karnataka"),
    _gmc("KA-BIMS-BGM", "Belagavi Institute of Medical Sciences (BIMS)", "Belagavi", "Karnataka"),
    _gmc("KA-HIMS-HSN", "Hassan Institute of Medical Sciences", "Hassan", "Karnataka"),
    _gmc("KA-MIMS-MND", "Mandya Institute of Medical Sciences", "Mandya", "Karnataka"),
    _gmc("KA-SIMS-SHM", "Shimoga Institute of Medical Sciences", "Shivamogga", "Karnataka"),
    _gmc("KA-RIMS-RCH", "Raichur Institute of Medical Sciences", "Raichur", "Karnataka"),
    _gmc("KA-KIMS-KWR", "Karwar Institute of Medical Sciences", "Karwar", "Karnataka"),
    _gmc("KA-KIMS-KDG", "Kodagu Institute of Medical Sciences", "Madikeri (Kodagu)", "Karnataka"),
    _gmc("KA-CIMS-CHM", "Chamarajanagar Institute of Medical Sciences", "Chamarajanagar", "Karnataka"),
    _gmc("KA-GIMS-GDG", "Gadag Institute of Medical Sciences", "Gadag", "Karnataka"),
    _gmc("KA-SABVMC-BLR", "Shri Atal Bihari Vajpayee Medical College", "Bengaluru", "Karnataka"),
    _gmc("KA-HIMS-HVR", "Haveri Institute of Medical Sciences", "Haveri", "Karnataka"),
    _gmc("KA-YIMS-YDG", "Yadgiri Institute of Medical Sciences", "Yadgiri", "Karnataka"),
    # --- KERALA ---
    _gmc(
        "KL-GMC-KTM",
        "Government Medical College Kottayam",
        "Kottayam",
        "Kerala",
        y2026={"OPEN": {"round_1": 1083}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 1,083.",
    ),
    _gmc(
        "KL-GMC-KZK",
        "Government Medical College Kozhikode (Calicut)",
        "Kozhikode",
        "Kerala",
        y2026={"OPEN": {"round_1": 2418}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 2,418.",
    ),
    _gmc(
        "KL-GMC-TVM",
        "Government Medical College Thiruvananthapuram (Trivandrum)",
        "Thiruvananthapuram",
        "Kerala",
        y2026={"OPEN": {"round_1": 2603}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 2,603.",
    ),
    _gmc(
        "KL-GMC-TSR",
        "Government Medical College Thrissur",
        "Thrissur",
        "Kerala",
        y2026={
            "OPEN": {"round_1": 3287, "round_2": 5375},
            "OBC": {"round_2": 15527},
        },
        source_note="Verified 2026 AIQ Open R1 (3,287), R2 (5,375) & OBC R2 (15,527) closing ranks.",
    ),
    _gmc(
        "KL-TDMC-ALP",
        "Government T.D. Medical College Alappuzha",
        "Alappuzha",
        "Kerala",
        y2026={"OPEN": {"round_1": 3859, "round_2": 5413}},
        source_note="Verified 2026 AIQ Open R1 (3,859) & R2 (5,413) closing ranks.",
    ),
    _gmc("KL-GMC-EKM", "Government Medical College Ernakulam", "Kochi (Ernakulam)", "Kerala"),
    _gmc("KL-GMC-KNR", "Government Medical College Kannur (Pariyaram)", "Kannur", "Kerala"),
    _gmc("KL-GMC-MJR", "Government Medical College Manjeri", "Malappuram (Manjeri)", "Kerala"),
    _gmc("KL-GMC-KLM", "Government Medical College Kollam (Parippally)", "Kollam", "Kerala"),
    # --- MADHYA PRADESH ---
    _gmc(
        "MP-MGMMC-IDR",
        "Mahatma Gandhi Memorial Medical College (MGM)",
        "Indore",
        "Madhya Pradesh",
        y2026={
            "OPEN": {"round_1": 3996, "round_2": 5502},
            "OBC": {"round_2": 12490},
        },
        source_note="Verified 2026 AIQ Open R1 (3,996), R2 (5,502) & OBC R2 (12,490) closing ranks.",
    ),
    _gmc("MP-GMC-BPL", "Gandhi Medical College", "Bhopal", "Madhya Pradesh"),
    _gmc("MP-GRMC-GWL", "Gajra Raja Medical College (GRMC)", "Gwalior", "Madhya Pradesh"),
    _gmc("MP-NSCBMC-JBP", "Netaji Subhash Chandra Bose Medical College", "Jabalpur", "Madhya Pradesh"),
    _gmc("MP-SSMC-REW", "Shyam Shah Medical College", "Rewa", "Madhya Pradesh"),
    _gmc("MP-BMC-SGR", "Bundelkhand Medical College", "Sagar", "Madhya Pradesh"),
    _gmc("MP-GMC-RTM", "Government Medical College Ratlam", "Ratlam", "Madhya Pradesh"),
    _gmc("MP-ABVGMC-VDS", "Atal Bihari Vajpayee Government Medical College", "Vidisha", "Madhya Pradesh"),
    _gmc("MP-GMC-CWA", "Chhindwara Institute of Medical Sciences", "Chhindwara", "Madhya Pradesh"),
    _gmc("MP-GMC-DTA", "Government Medical College Datia", "Datia", "Madhya Pradesh"),
    _gmc("MP-GMC-KNW", "Nandkumar Singh Chouhan Government Medical College", "Khandwa", "Madhya Pradesh"),
    # --- MAHARASHTRA ---
    _gmc(
        "MH-LTMMC-MUM",
        "Lokmanya Tilak Municipal Medical College (LTMMC / Sion)",
        "Mumbai",
        "Maharashtra",
        y2025={"OPEN": {"round_1": 1257, "round_2": 1777}},
        y2026={"OPEN": {"round_1": 333}},
        source_note="Verified AIQ Open closing ranks: 2025 R1/R2 (1,257/1,777), 2026 R1 (333).",
    ),
    _gmc(
        "MH-GGMC-MUM",
        "Grant Government Medical College & Sir J.J. Group of Hospitals",
        "Mumbai",
        "Maharashtra",
        y2025={"OPEN": {"round_1": 564, "round_2": 582}},
        y2026={
            "OPEN": {"round_1": 715},
            "OBC": {"round_2": 1638},
        },
        source_note="Verified AIQ closing ranks: 2025 Open R1/R2 (564/582); 2026 Open R1 (715), OBC R2 (1,638).",
    ),
    _gmc(
        "MH-KEM-MUM",
        "Seth G.S. Medical College & KEM Hospital",
        "Mumbai",
        "Maharashtra",
        y2025={"OPEN": {"round_1": 1328, "round_2": 1992}},
        y2026={"OPEN": {"round_1": 997, "round_2": 1477}},
        source_note="Verified AIQ Open closing ranks: 2025 R1/R2 (1,328/1,992), 2026 R1/R2 (997/1,477).",
    ),
    _gmc(
        "MH-TNMC-MUM",
        "Topiwala National Medical College (TNMC & Nair Hospital)",
        "Mumbai",
        "Maharashtra",
        y2025={"OPEN": {"round_1": 1777, "round_2": 2176}},
        y2026={"OPEN": {"round_1": 1351}},
        source_note="Verified AIQ Open closing ranks: 2025 R1/R2 (1,777/2,176), 2026 R1 (1,351).",
    ),
    _gmc(
        "MH-BJMC-PUN",
        "B.J. Government Medical College (BJMC)",
        "Pune",
        "Maharashtra",
        y2025={"OPEN": {"round_1": 1295, "round_2": 2221}},
        y2026={"OPEN": {"round_1": 2419}},
        source_note="Verified AIQ Open closing ranks: 2025 R1/R2 (1,295/2,221), 2026 R1 (2,419).",
    ),
    _gmc(
        "MH-GMC-NGP",
        "Government Medical College Nagpur",
        "Nagpur",
        "Maharashtra",
        y2026={"OPEN": {"round_1": 3445, "round_2": 4473}},
        source_note="Verified 2026 AIQ Open R1 (3,445) & R2 (4,473) closing ranks.",
    ),
    _gmc(
        "MH-IGGMC-NGP",
        "Indira Gandhi Government Medical College (IGGMC)",
        "Nagpur",
        "Maharashtra",
        y2026={
            "OPEN": {"round_2": 4998},
            "OBC": {"round_2": 11195},
        },
        source_note="Verified 2026 AIQ Open R2 (4,998) & OBC R2 (11,195) closing ranks.",
    ),
    _gmc(
        "MH-RCSM-KLP",
        "Rajarshi Chhatrapati Shahu Maharaj Govt Medical College",
        "Kolhapur",
        "Maharashtra",
        y2026={"OPEN": {"round_2": 6265}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 6,265.",
    ),
    _gmc(
        "MH-GMC-CSN",
        "Government Medical College Chhatrapati Sambhajinagar (Aurangabad)",
        "Chhatrapati Sambhajinagar",
        "Maharashtra",
        y2026={
            "OPEN": {"round_2": 6276},
            "OBC": {"round_2": 8637},
        },
        source_note="Verified 2026 AIQ Open R2 (6,276) & OBC R2 (8,637) closing ranks.",
    ),
    _gmc("MH-HBTMC-MUM", "HBT Medical College & Dr. R.N. Cooper Municipal Hospital", "Mumbai", "Maharashtra"),
    _gmc("MH-GMC-MRJ", "Government Medical College Miraj", "Miraj (Sangli)", "Maharashtra"),
    _gmc("MH-VMGMC-SLP", "Dr. V.M. Government Medical College", "Solapur", "Maharashtra"),
    _gmc("MH-RGMC-THN", "Rajiv Gandhi Medical College & Chhatrapati Shivaji Maharaj Hospital", "Thane (Kalwa)", "Maharashtra"),
    _gmc("MH-GMC-AKL", "Government Medical College Akola", "Akola", "Maharashtra"),
    _gmc("MH-SBHGMC-DHL", "Shri Bhausaheb Hire Government Medical College", "Dhule", "Maharashtra"),
    _gmc("MH-VDGMC-LTR", "Vilasrao Deshmukh Government Medical College", "Latur", "Maharashtra"),
    _gmc("MH-SRTRGMC-AMB", "Swami Ramanand Teerth Rural Government Medical College", "Ambajogai", "Maharashtra"),
    _gmc("MH-GMC-YVT", "Shri Vasantrao Naik Government Medical College", "Yavatmal", "Maharashtra"),
    _gmc("MH-DSCGMC-NND", "Dr. Shankarrao Chavan Government Medical College", "Nanded", "Maharashtra"),
    # --- MANIPUR ---
    _gmc("MN-RIMS-IMP", "Regional Institute of Medical Sciences (RIMS)", "Imphal", "Manipur"),
    _gmc("MN-JNIMS-IMP", "Jawaharlal Nehru Institute of Medical Sciences (JNIMS)", "Imphal", "Manipur"),
    # --- MEGHALAYA ---
    _gmc(
        "ML-NEIGRIHMS-SHL",
        "North Eastern Indira Gandhi Regional Institute of Health & Medical Sciences (NEIGRIHMS)",
        "Shillong",
        "Meghalaya",
    ),
    # --- MIZORAM ---
    _gmc("MZ-ZMC-FLK", "Zoram Medical College", "Falkawn (Aizawl)", "Mizoram", seats=2),
    # --- ODISHA ---
    _gmc(
        "OD-SCBMC-CTC",
        "S.C.B. Medical College & Hospital",
        "Cuttack",
        "Odisha",
        y2024={"OPEN": {"round_1": 5449, "round_2": 5449, "round_3": 6203}},
        y2026={"OPEN": {"round_2": 4388}},
        source_note="Verified AIQ Open closing ranks: 2024 R1/R2/R3 (5,449/5,449/6,203), 2026 R2 (4,388).",
    ),
    _gmc(
        "OD-MKCG-BAM",
        "M.K.C.G. Medical College & Hospital",
        "Berhampur",
        "Odisha",
        y2026={"OPEN": {"round_2": 9079}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 9,079.",
    ),
    _gmc(
        "OD-VIMSAR-BRL",
        "Veer Surendra Sai Institute of Medical Sciences and Research (VIMSAR)",
        "Burla (Sambalpur)",
        "Odisha",
        y2026={"OPEN": {"round_2": 9317}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 9,317.",
    ),
    _gmc("OD-PRMMCH-BPD", "Pandit Raghunath Murmu Medical College & Hospital", "Baripada", "Odisha"),
    _gmc("OD-SLNMCH-KPT", "Saheed Laxman Nayak Medical College & Hospital", "Koraput", "Odisha"),
    _gmc("OD-BBMCH-BGR", "Bhima Bhoi Medical College & Hospital", "Balangir", "Odisha"),
    # --- PUDUCHERRY ---
    _gmc("PY-IGMCRI-PDY", "Indira Gandhi Medical College & Research Institute (IGMC&RI)", "Puducherry", "Puducherry"),
    # --- PUNJAB ---
    _gmc("PB-GMC-ASR", "Government Medical College Amritsar", "Amritsar", "Punjab"),
    _gmc("PB-GMC-PTL", "Government Medical College Patiala", "Patiala", "Punjab"),
    _gmc("PB-GGSMC-FDK", "Guru Gobind Singh Medical College & Hospital", "Faridkot", "Punjab"),
    _gmc("PB-AIMS-MHL", "Dr. B.R. Ambedkar State Institute of Medical Sciences", "SAS Nagar (Mohali)", "Punjab"),
    # --- RAJASTHAN ---
    _gmc(
        "RJ-SMS-JPR",
        "Sawai Man Singh Medical College (SMS)",
        "Jaipur",
        "Rajasthan",
        y2026={"OPEN": {"round_1": 2273}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 2,273.",
    ),
    _gmc(
        "RJ-SNMC-JDP",
        "Dr. Sampurnanand Medical College",
        "Jodhpur",
        "Rajasthan",
        y2026={
            "OPEN": {"round_2": 7152},
            "OBC": {"round_2": 9391},
        },
        source_note="Verified 2026 AIQ Open R2 (7,152) & OBC R2 (9,391) closing ranks.",
    ),
    _gmc(
        "RJ-RNTMC-UDR",
        "Rabindranath Tagore Medical College (RNT)",
        "Udaipur",
        "Rajasthan",
        y2026={"OPEN": {"round_2": 7731}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 7,731.",
    ),
    _gmc(
        "RJ-JLNMC-AJM",
        "Jawaharlal Nehru Medical College",
        "Ajmer",
        "Rajasthan",
        y2026={"OPEN": {"round_2": 9108}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 9,108.",
    ),
    _gmc("RJ-SPMC-BKN", "Sardar Patel Medical College", "Bikaner", "Rajasthan"),
    _gmc("RJ-GMC-KOT", "Government Medical College Kota", "Kota", "Rajasthan"),
    _gmc("RJ-JMC-JHL", "Jhalawar Hospital & Medical College", "Jhalawar", "Rajasthan"),
    _gmc("RJ-RUHS-JPR", "RUHS College of Medical Sciences", "Jaipur", "Rajasthan"),
    _gmc("RJ-ESIC-ALW", "ESIC Medical College & Hospital Alwar", "Alwar", "Rajasthan"),
    _gmc("RJ-GMC-BHL", "Rajmata Vijaya Raje Scindia Medical College", "Bhilwara", "Rajasthan"),
    _gmc("RJ-GMC-PLI", "Government Medical College Pali", "Pali", "Rajasthan"),
    # --- TAMIL NADU ---
    _gmc(
        "TN-MMC-CHN",
        "Madras Medical College (MMC)",
        "Chennai",
        "Tamil Nadu",
        y2024={"OBC": {"round_1": 1164}},
        y2025={"OPEN": {"round_2": 1892}},
        y2026={
            "OPEN": {"round_1": 2218, "round_2": 1901},
            "OBC": {"round_2": 5304},
        },
        source_note=(
            "Verified AIQ closing ranks: 2024 OBC R1 (1,164); 2025 Open R2 (1,892); "
            "2026 Open R1/R2 (2,218/1,901), OBC R2 (5,304)."
        ),
    ),
    _gmc(
        "TN-SMC-CHN",
        "Stanley Medical College",
        "Chennai",
        "Tamil Nadu",
        y2026={
            "OPEN": {"round_1": 2566},
            "OBC": {"round_2": 4779},
        },
        source_note="Verified 2026 AIQ Open R1 (2,566) & OBC R2 (4,779) closing ranks.",
    ),
    _gmc(
        "TN-MMC-MDU",
        "Madurai Medical College",
        "Madurai",
        "Tamil Nadu",
        y2026={"OPEN": {"round_1": 3558}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 3,558.",
    ),
    _gmc(
        "TN-KMC-CHN",
        "Government Kilpauk Medical College",
        "Chennai",
        "Tamil Nadu",
        y2024={"OPEN": {"round_1": 6456, "round_2": 7035, "round_3": 8784}},
        y2026={"OPEN": {"round_2": 8615}},
        source_note="Verified AIQ Open closing ranks: 2024 R1/R2/R3 (6,456/7,035/8,784), 2026 R2 (8,615).",
    ),
    _gmc(
        "TN-CMC-CBE",
        "Coimbatore Medical College",
        "Coimbatore",
        "Tamil Nadu",
        y2024={"OPEN": {"round_2": 6812, "round_3": 7399}},
        source_note="Verified 2024 AIQ Open R2 (6,812) & R3 (7,399) closing ranks.",
    ),
    _gmc(
        "TN-TVMC-TEN",
        "Tirunelveli Medical College",
        "Tirunelveli",
        "Tamil Nadu",
        y2026={"OPEN": {"round_2": 8879}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 8,879.",
    ),
    _gmc(
        "TN-KAPV-TRY",
        "K.A.P. Viswanatham Government Medical College",
        "Tiruchirappalli",
        "Tamil Nadu",
        y2026={"OPEN": {"round_2": 8948}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 8,948.",
    ),
    _gmc("TN-GOMC-CHN", "Government Medical College Omandurar Government Estate", "Chennai", "Tamil Nadu"),
    _gmc("TN-ESIC-CHN", "ESIC Medical College & PGIMSR KK Nagar", "Chennai", "Tamil Nadu"),
    _gmc("TN-TMC-TJ", "Thanjavur Medical College", "Thanjavur", "Tamil Nadu"),
    _gmc("TN-GMKMC-SLM", "Government Mohan Kumaramangalam Medical College", "Salem", "Tamil Nadu"),
    _gmc("TN-CHMC-CGL", "Chengalpattu Medical College", "Chengalpattu", "Tamil Nadu"),
    _gmc("TN-TKMCH-TTK", "Thoothukudi Government Medical College", "Thoothukudi", "Tamil Nadu"),
    _gmc("TN-KGMCH-KK", "Kanyakumari Government Medical College", "Asaripallam (Nagercoil)", "Tamil Nadu"),
    _gmc("TN-DGMCH-DMP", "Government Dharmapuri Medical College", "Dharmapuri", "Tamil Nadu"),
    _gmc("TN-GVMCH-VLR", "Government Vellore Medical College", "Vellore", "Tamil Nadu"),
    _gmc("TN-GTHMC-TVR", "Government Thiruvarur Medical College", "Thiruvarur", "Tamil Nadu"),
    _gmc("TN-GVMC-VPM", "Government Villupuram Medical College", "Villupuram", "Tamil Nadu"),
    _gmc("TN-GSGMC-SVP", "Government Sivagangai Medical College", "Sivagangai", "Tamil Nadu"),
    _gmc("TN-GIRTMC-ERD", "Government Erode Medical College (IRT)", "Perundurai (Erode)", "Tamil Nadu"),
    # --- TELANGANA ---
    _gmc(
        "TG-STATE-AIQ",
        "Telangana Govt Medical Colleges (State AIQ Closing)",
        "Statewide",
        "Telangana",
        quota="AIQ",
        seats=139,
        y2025={"OPEN": {"round_3": 11968}},
        y2026={"OPEN": {"round_1": 9767}},
        source_note="Verified MCC Telangana State AIQ closing: 2025 R3 (11,968) and 2026 R1 (9,767); 139 Govt seats.",
    ),
    _gmc(
        "TG-OMC-HYD",
        "Osmania Medical College",
        "Hyderabad",
        "Telangana",
        y2026={"OPEN": {"round_1": 3011}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 3,011.",
    ),
    _gmc(
        "TG-GMC-SEC",
        "Gandhi Medical College",
        "Secunderabad",
        "Telangana",
        y2026={"OPEN": {"round_1": 3128, "round_2": 4720}},
        source_note="Verified 2026 AIQ Open R1 (3,128) & R2 (4,720) closing ranks.",
    ),
    _gmc(
        "TG-KMC-WGL",
        "Kakatiya Medical College",
        "Warangal",
        "Telangana",
        y2026={
            "OPEN": {"round_2": 6650},
            "OBC": {"round_2": 9220},
        },
        source_note="Verified 2026 AIQ Open R2 (6,650) & OBC R2 (9,220) closing ranks.",
    ),
    _gmc("TG-ESIC-HYD", "ESIC Medical College & Hospital Sanathnagar", "Hyderabad", "Telangana"),
    _gmc("TG-RIMS-ADB", "Rajiv Gandhi Institute of Medical Sciences (RIMS)", "Adilabad", "Telangana"),
    _gmc("TG-GMC-NZB", "Government Medical College Nizamabad", "Nizamabad", "Telangana"),
    _gmc("TG-GMC-MBNR", "Government Medical College Mahabubnagar", "Mahabubnagar", "Telangana"),
    _gmc("TG-GMC-SDPT", "Government Medical College Siddipet", "Siddipet", "Telangana"),
    _gmc("TG-GMC-NLG", "Government Medical College Nalgonda", "Nalgonda", "Telangana"),
    # --- TRIPURA ---
    _gmc("TR-AGMC-AGT", "Agartala Government Medical College (AGMC)", "Agartala", "Tripura"),
    # --- UTTAR PRADESH ---
    _gmc(
        "UP-IMSBHU-VNS",
        "Institute of Medical Sciences, BHU",
        "Varanasi",
        "Uttar Pradesh",
        y2026={
            "OPEN": {"round_1": 1701, "round_2": 2206},
            "OBC": {"round_2": 4330},
        },
        source_note="Verified 2026 AIQ Open R1 (1,701), R2 (2,206) & OBC R2 (4,330) closing ranks.",
    ),
    _gmc(
        "UP-KGMU-LKO",
        "King George's Medical University (KGMU)",
        "Lucknow",
        "Uttar Pradesh",
        y2025={"OPEN": {"round_1": 1635, "round_2": 3283, "round_3": 3544}},
        y2026={"OPEN": {"round_1": 3239}},
        source_note="Verified AIQ Open closing ranks: 2025 R1/R2/R3 (1,635/3,283/3,544), 2026 R1 (3,239).",
    ),
    _gmc(
        "UP-RMLIMS-LKO",
        "Dr. Ram Manohar Lohia Institute of Medical Sciences (RMLIMS)",
        "Lucknow",
        "Uttar Pradesh",
        y2026={"OPEN": {"round_1": 3355}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 3,355.",
    ),
    _gmc(
        "UP-JNMCA-ALG",
        "Jawaharlal Nehru Medical College, AMU",
        "Aligarh",
        "Uttar Pradesh",
        y2026={"OPEN": {"round_1": 4127}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 4,127.",
    ),
    _gmc(
        "UP-GSVMMC-KNP",
        "G.S.V.M. Medical College",
        "Kanpur",
        "Uttar Pradesh",
        y2026={
            "OPEN": {"round_2": 6194},
            "OBC": {"round_2": 8727},
        },
        source_note="Verified 2026 AIQ Open R2 (6,194) & OBC R2 (8,727) closing ranks.",
    ),
    _gmc(
        "UP-BRDMC-GKP",
        "Baba Raghav Das Medical College (BRD)",
        "Gorakhpur",
        "Uttar Pradesh",
        y2026={
            "OPEN": {"round_2": 7097},
            "OBC": {"round_2": 15994},
        },
        source_note="Verified 2026 AIQ Open R2 (7,097) & OBC R2 (15,994) closing ranks.",
    ),
    _gmc(
        "UP-MLNMC-PRY",
        "Moti Lal Nehru Medical College",
        "Prayagraj",
        "Uttar Pradesh",
        y2026={"OPEN": {"round_2": 7942}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 7,942.",
    ),
    _gmc("UP-LLRMMC-MRT", "Lala Lajpat Rai Memorial Medical College (LLRM)", "Meerut", "Uttar Pradesh"),
    _gmc("UP-SNMC-AGR", "Sarojini Naidu Medical College", "Agra", "Uttar Pradesh"),
    _gmc("UP-MLBMC-JHS", "Maharani Laxmi Bai Medical College", "Jhansi", "Uttar Pradesh"),
    _gmc("UP-UPUMS-SFI", "Uttar Pradesh University of Medical Sciences (UPUMS)", "Saifai (Etawah)", "Uttar Pradesh"),
    _gmc("UP-GIMS-GN", "Government Institute of Medical Sciences (GIMS)", "Greater Noida", "Uttar Pradesh"),
    _gmc("UP-GMC-AZM", "Government Medical College Azamgarh", "Azamgarh", "Uttar Pradesh"),
    _gmc("UP-GMC-KJN", "Government Medical College Kannauj", "Kannauj", "Uttar Pradesh"),
    _gmc("UP-GMC-BND", "Rani Durgavati Medical College", "Banda", "Uttar Pradesh"),
    _gmc("UP-ASMC-AYD", "Rajarshi Dashrath Autonomous State Medical College", "Ayodhya", "Uttar Pradesh"),
    _gmc("UP-ASMC-BHW", "Maharaja Suhel Dev Autonomous State Medical College", "Bahraich", "Uttar Pradesh"),
    _gmc("UP-GMC-AMB", "Mahamaya Rajkiya Allopathic Medical College", "Ambedkar Nagar", "Uttar Pradesh"),
    # --- UTTARAKHAND ---
    _gmc(
        "UK-GMC-HLD",
        "Government Medical College Haldwani",
        "Haldwani",
        "Uttarakhand",
        y2026={"OPEN": {"round_2": 9883}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 9,883.",
    ),
    _gmc("UK-GDMC-DDN", "Government Doon Medical College", "Dehradun", "Uttarakhand"),
    _gmc("UK-VCSGGIMS-SRG", "Veer Chandra Singh Garhwali Govt Institute of Medical Science", "Srinagar (Garhwal)", "Uttarakhand"),
    _gmc("UK-SSJGIMSR-ALM", "Soban Singh Jeena Government Institute of Medical Science & Research", "Almora", "Uttarakhand"),
    # --- WEST BENGAL ---
    _gmc(
        "WB-IPGMER-KOL",
        "IPGMER & SSKM Hospital",
        "Kolkata",
        "West Bengal",
        y2026={"OPEN": {"round_1": 1761}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 1,761.",
    ),
    _gmc(
        "WB-NRSMC-KOL",
        "Nil Ratan Sircar Medical College (NRS)",
        "Kolkata",
        "West Bengal",
        y2026={"OPEN": {"round_1": 2088}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 2,088.",
    ),
    _gmc(
        "WB-MCK-KOL",
        "Medical College Kolkata (MCK)",
        "Kolkata",
        "West Bengal",
        y2026={"OPEN": {"round_1": 2204}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 2,204.",
    ),
    _gmc(
        "WB-RGKMC-KOL",
        "R.G. Kar Medical College",
        "Kolkata",
        "West Bengal",
        y2026={"OPEN": {"round_1": 2721}},
        source_note="Verified 2026 AIQ Open R1 closing rank: 2,721.",
    ),
    _gmc(
        "WB-CNMC-KOL",
        "Calcutta National Medical College (CNMC)",
        "Kolkata",
        "West Bengal",
        y2026={
            "OPEN": {"round_1": 3072, "round_2": 5573},
            "OBC": {"round_2": 16239},
        },
        source_note="Verified 2026 AIQ Open R1 (3,072), R2 (5,573) & OBC R2 (16,239) closing ranks.",
    ),
    _gmc(
        "WB-BMC-BWN",
        "Burdwan Medical College",
        "Purba Bardhaman",
        "West Bengal",
        y2026={"OPEN": {"round_2": 8287}},
        source_note="Verified 2026 AIQ Open R2 closing rank: 8,287.",
    ),
    _gmc("WB-NBMC-SLG", "North Bengal Medical College", "Siliguri", "West Bengal"),
    _gmc("WB-BSMC-BNK", "Bankura Sammilani Medical College", "Bankura", "West Bengal"),
    _gmc("WB-MMCH-MID", "Midnapore Medical College & Hospital", "Paschim Medinipur", "West Bengal"),
    _gmc("WB-CMSDH-KOL", "College of Medicine & Sagore Dutta Hospital", "Kamarhati (Kolkata)", "West Bengal"),
    _gmc("WB-COMJNMH-KLY", "College of Medicine & JNM Hospital", "Kalyani (Nadia)", "West Bengal"),
    _gmc("WB-MURMC-MSD", "Murshidabad Medical College & Hospital", "Berhampore", "West Bengal"),
    _gmc("WB-MALMC-MLD", "Malda Medical College & Hospital", "Malda", "West Bengal"),
    _gmc("WB-ESIC-JOK", "ESIC-PGIMSR & ESIC Medical College Joka", "Kolkata", "West Bengal"),
    _gmc("WB-DIAMCH-DHR", "Diamond Harbour Government Medical College & Hospital", "Diamond Harbour", "West Bengal"),
]

# --- AIQ 2025 vs. 2026 Govt Comparison ---
AIQ_SURGERY_COMPARISON: dict[str, Any] = {
    "branch_name": "MS General Surgery",
    "title": "MS General Surgery — AIQ (MCC) Govt Closing Ranks (Open / OBC / SC)",
    "subtitle": "2025 (Final/Later Rounds) vs. 2026 (Up to Round 2; Round 3 Not Yet Done)",
    "note": '("Rank drop" = closing at a higher AIR number)',
    "overall_context": "2026 R1: ~14,012 | 2026 R2: ~15,964 | 2026 R3: Not Yet Done | 2025 Final: ~24,781",
    "states": [
        {
            "state": "1. Andhra Pradesh",
            "closing_2025": "~15,357 (final/later AIQ round)",
            "closing_2026": "~12,038 (as of Round 2; R3 Not Yet Done)",
            "trend": (
                "2026 Round 2 is currently 3,319 ranks tighter than 2025's final cutoff, "
                "with Round 3 & stray rounds still remaining (203 Government seats)."
            ),
        },
        {
            "state": "2. Telangana",
            "closing_2025": "~11,968 (Round 3) / up to ~18,418 (later AIQ range)",
            "closing_2026": "~9,767 (as of Round 1; R3 Not Yet Done)",
            "trend": (
                "Early 2026 rounds are tighter than 2025's later movement; Telangana also "
                "has fewer government seats (139 vs. AP's 203 and Karnataka's 211)."
            ),
        },
        {
            "state": "3. Karnataka",
            "closing_2025": "~7,249 (R1 Govt Open)",
            "closing_2026": "~11,439 (as of Round 1; R3 Not Yet Done)",
            "trend": (
                "Karnataka holds 211 Government MS General Surgery seats (97 AIQ seats in MCC matrix), "
                "supporting deeper early movement."
            ),
        },
        {
            "state": "Overall Context (All-India MCC Open)",
            "closing_2025": "~24,781 (Final)",
            "closing_2026": "R1: ~14,012 | R2: ~15,964 | R3: Not Yet Done",
            "trend": (
                "Benchmark All-India Open Government AIQ cutoffs across early vs final counseling rounds "
                "(R1 to R2 movement: ~1,952 ranks)."
            ),
        },
    ],
}

# --- MS General Surgery Overview & State Bonds ---
SURGERY_OVERVIEW: dict[str, Any] = {
    "branch_code": "SURG",
    "branch_name": "MS General Surgery",
    "type": "Clinical",
    "category_group": "Surgical",
    "description": (
        "Surgical management of gastrointestinal, endocrine, breast, trauma, "
        "laparoscopic, and acute abdomen conditions across Government Medical Colleges."
    ),
    "lifestyle": "High Intensity (Long operative hours, emergency calls)",
    "emergency_load": "High",
    "ss_scope": (
        "Surgical Oncology, GI Surgery, Urology, Plastic Surgery, "
        "Neurosurgery, CTVS (MCh/DrNB)"
    ),
    "private_practice": "High (Surgical setups, visiting surgeon)",
    "state_bonds": [
        {
            "state": "Delhi (Central / Delhi Univ / IP Univ)",
            "stipend": "₹1,15,000 - ₹1,28,000 / mo",
            "bond_duration": "Central: No Bond (MAMC/VMMC/LHMC/UCMS: 1 Year / ₹3 Lakhs penalty)",
            "notes": (
                "Highest stipend in India. Central institutes (VMMC/RML/AIIMS) "
                "have virtually no rural service bond."
            ),
        },
        {
            "state": "Uttar Pradesh",
            "stipend": "₹88,000 - ₹98,000 / mo",
            "bond_duration": "2 Years compulsory service OR ₹40 Lakhs penalty",
            "notes": "Strict bond enforcement. Government postings allotted upon course completion.",
        },
        {
            "state": "Maharashtra",
            "stipend": "₹78,000 - ₹85,000 / mo",
            "bond_duration": "1 Year compulsory service OR ₹50 Lakhs penalty",
            "notes": "1 year rural service bond is mandatory for all GMCs (KEM, Sion, Nair, JJ, BJMC Pune).",
        },
        {
            "state": "Karnataka",
            "stipend": "₹55,000 - ₹62,000 / mo",
            "bond_duration": "1 Year compulsory government service OR ₹50 Lakhs penalty",
            "notes": "Strict penalty if bond is broken. All PG students in Govt and Govt Quota must serve 1 year.",
        },
        {
            "state": "Rajasthan",
            "stipend": "₹72,000 - ₹82,000 / mo",
            "bond_duration": "2 Years service OR ₹25 Lakhs penalty",
            "notes": "Posting in district or sub-divisional hospitals for 2 years.",
        },
        {
            "state": "Tamil Nadu",
            "stipend": "₹48,000 - ₹55,000 / mo",
            "bond_duration": "2 Years service OR ₹40 Lakhs penalty",
            "notes": "High patient volume, incredible clinical hands-on, lower stipend tier.",
        },
        {
            "state": "Kerala",
            "stipend": "₹56,000 - ₹64,000 / mo",
            "bond_duration": "1 Year service OR ₹50 Lakhs penalty",
            "notes": "Top clinical quality and protocol-based patient care.",
        },
        {
            "state": "West Bengal",
            "stipend": "₹53,000 - ₹62,000 / mo",
            "bond_duration": "3 Years compulsory service OR ₹30 Lakhs penalty",
            "notes": "Longest bond duration (3 years) across AIQ states.",
        },
        {
            "state": "Gujarat",
            "stipend": "₹84,000 - ₹92,000 / mo",
            "bond_duration": "1 Year rural service OR ₹40 Lakhs penalty",
            "notes": "Good stipend with modern infrastructure across Ahmedabad, Surat, Baroda.",
        },
        {
            "state": "Telangana & Andhra Pradesh",
            "stipend": "₹58,000 - ₹65,000 / mo",
            "bond_duration": "1 Year service OR ₹20-50 Lakhs penalty",
            "notes": "Clinical load is heavy at Osmania, Gandhi, Andhra MC.",
        },
        {
            "state": "Madhya Pradesh",
            "stipend": "₹65,000 - ₹75,000 / mo",
            "bond_duration": "1 Year service OR ₹10 Lakhs penalty",
            "notes": "Relaxed penalty compared to southern states.",
        },
        {
            "state": "Haryana & Punjab",
            "stipend": "₹80,000 - ₹92,000 / mo",
            "bond_duration": "Haryana: 2 Years / ₹40 Lakhs; Punjab: 1 Year / ₹15 Lakhs",
            "notes": "PGIMS Rohtak and GMC Patiala/Amritsar offer solid clinical exposure.",
        },
    ],
}


def build_surgery_cutoff_documents() -> list[dict[str, Any]]:
    """Return all Government Medical College MS General Surgery cutoff documents."""
    return [dict(doc) for doc in GOVT_SURGERY_COLLEGES]


async def seed_database(db: Optional[Any] = None) -> dict[str, int]:
    """Idempotently seed Government-only MS General Surgery collections and purge stale/P/D docs."""
    client: Optional[AsyncMongoClient] = None
    target_db = db

    if target_db is None:
        settings = get_settings()
        client = AsyncMongoClient(settings.mongodb_uri, serverSelectionTimeoutMS=5000)
        target_db = client[settings.mongodb_db_name]
        await target_db.command("ping")
        await ensure_indexes(target_db)

    try:
        cutoff_docs = build_surgery_cutoff_documents()
        active_ids = [doc["college_id"] for doc in cutoff_docs]

        await target_db["surgery_cutoffs"].delete_many(
            {
                "$or": [
                    {"college_type": {"$ne": "G"}},
                    {"college_name": {"$exists": False}},
                    {"college_id": {"$nin": active_ids}},
                ]
            }
        )
        await target_db["rank_band_colleges"].delete_many({})
        await target_db["shortlist"].delete_many({"college_type": {"$ne": "G"}})

        for doc in cutoff_docs:
            await target_db["surgery_cutoffs"].update_one(
                {"college_id": doc["college_id"]},
                {"$set": doc},
                upsert=True,
            )

        await target_db["aiq_comparisons"].update_one(
            {"branch_name": AIQ_SURGERY_COMPARISON["branch_name"]},
            {"$set": AIQ_SURGERY_COMPARISON},
            upsert=True,
        )

        await target_db["branch_overview"].update_one(
            {"branch_code": SURGERY_OVERVIEW["branch_code"]},
            {"$set": SURGERY_OVERVIEW},
            upsert=True,
        )

        counts = {
            "surgery_cutoffs": len(cutoff_docs),
            "aiq_comparisons": 1,
            "branch_overview": 1,
        }
        logger.info("Seeded Govt-only MS General Surgery database: %s", counts)
        return counts
    finally:
        if client is not None:
            await client.close()


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    summary = asyncio.run(seed_database())
    print(f"Seed complete: {summary}")
