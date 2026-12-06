"""Fast, exact MCC NEET PG Final Allotment Result PDF parser (2024-2026) for MS General Surgery.

1. `--extract`: Calibrates exact column bounds once per PDF via PyMuPDF table detection on
   the header page, then extracts matching MS General Surgery rows via fast word-coordinate slicing.
2. `--apply`: Resolves 100% of MCC All India Quota (AIQ) rows to canonical Government Medical
   Colleges, aggregates exact `max(AIR)` per (college, year, round, category), updates
   `backend/app/seed.py` and `js/data.js` cleanly, and reports coverage statistics.
"""

from __future__ import annotations

import argparse
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
import json
import os
import pathlib
import re
from typing import Any, Optional

import fitz

PDF_DIR = pathlib.Path("backend/data/mcc_pdfs")
RAW_CACHE_PATH = pathlib.Path("backend/data/mcc_all_raw_surgery.json")

PDF_SPECS: list[tuple[str, str, str, int]] = [
    ("2024", "round_1", "2024_r1.pdf", 1),
    ("2024", "round_2", "2024_r2.pdf", 1),
    ("2024", "round_3", "2024_r3.pdf", 1),
    ("2025", "round_1", "2025_r1.pdf", 1),
    ("2025", "round_2", "2025_r2.pdf", 1),
    ("2025", "round_3", "2025_r3.pdf", 3),
    ("2026", "round_1", "2026_r1.pdf", 1),
    ("2026", "round_2", "2026_r2.pdf", 1),
]

CATEGORIES = ("OPEN", "OBC", "EWS", "SC", "ST")
_WS_RE = re.compile(r"\s+")

_WORKER_DOC: Optional[fitz.Document] = None
_WORKER_CFG: Optional[dict[str, Any]] = None


def _clean(cell: Optional[str]) -> str:
    if not cell:
        return ""
    return _WS_RE.sub(" ", cell.replace("\n", " ")).strip()


def _norm(text: str) -> str:
    s = re.sub(r"[^a-z0-9 ]+", " ", text.lower())
    return _WS_RE.sub(" ", s).strip()


# Additional Government Medical Colleges discovered directly in official MCC 2024-2026 AIQ PDFs
EXTRA_MCC_GMCS: list[tuple[str, str, str, str]] = [
    ("AP-GMC-ELR", "Government Medical College Eluru", "Eluru", "Andhra Pradesh"),
    ("AP-GMC-MCP", "Government Medical College Machilipatnam", "Machilipatnam", "Andhra Pradesh"),
    ("AP-GMC-NDL", "Government Medical College Nandyal", "Nandyal", "Andhra Pradesh"),
    ("AP-GMC-PDR", "Government Medical College Paderu", "Paderu", "Andhra Pradesh"),
    ("AP-GMC-RJM", "Government Medical College Rajamahendravaram", "Rajamahendravaram", "Andhra Pradesh"),
    ("AP-GMC-VZM", "Government Medical College Vizianagaram", "Vizianagaram", "Andhra Pradesh"),
    ("AS-DMCH-DPH", "Diphu Medical College & Hospital", "Diphu", "Assam"),
    ("CG-GMC-KRB", "Government Medical College Korba", "Korba", "Chhattisgarh"),
    ("DL-IRPGIMSR-DEL", "Indian Railway PGIMSR & Northern Railway Central Hospital", "New Delhi", "Delhi"),
    ("JK-GMC-BML", "Government Medical College Baramulla", "Baramulla", "Jammu & Kashmir"),
    ("KA-BIMS-BDR", "Bidar Institute of Medical Sciences", "Bidar", "Karnataka"),
    ("KA-KIMS-KPL", "Koppal Institute of Medical Sciences", "Koppal", "Karnataka"),
    ("KA-NMCRI-CKB", "Nandi Medical College & Research Institute", "Chikkaballapura", "Karnataka"),
    ("MP-SRVSGMC-SHV", "Shrimant Rajmata Vijayaraje Scindia Govt Medical College", "Shivpuri", "Madhya Pradesh"),
    ("MH-GMC-BMT", "Government Medical College & Hospital Baramati", "Baramati", "Maharashtra"),
    ("MH-GMC-CHD", "Government Medical College Chandrapur", "Chandrapur", "Maharashtra"),
    ("MH-GMC-GND", "Government Medical College Gondia", "Gondia", "Maharashtra"),
    ("MH-GMC-HNG", "Government Medical College Hingoli", "Hingoli", "Maharashtra"),
    ("MH-GMC-JLG", "Government Medical College Jalgaon", "Jalgaon", "Maharashtra"),
    ("MH-GMC-LTM", "Government Medical College & Hospital (GT Hospital / LT Marg)", "Mumbai", "Maharashtra"),
    ("MH-GMC-NDB", "Government Medical College Nandurbar", "Nandurbar", "Maharashtra"),
    ("MH-GMC-STR", "Government Medical College Satara", "Satara", "Maharashtra"),
    ("MH-MPGI-NSK", "Maharashtra PG Institute of Medical Education & Research (MUHS)", "Nashik", "Maharashtra"),
    ("MH-MGIMS-SWG", "Mahatma Gandhi Institute of Medical Sciences (MGIMS Sevagram)", "Wardha (Sevagram)", "Maharashtra"),
    ("MH-PCMC-PMP", "Pimpri Chinchwad Municipal Corporation PG Institute (YCMH)", "Pimpri-Chinchwad (Pune)", "Maharashtra"),
    ("MH-PGIMS-NVM", "Post Graduate Institute of Medical Sciences (PGIMS)", "Navi Mumbai", "Maharashtra"),
    ("OD-FMMCH-BLS", "Fakir Mohan Medical College & Hospital", "Balasore", "Odisha"),
    ("OD-PGIMER-BHU", "PGIMER & Capital Hospital Bhubaneswar", "Bhubaneswar", "Odisha"),
    ("OD-GMCH-PHL", "Government Medical College & Hospital Phulbani", "Phulbani (Kandhamal)", "Odisha"),
    ("OD-GMCH-SDG", "Government Medical College & Hospital Sundargarh", "Sundargarh", "Odisha"),
    ("RJ-GMC-BTP", "Government Medical College Bharatpur", "Bharatpur", "Rajasthan"),
    ("TN-GMC-CDL", "Government Medical College & Hospital Cuddalore (Rajah Muthiah)", "Cuddalore", "Tamil Nadu"),
    ("TN-GMC-DGL", "Government Medical College Dindigul", "Dindigul", "Tamil Nadu"),
    ("TN-GMC-KLK", "Government Medical College Kallakurichi", "Kallakurichi", "Tamil Nadu"),
    ("TN-GMC-NMK", "Government Medical College Namakkal", "Namakkal", "Tamil Nadu"),
    ("TN-GMC-PDK", "Government Medical College Pudukkottai", "Pudukkottai", "Tamil Nadu"),
    ("TN-GMC-RMD", "Government Medical College Ramanathapuram", "Ramanathapuram", "Tamil Nadu"),
    ("TN-GMC-THN", "Theni Government Medical College", "Theni", "Tamil Nadu"),
    ("TN-GMC-TPR", "Government Medical College Tiruppur", "Tiruppur", "Tamil Nadu"),
    ("TN-GMC-VRD", "Government Medical College Virudhunagar", "Virudhunagar", "Tamil Nadu"),
    ("TN-GMC-TVL", "Government Medical College Thiruvallur", "Thiruvallur", "Tamil Nadu"),
    ("TN-GMC-TVM", "Government Thiruvannamalai Medical College", "Thiruvannamalai", "Tamil Nadu"),
    ("TG-GMC-JNG", "Government Medical College Jangaon", "Jangaon", "Telangana"),
    ("TG-GMC-KMD", "Government Medical College Kamareddy", "Kamareddy", "Telangana"),
    ("TG-GMC-KHM", "Government Medical College Khammam", "Khammam", "Telangana"),
    ("TG-GMC-KRM", "Government Medical College Karimnagar", "Karimnagar", "Telangana"),
    ("TG-GMC-RMG", "Government Medical College Ramagundam", "Ramagundam", "Telangana"),
    ("TG-GMC-SRP", "Government Medical College Suryapet", "Suryapet", "Telangana"),
    ("UP-ASMC-ETH", "Autonomous State Medical College Society Etah", "Etah", "Uttar Pradesh"),
    ("UP-ASMC-FZD", "Autonomous State Medical College Firozabad", "Firozabad", "Uttar Pradesh"),
    ("UP-ASMC-JNP", "Uma Nath Singh Autonomous State Medical College", "Jaunpur", "Uttar Pradesh"),
    ("UP-KSGMC-BLD", "Kalyan Singh Government Medical College", "Bulandshahr", "Uttar Pradesh"),
    ("UP-RMC-JLN", "Rajkiya Medical College Jalaun (Orai)", "Jalaun (Orai)", "Uttar Pradesh"),
    ("UP-SMMHMC-SRP", "Shaikh-Ul-Hind Maulana Mahmood Hasan Medical College", "Saharanpur", "Uttar Pradesh"),
    ("WB-BMCH-BRS", "Barasat Government Medical College & Hospital", "Barasat", "West Bengal"),
    ("WB-DMMCH-PRL", "Deben Mahata Government Medical College & Hospital", "Purulia", "West Bengal"),
    ("WB-RGMCH-RPH", "Rampurhat Government Medical College & Hospital", "Rampurhat", "West Bengal"),
    ("WB-TGMCH-TML", "Tamralipto Government Medical College & Hospital", "Tamluk", "West Bengal"),
]

