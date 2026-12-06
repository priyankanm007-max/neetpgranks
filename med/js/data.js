/**
 * NEET PG MS General Surgery — Government Medical Colleges Only (India)
 * State-wise Offline Fallback Dataset matching the FastAPI + MongoDB schema.
 * Years: 2024 (R1-R3), 2025 (R1-R3), 2026 (R1-R2; R3 = Not Yet Done)
 */

const BRANCH_METADATA = [
  {
    code: "SURG",
    name: "MS General Surgery",
    type: "Clinical",
    categoryGroup: "Surgical",
    description: "Surgical management of gastrointestinal, endocrine, breast, trauma, laparoscopic, and acute abdomen conditions across Government Medical Colleges.",
    lifestyle: "High Intensity (Long operative hours, emergency calls)",
    emergencyLoad: "High",
    ssScope: "Surgical Oncology, GI Surgery, Urology, Plastic Surgery, Neurosurgery, CTVS (MCh/DrNB)",
    privatePractice: "High (Surgical setups, visiting surgeon)"
  }
];

const STATE_BOND_DATA = [
  {
    state: "Delhi (Central / Delhi Univ / IP Univ)",
    stipend: "₹1,15,000 - ₹1,28,000 / mo",
    bondDuration: "Central: No Bond (MAMC/VMMC/LHMC/UCMS: 1 Year / ₹3 Lakhs penalty)",
    notes: "Highest stipend in India. Central institutes (VMMC/RML/AIIMS) have virtually no rural service bond."
  },
  {
    state: "Uttar Pradesh",
    stipend: "₹88,000 - ₹98,000 / mo",
    bondDuration: "2 Years compulsory service OR ₹40 Lakhs penalty",
    notes: "Strict bond enforcement. Government postings allotted upon course completion."
  },
  {
    state: "Maharashtra",
    stipend: "₹78,000 - ₹85,000 / mo",
    bondDuration: "1 Year compulsory service OR ₹50 Lakhs penalty",
    notes: "1 year rural service bond is mandatory for all GMCs (KEM, Sion, Nair, JJ, BJMC Pune)."
  },
  {
    state: "Karnataka",
    stipend: "₹55,000 - ₹62,000 / mo",
    bondDuration: "1 Year compulsory government service OR ₹50 Lakhs penalty",
    notes: "Strict penalty if bond is broken. All PG students in Govt and Govt Quota must serve 1 year."
  },
  {
    state: "Rajasthan",
    stipend: "₹72,000 - ₹82,000 / mo",
    bondDuration: "2 Years service OR ₹25 Lakhs penalty",
    notes: "Posting in district or sub-divisional hospitals for 2 years."
  },
  {
    state: "Tamil Nadu",
    stipend: "₹48,000 - ₹55,000 / mo",
    bondDuration: "2 Years service OR ₹40 Lakhs penalty",
    notes: "High patient volume, incredible clinical hands-on, lower stipend tier."
  },
  {
    state: "Kerala",
    stipend: "₹56,000 - ₹64,000 / mo",
    bondDuration: "1 Year service OR ₹50 Lakhs penalty",
    notes: "Top clinical quality and protocol-based patient care."
  },
  {
    state: "West Bengal",
    stipend: "₹53,000 - ₹62,000 / mo",
    bondDuration: "3 Years compulsory service OR ₹30 Lakhs penalty",
    notes: "Longest bond duration (3 years) across AIQ states."
  },
  {
    state: "Gujarat",
    stipend: "₹84,000 - ₹92,000 / mo",
    bondDuration: "1 Year rural service OR ₹40 Lakhs penalty",
    notes: "Good stipend with modern infrastructure across Ahmedabad, Surat, Baroda."
  },
  {
    state: "Telangana & Andhra Pradesh",
    stipend: "₹58,000 - ₹65,000 / mo",
    bondDuration: "1 Year service OR ₹20-50 Lakhs penalty",
    notes: "Clinical load is heavy at Osmania, Gandhi, Andhra MC."
  },
  {
    state: "Madhya Pradesh",
    stipend: "₹65,000 - ₹75,000 / mo",
    bondDuration: "1 Year service OR ₹10 Lakhs penalty",
    notes: "Relaxed penalty compared to southern states."
  },
  {
    state: "Haryana & Punjab",
    stipend: "₹80,000 - ₹92,000 / mo",
    bondDuration: "Haryana: 2 Years / ₹40 Lakhs; Punjab: 1 Year / ₹15 Lakhs",
    notes: "PGIMS Rohtak and GMC Patiala/Amritsar offer solid clinical exposure."
  }
];