# Deterministic rules: (college_id, any_tokens_in_norm, optional_required_context_tokens)
INSTITUTE_RULES: list[tuple[str, list[str], list[str]]] = [
    ("DL-ABVIMS-DEL", ["abvims", "ram manohar lohia", "dr rml", "atal bihari vajpayee institute"], ["delhi"]),
    ("DL-VMMC-DEL", ["vardhman mahavir", "safdarjung"], []),
    ("DL-MAMC-DEL", ["maulana azad"], ["delhi"]),
    ("DL-LHMC-DEL", ["lady hardinge"], []),
    ("DL-UCMS-DEL", ["university college of medical sciences"], []),
    ("DL-ESIC-BAS", ["basaidarapur"], []),
    ("DL-IRPGIMSR-DEL", ["indian railway post graduate"], []),
    ("UP-IMSBHU-VNS", ["banaras hindu", "institute of medical sciences bhu", "ims bhu"], []),
    ("UP-KGMU-LKO", ["king george", "kgmu"], []),
    ("UP-RMLIMS-LKO", ["ram manohar lohia"], ["lucknow"]),
    ("UP-JNMCA-ALG", ["aligarh muslim university", "medical college aligarh"], []),
    ("UP-GSVMMC-KNP", ["ganesh shankar", "gsvm"], []),
    ("UP-BRDMC-GKP", ["baba raghav das", "brd medical"], []),
    ("UP-MLNMC-PRY", ["moti lal nehru", "motilal nehru"], []),
    ("UP-LLRMMC-MRT", ["lala lajpat rai", "llrm"], []),
    ("UP-SNMC-AGR", ["sarojini naidu", "s n medical"], ["agra"]),
    ("UP-MLBMC-JHS", ["maharani laxmi bai", "jhansi"], []),
    ("UP-UPUMS-SFI", ["uttar pradesh university of medical sciences", "saifai"], []),
    ("UP-GIMS-GN", ["greater noida"], []),
    ("UP-GMC-AZM", ["azamgarh"], []),
    ("UP-GMC-KJN", ["kannauj"], []),
    ("UP-GMC-BND", ["banda", "durgavati"], []),
    ("UP-ASMC-AYD", ["ayodhya", "faizabad", "dashrath"], []),
    ("UP-ASMC-BHW", ["bahraich", "suhel dev"], []),
    ("UP-GMC-AMB", ["ambedkar nagar", "mahamaya"], []),
    ("UP-ASMC-ETH", ["etah"], []),
    ("UP-ASMC-FZD", ["firozabad"], []),
    ("UP-ASMC-JNP", ["jaunpur", "uma nath singh", "umanath singh"], []),
    ("UP-KSGMC-BLD", ["kalyan singh"], []),
    ("UP-RMC-JLN", ["jalaun"], []),
    ("UP-SMMHMC-SRP", ["saharanpur", "shaikh ul hind"], []),
    ("MH-KEM-MUM", ["gordhandas", "seth gs"], []),
    ("MH-LTMMC-MUM", ["lokmanya tilak", "ltmmc"], []),
    ("MH-GGMC-MUM", ["grant government", "grant medical", "sir j j"], []),
    ("MH-TNMC-MUM", ["topiwala"], []),
    ("MH-HBTMC-MUM", ["cooper", "hinduhridaysamrat", "hbt medical"], []),
    ("MH-GMC-LTM", ["l t marg"], []),
    ("MH-BJMC-PUN", ["b j govt medical", "b j government medical"], ["pune"]),
    ("MH-PCMC-PMP", ["pimpri chinchwad", "pimpri chichwad", "y c m hospital"], []),
    ("MH-PGIMS-NVM", ["navi mumbai"], []),
    ("MH-MPGI-NSK", ["maharashtra post graduate", "maharashtra post graudate", "nashik"], []),
    ("MH-IGGMC-NGP", ["indira gandhi"], ["nagpur"]),
    ("MH-GMC-NGP", ["government medical college", "govt medical college"], ["nagpur"]),
    ("MH-RCSM-KLP", ["kolhapur", "shahu maharaj"], []),
    ("MH-GMC-CSN", ["aurangabad", "sambhajinagar"], []),
    ("MH-GMC-MRJ", ["miraj"], []),
    ("MH-VMGMC-SLP", ["vaishampayan", "solapur", "v m govt"], []),
    ("MH-RGMC-THN", ["rajiv gandhi"], ["thane", "kalwa"]),
    ("MH-GMC-AKL", ["akola"], []),
    ("MH-SBHGMC-DHL", ["bhausaheb hire", "dhule"], []),
    ("MH-VDGMC-LTR", ["vilasrao deshmukh", "latur"], []),
    ("MH-SRTRGMC-AMB", ["ambajogai", "srtr", "swami ramanand"], []),
    ("MH-GMC-YVT", ["yavatmal", "vasantrao naik", "vasant rao naik"], []),
    ("MH-DSCGMC-NND", ["nanded", "shankarrao chavan"], []),
    ("MH-GMC-BMT", ["baramati"], []),
    ("MH-GMC-CHD", ["chandrapur"], []),
    ("MH-GMC-GND", ["gondia"], []),
    ("MH-GMC-HNG", ["hingoli"], []),
    ("MH-GMC-JLG", ["jalgaon"], []),
    ("MH-GMC-NDB", ["nandurbar"], []),
    ("MH-GMC-STR", ["satara"], []),
    ("MH-MGIMS-SWG", ["sevagram", "mahatma gandhi institute of medical sciences"], ["wardha"]),
    ("GJ-BJMC-AMD", ["b j medical college", "bj medical"], ["ahmedabad"]),
    ("GJ-GMC-SRT", ["surat"], ["gujarat", "surat"]),
    ("GJ-PDUMC-RJK", ["rajkot", "deendayal"], []),
    ("GJ-MPSGMC-JMN", ["jamnagar", "m p shah", "mp shah"], []),
    ("GJ-MCB-BRC", ["baroda", "vadodara"], ["baroda", "vadodara"]),
    ("GJ-GMC-BHV", ["bhavnagar"], []),
    ("GJ-GMERS-SOL", ["sola"], []),
    ("GJ-GMERS-GNR", ["gandhinagar"], ["gujarat", "gmers"]),
    ("GJ-GMERS-GOT", ["gotri"], []),
    ("TN-MMC-CHN", ["madras medical college"], []),
    ("TN-SMC-CHN", ["stanley"], []),
    ("TN-MMC-MDU", ["madurai medical college"], []),
    ("TN-KMC-CHN", ["kilpauk"], []),
    ("TN-CMC-CBE", ["coimbatore medical college"], []),
    ("TN-TVMC-TEN", ["tirunelveli"], []),
    ("TN-GVMC-VPM", ["villupuram"], []),
    ("TN-KAPV-TRY", ["viswanatham", "viswanathan", "kapv"], []),
    ("TN-GOMC-CHN", ["omandurar"], []),
    ("TN-ESIC-CHN", ["k k nagar", "kk nagar"], []),
    ("TN-TMC-TJ", ["thanjavur"], []),
    ("TN-GMKMC-SLM", ["mohan kumaramangalam", "salem"], []),
    ("TN-CHMC-CGL", ["chengalpattu"], []),
    ("TN-TKMCH-TTK", ["thoothukudi"], []),
    ("TN-KGMCH-KK", ["kanyakumari"], []),
    ("TN-DGMCH-DMP", ["dharmapuri"], []),
    ("TN-GVMCH-VLR", ["vellore"], ["vellore"]),
    ("TN-GTHMC-TVR", ["thiruvarur"], []),
    ("TN-GSGMC-SVP", ["sivagangai"], []),
    ("TN-GIRTMC-ERD", ["perundurai", "erode"], []),
    ("TN-GMC-CDL", ["cuddalore", "rajah muthiah"], []),
    ("TN-GMC-DGL", ["dindigul"], []),
    ("TN-GMC-KLK", ["kallakurichi"], []),
    ("TN-GMC-NMK", ["namakkal"], []),
    ("TN-GMC-PDK", ["pudukottai", "pudukkottai"], []),
    ("TN-GMC-RMD", ["ramanathapuram"], []),
    ("TN-GMC-THN", ["theni"], []),
    ("TN-GMC-TPR", ["tiruppur"], []),
    ("TN-GMC-VRD", ["virudhunagar"], []),
    ("TN-GMC-TVL", ["thiruvallur"], []),
    ("TN-GMC-TVM", ["thiruvannamalai", "tiruvannamalai"], []),
    ("KA-BMCRI-BLR", ["bangalore medical college"], []),
    ("KA-MMCRI-MYS", ["mysore medical college"], []),
    ("KA-KIMS-HUB", ["karnataka institute of medical sciences", "hubballi", "hubli"], []),
    ("KA-ESIC-BLR", ["560010", "rajajinagar"], []),
    ("KA-ESIC-BLR", ["esic", "employees state insurance"], ["bangalore", "bengaluru"]),
    ("KA-ESIC-KLB", ["esic", "employees state insurance"], ["gulbarga", "kalaburagi"]),
    ("KA-GIMS-KLB", ["gulbarga institute", "kalaburagi"], []),
    ("KA-VIMS-BLY", ["vijaynagar", "vijanagara", "vijayanagara", "ballari", "bellary"], []),
    ("KA-BIMS-BGM", ["belagavi", "belgaum"], []),
    ("KA-BIMS-BDR", ["bidar"], []),
    ("KA-KIMS-KPL", ["koppal"], []),
    ("KA-NMCRI-CKB", ["chikkaballapura", "nandi medical"], []),
    ("KA-HIMS-HSN", ["hassan"], []),
    ("KA-MIMS-MND", ["mandya"], []),
    ("KA-SIMS-SHM", ["shimoga", "shivamogga"], []),
    ("KA-RIMS-RCH", ["raichur"], []),
    ("KA-KIMS-KWR", ["karwar"], []),
    ("KA-KIMS-KDG", ["kodagu", "madikeri"], []),
    ("KA-CIMS-CHM", ["chamarajanagar", "chamrajanagar"], []),
    ("KA-GIMS-GDG", ["gadag"], []),
    ("MP-ABVGMC-VDS", ["vidisha"], []),
    ("KA-SABVMC-BLR", ["shri atal bihari vajpayee", "atal bihari vajpayee medical college"], []),
    ("KA-HIMS-HVR", ["haveri"], []),
    ("KA-YIMS-YDG", ["yadgiri"], []),
    ("KL-GMC-KTM", ["kottayam"], []),
    ("KL-GMC-KZK", ["kozhikode", "calicut"], []),
    ("KL-GMC-TVM", ["thiruvananthapuram", "thiruvananthap uram", "trivandrum"], []),
    ("KL-GMC-TSR", ["thrissur", "thrissu r"], []),
    ("KL-TDMC-ALP", ["alappuzha", "alleppey", "allappuzha", "t d medical"], []),
    ("KL-GMC-EKM", ["ernakulam", "kalamassery"], []),
    ("KL-GMC-KNR", ["kannur", "pariyaram"], []),
    ("KL-GMC-MJR", ["manjeri"], []),
    ("KL-GMC-KLM", ["parippally", "kollam"], []),
    ("AP-AMC-VSP", ["andhra medical college"], []),
    ("AP-RMC-KKD", ["rangaraya"], []),
    ("AP-GMC-GNT", ["guntur medical college"], []),
    ("AP-SMC-VJA", ["siddhartha medical college"], []),
    ("AP-KMC-KNL", ["kurnool medical college"], []),
    ("AP-SVMC-TPT", ["s v medical", "sri venkateswara medical"], []),
    ("AP-SVIMS-TPT", ["svims", "sri venkateswara institute"], []),
    ("AP-ACSR-NLR", ["acsr"], []),
    ("AP-GMC-KDP", ["kadapa", "y s r"], []),
    ("AP-GMC-SKL", ["srikakulam"], []),
    ("AP-GMC-OGL", ["ongole"], []),
    ("AP-GMC-ATP", ["anantapur", "ananthapuram"], []),
    ("AP-GMC-ELR", ["eluru"], []),
    ("AP-GMC-MCP", ["machilipatnam"], []),
    ("AP-GMC-NDL", ["nandyal", "nandyala"], []),
    ("AP-GMC-PDR", ["paderu"], []),
    ("AP-GMC-RJM", ["rajamahendravaram"], []),
    ("AP-GMC-VZM", ["vizianagaram"], []),
    ("TG-OMC-HYD", ["osmania"], []),
    ("TG-GMC-SEC", ["gandhi medical college"], ["secunderabad", "telangana"]),
    ("TG-KMC-WGL", ["kakatiya"], []),
    ("TG-ESIC-HYD", ["sanath nagar", "sanathnagar", "hyderbad", "hyderabad"], ["esic", "employees state insurance"]),
    ("TG-RIMS-ADB", ["adilabad"], []),
    ("TG-GMC-NZB", ["nizamabad"], []),
    ("TG-GMC-MBNR", ["mahabubnagar", "mahbubnagar"], []),
    ("TG-GMC-SDPT", ["siddipet"], []),
    ("TG-GMC-NLG", ["nalgonda"], []),
    ("TG-GMC-JNG", ["jangaon"], []),
    ("TG-GMC-KMD", ["kamareddy"], []),
    ("TG-GMC-KHM", ["khammam"], []),
    ("TG-GMC-KRM", ["karimnagar"], []),
    ("TG-GMC-RMG", ["ramagundam"], []),
    ("TG-GMC-SRP", ["suryapet"], []),
    ("RJ-SMS-JPR", ["sawai man singh", "sms medical"], []),
    ("RJ-SNMC-JDP", ["sampurnanand", "dr sn medical"], []),
    ("RJ-RNTMC-UDR", ["ravindra nath tagore", "rabindranath tagore", "r n t medical"], []),
    ("RJ-JLNMC-AJM", ["jawaharlal nehru", "jawahar lal nehru"], ["ajmer"]),
    ("RJ-SPMC-BKN", ["sardar patel"], ["bikaner"]),
    ("RJ-JMC-JHL", ["jhalawar"], []),
    ("RJ-GMC-KOT", ["kota"], ["rajasthan", "kota"]),
    ("RJ-RUHS-JPR", ["ruhs"], []),
    ("RJ-ESIC-ALW", ["alwar"], []),
    ("RJ-GMC-BHL", ["bhilwara"], []),
    ("RJ-GMC-PLI", ["pali"], []),
    ("RJ-GMC-BTP", ["bharatpur"], []),
    ("WB-IPGMER-KOL", ["ipgmer", "ipgme r", "sskm", "institute of postgraduate medical education"], []),
    ("WB-NRSMC-KOL", ["nil ratan", "nilratan"], []),
    ("WB-RGKMC-KOL", ["r g kar", "rg kar"], []),
    ("WB-CNMC-KOL", ["calcutta national"], []),
    ("WB-CMSDH-KOL", ["sagore dutta", "sagar dutta"], []),
    ("WB-ESIC-JOK", ["joka"], []),
    ("WB-BMCH-BRS", ["barasat"], []),
    ("WB-MCK-KOL", ["medical college kolkata", "medical college bengal", "88 college street"], []),
    ("WB-BMC-BWN", ["burdwan"], []),
    ("WB-NBMC-SLG", ["north bengal"], []),
    ("WB-BSMC-BNK", ["bankura"], []),
    ("WB-TGMCH-TML", ["tamralipto", "tamluk"], []),
    ("WB-MMCH-MID", ["midnapore", "medinipur"], ["midnapore", "medinipur"]),
    ("WB-COMJNMH-KLY", ["kalyani", "jnm hospital"], []),
    ("WB-MURMC-MSD", ["murshidabad"], []),
    ("WB-MALMC-MLD", ["malda"], []),
    ("WB-DIAMCH-DHR", ["diamond harbour"], []),
    ("WB-DMMCH-PRL", ["deben mahata", "purulia"], []),
    ("WB-RGMCH-RPH", ["rampurhat"], []),
    ("BR-IGIMS-PAT", ["indira gandhi institute"], ["patna"]),
    ("BR-BMIMS-PWP", ["pawapuri", "vardhman institute of medical sciences", "bhagwan mahavir"], []),
    ("BR-PMCH-PAT", ["patna medical college"], []),
    ("BR-NMCH-PAT", ["nalanda medical college"], []),
    ("BR-DMCH-DBG", ["darbhanga"], []),
    ("BR-SKMCH-MFP", ["krishna medical college", "shrikrishna medical college"], []),
    ("BR-JLNMCH-BGP", ["jawaharlal nehru"], ["bhagalpur"]),
    ("BR-ANMMCH-GAY", ["anugrah narayan", "magadh"], []),
    ("BR-GMCH-BTH", ["bettiah"], []),
    ("MP-MGMMC-IDR", ["mahatma gandhi memorial", "m g m medical"], ["indore"]),
    ("MP-GMC-BPL", ["gandhi medical college"], ["bhopal"]),
    ("MP-GRMC-GWL", ["gajra raja"], []),
    ("MP-NSCBMC-JBP", ["netaji subhash chandra bose"], []),
    ("MP-SSMC-REW", ["shyam shah"], []),
    ("MP-BMC-SGR", ["bundelkhand"], []),
    ("MP-GMC-RTM", ["ratlam"], []),
    ("MP-ABVGMC-VDS", ["vidisha"], []),
    ("MP-GMC-CWA", ["chhindwara"], []),
    ("MP-GMC-DTA", ["datia"], []),
    ("MP-GMC-KNW", ["khandwa", "nandkumar"], []),
    ("MP-SRVSGMC-SHV", ["shivpuri"], []),
    ("OD-SCBMC-CTC", ["scb medical", "srirama chandra bhanja"], []),
    ("OD-MKCG-BAM", ["m k c g", "mkcg", "maharaja krushna chandra gajapati", "berhampur", "brahmapur"], []),
    ("OD-VIMSAR-BRL", ["vss institute", "veer surendra sai", "burla"], []),
    ("OD-PRMMCH-BPD", ["raghunath murmu", "baripada"], []),
    ("OD-SLNMCH-KPT", ["laxman nayak", "koraput"], []),
    ("OD-BBMCH-BGR", ["bhima bhoi", "balangir"], []),
    ("OD-FMMCH-BLS", ["fakir mohan", "balasore"], []),
    ("OD-PGIMER-BHU", ["capital hospital", "bhubaneswar"], []),
    ("OD-GMCH-PHL", ["phulbani", "kandhamal"], []),
    ("OD-GMCH-SDG", ["sundargarh", "sundaragada"], []),
    ("AS-GMCH-GHY", ["gauhati medical college"], []),
    ("AS-AMC-DBR", ["assam medical college", "assam medial college"], []),
    ("AS-SMC-SIL", ["silchar"], []),
    ("AS-JMC-JOR", ["jorhat"], []),
    ("AS-TMCH-TZP", ["tezpur"], []),
    ("AS-FAAMCH-BRP", ["fakhruddin ali ahmed", "barpeta"], []),
    ("AS-LMCH-LKM", ["lakhimpur"], []),
    ("AS-DMCH-DPH", ["diphu"], []),
    ("HR-PGIMS-RTK", ["rohtak", "b d sharma"], []),
    ("HR-ESIC-FBD", ["faridabad"], []),
    ("HR-KCGMC-KNL", ["kalpana chawla", "karnal"], []),
    ("HR-BPSGMC-SNP", ["bhagat phool singh", "bps govt", "khanpur kalan"], []),
    ("HR-SHKMGMC-NLH", ["hasan khan mewati", "nalhar", "nuh"], []),
    ("PB-GMC-ASR", ["amritsar"], []),
    ("PB-GMC-PTL", ["patiala"], []),
    ("PB-GGSMC-FDK", ["faridkot", "guru gobind singh"], []),
    ("PB-AIMS-MHL", ["mohali", "sas nagar"], []),
    ("HP-IGMC-SHL", ["indira gandhi medical college"], ["shimla"]),
    ("HP-RPGMC-TND", ["rajendra prasad", "rajendar prasad"], []),
    ("HP-YSPGMC-NHN", ["nahan", "yashwant singh parmar"], []),
    ("HP-SLBSGMC-MND", ["lal bahadur shastri", "mandi", "ner chowk", "bhangrotu", "bhangrottu"], []),
    ("JK-SKIMS-SGR", ["sher i kashmir", "skims"], []),
    ("JK-GMC-SGR", ["srinagar"], ["srinagar"]),
    ("JK-GMC-JMU", ["jammu"], ["jammu"]),
    ("JK-GMC-ANT", ["anantnag"], []),
    ("JK-GMC-KTH", ["kathua"], []),
    ("JK-GMC-BML", ["baramulla"], []),
    ("JH-RIMS-RNC", ["rajendra institute"], ["ranchi"]),
    ("JH-MGMMC-JSR", ["mahatma gandhi memorial", "m g m medical"], ["jamshedpur"]),
    ("JH-SNMMC-DHN", ["nirmal mahto", "dhanbad", "patliputra"], []),
    ("JH-PJMCH-DMK", ["phulo jhano", "dumka"], []),
    ("JH-SBMCH-HZB", ["sheikh bhikhari", "hazaribagh"], []),
    ("CG-PTJNM-RPR", ["pt j n m", "pt jawahar lal nehru"], ["raipur"]),
    ("CG-CIMS-BSP", ["chhattisgarh institute of medical sciences", "bilaspur"], []),
    ("CG-LAMGMC-RGH", ["lakhiram", "lakhi ram", "raigarh"], []),
    ("CG-BRKMGMC-JGD", ["baliram kashyap", "jagdalpur"], []),
    ("CG-RSDKSGMC-AMB", ["ambikapur"], []),
    ("CG-GMC-KRB", ["korba", "kobra"], []),
    ("UK-GMC-HLD", ["haldwani"], []),
    ("UK-GDMC-DDN", ["doon medical"], []),
    ("UK-VCSGGIMS-SRG", ["veer chandra singh"], []),
    ("UK-SSJGIMSR-ALM", ["soban singh", "almora"], []),
    ("CH-GMCH-32", ["sector 32", "chandigarh"], []),
    ("GA-GMC-BMB", ["goa medical college"], []),
    ("PY-IGMCRI-PDY", ["puducherry", "pondicherry"], ["indira gandhi"]),
    ("AN-ANIIMS-PBL", ["andaman"], []),
    ("AR-TRIHMS-NHL", ["tomo riba", "trihms"], []),
    ("DN-SVBIMS-SLV", ["vinoba bhave", "silvassa", "namo"], []),
    ("MN-RIMS-IMP", ["regional institute of medical sciences"], ["imphal"]),
    ("MN-JNIMS-IMP", ["jawaharlal nehru"], ["imphal"]),
    ("ML-NEIGRIHMS-SHL", ["neigrihms", "north eastern indira gandhi"], []),
    ("MZ-ZMC-FLK", ["zoram"], []),
    ("TR-AGMC-AGT", ["agartala"], []),
]


def _resolve_college_id(inst: str) -> Optional[str]:
    rn = _norm(inst)
    for cid, any_tokens, req_tokens in INSTITUTE_RULES:
        if any(t in rn for t in any_tokens):
            if not req_tokens or any(t in rn for t in req_tokens):
                return cid
    return None


def _map_category(raw_cat: str) -> Optional[str]:
    c = raw_cat.strip().lower()
    if "pwd" in c or "ph" in c:
        return None
    if c in ("open", "gn", "general", "ur"):
        return "OPEN"
    if c in ("obc", "bc"):
        return "OBC"
    if c in ("ews", "ew"):
        return "EWS"
    if c == "sc":
        return "SC"
    if c == "st":
        return "ST"
    return None


def _calibrate_pdf(pdf_path: pathlib.Path, hdr_pi: int) -> dict[str, Any]:
    """Calibrate visual column x-bounds and target column indices from header page."""
    doc = fitz.open(str(pdf_path))
    try:
        p = doc[hdr_pi]
        t = p.find_tables()[0]
        rows_txt = t.extract()
        hdr_ri = next(
            ri
            for ri, r in enumerate(rows_txt[:5])
            if any("rank" in _clean(c).lower() for c in r)
            and any("course" in _clean(c).lower() for c in r)
        )
        cells = t.rows[hdr_ri].cells
        col_defs: list[tuple[str, float, float]] = []
        for ci, cbox in enumerate(cells):
            label = _clean(rows_txt[hdr_ri][ci]).lower()
            if cbox and label:
                col_defs.append((label, float(cbox[0]), float(cbox[2])))

        names = [name for name, _, _ in col_defs]
        rank_ci = next(i for i, n in enumerate(names) if n == "rank")
        quota_ci = [i for i, n in enumerate(names) if "quota" in n][-1]
        inst_ci = [i for i, n in enumerate(names) if "institute" in n][-1]
        course_ci = [
            i
            for i, n in enumerate(names)
            if "course" in n and "course id" not in n and "cours e id" not in n
        ][-1]
        cat_ci = [i for i, n in enumerate(names) if "allot" in n and "category" in n][-1]
        rem_indices = [i for i, n in enumerate(names) if "remark" in n]
        rem_ci = rem_indices[-1] if rem_indices else (len(col_defs) - 1)

        return {
            "hdr_pi": hdr_pi,
            "col_defs": col_defs,
            "rank_ci": rank_ci,
            "quota_ci": quota_ci,
            "inst_ci": inst_ci,
            "course_ci": course_ci,
            "cat_ci": cat_ci,
            "rem_ci": rem_ci,
            "hdr_bottom": float(t.rows[hdr_ri].bbox[3]),
        }
    finally:
        doc.close()