const GOVT_SURGERY_COLLEGES = [
  {
    "college_id": "ALL-INDIA-MCC-AIQ",
    "college_name": "All-India MCC AIQ Govt Closing Benchmark (Open / OBC / SC)",
    "city": "All India (MCC)",
    "state": "All India Quota",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": 7800,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 7800,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 11800,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 22400,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": 24781,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 24781
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 14012,
        "round_2": 15964,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 14012,
            "round_2": 15964,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified MCC AIQ Govt closing benchmarks: 2024 R2 Open (7,800), OBC (11,800), SC (22,400); 2025 Final/R3 Open (24,781); 2026 Open R1 (14,012) & R2 (15,964).",
    "id": "ALL-INDIA-MCC-AIQ"
  },
  {
    "college_id": "AN-ANIIMS-PBL",
    "college_name": "Andaman & Nicobar Islands Institute of Medical Sciences (ANIIMS)",
    "city": "Sri Vijaya Puram (Port Blair)",
    "state": "Andaman & Nicobar Islands",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AN-ANIIMS-PBL"
  },
  {
    "college_id": "AP-STATE-AIQ",
    "college_name": "Andhra Pradesh Govt Medical Colleges (State AIQ Closing)",
    "city": "Statewide",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": 203,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": 15357,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 15357
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 12038,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12038,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified MCC AP State AIQ closing: 2025 Final/R3 (15,357) and 2026 R2 (12,038); 203 Govt seats.",
    "id": "AP-STATE-AIQ"
  },
  {
    "college_id": "AP-AMC-VSP",
    "college_name": "Andhra Medical College",
    "city": "Visakhapatnam",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3435,
        "round_2": 4711,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3435,
            "round_2": 4711,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,435) & R2 (4,711) closing ranks.",
    "id": "AP-AMC-VSP"
  },
  {
    "college_id": "AP-RMC-KKD",
    "college_name": "Rangaraya Medical College",
    "city": "Kakinada",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 4183,
        "round_2": 5785,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4183,
            "round_2": 5785,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 6235,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (4,183), R2 (5,785) & OBC R2 (6,235) closing ranks.",
    "id": "AP-RMC-KKD"
  },
  {
    "college_id": "AP-GMC-GNT",
    "college_name": "Guntur Medical College",
    "city": "Guntur",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 5449,
        "round_2": null,
        "round_3": 10853,
        "by_category": {
          "OPEN": {
            "round_1": 5449,
            "round_2": null,
            "round_3": 10853
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2024 AIQ Open R1 (5,449) & R3 (10,853) closing ranks.",
    "id": "AP-GMC-GNT"
  },
  {
    "college_id": "AP-SMC-VJA",
    "college_name": "Siddhartha Medical College",
    "city": "Vijayawada",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 5880,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 5880,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 5,880.",
    "id": "AP-SMC-VJA"
  },
  {
    "college_id": "AP-KMC-KNL",
    "college_name": "Kurnool Medical College",
    "city": "Kurnool",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-KMC-KNL"
  },
  {
    "college_id": "AP-SVMC-TPT",
    "college_name": "Sri Venkateswara Medical College",
    "city": "Tirupati",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-SVMC-TPT"
  },
  {
    "college_id": "AP-SVIMS-TPT",
    "college_name": "Sri Venkateswara Institute of Medical Sciences (SVIMS)",
    "city": "Tirupati",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-SVIMS-TPT"
  },
  {
    "college_id": "AP-ACSR-NLR",
    "college_name": "ACSR Government Medical College",
    "city": "Nellore",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-ACSR-NLR"
  },
  {
    "college_id": "AP-GMC-KDP",
    "college_name": "Government Medical College Kadapa (RIMS)",
    "city": "Kadapa",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-GMC-KDP"
  },
  {
    "college_id": "AP-GMC-SKL",
    "college_name": "Government Medical College Srikakulam (RIMS)",
    "city": "Srikakulam",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-GMC-SKL"
  },
  {
    "college_id": "AP-GMC-OGL",
    "college_name": "Government Medical College Ongole (RIMS)",
    "city": "Ongole",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-GMC-OGL"
  },
  {
    "college_id": "AP-GMC-ATP",
    "college_name": "Government Medical College Anantapur",
    "city": "Anantapur",
    "state": "Andhra Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AP-GMC-ATP"
  },
  {
    "college_id": "AR-TRIHMS-NHL",
    "college_name": "Tomo Riba Institute of Health and Medical Sciences (TRIHMS)",
    "city": "Naharlagun",
    "state": "Arunachal Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AR-TRIHMS-NHL"
  },
  {
    "college_id": "AS-GMCH-GHY",
    "college_name": "Gauhati Medical College",
    "city": "Guwahati",
    "state": "Assam",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AS-GMCH-GHY"
  },
  {
    "college_id": "AS-AMC-DBR",
    "college_name": "Assam Medical College",
    "city": "Dibrugarh",
    "state": "Assam",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AS-AMC-DBR"
  },
  {
    "college_id": "AS-SMC-SIL",
    "college_name": "Silchar Medical College",
    "city": "Silchar",
    "state": "Assam",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AS-SMC-SIL"
  },
  {
    "college_id": "AS-JMC-JOR",
    "college_name": "Jorhat Medical College",
    "city": "Jorhat",
    "state": "Assam",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AS-JMC-JOR"
  },
  {
    "college_id": "AS-TMCH-TZP",
    "college_name": "Tezpur Medical College & Hospital",
    "city": "Tezpur",
    "state": "Assam",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AS-TMCH-TZP"
  },
  {
    "college_id": "AS-FAAMCH-BRP",
    "college_name": "Fakhruddin Ali Ahmed Medical College & Hospital",
    "city": "Barpeta",
    "state": "Assam",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AS-FAAMCH-BRP"
  },
  {
    "college_id": "AS-LMCH-LKM",
    "college_name": "Lakhimpur Medical College & Hospital",
    "city": "North Lakhimpur",
    "state": "Assam",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "AS-LMCH-LKM"
  },
  {
    "college_id": "BR-IGIMS-PAT",
    "college_name": "Indira Gandhi Institute of Medical Sciences (IGIMS)",
    "city": "Patna",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2497,
        "round_2": 2756,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2497,
            "round_2": 2756,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (2,497) & R2 (2,756) closing ranks.",
    "id": "BR-IGIMS-PAT"
  },
  {
    "college_id": "BR-BMIMS-PWP",
    "college_name": "Bhagwan Mahavir Institute of Medical Sciences (BMIMS / VIMS)",
    "city": "Pawapuri (Nalanda)",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 6889,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6889,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 6,889.",
    "id": "BR-BMIMS-PWP"
  },
  {
    "college_id": "BR-PMCH-PAT",
    "college_name": "Patna Medical College (PMCH)",
    "city": "Patna",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "BR-PMCH-PAT"
  },
  {
    "college_id": "BR-NMCH-PAT",
    "college_name": "Nalanda Medical College (NMCH)",
    "city": "Patna",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "BR-NMCH-PAT"
  },
  {
    "college_id": "BR-DMCH-DBG",
    "college_name": "Darbhanga Medical College (DMCH)",
    "city": "Darbhanga",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "BR-DMCH-DBG"
  },
  {
    "college_id": "BR-SKMCH-MFP",
    "college_name": "Sri Krishna Medical College (SKMCH)",
    "city": "Muzaffarpur",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "BR-SKMCH-MFP"
  },
  {
    "college_id": "BR-JLNMCH-BGP",
    "college_name": "Jawaharlal Nehru Medical College (JLNMCH)",
    "city": "Bhagalpur",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "BR-JLNMCH-BGP"
  },
  {
    "college_id": "BR-ANMMCH-GAY",
    "college_name": "Anugrah Narayan Magadh Medical College (ANMMCH)",
    "city": "Gaya",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "BR-ANMMCH-GAY"
  },
  {
    "college_id": "BR-GMCH-BTH",
    "college_name": "Government Medical College Bettiah",
    "city": "Bettiah",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "BR-GMCH-BTH"
  },
  {
    "college_id": "CH-GMCH-32",
    "college_name": "Government Medical College & Hospital (GMCH Sector 32)",
    "city": "Chandigarh",
    "state": "Chandigarh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 1705,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1705,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 1,705.",
    "id": "CH-GMCH-32"
  },
  {
    "college_id": "CG-PTJNM-RPR",
    "college_name": "Pt. Jawahar Lal Nehru Memorial Medical College",
    "city": "Raipur",
    "state": "Chhattisgarh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "CG-PTJNM-RPR"
  },
  {
    "college_id": "CG-CIMS-BSP",
    "college_name": "Chhattisgarh Institute of Medical Sciences (CIMS)",
    "city": "Bilaspur",
    "state": "Chhattisgarh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "CG-CIMS-BSP"
  },
  {
    "college_id": "CG-LAMGMC-RGH",
    "college_name": "Late Shri Lakhiram Agrawal Memorial Govt Medical College",
    "city": "Raigarh",
    "state": "Chhattisgarh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "CG-LAMGMC-RGH"
  },
  {
    "college_id": "CG-BRKMGMC-JGD",
    "college_name": "Late Baliram Kashyap Memorial Govt Medical College",
    "city": "Jagdalpur",
    "state": "Chhattisgarh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "CG-BRKMGMC-JGD"
  },
  {
    "college_id": "CG-RSDKSGMC-AMB",
    "college_name": "Rajmata Shrimati Devendra Kumari Singhdeo Govt Medical College",
    "city": "Ambikapur",
    "state": "Chhattisgarh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "CG-RSDKSGMC-AMB"
  },
  {
    "college_id": "DN-SVBIMS-SLV",
    "college_name": "NAMO Medical Education & Research Institute (Shri Vinoba Bhave IMS)",
    "city": "Silvassa",
    "state": "Dadra & Nagar Haveli and Daman & Diu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "DN-SVBIMS-SLV"
  },
  {
    "college_id": "DL-ABVIMS-DEL",
    "college_name": "ABVIMS & Dr. Ram Manohar Lohia Hospital",
    "city": "New Delhi",
    "state": "Delhi",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 480,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 480,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 480.",
    "id": "DL-ABVIMS-DEL"
  },
  {
    "college_id": "DL-VMMC-DEL",
    "college_name": "VMMC & Safdarjung Hospital",
    "city": "New Delhi",
    "state": "Delhi",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 680,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 680,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 588,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 322,
        "round_2": 349,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 322,
            "round_2": 349,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 526,
        "round_2": 625,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 526,
            "round_2": 625,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 1727,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 12214,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ closing ranks: 2024 Open R1 (680), OBC R1 (588); 2025 Open R1/R2 (322/349); 2026 Open R1/R2 (526/625), OBC R2 (1,727), SC R2 (12,214).",
    "id": "DL-VMMC-DEL"
  },
  {
    "college_id": "DL-MAMC-DEL",
    "college_name": "Maulana Azad Medical College (MAMC)",
    "city": "New Delhi",
    "state": "Delhi",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 123,
        "round_2": 123,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 123,
            "round_2": 123,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 778,
        "round_2": 1220,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 778,
            "round_2": 1220,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R1/R2 (123/123), 2026 R1/R2 (778/1,220).",
    "id": "DL-MAMC-DEL"
  },
  {
    "college_id": "DL-LHMC-DEL",
    "college_name": "Lady Hardinge Medical College (LHMC)",
    "city": "New Delhi",
    "state": "Delhi",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 732,
        "round_2": 989,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 732,
            "round_2": 989,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 803,
        "round_2": 1029,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 803,
            "round_2": 1029,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 2934,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ closing ranks: 2025 Open R1/R2 (732/989); 2026 Open R1/R2 (803/1,029), OBC R2 (2,934).",
    "id": "DL-LHMC-DEL"
  },
  {
    "college_id": "DL-UCMS-DEL",
    "college_name": "University College of Medical Sciences (UCMS & GTB Hospital)",
    "city": "New Delhi",
    "state": "Delhi",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 456,
        "round_2": 1328,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 456,
            "round_2": 1328,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 1070,
        "round_2": 1323,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1070,
            "round_2": 1323,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R1/R2 (456/1,328), 2026 R1/R2 (1,070/1,323).",
    "id": "DL-UCMS-DEL"
  },
  {
    "college_id": "DL-ESIC-BAS",
    "college_name": "ESIC PGIMSR & Model Hospital Basaidarapur",
    "city": "New Delhi",
    "state": "Delhi",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 3943,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 3943,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 8661,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (3,943) & OBC R2 (8,661) closing ranks.",
    "id": "DL-ESIC-BAS"
  },
  {
    "college_id": "GA-GMC-BMB",
    "college_name": "Goa Medical College",
    "city": "Bambolim",
    "state": "Goa",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 3943,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 3943,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 3,943.",
    "id": "GA-GMC-BMB"
  },
  {
    "college_id": "GJ-BJMC-AMD",
    "college_name": "B.J. Medical College",
    "city": "Ahmedabad",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 1599,
        "round_2": 3326,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1599,
            "round_2": 3326,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (1,599) & R2 (3,326) closing ranks.",
    "id": "GJ-BJMC-AMD"
  },
  {
    "college_id": "GJ-GMC-SRT",
    "college_name": "Government Medical College Surat",
    "city": "Surat",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3788,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3788,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 3,788.",
    "id": "GJ-GMC-SRT"
  },
  {
    "college_id": "GJ-PDUMC-RJK",
    "college_name": "Pandit Deendayal Upadhyay Medical College",
    "city": "Rajkot",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 5961,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 5961,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 5,961.",
    "id": "GJ-PDUMC-RJK"
  },
  {
    "college_id": "GJ-MPSGMC-JMN",
    "college_name": "M.P. Shah Government Medical College",
    "city": "Jamnagar",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 8416,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8416,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 8,416.",
    "id": "GJ-MPSGMC-JMN"
  },
  {
    "college_id": "GJ-MCB-BRC",
    "college_name": "Medical College Baroda",
    "city": "Vadodara",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "GJ-MCB-BRC"
  },
  {
    "college_id": "GJ-GMC-BHV",
    "college_name": "Government Medical College Bhavnagar",
    "city": "Bhavnagar",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "GJ-GMC-BHV"
  },
  {
    "college_id": "GJ-GMERS-SOL",
    "college_name": "GMERS Medical College Sola",
    "city": "Ahmedabad",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "GJ-GMERS-SOL"
  },
  {
    "college_id": "GJ-GMERS-GNR",
    "college_name": "GMERS Medical College Gandhinagar",
    "city": "Gandhinagar",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "GJ-GMERS-GNR"
  },
  {
    "college_id": "GJ-GMERS-GOT",
    "college_name": "GMERS Medical College Gotri",
    "city": "Vadodara",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "GJ-GMERS-GOT"
  },
  {
    "college_id": "HR-PGIMS-RTK",
    "college_name": "Pt. B.D. Sharma PGIMS Rohtak",
    "city": "Rohtak",
    "state": "Haryana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2547,
        "round_2": 3347,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2547,
            "round_2": 3347,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (2,547) & R2 (3,347) closing ranks.",
    "id": "HR-PGIMS-RTK"
  },
  {
    "college_id": "HR-ESIC-FBD",
    "college_name": "ESIC Medical College & Hospital Faridabad",
    "city": "Faridabad",
    "state": "Haryana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "HR-ESIC-FBD"
  },
  {
    "college_id": "HR-KCGMC-KNL",
    "college_name": "Kalpana Chawla Government Medical College",
    "city": "Karnal",
    "state": "Haryana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "HR-KCGMC-KNL"
  },
  {
    "college_id": "HR-BPSGMC-SNP",
    "college_name": "BPS Government Medical College for Women",
    "city": "Sonepat",
    "state": "Haryana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "HR-BPSGMC-SNP"
  },
  {
    "college_id": "HR-SHKMGMC-NLH",
    "college_name": "Shaheed Hasan Khan Mewati Govt Medical College",
    "city": "Nalhar (Nuh)",
    "state": "Haryana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "HR-SHKMGMC-NLH"
  },
  {
    "college_id": "HP-IGMC-SHL",
    "college_name": "Indira Gandhi Medical College (IGMC)",
    "city": "Shimla",
    "state": "Himachal Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 6549,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6549,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 15827,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (6,549) & OBC R2 (15,827) closing ranks.",
    "id": "HP-IGMC-SHL"
  },
  {
    "college_id": "HP-RPGMC-TND",
    "college_name": "Dr. Rajendra Prasad Government Medical College",
    "city": "Tanda (Kangra)",
    "state": "Himachal Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "HP-RPGMC-TND"
  },
  {
    "college_id": "HP-YSPGMC-NHN",
    "college_name": "Dr. Yashwant Singh Parmar Government Medical College",
    "city": "Nahan",
    "state": "Himachal Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "HP-YSPGMC-NHN"
  },
  {
    "college_id": "HP-SLBSGMC-MND",
    "college_name": "Shri Lal Bahadur Shastri Government Medical College",
    "city": "Mandi (Ner Chowk)",
    "state": "Himachal Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "HP-SLBSGMC-MND"
  },
  {
    "college_id": "JK-GMC-SGR",
    "college_name": "Government Medical College Srinagar",
    "city": "Srinagar",
    "state": "Jammu & Kashmir",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JK-GMC-SGR"
  },
  {
    "college_id": "JK-GMC-JMU",
    "college_name": "Government Medical College Jammu",
    "city": "Jammu",
    "state": "Jammu & Kashmir",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JK-GMC-JMU"
  },
  {
    "college_id": "JK-SKIMS-SGR",
    "college_name": "Sher-i-Kashmir Institute of Medical Sciences (SKIMS)",
    "city": "Srinagar",
    "state": "Jammu & Kashmir",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JK-SKIMS-SGR"
  },
  {
    "college_id": "JK-GMC-ANT",
    "college_name": "Government Medical College Anantnag",
    "city": "Anantnag",
    "state": "Jammu & Kashmir",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JK-GMC-ANT"
  },
  {
    "college_id": "JK-GMC-KTH",
    "college_name": "Government Medical College Kathua",
    "city": "Kathua",
    "state": "Jammu & Kashmir",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JK-GMC-KTH"
  },
  {
    "college_id": "JH-RIMS-RNC",
    "college_name": "Rajendra Institute of Medical Sciences (RIMS)",
    "city": "Ranchi",
    "state": "Jharkhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 7746,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 7746,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 7,746.",
    "id": "JH-RIMS-RNC"
  },
  {
    "college_id": "JH-MGMMC-JSR",
    "college_name": "Mahatma Gandhi Memorial Medical College",
    "city": "Jamshedpur",
    "state": "Jharkhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JH-MGMMC-JSR"
  },
  {
    "college_id": "JH-SNMMC-DHN",
    "college_name": "Shahid Nirmal Mahto Medical College",
    "city": "Dhanbad",
    "state": "Jharkhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JH-SNMMC-DHN"
  },
  {
    "college_id": "JH-PJMCH-DMK",
    "college_name": "Phulo Jhano Medical College & Hospital",
    "city": "Dumka",
    "state": "Jharkhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JH-PJMCH-DMK"
  },
  {
    "college_id": "JH-SBMCH-HZB",
    "college_name": "Sheikh Bhikhari Medical College & Hospital",
    "city": "Hazaribagh",
    "state": "Jharkhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "JH-SBMCH-HZB"
  },
  {
    "college_id": "KA-STATE-AIQ",
    "college_name": "Karnataka Govt Medical Colleges (State AIQ Closing)",
    "city": "Statewide",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": 211,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 7249,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 7249,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 11439,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11439,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified MCC Karnataka Govt Open AIQ closing: 2025 R1 (7,249) and 2026 R1 (11,439); 211 Govt seats.",
    "id": "KA-STATE-AIQ"
  },
  {
    "college_id": "KA-KEA-STATE",
    "college_name": "Karnataka Govt Medical Colleges (KEA GM & OBC Closing)",
    "city": "Statewide (KEA)",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "State Govt (KEA)",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": 19800,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 19800
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 22400
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": 20500,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 20500
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 23100
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified KEA Karnataka Govt closing ranks: 2024 GM/OBC (19,800/22,400), 2025 GM/OBC (20,500/23,100).",
    "id": "KA-KEA-STATE"
  },
  {
    "college_id": "KA-BMCRI-BLR",
    "college_name": "Bangalore Medical College & Research Institute (BMCRI)",
    "city": "Bengaluru",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": 2323,
        "round_3": 1821,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 2323,
            "round_3": 1821
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2590,
        "round_2": 4517,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2590,
            "round_2": 4517,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R2/R3 (2,323/1,821), 2026 R1/R2 (2,590/4,517).",
    "id": "KA-BMCRI-BLR"
  },
  {
    "college_id": "KA-MMCRI-MYS",
    "college_name": "Mysore Medical College & Research Institute",
    "city": "Mysuru",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3258,
        "round_2": 4887,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3258,
            "round_2": 4887,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,258) & R2 (4,887) closing ranks.",
    "id": "KA-MMCRI-MYS"
  },
  {
    "college_id": "KA-KIMS-HUB",
    "college_name": "Karnataka Institute of Medical Sciences (KIMS)",
    "city": "Hubballi",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 4475,
        "round_2": 6082,
        "round_3": 10957,
        "by_category": {
          "OPEN": {
            "round_1": 4475,
            "round_2": 6082,
            "round_3": 10957
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 8465,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8465,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2024 R1/R2/R3 (4,475/6,082/10,957), 2026 R2 (8,465).",
    "id": "KA-KIMS-HUB"
  },
  {
    "college_id": "KA-GIMS-KLB",
    "college_name": "Gulbarga Institute of Medical Sciences (GIMS)",
    "city": "Kalaburagi",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 10352,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 10352,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 10,352.",
    "id": "KA-GIMS-KLB"
  },
  {
    "college_id": "KA-ESIC-BLR",
    "college_name": "ESIC Medical College & PGIMSR Rajajinagar",
    "city": "Bengaluru",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-ESIC-BLR"
  },
  {
    "college_id": "KA-ESIC-KLB",
    "college_name": "ESIC Medical College Kalaburagi",
    "city": "Kalaburagi",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-ESIC-KLB"
  },
  {
    "college_id": "KA-VIMS-BLY",
    "college_name": "Vijayanagara Institute of Medical Sciences (VIMS)",
    "city": "Ballari",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-VIMS-BLY"
  },
  {
    "college_id": "KA-BIMS-BGM",
    "college_name": "Belagavi Institute of Medical Sciences (BIMS)",
    "city": "Belagavi",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-BIMS-BGM"
  },
  {
    "college_id": "KA-HIMS-HSN",
    "college_name": "Hassan Institute of Medical Sciences",
    "city": "Hassan",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-HIMS-HSN"
  },
  {
    "college_id": "KA-MIMS-MND",
    "college_name": "Mandya Institute of Medical Sciences",
    "city": "Mandya",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-MIMS-MND"
  },
  {
    "college_id": "KA-SIMS-SHM",
    "college_name": "Shimoga Institute of Medical Sciences",
    "city": "Shivamogga",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-SIMS-SHM"
  },
  {
    "college_id": "KA-RIMS-RCH",
    "college_name": "Raichur Institute of Medical Sciences",
    "city": "Raichur",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-RIMS-RCH"
  },
  {
    "college_id": "KA-KIMS-KWR",
    "college_name": "Karwar Institute of Medical Sciences",
    "city": "Karwar",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-KIMS-KWR"
  },
  {
    "college_id": "KA-KIMS-KDG",
    "college_name": "Kodagu Institute of Medical Sciences",
    "city": "Madikeri (Kodagu)",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-KIMS-KDG"
  },
  {
    "college_id": "KA-CIMS-CHM",
    "college_name": "Chamarajanagar Institute of Medical Sciences",
    "city": "Chamarajanagar",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-CIMS-CHM"
  },
  {
    "college_id": "KA-GIMS-GDG",
    "college_name": "Gadag Institute of Medical Sciences",
    "city": "Gadag",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-GIMS-GDG"
  },
  {
    "college_id": "KA-SABVMC-BLR",
    "college_name": "Shri Atal Bihari Vajpayee Medical College",
    "city": "Bengaluru",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-SABVMC-BLR"
  },
  {
    "college_id": "KA-HIMS-HVR",
    "college_name": "Haveri Institute of Medical Sciences",
    "city": "Haveri",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-HIMS-HVR"
  },
  {
    "college_id": "KA-YIMS-YDG",
    "college_name": "Yadgiri Institute of Medical Sciences",
    "city": "Yadgiri",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KA-YIMS-YDG"
  },
  {
    "college_id": "KL-GMC-KTM",
    "college_name": "Government Medical College Kottayam",
    "city": "Kottayam",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 1083,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1083,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 1,083.",
    "id": "KL-GMC-KTM"
  },
  {
    "college_id": "KL-GMC-KZK",
    "college_name": "Government Medical College Kozhikode (Calicut)",
    "city": "Kozhikode",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2418,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2418,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 2,418.",
    "id": "KL-GMC-KZK"
  },
  {
    "college_id": "KL-GMC-TVM",
    "college_name": "Government Medical College Thiruvananthapuram (Trivandrum)",
    "city": "Thiruvananthapuram",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2603,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2603,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 2,603.",
    "id": "KL-GMC-TVM"
  },
  {
    "college_id": "KL-GMC-TSR",
    "college_name": "Government Medical College Thrissur",
    "city": "Thrissur",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3287,
        "round_2": 5375,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3287,
            "round_2": 5375,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 15527,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,287), R2 (5,375) & OBC R2 (15,527) closing ranks.",
    "id": "KL-GMC-TSR"
  },
  {
    "college_id": "KL-TDMC-ALP",
    "college_name": "Government T.D. Medical College Alappuzha",
    "city": "Alappuzha",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3859,
        "round_2": 5413,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3859,
            "round_2": 5413,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,859) & R2 (5,413) closing ranks.",
    "id": "KL-TDMC-ALP"
  },
  {
    "college_id": "KL-GMC-EKM",
    "college_name": "Government Medical College Ernakulam",
    "city": "Kochi (Ernakulam)",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KL-GMC-EKM"
  },
  {
    "college_id": "KL-GMC-KNR",
    "college_name": "Government Medical College Kannur (Pariyaram)",
    "city": "Kannur",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KL-GMC-KNR"
  },
  {
    "college_id": "KL-GMC-MJR",
    "college_name": "Government Medical College Manjeri",
    "city": "Malappuram (Manjeri)",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KL-GMC-MJR"
  },
  {
    "college_id": "KL-GMC-KLM",
    "college_name": "Government Medical College Kollam (Parippally)",
    "city": "Kollam",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "KL-GMC-KLM"
  },
  {
    "college_id": "MP-MGMMC-IDR",
    "college_name": "Mahatma Gandhi Memorial Medical College (MGM)",
    "city": "Indore",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3996,
        "round_2": 5502,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3996,
            "round_2": 5502,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 12490,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,996), R2 (5,502) & OBC R2 (12,490) closing ranks.",
    "id": "MP-MGMMC-IDR"
  },
  {
    "college_id": "MP-GMC-BPL",
    "college_name": "Gandhi Medical College",
    "city": "Bhopal",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-GMC-BPL"
  },
  {
    "college_id": "MP-GRMC-GWL",
    "college_name": "Gajra Raja Medical College (GRMC)",
    "city": "Gwalior",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-GRMC-GWL"
  },
  {
    "college_id": "MP-NSCBMC-JBP",
    "college_name": "Netaji Subhash Chandra Bose Medical College",
    "city": "Jabalpur",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-NSCBMC-JBP"
  },
  {
    "college_id": "MP-SSMC-REW",
    "college_name": "Shyam Shah Medical College",
    "city": "Rewa",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-SSMC-REW"
  },
  {
    "college_id": "MP-BMC-SGR",
    "college_name": "Bundelkhand Medical College",
    "city": "Sagar",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-BMC-SGR"
  },
  {
    "college_id": "MP-GMC-RTM",
    "college_name": "Government Medical College Ratlam",
    "city": "Ratlam",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-GMC-RTM"
  },
  {
    "college_id": "MP-ABVGMC-VDS",
    "college_name": "Atal Bihari Vajpayee Government Medical College",
    "city": "Vidisha",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-ABVGMC-VDS"
  },
  {
    "college_id": "MP-GMC-CWA",
    "college_name": "Chhindwara Institute of Medical Sciences",
    "city": "Chhindwara",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-GMC-CWA"
  },
  {
    "college_id": "MP-GMC-DTA",
    "college_name": "Government Medical College Datia",
    "city": "Datia",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-GMC-DTA"
  },
  {
    "college_id": "MP-GMC-KNW",
    "college_name": "Nandkumar Singh Chouhan Government Medical College",
    "city": "Khandwa",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MP-GMC-KNW"
  },
  {
    "college_id": "MH-LTMMC-MUM",
    "college_name": "Lokmanya Tilak Municipal Medical College (LTMMC / Sion)",
    "city": "Mumbai",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 1257,
        "round_2": 1777,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 1257,
            "round_2": 1777,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 333,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 333,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R1/R2 (1,257/1,777), 2026 R1 (333).",
    "id": "MH-LTMMC-MUM"
  },
  {
    "college_id": "MH-GGMC-MUM",
    "college_name": "Grant Government Medical College & Sir J.J. Group of Hospitals",
    "city": "Mumbai",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 564,
        "round_2": 582,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 564,
            "round_2": 582,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 715,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 715,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 1638,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ closing ranks: 2025 Open R1/R2 (564/582); 2026 Open R1 (715), OBC R2 (1,638).",
    "id": "MH-GGMC-MUM"
  },
  {
    "college_id": "MH-KEM-MUM",
    "college_name": "Seth G.S. Medical College & KEM Hospital",
    "city": "Mumbai",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 1328,
        "round_2": 1992,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 1328,
            "round_2": 1992,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 997,
        "round_2": 1477,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 997,
            "round_2": 1477,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R1/R2 (1,328/1,992), 2026 R1/R2 (997/1,477).",
    "id": "MH-KEM-MUM"
  },
  {
    "college_id": "MH-TNMC-MUM",
    "college_name": "Topiwala National Medical College (TNMC & Nair Hospital)",
    "city": "Mumbai",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 1777,
        "round_2": 2176,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 1777,
            "round_2": 2176,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 1351,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1351,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R1/R2 (1,777/2,176), 2026 R1 (1,351).",
    "id": "MH-TNMC-MUM"
  },
  {
    "college_id": "MH-BJMC-PUN",
    "college_name": "B.J. Government Medical College (BJMC)",
    "city": "Pune",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 1295,
        "round_2": 2221,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 1295,
            "round_2": 2221,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2419,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2419,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R1/R2 (1,295/2,221), 2026 R1 (2,419).",
    "id": "MH-BJMC-PUN"
  },
  {
    "college_id": "MH-GMC-NGP",
    "college_name": "Government Medical College Nagpur",
    "city": "Nagpur",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3445,
        "round_2": 4473,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3445,
            "round_2": 4473,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,445) & R2 (4,473) closing ranks.",
    "id": "MH-GMC-NGP"
  },
  {
    "college_id": "MH-IGGMC-NGP",
    "college_name": "Indira Gandhi Government Medical College (IGGMC)",
    "city": "Nagpur",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 4998,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 4998,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 11195,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (4,998) & OBC R2 (11,195) closing ranks.",
    "id": "MH-IGGMC-NGP"
  },
  {
    "college_id": "MH-RCSM-KLP",
    "college_name": "Rajarshi Chhatrapati Shahu Maharaj Govt Medical College",
    "city": "Kolhapur",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 6265,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6265,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 6,265.",
    "id": "MH-RCSM-KLP"
  },
  {
    "college_id": "MH-GMC-CSN",
    "college_name": "Government Medical College Chhatrapati Sambhajinagar (Aurangabad)",
    "city": "Chhatrapati Sambhajinagar",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 6276,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6276,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 8637,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (6,276) & OBC R2 (8,637) closing ranks.",
    "id": "MH-GMC-CSN"
  },
  {
    "college_id": "MH-HBTMC-MUM",
    "college_name": "HBT Medical College & Dr. R.N. Cooper Municipal Hospital",
    "city": "Mumbai",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-HBTMC-MUM"
  },
  {
    "college_id": "MH-GMC-MRJ",
    "college_name": "Government Medical College Miraj",
    "city": "Miraj (Sangli)",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-GMC-MRJ"
  },
  {
    "college_id": "MH-VMGMC-SLP",
    "college_name": "Dr. V.M. Government Medical College",
    "city": "Solapur",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-VMGMC-SLP"
  },
  {
    "college_id": "MH-RGMC-THN",
    "college_name": "Rajiv Gandhi Medical College & Chhatrapati Shivaji Maharaj Hospital",
    "city": "Thane (Kalwa)",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-RGMC-THN"
  },
  {
    "college_id": "MH-GMC-AKL",
    "college_name": "Government Medical College Akola",
    "city": "Akola",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-GMC-AKL"
  },
  {
    "college_id": "MH-SBHGMC-DHL",
    "college_name": "Shri Bhausaheb Hire Government Medical College",
    "city": "Dhule",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-SBHGMC-DHL"
  },
  {
    "college_id": "MH-VDGMC-LTR",
    "college_name": "Vilasrao Deshmukh Government Medical College",
    "city": "Latur",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-VDGMC-LTR"
  },
  {
    "college_id": "MH-SRTRGMC-AMB",
    "college_name": "Swami Ramanand Teerth Rural Government Medical College",
    "city": "Ambajogai",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-SRTRGMC-AMB"
  },
  {
    "college_id": "MH-GMC-YVT",
    "college_name": "Shri Vasantrao Naik Government Medical College",
    "city": "Yavatmal",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-GMC-YVT"
  },
  {
    "college_id": "MH-DSCGMC-NND",
    "college_name": "Dr. Shankarrao Chavan Government Medical College",
    "city": "Nanded",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MH-DSCGMC-NND"
  },
  {
    "college_id": "MN-RIMS-IMP",
    "college_name": "Regional Institute of Medical Sciences (RIMS)",
    "city": "Imphal",
    "state": "Manipur",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MN-RIMS-IMP"
  },
  {
    "college_id": "MN-JNIMS-IMP",
    "college_name": "Jawaharlal Nehru Institute of Medical Sciences (JNIMS)",
    "city": "Imphal",
    "state": "Manipur",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MN-JNIMS-IMP"
  },
  {
    "college_id": "ML-NEIGRIHMS-SHL",
    "college_name": "North Eastern Indira Gandhi Regional Institute of Health & Medical Sciences (NEIGRIHMS)",
    "city": "Shillong",
    "state": "Meghalaya",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "ML-NEIGRIHMS-SHL"
  },
  {
    "college_id": "MZ-ZMC-FLK",
    "college_name": "Zoram Medical College",
    "city": "Falkawn (Aizawl)",
    "state": "Mizoram",
    "college_type": "G",
    "quota": "AIQ",
    "seats": 2,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "MZ-ZMC-FLK"
  },
  {
    "college_id": "OD-SCBMC-CTC",
    "college_name": "S.C.B. Medical College & Hospital",
    "city": "Cuttack",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 5449,
        "round_2": 5449,
        "round_3": 6203,
        "by_category": {
          "OPEN": {
            "round_1": 5449,
            "round_2": 5449,
            "round_3": 6203
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 4388,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 4388,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2024 R1/R2/R3 (5,449/5,449/6,203), 2026 R2 (4,388).",
    "id": "OD-SCBMC-CTC"
  },
  {
    "college_id": "OD-MKCG-BAM",
    "college_name": "M.K.C.G. Medical College & Hospital",
    "city": "Berhampur",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 9079,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 9079,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 9,079.",
    "id": "OD-MKCG-BAM"
  },
  {
    "college_id": "OD-VIMSAR-BRL",
    "college_name": "Veer Surendra Sai Institute of Medical Sciences and Research (VIMSAR)",
    "city": "Burla (Sambalpur)",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 9317,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 9317,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 9,317.",
    "id": "OD-VIMSAR-BRL"
  },
  {
    "college_id": "OD-PRMMCH-BPD",
    "college_name": "Pandit Raghunath Murmu Medical College & Hospital",
    "city": "Baripada",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "OD-PRMMCH-BPD"
  },
  {
    "college_id": "OD-SLNMCH-KPT",
    "college_name": "Saheed Laxman Nayak Medical College & Hospital",
    "city": "Koraput",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "OD-SLNMCH-KPT"
  },
  {
    "college_id": "OD-BBMCH-BGR",
    "college_name": "Bhima Bhoi Medical College & Hospital",
    "city": "Balangir",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "OD-BBMCH-BGR"
  },
  {
    "college_id": "PY-IGMCRI-PDY",
    "college_name": "Indira Gandhi Medical College & Research Institute (IGMC&RI)",
    "city": "Puducherry",
    "state": "Puducherry",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "PY-IGMCRI-PDY"
  },
  {
    "college_id": "PB-GMC-ASR",
    "college_name": "Government Medical College Amritsar",
    "city": "Amritsar",
    "state": "Punjab",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "PB-GMC-ASR"
  },
  {
    "college_id": "PB-GMC-PTL",
    "college_name": "Government Medical College Patiala",
    "city": "Patiala",
    "state": "Punjab",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "PB-GMC-PTL"
  },
  {
    "college_id": "PB-GGSMC-FDK",
    "college_name": "Guru Gobind Singh Medical College & Hospital",
    "city": "Faridkot",
    "state": "Punjab",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "PB-GGSMC-FDK"
  },
  {
    "college_id": "PB-AIMS-MHL",
    "college_name": "Dr. B.R. Ambedkar State Institute of Medical Sciences",
    "city": "SAS Nagar (Mohali)",
    "state": "Punjab",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "PB-AIMS-MHL"
  },
  {
    "college_id": "RJ-SMS-JPR",
    "college_name": "Sawai Man Singh Medical College (SMS)",
    "city": "Jaipur",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2273,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2273,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 2,273.",
    "id": "RJ-SMS-JPR"
  },
  {
    "college_id": "RJ-SNMC-JDP",
    "college_name": "Dr. Sampurnanand Medical College",
    "city": "Jodhpur",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 7152,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 7152,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 9391,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (7,152) & OBC R2 (9,391) closing ranks.",
    "id": "RJ-SNMC-JDP"
  },
  {
    "college_id": "RJ-RNTMC-UDR",
    "college_name": "Rabindranath Tagore Medical College (RNT)",
    "city": "Udaipur",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 7731,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 7731,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 7,731.",
    "id": "RJ-RNTMC-UDR"
  },
  {
    "college_id": "RJ-JLNMC-AJM",
    "college_name": "Jawaharlal Nehru Medical College",
    "city": "Ajmer",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 9108,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 9108,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 9,108.",
    "id": "RJ-JLNMC-AJM"
  },
  {
    "college_id": "RJ-SPMC-BKN",
    "college_name": "Sardar Patel Medical College",
    "city": "Bikaner",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "RJ-SPMC-BKN"
  },
  {
    "college_id": "RJ-GMC-KOT",
    "college_name": "Government Medical College Kota",
    "city": "Kota",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "RJ-GMC-KOT"
  },
  {
    "college_id": "RJ-JMC-JHL",
    "college_name": "Jhalawar Hospital & Medical College",
    "city": "Jhalawar",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "RJ-JMC-JHL"
  },
  {
    "college_id": "RJ-RUHS-JPR",
    "college_name": "RUHS College of Medical Sciences",
    "city": "Jaipur",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "RJ-RUHS-JPR"
  },
  {
    "college_id": "RJ-ESIC-ALW",
    "college_name": "ESIC Medical College & Hospital Alwar",
    "city": "Alwar",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "RJ-ESIC-ALW"
  },
  {
    "college_id": "RJ-GMC-BHL",
    "college_name": "Rajmata Vijaya Raje Scindia Medical College",
    "city": "Bhilwara",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "RJ-GMC-BHL"
  },
  {
    "college_id": "RJ-GMC-PLI",
    "college_name": "Government Medical College Pali",
    "city": "Pali",
    "state": "Rajasthan",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "RJ-GMC-PLI"
  },
  {
    "college_id": "TN-MMC-CHN",
    "college_name": "Madras Medical College (MMC)",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 1164,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": 1892,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 1892,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2218,
        "round_2": 1901,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2218,
            "round_2": 1901,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 5304,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ closing ranks: 2024 OBC R1 (1,164); 2025 Open R2 (1,892); 2026 Open R1/R2 (2,218/1,901), OBC R2 (5,304).",
    "id": "TN-MMC-CHN"
  },
  {
    "college_id": "TN-SMC-CHN",
    "college_name": "Stanley Medical College",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2566,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2566,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 4779,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (2,566) & OBC R2 (4,779) closing ranks.",
    "id": "TN-SMC-CHN"
  },
  {
    "college_id": "TN-MMC-MDU",
    "college_name": "Madurai Medical College",
    "city": "Madurai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3558,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3558,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 3,558.",
    "id": "TN-MMC-MDU"
  },
  {
    "college_id": "TN-KMC-CHN",
    "college_name": "Government Kilpauk Medical College",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 6456,
        "round_2": 7035,
        "round_3": 8784,
        "by_category": {
          "OPEN": {
            "round_1": 6456,
            "round_2": 7035,
            "round_3": 8784
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 8615,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8615,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2024 R1/R2/R3 (6,456/7,035/8,784), 2026 R2 (8,615).",
    "id": "TN-KMC-CHN"
  },
  {
    "college_id": "TN-CMC-CBE",
    "college_name": "Coimbatore Medical College",
    "city": "Coimbatore",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": 6812,
        "round_3": 7399,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6812,
            "round_3": 7399
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2024 AIQ Open R2 (6,812) & R3 (7,399) closing ranks.",
    "id": "TN-CMC-CBE"
  },
  {
    "college_id": "TN-TVMC-TEN",
    "college_name": "Tirunelveli Medical College",
    "city": "Tirunelveli",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 8879,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8879,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 8,879.",
    "id": "TN-TVMC-TEN"
  },
  {
    "college_id": "TN-KAPV-TRY",
    "college_name": "K.A.P. Viswanatham Government Medical College",
    "city": "Tiruchirappalli",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 8948,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8948,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 8,948.",
    "id": "TN-KAPV-TRY"
  },
  {
    "college_id": "TN-GOMC-CHN",
    "college_name": "Government Medical College Omandurar Government Estate",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-GOMC-CHN"
  },
  {
    "college_id": "TN-ESIC-CHN",
    "college_name": "ESIC Medical College & PGIMSR KK Nagar",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-ESIC-CHN"
  },
  {
    "college_id": "TN-TMC-TJ",
    "college_name": "Thanjavur Medical College",
    "city": "Thanjavur",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-TMC-TJ"
  },
  {
    "college_id": "TN-GMKMC-SLM",
    "college_name": "Government Mohan Kumaramangalam Medical College",
    "city": "Salem",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-GMKMC-SLM"
  },
  {
    "college_id": "TN-CHMC-CGL",
    "college_name": "Chengalpattu Medical College",
    "city": "Chengalpattu",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-CHMC-CGL"
  },
  {
    "college_id": "TN-TKMCH-TTK",
    "college_name": "Thoothukudi Government Medical College",
    "city": "Thoothukudi",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-TKMCH-TTK"
  },
  {
    "college_id": "TN-KGMCH-KK",
    "college_name": "Kanyakumari Government Medical College",
    "city": "Asaripallam (Nagercoil)",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-KGMCH-KK"
  },
  {
    "college_id": "TN-DGMCH-DMP",
    "college_name": "Government Dharmapuri Medical College",
    "city": "Dharmapuri",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-DGMCH-DMP"
  },
  {
    "college_id": "TN-GVMCH-VLR",
    "college_name": "Government Vellore Medical College",
    "city": "Vellore",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-GVMCH-VLR"
  },
  {
    "college_id": "TN-GTHMC-TVR",
    "college_name": "Government Thiruvarur Medical College",
    "city": "Thiruvarur",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-GTHMC-TVR"
  },
  {
    "college_id": "TN-GVMC-VPM",
    "college_name": "Government Villupuram Medical College",
    "city": "Villupuram",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-GVMC-VPM"
  },
  {
    "college_id": "TN-GSGMC-SVP",
    "college_name": "Government Sivagangai Medical College",
    "city": "Sivagangai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-GSGMC-SVP"
  },
  {
    "college_id": "TN-GIRTMC-ERD",
    "college_name": "Government Erode Medical College (IRT)",
    "city": "Perundurai (Erode)",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TN-GIRTMC-ERD"
  },
  {
    "college_id": "TG-STATE-AIQ",
    "college_name": "Telangana Govt Medical Colleges (State AIQ Closing)",
    "city": "Statewide",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": 139,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": 11968,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 11968
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 9767,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9767,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified MCC Telangana State AIQ closing: 2025 R3 (11,968) and 2026 R1 (9,767); 139 Govt seats.",
    "id": "TG-STATE-AIQ"
  },
  {
    "college_id": "TG-OMC-HYD",
    "college_name": "Osmania Medical College",
    "city": "Hyderabad",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3011,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3011,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 3,011.",
    "id": "TG-OMC-HYD"
  },
  {
    "college_id": "TG-GMC-SEC",
    "college_name": "Gandhi Medical College",
    "city": "Secunderabad",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3128,
        "round_2": 4720,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3128,
            "round_2": 4720,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,128) & R2 (4,720) closing ranks.",
    "id": "TG-GMC-SEC"
  },
  {
    "college_id": "TG-KMC-WGL",
    "college_name": "Kakatiya Medical College",
    "city": "Warangal",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 6650,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6650,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 9220,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (6,650) & OBC R2 (9,220) closing ranks.",
    "id": "TG-KMC-WGL"
  },
  {
    "college_id": "TG-ESIC-HYD",
    "college_name": "ESIC Medical College & Hospital Sanathnagar",
    "city": "Hyderabad",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TG-ESIC-HYD"
  },
  {
    "college_id": "TG-RIMS-ADB",
    "college_name": "Rajiv Gandhi Institute of Medical Sciences (RIMS)",
    "city": "Adilabad",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TG-RIMS-ADB"
  },
  {
    "college_id": "TG-GMC-NZB",
    "college_name": "Government Medical College Nizamabad",
    "city": "Nizamabad",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TG-GMC-NZB"
  },
  {
    "college_id": "TG-GMC-MBNR",
    "college_name": "Government Medical College Mahabubnagar",
    "city": "Mahabubnagar",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TG-GMC-MBNR"
  },
  {
    "college_id": "TG-GMC-SDPT",
    "college_name": "Government Medical College Siddipet",
    "city": "Siddipet",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TG-GMC-SDPT"
  },
  {
    "college_id": "TG-GMC-NLG",
    "college_name": "Government Medical College Nalgonda",
    "city": "Nalgonda",
    "state": "Telangana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TG-GMC-NLG"
  },
  {
    "college_id": "TR-AGMC-AGT",
    "college_name": "Agartala Government Medical College (AGMC)",
    "city": "Agartala",
    "state": "Tripura",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "TR-AGMC-AGT"
  },
  {
    "college_id": "UP-IMSBHU-VNS",
    "college_name": "Institute of Medical Sciences, BHU",
    "city": "Varanasi",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 1701,
        "round_2": 2206,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1701,
            "round_2": 2206,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 4330,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (1,701), R2 (2,206) & OBC R2 (4,330) closing ranks.",
    "id": "UP-IMSBHU-VNS"
  },
  {
    "college_id": "UP-KGMU-LKO",
    "college_name": "King George's Medical University (KGMU)",
    "city": "Lucknow",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 1635,
        "round_2": 3283,
        "round_3": 3544,
        "by_category": {
          "OPEN": {
            "round_1": 1635,
            "round_2": 3283,
            "round_3": 3544
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3239,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3239,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified AIQ Open closing ranks: 2025 R1/R2/R3 (1,635/3,283/3,544), 2026 R1 (3,239).",
    "id": "UP-KGMU-LKO"
  },
  {
    "college_id": "UP-RMLIMS-LKO",
    "college_name": "Dr. Ram Manohar Lohia Institute of Medical Sciences (RMLIMS)",
    "city": "Lucknow",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3355,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3355,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 3,355.",
    "id": "UP-RMLIMS-LKO"
  },
  {
    "college_id": "UP-JNMCA-ALG",
    "college_name": "Jawaharlal Nehru Medical College, AMU",
    "city": "Aligarh",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 4127,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4127,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 4,127.",
    "id": "UP-JNMCA-ALG"
  },
  {
    "college_id": "UP-GSVMMC-KNP",
    "college_name": "G.S.V.M. Medical College",
    "city": "Kanpur",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 6194,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6194,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 8727,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (6,194) & OBC R2 (8,727) closing ranks.",
    "id": "UP-GSVMMC-KNP"
  },
  {
    "college_id": "UP-BRDMC-GKP",
    "college_name": "Baba Raghav Das Medical College (BRD)",
    "city": "Gorakhpur",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 7097,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 7097,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 15994,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 (7,097) & OBC R2 (15,994) closing ranks.",
    "id": "UP-BRDMC-GKP"
  },
  {
    "college_id": "UP-MLNMC-PRY",
    "college_name": "Moti Lal Nehru Medical College",
    "city": "Prayagraj",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 7942,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 7942,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 7,942.",
    "id": "UP-MLNMC-PRY"
  },
  {
    "college_id": "UP-LLRMMC-MRT",
    "college_name": "Lala Lajpat Rai Memorial Medical College (LLRM)",
    "city": "Meerut",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-LLRMMC-MRT"
  },
  {
    "college_id": "UP-SNMC-AGR",
    "college_name": "Sarojini Naidu Medical College",
    "city": "Agra",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-SNMC-AGR"
  },
  {
    "college_id": "UP-MLBMC-JHS",
    "college_name": "Maharani Laxmi Bai Medical College",
    "city": "Jhansi",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-MLBMC-JHS"
  },
  {
    "college_id": "UP-UPUMS-SFI",
    "college_name": "Uttar Pradesh University of Medical Sciences (UPUMS)",
    "city": "Saifai (Etawah)",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-UPUMS-SFI"
  },
  {
    "college_id": "UP-GIMS-GN",
    "college_name": "Government Institute of Medical Sciences (GIMS)",
    "city": "Greater Noida",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-GIMS-GN"
  },
  {
    "college_id": "UP-GMC-AZM",
    "college_name": "Government Medical College Azamgarh",
    "city": "Azamgarh",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-GMC-AZM"
  },
  {
    "college_id": "UP-GMC-KJN",
    "college_name": "Government Medical College Kannauj",
    "city": "Kannauj",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-GMC-KJN"
  },
  {
    "college_id": "UP-GMC-BND",
    "college_name": "Rani Durgavati Medical College",
    "city": "Banda",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-GMC-BND"
  },
  {
    "college_id": "UP-ASMC-AYD",
    "college_name": "Rajarshi Dashrath Autonomous State Medical College",
    "city": "Ayodhya",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-ASMC-AYD"
  },
  {
    "college_id": "UP-ASMC-BHW",
    "college_name": "Maharaja Suhel Dev Autonomous State Medical College",
    "city": "Bahraich",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-ASMC-BHW"
  },
  {
    "college_id": "UP-GMC-AMB",
    "college_name": "Mahamaya Rajkiya Allopathic Medical College",
    "city": "Ambedkar Nagar",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UP-GMC-AMB"
  },
  {
    "college_id": "UK-GMC-HLD",
    "college_name": "Government Medical College Haldwani",
    "city": "Haldwani",
    "state": "Uttarakhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 9883,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 9883,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 9,883.",
    "id": "UK-GMC-HLD"
  },
  {
    "college_id": "UK-GDMC-DDN",
    "college_name": "Government Doon Medical College",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UK-GDMC-DDN"
  },
  {
    "college_id": "UK-VCSGGIMS-SRG",
    "college_name": "Veer Chandra Singh Garhwali Govt Institute of Medical Science",
    "city": "Srinagar (Garhwal)",
    "state": "Uttarakhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UK-VCSGGIMS-SRG"
  },
  {
    "college_id": "UK-SSJGIMSR-ALM",
    "college_name": "Soban Singh Jeena Government Institute of Medical Science & Research",
    "city": "Almora",
    "state": "Uttarakhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "UK-SSJGIMSR-ALM"
  },
  {
    "college_id": "WB-IPGMER-KOL",
    "college_name": "IPGMER & SSKM Hospital",
    "city": "Kolkata",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 1761,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1761,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 1,761.",
    "id": "WB-IPGMER-KOL"
  },
  {
    "college_id": "WB-NRSMC-KOL",
    "college_name": "Nil Ratan Sircar Medical College (NRS)",
    "city": "Kolkata",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2088,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2088,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 2,088.",
    "id": "WB-NRSMC-KOL"
  },
  {
    "college_id": "WB-MCK-KOL",
    "college_name": "Medical College Kolkata (MCK)",
    "city": "Kolkata",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2204,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2204,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 2,204.",
    "id": "WB-MCK-KOL"
  },
  {
    "college_id": "WB-RGKMC-KOL",
    "college_name": "R.G. Kar Medical College",
    "city": "Kolkata",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2721,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2721,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 closing rank: 2,721.",
    "id": "WB-RGKMC-KOL"
  },
  {
    "college_id": "WB-CNMC-KOL",
    "college_name": "Calcutta National Medical College (CNMC)",
    "city": "Kolkata",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3072,
        "round_2": 5573,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3072,
            "round_2": 5573,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 16239,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R1 (3,072), R2 (5,573) & OBC R2 (16,239) closing ranks.",
    "id": "WB-CNMC-KOL"
  },
  {
    "college_id": "WB-BMC-BWN",
    "college_name": "Burdwan Medical College",
    "city": "Purba Bardhaman",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 8287,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8287,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified 2026 AIQ Open R2 closing rank: 8,287.",
    "id": "WB-BMC-BWN"
  },
  {
    "college_id": "WB-NBMC-SLG",
    "college_name": "North Bengal Medical College",
    "city": "Siliguri",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-NBMC-SLG"
  },
  {
    "college_id": "WB-BSMC-BNK",
    "college_name": "Bankura Sammilani Medical College",
    "city": "Bankura",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-BSMC-BNK"
  },
  {
    "college_id": "WB-MMCH-MID",
    "college_name": "Midnapore Medical College & Hospital",
    "city": "Paschim Medinipur",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-MMCH-MID"
  },
  {
    "college_id": "WB-CMSDH-KOL",
    "college_name": "College of Medicine & Sagore Dutta Hospital",
    "city": "Kamarhati (Kolkata)",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-CMSDH-KOL"
  },
  {
    "college_id": "WB-COMJNMH-KLY",
    "college_name": "College of Medicine & JNM Hospital",
    "city": "Kalyani (Nadia)",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-COMJNMH-KLY"
  },
  {
    "college_id": "WB-MURMC-MSD",
    "college_name": "Murshidabad Medical College & Hospital",
    "city": "Berhampore",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-MURMC-MSD"
  },
  {
    "college_id": "WB-MALMC-MLD",
    "college_name": "Malda Medical College & Hospital",
    "city": "Malda",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-MALMC-MLD"
  },
  {
    "college_id": "WB-ESIC-JOK",
    "college_name": "ESIC-PGIMSR & ESIC Medical College Joka",
    "city": "Kolkata",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-ESIC-JOK"
  },
  {
    "college_id": "WB-DIAMCH-DHR",
    "college_name": "Diamond Harbour Government Medical College & Hospital",
    "city": "Diamond Harbour",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Verified NMC Government Medical College; upload exact category-wise MCC round closing ranks via POST /api/v1/cutoffs/bulk-import.",
    "id": "WB-DIAMCH-DHR"
  }
];

// Kept for StorageManager compatibility
const HISTORICAL_CUTOFFS = GOVT_SURGERY_COLLEGES.map((c) => ({
  id: c.college_id,
  branchCode: "SURG",
  branchName: "MS General Surgery",
  branchType: "Clinical",
  college: c.college_name,
  state: c.state,
  quota: c.quota,
  year: 2026,
  round: "R2",
  category: c.quota,
  openingRank: 1,
  closingRank: c.cutoffs_by_year["2026"].round_2 || c.cutoffs_by_year["2026"].round_1 || 0,
  stipend: "Varies",
  bond: "Varies"
}));

if (typeof window !== "undefined") {
  window.BRANCH_METADATA = BRANCH_METADATA;
  window.STATE_BOND_DATA = STATE_BOND_DATA;
  window.GOVT_SURGERY_COLLEGES = GOVT_SURGERY_COLLEGES;
  window.HISTORICAL_CUTOFFS = HISTORICAL_CUTOFFS;
}