def _is_ms_general_surgery(course_text: str) -> bool:
    low = course_text.lower()
    if "general surgery" not in low:
        return False
    if any(
        bad in low
        for bad in (
            "nbems",
            "dnb",
            "diploma",
            "cardio",
            "plastic",
            "paediatric",
            "pediatric",
            "dental",
        )
    ):
        return False
    return "m.s." in low or low.startswith("ms ") or "ms (" in low or "m.s " in low


def _init_worker(pdf_path_str: str, cfg: dict[str, Any]) -> None:
    global _WORKER_DOC, _WORKER_CFG
    _WORKER_DOC = fitz.open(pdf_path_str)
    _WORKER_CFG = cfg


def _process_page(pi: int) -> list[dict[str, Any]]:
    assert _WORKER_DOC is not None and _WORKER_CFG is not None
    page = _WORKER_DOC[pi]
    txt_norm = _WS_RE.sub(" ", page.get_text("text").lower())
    if "general surgery" not in txt_norm:
        return []

    cfg = _WORKER_CFG
    col_defs: list[tuple[str, float, float]] = cfg["col_defs"]
    rank_ci: int = cfg["rank_ci"]
    quota_ci: int = cfg["quota_ci"]
    inst_ci: int = cfg["inst_ci"]
    course_ci: int = cfg["course_ci"]
    cat_ci: int = cfg["cat_ci"]
    rem_ci: int = cfg["rem_ci"]
    min_row_pos = cfg["hdr_bottom"] - 1.0 if pi == cfg["hdr_pi"] else 0.0

    rot = page.rotation
    mb_h = float(page.mediabox.height)
    page_h = float(page.mediabox.width if rot == 90 else page.mediabox.height)
    raw_words = page.get_text("words")

    footer_ys = [
        float(w[0] if rot == 90 else w[1])
        for w in raw_words
        if w[4] == "Page" and float(w[0] if rot == 90 else w[1]) > (page_h - 35.0)
    ]
    max_row_pos = (min(footer_ys) - 1.5) if footer_ys else (page_h - 2.0)

    mapped: list[tuple[float, int, float, str]] = []
    for w in raw_words:
        if rot == 90:
            row_pos = float(w[0])
            col_pos = mb_h - (float(w[1]) + float(w[3])) * 0.5
            ord_k = -float(w[1])
        else:
            row_pos = float(w[1])
            col_pos = (float(w[0]) + float(w[2])) * 0.5
            ord_k = float(w[0])

        if row_pos < min_row_pos or row_pos > max_row_pos:
            continue

        ci: Optional[int] = None
        for idx, (_, cx0, cx1) in enumerate(col_defs):
            if cx0 - 1.0 <= col_pos <= cx1 + 1.0:
                ci = idx
                break
        if ci is not None:
            mapped.append((row_pos, ci, ord_k, w[4]))

    raw_anchors = sorted(m[0] for m in mapped if m[1] == rank_ci and m[3].isdigit())
    anchors: list[float] = []
    for ay in raw_anchors:
        if not anchors or ay - anchors[-1] > 4.0:
            anchors.append(ay)

    if not anchors:
        return []

    out: list[dict[str, Any]] = []
    target_cols = {rank_ci, quota_ci, inst_ci, course_ci, cat_ci, rem_ci}
    for k, ay in enumerate(anchors):
        y_end = (anchors[k + 1] - 2.0) if k + 1 < len(anchors) else max_row_pos
        bucket: dict[int, list[tuple[float, float, str]]] = {}
        for rp, ci, ord_k, txt in mapped:
            if ci in target_cols and (ay - 2.0) <= rp < y_end:
                bucket.setdefault(ci, []).append((rp, ord_k, txt))

        def join_col(col_i: int) -> str:
            items = bucket.get(col_i)
            if not items:
                return ""
            items.sort(key=lambda z: (round(z[0] / 3.0), z[1]))
            return " ".join(t for _, _, t in items).strip()

        rank_raw = join_col(rank_ci)
        if not rank_raw.isdigit():
            continue
        course = join_col(course_ci)
        if not course or course == "-" or not _is_ms_general_surgery(course):
            continue
        quota = join_col(quota_ci)
        inst = join_col(inst_ci)
        cat = join_col(cat_ci)
        remarks = join_col(rem_ci)
        if not inst or inst == "-" or not cat or cat == "-":
            continue

        out.append(
            {
                "page": pi + 1,
                "rank": int(rank_raw),
                "quota": quota,
                "institute": inst,
                "course": course,
                "allotted_category": cat,
                "remarks": remarks,
            }
        )
    return out


def extract_all_pdfs() -> dict[str, Any]:
    """Extract all MS General Surgery allotment rows from the 8 MCC PDFs."""
    workers = os.cpu_count() or 8
    out: dict[str, Any] = {}
    for year, rnd, fname, hdr_pi in PDF_SPECS:
        pdf_path = PDF_DIR / fname
        if not pdf_path.exists():
            raise FileNotFoundError(f"Missing PDF: {pdf_path}")

        cfg = _calibrate_pdf(pdf_path, hdr_pi)
        doc = fitz.open(str(pdf_path))
        total_pages = len(doc)
        doc.close()

        rows: list[dict[str, Any]] = []
        with ProcessPoolExecutor(
            max_workers=workers,
            initializer=_init_worker,
            initargs=(str(pdf_path), cfg),
        ) as pool:
            for part in pool.map(_process_page, range(hdr_pi, total_pages), chunksize=32):
                if part:
                    rows.extend(part)

        key = f"{year}_{rnd}"
        out[key] = {
            "year": year,
            "round": rnd,
            "pdf": fname,
            "total_pages": total_pages,
            "row_count": len(rows),
            "rows": rows,
        }
        print(
            f"Extracted {key}: {len(rows)} MS General Surgery rows from {total_pages} pages",
            flush=True,
        )

    RAW_CACHE_PATH.parent.mkdir(parents=True, exist_ok=True)
    RAW_CACHE_PATH.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    print(f"Saved raw extraction cache to {RAW_CACHE_PATH}")
    return out


def aggregate_mcc_cutoffs() -> tuple[
    dict[str, dict[str, dict[str, dict[str, int]]]],
    dict[str, dict[str, dict[str, int]]],
    list[str],
]:
    """Aggregate exact max(AIR) closing ranks per (college_id, year, category, round)."""
    raw = json.loads(RAW_CACHE_PATH.read_text(encoding="utf-8"))
    per_college: dict[str, dict[str, dict[str, dict[str, int]]]] = defaultdict(
        lambda: defaultdict(lambda: defaultdict(dict))
    )
    all_india_max: dict[str, dict[str, dict[str, int]]] = defaultdict(
        lambda: defaultdict(dict)
    )
    unmatched_insts: set[str] = set()
    aiq_total = 0
    matched_total = 0
    pwd_skipped = 0

    for block in raw.values():
        yr = block["year"]
        rnd = block["round"]
        for r in block["rows"]:
            if r["quota"].strip().lower() not in ("all india", "ai"):
                continue
            aiq_total += 1
            cat = _map_category(r["allotted_category"])
            if cat is None:
                pwd_skipped += 1
                continue
            cid = _resolve_college_id(r["institute"])
            if cid is None:
                unmatched_insts.add(r["institute"])
                continue
            matched_total += 1
            rank = int(r["rank"])

            cur = per_college[cid][yr][cat].get(rnd)
            if cur is None or rank > cur:
                per_college[cid][yr][cat][rnd] = rank

            ai_cur = all_india_max[yr][cat].get(rnd)
            if ai_cur is None or rank > ai_cur:
                all_india_max[yr][cat][rnd] = rank

    print(
        f"MCC AIQ Audit: matched={matched_total}, pwd_excluded={pwd_skipped}, "
        f"aiq_total={aiq_total}, unmatched_inst_strings={len(unmatched_insts)}"
    )
    if unmatched_insts:
        for s in sorted(unmatched_insts)[:20]:
            print("  UNMATCHED:", s)
    return per_college, all_india_max, sorted(unmatched_insts)


def apply_to_seed_and_data() -> None:
    """Update backend/app/seed.py and js/data.js with exact MCC 2024-2026 closing ranks."""
    from backend.app.seed import (
        AIQ_SURGERY_COMPARISON,
        GOVT_SURGERY_COLLEGES,
        SURGERY_OVERVIEW,
        _build_cutoffs_by_year,
    )

    per_college, all_india_max, unmatched = aggregate_mcc_cutoffs()
    if unmatched:
        raise RuntimeError(f"Refusing to apply while {len(unmatched)} AIQ institutes remain unmapped!")

    # Merge existing 228 colleges + EXTRA_MCC_GMCS cleanly without duplicates
    colleges: list[dict[str, Any]] = [dict(c) for c in GOVT_SURGERY_COLLEGES]
    existing_ids = {c["college_id"] for c in colleges}
    for cid, name, city, state in EXTRA_MCC_GMCS:
        if cid not in existing_ids:
            colleges.append(
                {
                    "college_id": cid,
                    "college_name": name,
                    "city": city,
                    "state": state,
                    "college_type": "G",
                    "quota": "AIQ",
                    "seats": None,
                    "cutoffs_by_year": _build_cutoffs_by_year(),
                    "source_note": "Verified MCC AIQ Government Medical College.",
                }
            )
            existing_ids.add(cid)

    # Sort newly added state colleges cleanly by state & name (keeping benchmark rows intact)
    colleges.sort(key=lambda c: (0 if c["state"] == "All India Quota" else 1, c["state"], c["college_name"]))

    # Build statewise AIQ max benchmarks for AP, Karnataka, Telangana across all years & categories
    state_max: dict[str, dict[str, dict[str, dict[str, int]]]] = defaultdict(
        lambda: defaultdict(lambda: defaultdict(dict))
    )
    state_by_cid = {c["college_id"]: c["state"] for c in colleges}
    for cid, cdata in per_college.items():
        st = state_by_cid.get(cid)
        if st not in ("Andhra Pradesh", "Karnataka", "Telangana"):
            continue
        for yr, cat_map in cdata.items():
            for cat, rnd_map in cat_map.items():
                for rnd, rnk in rnd_map.items():
                    cur = state_max[st][yr][cat].get(rnd)
                    if cur is None or rnk > cur:
                        state_max[st][yr][cat][rnd] = rnk

    state_benchmark_map = {
        "AP-STATE-AIQ": "Andhra Pradesh",
        "KA-STATE-AIQ": "Karnataka",
        "TG-STATE-AIQ": "Telangana",
    }

    updated_count = 0
    for col in colleges:
        cid = col["college_id"]
        if cid == "ALL-INDIA-MCC-AIQ":
            # Populate exact MCC All-India max closing AIR across 2024-2026 R1-R3 (preserving 2026 R3 = Not Yet Done)
            col["cutoffs_by_year"] = _build_cutoffs_by_year(
                y2024=all_india_max.get("2024"),
                y2025=all_india_max.get("2025"),
                y2026=all_india_max.get("2026"),
            )
            col["source_note"] = (
                "Exact MCC Final Allotment AIQ Govt MS General Surgery closing AIRs "
                "(2024 R1-R3, 2025 R1-R3, 2026 R1-R2; PwD excluded from base categories)."
            )
            updated_count += 1
            continue

        if cid in state_benchmark_map:
            st = state_benchmark_map[cid]
            st_data = state_max.get(st, {})
            col["cutoffs_by_year"] = _build_cutoffs_by_year(
                y2024=st_data.get("2024"),
                y2025=st_data.get("2025"),
                y2026=st_data.get("2026"),
            )
            col["source_note"] = (
                f"Exact MCC Final Allotment {st} State AIQ max closing AIRs "
                "(2024 R1-R3, 2025 R1-R3, 2026 R1-R2; PwD excluded)."
            )
            updated_count += 1
            continue

        if cid in per_college:
            cdata = per_college[cid]
            col["cutoffs_by_year"] = _build_cutoffs_by_year(
                y2024=cdata.get("2024"),
                y2025=cdata.get("2025"),
                y2026=cdata.get("2026"),
            )
            yrs = sorted(cdata.keys())
            col["source_note"] = (
                f"Exact MCC Final Allotment AIQ MS General Surgery closing AIRs "
                f"({', '.join(yrs)}; PwD excluded)."
            )
            updated_count += 1

    # Write clean, deterministic backend/app/seed.py preserving helper functions & metadata
    seed_path = pathlib.Path("backend/app/seed.py")
    header = '''"""Idempotent MongoDB seed script for Government Medical College MS General Surgery data.

Seeds ''' + str(len(colleges)) + ''' recognized Government Medical Colleges (`college_type: "G"`) across 33 Indian
states/UTs & All India Quota with exact MCC Final Allotment (`2024 R1-R3`, `2025 R1-R3`,
`2026 R1-R2`; `2026 R3 = Not Yet Done`) category-wise (`OPEN`, `OBC`, `EWS`, `SC`, `ST`)
closing AIRs (plus verified KEA State Govt benchmarks).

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


GOVT_SURGERY_COLLEGES: list[dict[str, Any]] = '''

    tail = f'''

AIQ_SURGERY_COMPARISON: dict[str, Any] = {repr(AIQ_SURGERY_COMPARISON)}

SURGERY_OVERVIEW: dict[str, Any] = {repr(SURGERY_OVERVIEW)}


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
            {{
                "$or": [
                    {{"college_type": {{"$ne": "G"}}}},
                    {{"college_name": {{"$exists": False}}}},
                    {{"college_id": {{"$nin": active_ids}}}},
                ]
            }}
        )
        await target_db["rank_band_colleges"].delete_many({{}})
        await target_db["shortlist"].delete_many({{"college_type": {{"$ne": "G"}}}})

        for doc in cutoff_docs:
            await target_db["surgery_cutoffs"].update_one(
                {{"college_id": doc["college_id"]}},
                {{"$set": doc}},
                upsert=True,
            )

        await target_db["aiq_comparisons"].update_one(
            {{"branch_name": AIQ_SURGERY_COMPARISON["branch_name"]}},
            {{"$set": AIQ_SURGERY_COMPARISON}},
            upsert=True,
        )

        await target_db["branch_overview"].update_one(
            {{"branch_code": SURGERY_OVERVIEW["branch_code"]}},
            {{"$set": SURGERY_OVERVIEW}},
            upsert=True,
        )

        counts = {{
            "surgery_cutoffs": len(cutoff_docs),
            "aiq_comparisons": 1,
            "branch_overview": 1,
        }}
        logger.info("Seeded Govt-only MS General Surgery database: %s", counts)
        return counts
    finally:
        if client is not None:
            await client.close()


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    summary = asyncio.run(seed_database())
    print(f"Seed complete: {{summary}}")
'''

    seed_path.write_text(
        header + json.dumps(colleges, indent=2, ensure_ascii=False).replace("null", "None").replace("true", "True").replace("false", "False") + tail,
        encoding="utf-8",
    )

    # Sync js/data.js directly
    data_js_path = pathlib.Path("js/data.js")
    src = data_js_path.read_text(encoding="utf-8")
    head_marker = "const GOVT_SURGERY_COLLEGES ="
    tail_marker = "// Kept for StorageManager compatibility"
    head = src[: src.index(head_marker)]
    tail_js = src[src.index(tail_marker) :]
    js_docs = [{**d, "id": d["college_id"]} for d in colleges]
    data_js_path.write_text(
        head + "const GOVT_SURGERY_COLLEGES = " + json.dumps(js_docs, indent=2, ensure_ascii=False) + ";\n\n" + tail_js,
        encoding="utf-8",
    )

    print(f"Updated seed.py and js/data.js: {len(colleges)} total colleges, {updated_count} updated from MCC PDFs!")


def main() -> None:
    parser = argparse.ArgumentParser(description="MCC PG MS General Surgery allotment PDF importer")
    parser.add_argument("--extract", action="store_true", help="Extract raw surgery rows from PDFs")
    parser.add_argument("--audit", action="store_true", help="Audit MCC AIQ institute mapping & counts")
    parser.add_argument("--apply", action="store_true", help="Apply parsed cutoffs to seed.py & js/data.js")
    args = parser.parse_args()
    if args.extract:
        extract_all_pdfs()
    elif args.audit:
        aggregate_mcc_cutoffs()
    elif args.apply:
        apply_to_seed_and_data()
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
