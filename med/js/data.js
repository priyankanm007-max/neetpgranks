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
        "round_1": 10979,
        "round_2": 12192,
        "round_3": 13854,
        "by_category": {
          "OPEN": {
            "round_1": 10979,
            "round_2": 12192,
            "round_3": 13854
          },
          "OBC": {
            "round_1": 15140,
            "round_2": 16699,
            "round_3": 19588
          },
          "EWS": {
            "round_1": 16995,
            "round_2": 19116,
            "round_3": 21200
          },
          "SC": {
            "round_1": 32764,
            "round_2": 35949,
            "round_3": 41184
          },
          "ST": {
            "round_1": 59956,
            "round_2": 64675,
            "round_3": 69585
          }
        }
      },
      "2025": {
        "round_1": 11507,
        "round_2": 15331,
        "round_3": 18552,
        "by_category": {
          "OPEN": {
            "round_1": 11507,
            "round_2": 15331,
            "round_3": 18552
          },
          "OBC": {
            "round_1": 15525,
            "round_2": 18300,
            "round_3": 20768
          },
          "EWS": {
            "round_1": 17957,
            "round_2": 22784,
            "round_3": 25761
          },
          "SC": {
            "round_1": 33129,
            "round_2": 39530,
            "round_3": 48371
          },
          "ST": {
            "round_1": 55932,
            "round_2": 68175,
            "round_3": 80031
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
            "round_1": 17615,
            "round_2": 20460,
            "round_3": null
          },
          "EWS": {
            "round_1": 20899,
            "round_2": 24248,
            "round_3": null
          },
          "SC": {
            "round_1": 39424,
            "round_2": 46168,
            "round_3": null
          },
          "ST": {
            "round_1": 73774,
            "round_2": 79085,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ Govt MS General Surgery closing AIRs (2024 R1-R3, 2025 R1-R3, 2026 R1-R2; PwD excluded from base categories).",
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
            "round_2": 14330,
            "round_3": 14908
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025; PwD excluded).",
    "id": "AN-ANIIMS-PBL"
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
        "round_3": 11329,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 11329
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": 14493
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 4302,
        "round_2": 11084,
        "round_3": 11757,
        "by_category": {
          "OPEN": {
            "round_1": 4302,
            "round_2": 11084,
            "round_3": 11757
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 9032,
            "round_2": 13730,
            "round_3": 15589
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 38449,
            "round_2": 52379,
            "round_3": 55743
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
            "round_1": 10973,
            "round_2": 12310,
            "round_3": null
          },
          "SC": {
            "round_1": 30978,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-ACSR-NLR"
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
        "round_1": 4204,
        "round_2": 4784,
        "round_3": 6737,
        "by_category": {
          "OPEN": {
            "round_1": 4204,
            "round_2": 4784,
            "round_3": 6737
          },
          "OBC": {
            "round_1": 6709,
            "round_2": null,
            "round_3": 7675
          },
          "EWS": {
            "round_1": 5983,
            "round_2": null,
            "round_3": 7630
          },
          "SC": {
            "round_1": 13178,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 38009,
            "round_2": 24547,
            "round_3": 48380
          }
        }
      },
      "2025": {
        "round_1": 3269,
        "round_2": 4007,
        "round_3": 4685,
        "by_category": {
          "OPEN": {
            "round_1": 3269,
            "round_2": 4007,
            "round_3": 4685
          },
          "OBC": {
            "round_1": 5458,
            "round_2": 6326,
            "round_3": 6750
          },
          "EWS": {
            "round_1": 5535,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 17636,
            "round_2": 17636,
            "round_3": 19939
          },
          "ST": {
            "round_1": 25745,
            "round_2": 25745,
            "round_3": 51165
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
            "round_1": 5637,
            "round_2": 5637,
            "round_3": null
          },
          "EWS": {
            "round_1": 4787,
            "round_2": 4787,
            "round_3": null
          },
          "SC": {
            "round_1": 24012,
            "round_2": 24012,
            "round_3": null
          },
          "ST": {
            "round_1": 18005,
            "round_2": 18005,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-AMC-VSP"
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
        "round_1": 8931,
        "round_2": 10403,
        "round_3": 11329,
        "by_category": {
          "OPEN": {
            "round_1": 8931,
            "round_2": 10403,
            "round_3": 11329
          },
          "OBC": {
            "round_1": 10278,
            "round_2": 12022,
            "round_3": 12767
          },
          "EWS": {
            "round_1": 10186,
            "round_2": 14245,
            "round_3": 14493
          },
          "SC": {
            "round_1": 27106,
            "round_2": 28448,
            "round_3": 31973
          },
          "ST": {
            "round_1": 48380,
            "round_2": 50695,
            "round_3": 58176
          }
        }
      },
      "2025": {
        "round_1": 8912,
        "round_2": 12370,
        "round_3": 15357,
        "by_category": {
          "OPEN": {
            "round_1": 8912,
            "round_2": 12370,
            "round_3": 15357
          },
          "OBC": {
            "round_1": 10915,
            "round_2": 13607,
            "round_3": 15041
          },
          "EWS": {
            "round_1": 9032,
            "round_2": 13730,
            "round_3": 15589
          },
          "SC": {
            "round_1": 25914,
            "round_2": 28367,
            "round_3": 37053
          },
          "ST": {
            "round_1": 38449,
            "round_2": 52379,
            "round_3": 55743
          }
        }
      },
      "2026": {
        "round_1": 10898,
        "round_2": 15839,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10898,
            "round_2": 15839,
            "round_3": null
          },
          "OBC": {
            "round_1": 13115,
            "round_2": 15064,
            "round_3": null
          },
          "EWS": {
            "round_1": 13775,
            "round_2": 16110,
            "round_3": null
          },
          "SC": {
            "round_1": 32932,
            "round_2": 34557,
            "round_3": null
          },
          "ST": {
            "round_1": 53982,
            "round_2": 53982,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment Andhra Pradesh State AIQ max closing AIRs (2024 R1-R3, 2025 R1-R3, 2026 R1-R2; PwD excluded).",
    "id": "AP-STATE-AIQ"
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
            "round_1": 10278,
            "round_2": 12022,
            "round_3": 12533
          },
          "EWS": {
            "round_1": 9684,
            "round_2": 13522,
            "round_3": 11549
          },
          "SC": {
            "round_1": 27106,
            "round_2": 27764,
            "round_3": 31568
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 8912,
        "round_2": 10352,
        "round_3": 10861,
        "by_category": {
          "OPEN": {
            "round_1": 8912,
            "round_2": 10352,
            "round_3": 10861
          },
          "OBC": {
            "round_1": 10272,
            "round_2": 12753,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8636,
        "round_2": 9085,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8636,
            "round_2": 9085,
            "round_3": null
          },
          "OBC": {
            "round_1": 10152,
            "round_2": 12617,
            "round_3": null
          },
          "EWS": {
            "round_1": 10887,
            "round_2": 11936,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 44925,
            "round_2": 49910,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-GMC-ATP"
  },
  {
    "college_id": "AP-GMC-ELR",
    "college_name": "Government Medical College Eluru",
    "city": "Eluru",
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
        "round_3": 15040,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 15040
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 13775,
            "round_2": 13961,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "AP-GMC-ELR"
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
        "round_1": 8918,
        "round_2": 9048,
        "round_3": 11234,
        "by_category": {
          "OPEN": {
            "round_1": 8918,
            "round_2": 9048,
            "round_3": 11234
          },
          "OBC": {
            "round_1": 9526,
            "round_2": 11976,
            "round_3": null
          },
          "EWS": {
            "round_1": 10186,
            "round_2": 14245,
            "round_3": 13416
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8668,
        "round_2": 9652,
        "round_3": 11114,
        "by_category": {
          "OPEN": {
            "round_1": 8668,
            "round_2": 9652,
            "round_3": 11114
          },
          "OBC": {
            "round_1": 9341,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 24091,
            "round_2": 25348,
            "round_3": 28951
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 9257,
        "round_2": 9309,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9257,
            "round_2": 9309,
            "round_3": null
          },
          "OBC": {
            "round_1": 10669,
            "round_2": 13122,
            "round_3": null
          },
          "EWS": {
            "round_1": 9866,
            "round_2": 10887,
            "round_3": null
          },
          "SC": {
            "round_1": 32932,
            "round_2": 32932,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-GMC-KDP"
  },
  {
    "college_id": "AP-GMC-MCP",
    "college_name": "Government Medical College Machilipatnam",
    "city": "Machilipatnam",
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
        "round_2": 12370,
        "round_3": 15357,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12370,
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
        "round_1": 10898,
        "round_2": 12038,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10898,
            "round_2": 12038,
            "round_3": null
          },
          "OBC": {
            "round_1": 13115,
            "round_2": 13705,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "AP-GMC-MCP"
  },
  {
    "college_id": "AP-GMC-NDL",
    "college_name": "Government Medical College Nandyal",
    "city": "Nandyal",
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
            "round_2": 13607,
            "round_3": 15041
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 28367,
            "round_3": 31017
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 10527,
        "round_2": 10527,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10527,
            "round_2": 10527,
            "round_3": null
          },
          "OBC": {
            "round_1": 11348,
            "round_2": 15064,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "AP-GMC-NDL"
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
        "round_1": 8383,
        "round_2": 10352,
        "round_3": 11221,
        "by_category": {
          "OPEN": {
            "round_1": 8383,
            "round_2": 10352,
            "round_3": 11221
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 12767
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26018,
            "round_2": 28448,
            "round_3": 29811
          },
          "ST": {
            "round_1": 46077,
            "round_2": 50695,
            "round_3": 57839
          }
        }
      },
      "2025": {
        "round_1": 8750,
        "round_2": 11150,
        "round_3": 12311,
        "by_category": {
          "OPEN": {
            "round_1": 8750,
            "round_2": 11150,
            "round_3": 12311
          },
          "OBC": {
            "round_1": 10915,
            "round_2": 11333,
            "round_3": 15000
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25914,
            "round_2": null,
            "round_3": 30555
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8928,
        "round_2": 8928,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8928,
            "round_2": 8928,
            "round_3": null
          },
          "OBC": {
            "round_1": 10500,
            "round_2": 12519,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30774,
            "round_2": 34557,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-GMC-OGL"
  },
  {
    "college_id": "AP-GMC-PDR",
    "college_name": "Government Medical College Paderu",
    "city": "Paderu",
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
        "round_2": 15839,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 15839,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 16110,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "AP-GMC-PDR"
  },
  {
    "college_id": "AP-GMC-RJM",
    "college_name": "Government Medical College Rajamahendravaram",
    "city": "Rajamahendravaram",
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
        "round_2": 12183,
        "round_3": 15255,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12183,
            "round_3": 15255
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 10843,
        "round_2": 11014,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10843,
            "round_2": 11014,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "AP-GMC-RJM"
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
        "round_1": 8931,
        "round_2": 10403,
        "round_3": 11151,
        "by_category": {
          "OPEN": {
            "round_1": 8931,
            "round_2": 10403,
            "round_3": 11151
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8714,
        "round_2": 9385,
        "round_3": 10709,
        "by_category": {
          "OPEN": {
            "round_1": 8714,
            "round_2": 9385,
            "round_3": 10709
          },
          "OBC": {
            "round_1": 10405,
            "round_2": 11739,
            "round_3": 14633
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_2": 13248,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 12951,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 53982,
            "round_2": 53982,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-GMC-SKL"
  },
  {
    "college_id": "AP-GMC-VZM",
    "college_name": "Government Medical College Vizianagaram",
    "city": "Vizianagaram",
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
            "round_2": 13303,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 26427,
            "round_3": 37053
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
            "round_1": 12188,
            "round_2": 12188,
            "round_3": null
          },
          "EWS": {
            "round_1": 5574,
            "round_2": 11947,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "AP-GMC-VZM"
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
        "round_1": 7103,
        "round_2": 8376,
        "round_3": 8582,
        "by_category": {
          "OPEN": {
            "round_1": 7103,
            "round_2": 8376,
            "round_3": 8582
          },
          "OBC": {
            "round_1": 9236,
            "round_2": 11481,
            "round_3": 11819
          },
          "EWS": {
            "round_1": 7630,
            "round_2": null,
            "round_3": 9504
          },
          "SC": {
            "round_1": 25230,
            "round_2": 27098,
            "round_3": 28673
          },
          "ST": {
            "round_1": 42781,
            "round_2": 42235,
            "round_3": 52189
          }
        }
      },
      "2025": {
        "round_1": 6134,
        "round_2": 7385,
        "round_3": 6863,
        "by_category": {
          "OPEN": {
            "round_1": 6134,
            "round_2": 7385,
            "round_3": 6863
          },
          "OBC": {
            "round_1": 8341,
            "round_2": 10685,
            "round_3": 10853
          },
          "EWS": {
            "round_1": 8520,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 22683,
            "round_2": 24091,
            "round_3": null
          },
          "ST": {
            "round_1": 26971,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5060,
        "round_2": 5624,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5060,
            "round_2": 5624,
            "round_3": null
          },
          "OBC": {
            "round_1": 7843,
            "round_2": 8224,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 29527,
            "round_2": 29527,
            "round_3": null
          },
          "ST": {
            "round_1": 39608,
            "round_2": 39608,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-GMC-GNT"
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
        "round_1": 6306,
        "round_2": 7237,
        "round_3": 5315,
        "by_category": {
          "OPEN": {
            "round_1": 6306,
            "round_2": 7237,
            "round_3": 5315
          },
          "OBC": {
            "round_1": 8537,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 8256,
            "round_2": 8373,
            "round_3": 10186
          },
          "SC": {
            "round_1": 24273,
            "round_2": 22415,
            "round_3": 27764
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6361,
        "round_2": 8364,
        "round_3": 8198,
        "by_category": {
          "OPEN": {
            "round_1": 6361,
            "round_2": 8364,
            "round_3": 8198
          },
          "OBC": {
            "round_1": 7848,
            "round_2": 9957,
            "round_3": 10832
          },
          "EWS": {
            "round_1": 8364,
            "round_2": 10038,
            "round_3": null
          },
          "SC": {
            "round_1": 19939,
            "round_2": null,
            "round_3": 28367
          },
          "ST": {
            "round_1": 32451,
            "round_2": 45246,
            "round_3": 50434
          }
        }
      },
      "2026": {
        "round_1": 6235,
        "round_2": 8130,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6235,
            "round_2": 8130,
            "round_3": null
          },
          "OBC": {
            "round_1": 9014,
            "round_2": 9014,
            "round_3": null
          },
          "EWS": {
            "round_1": 6240,
            "round_2": 6240,
            "round_3": null
          },
          "SC": {
            "round_1": 26611,
            "round_2": 26611,
            "round_3": null
          },
          "ST": {
            "round_1": 33734,
            "round_2": 49157,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-KMC-KNL"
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
        "round_1": 6464,
        "round_2": 7121,
        "round_3": 6415,
        "by_category": {
          "OPEN": {
            "round_1": 6464,
            "round_2": 7121,
            "round_3": 6415
          },
          "OBC": {
            "round_1": 9333,
            "round_2": 9795,
            "round_3": null
          },
          "EWS": {
            "round_1": 6813,
            "round_2": null,
            "round_3": 8373
          },
          "SC": {
            "round_1": 25023,
            "round_2": 23001,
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
        "round_1": 4685,
        "round_2": 5218,
        "round_3": 4026,
        "by_category": {
          "OPEN": {
            "round_1": 4685,
            "round_2": 5218,
            "round_3": 4026
          },
          "OBC": {
            "round_1": 6989,
            "round_2": 9408,
            "round_3": 9566
          },
          "EWS": {
            "round_1": 6364,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 19164,
            "round_2": null,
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
            "round_1": 5957,
            "round_2": 6713,
            "round_3": null
          },
          "EWS": {
            "round_1": 5066,
            "round_2": 6235,
            "round_3": null
          },
          "SC": {
            "round_1": 26425,
            "round_2": 26425,
            "round_3": null
          },
          "ST": {
            "round_1": 31173,
            "round_2": 48185,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-RMC-KKD"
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
        "round_1": 6745,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 6745,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 9795,
            "round_2": 11570,
            "round_3": 12059
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": 8376
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 25409
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 58176
          }
        }
      },
      "2025": {
        "round_1": 5920,
        "round_2": 9069,
        "round_3": 9379,
        "by_category": {
          "OPEN": {
            "round_1": 5920,
            "round_2": 9069,
            "round_3": 9379
          },
          "OBC": {
            "round_1": 10014,
            "round_2": 11282,
            "round_3": 12054
          },
          "EWS": {
            "round_1": 6665,
            "round_2": null,
            "round_3": 11150
          },
          "SC": {
            "round_1": 21284,
            "round_2": 21284,
            "round_3": 26297
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 7668,
        "round_2": 8604,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7668,
            "round_2": 8604,
            "round_3": null
          },
          "OBC": {
            "round_1": 8367,
            "round_2": 11999,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31686,
            "round_2": 31686,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-SMC-VJA"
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
            "round_1": 22415,
            "round_2": 26008,
            "round_3": 31973
          },
          "ST": {
            "round_1": 48380,
            "round_2": null,
            "round_3": 51777
          }
        }
      },
      "2025": {
        "round_1": 6767,
        "round_2": 8784,
        "round_3": 8912,
        "by_category": {
          "OPEN": {
            "round_1": 6767,
            "round_2": 8784,
            "round_3": 8912
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7688,
        "round_2": 3707,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7688,
            "round_2": 3707,
            "round_3": null
          },
          "OBC": {
            "round_1": 8336,
            "round_2": 8336,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-SVIMS-TPT"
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
        "round_1": 7235,
        "round_2": 8931,
        "round_3": 9057,
        "by_category": {
          "OPEN": {
            "round_1": 7235,
            "round_2": 8931,
            "round_3": 9057
          },
          "OBC": {
            "round_1": 9293,
            "round_2": null,
            "round_3": 11513
          },
          "EWS": {
            "round_1": 8946,
            "round_2": 9802,
            "round_3": null
          },
          "SC": {
            "round_1": 24091,
            "round_2": 26630,
            "round_3": 28923
          },
          "ST": {
            "round_1": 46861,
            "round_2": 46077,
            "round_3": 52976
          }
        }
      },
      "2025": {
        "round_1": 7832,
        "round_2": 8750,
        "round_3": 8784,
        "by_category": {
          "OPEN": {
            "round_1": 7832,
            "round_2": 8750,
            "round_3": 8784
          },
          "OBC": {
            "round_1": 10237,
            "round_2": 11009,
            "round_3": 11662
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": 9046
          },
          "SC": {
            "round_1": 18423,
            "round_2": null,
            "round_3": 28632
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 52379
          }
        }
      },
      "2026": {
        "round_1": 7374,
        "round_2": 8549,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7374,
            "round_2": 8549,
            "round_3": null
          },
          "OBC": {
            "round_1": 9600,
            "round_2": 9600,
            "round_3": null
          },
          "EWS": {
            "round_1": 8135,
            "round_2": 9866,
            "round_3": null
          },
          "SC": {
            "round_1": 29606,
            "round_2": 29514,
            "round_3": null
          },
          "ST": {
            "round_1": 35196,
            "round_2": 35196,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AP-SVMC-TPT"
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
            "round_3": 47571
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
            "round_1": 59288,
            "round_2": 59288,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "AR-TRIHMS-NHL"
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
        "round_1": 10241,
        "round_2": 10979,
        "round_3": 12115,
        "by_category": {
          "OPEN": {
            "round_1": 10241,
            "round_2": 10979,
            "round_3": 12115
          },
          "OBC": {
            "round_1": 14948,
            "round_2": 15928,
            "round_3": 16152
          },
          "EWS": {
            "round_1": 14854,
            "round_2": 15611,
            "round_3": 19919
          },
          "SC": {
            "round_1": 26279,
            "round_2": 34270,
            "round_3": 39137
          },
          "ST": {
            "round_1": 47639,
            "round_2": 56672,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 10749,
        "round_2": 14394,
        "round_3": 17893,
        "by_category": {
          "OPEN": {
            "round_1": 10749,
            "round_2": 14394,
            "round_3": 17893
          },
          "OBC": {
            "round_1": 13090,
            "round_2": 16841,
            "round_3": 19731
          },
          "EWS": {
            "round_1": 15755,
            "round_2": 18181,
            "round_3": 19624
          },
          "SC": {
            "round_1": 32833,
            "round_2": 37053,
            "round_3": 42491
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 9933,
        "round_2": 13469,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9933,
            "round_2": 13469,
            "round_3": null
          },
          "OBC": {
            "round_1": 16903,
            "round_2": 18442,
            "round_3": null
          },
          "EWS": {
            "round_1": 14399,
            "round_2": 16132,
            "round_3": null
          },
          "SC": {
            "round_1": 38437,
            "round_2": 38437,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AS-AMC-DBR"
  },
  {
    "college_id": "AS-DMCH-DPH",
    "college_name": "Diphu Medical College & Hospital",
    "city": "Diphu",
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
            "round_3": 48371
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
            "round_1": 17615,
            "round_2": 20095,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "AS-DMCH-DPH"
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
        "round_1": 10979,
        "round_2": 11682,
        "round_3": 13067,
        "by_category": {
          "OPEN": {
            "round_1": 10979,
            "round_2": 11682,
            "round_3": 13067
          },
          "OBC": {
            "round_1": 14292,
            "round_2": 15945,
            "round_3": 19188
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32764,
            "round_2": 35561,
            "round_3": 39857
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 10905,
        "round_2": 15331,
        "round_3": 16061,
        "by_category": {
          "OPEN": {
            "round_1": 10905,
            "round_2": 15331,
            "round_3": 16061
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 20516
          },
          "EWS": {
            "round_1": 16972,
            "round_2": 18717,
            "round_3": 20786
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 71600
          }
        }
      },
      "2026": {
        "round_1": 11915,
        "round_2": 15643,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11915,
            "round_2": 15643,
            "round_3": null
          },
          "OBC": {
            "round_1": 17324,
            "round_2": 19816,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 37652,
            "round_2": 44697,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AS-FAAMCH-BRP"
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
        "round_1": 6123,
        "round_2": 6191,
        "round_3": 8027,
        "by_category": {
          "OPEN": {
            "round_1": 6123,
            "round_2": 6191,
            "round_3": 8027
          },
          "OBC": {
            "round_1": 12280,
            "round_2": 14573,
            "round_3": 14471
          },
          "EWS": {
            "round_1": 12340,
            "round_2": null,
            "round_3": 13848
          },
          "SC": {
            "round_1": 25681,
            "round_2": 31352,
            "round_3": 36772
          },
          "ST": {
            "round_1": 36536,
            "round_2": null,
            "round_3": 45206
          }
        }
      },
      "2025": {
        "round_1": 8862,
        "round_2": 11346,
        "round_3": 11385,
        "by_category": {
          "OPEN": {
            "round_1": 8862,
            "round_2": 11346,
            "round_3": 11385
          },
          "OBC": {
            "round_1": 13057,
            "round_2": 15410,
            "round_3": 19946
          },
          "EWS": {
            "round_1": 13638,
            "round_2": 15755,
            "round_3": 18594
          },
          "SC": {
            "round_1": 16809,
            "round_2": null,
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
        "round_1": 8549,
        "round_2": 10580,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8549,
            "round_2": 10580,
            "round_3": null
          },
          "OBC": {
            "round_1": 12057,
            "round_2": 17005,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 36683,
            "round_2": 37489,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AS-GMCH-GHY"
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
        "round_1": 10373,
        "round_2": 11021,
        "round_3": 12538,
        "by_category": {
          "OPEN": {
            "round_1": 10373,
            "round_2": 11021,
            "round_3": 12538
          },
          "OBC": {
            "round_1": 14272,
            "round_2": 15664,
            "round_3": 17506
          },
          "EWS": {
            "round_1": 15611,
            "round_2": 16672,
            "round_3": 20622
          },
          "SC": {
            "round_1": 29207,
            "round_2": null,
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
        "round_1": 11346,
        "round_2": 14928,
        "round_3": 18529,
        "by_category": {
          "OPEN": {
            "round_1": 11346,
            "round_2": 14928,
            "round_3": 18529
          },
          "OBC": {
            "round_1": 15014,
            "round_2": 17356,
            "round_3": 20110
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 48774,
            "round_2": 47609,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 11809,
        "round_2": 15077,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11809,
            "round_2": 15077,
            "round_3": null
          },
          "OBC": {
            "round_1": 16609,
            "round_2": 17724,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 39011,
            "round_2": 44481,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AS-JMC-JOR"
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
        "round_2": 15544,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 15544,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 46168,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "AS-LMCH-LKM"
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
        "round_1": 9450,
        "round_2": 9450,
        "round_3": 10893,
        "by_category": {
          "OPEN": {
            "round_1": 9450,
            "round_2": 9450,
            "round_3": 10893
          },
          "OBC": {
            "round_1": 13750,
            "round_2": 15543,
            "round_3": 16144
          },
          "EWS": {
            "round_1": 13848,
            "round_2": null,
            "round_3": 19596
          },
          "SC": {
            "round_1": 31352,
            "round_2": 33053,
            "round_3": 37611
          },
          "ST": {
            "round_1": 44177,
            "round_2": 47639,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 9798,
        "round_2": 12714,
        "round_3": 12313,
        "by_category": {
          "OPEN": {
            "round_1": 9798,
            "round_2": 12714,
            "round_3": 12313
          },
          "OBC": {
            "round_1": 15097,
            "round_2": 17195,
            "round_3": 19990
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32305,
            "round_2": null,
            "round_3": 42256
          },
          "ST": {
            "round_1": 47609,
            "round_2": 57591,
            "round_3": 62759
          }
        }
      },
      "2026": {
        "round_1": 11593,
        "round_2": 14136,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11593,
            "round_2": 14136,
            "round_3": null
          },
          "OBC": {
            "round_1": 17067,
            "round_2": 18758,
            "round_3": null
          },
          "EWS": {
            "round_1": 19136,
            "round_2": 20899,
            "round_3": null
          },
          "SC": {
            "round_1": 39424,
            "round_2": 40159,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AS-SMC-SIL"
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
            "round_1": 14573,
            "round_2": 16141,
            "round_3": 19022
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31582,
            "round_2": 35949,
            "round_3": 39370
          },
          "ST": {
            "round_1": 47011,
            "round_2": null,
            "round_3": 53097
          }
        }
      },
      "2025": {
        "round_1": 11507,
        "round_2": 12203,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 11507,
            "round_2": 12203,
            "round_3": null
          },
          "OBC": {
            "round_1": 15525,
            "round_2": 17410,
            "round_3": 20461
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 33129,
            "round_2": null,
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
        "round_1": 12320,
        "round_2": 14178,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12320,
            "round_2": 14178,
            "round_3": null
          },
          "OBC": {
            "round_1": 16176,
            "round_2": 19307,
            "round_3": null
          },
          "EWS": {
            "round_1": 20869,
            "round_2": 21966,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "AS-TMCH-TZP"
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
            "round_1": 32084,
            "round_2": 32439,
            "round_3": 39153
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 9552,
        "round_2": 11385,
        "round_3": 14311,
        "by_category": {
          "OPEN": {
            "round_1": 9552,
            "round_2": 11385,
            "round_3": 14311
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 9564,
        "round_2": 14059,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9564,
            "round_2": 14059,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "BR-ANMMCH-GAY"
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
            "round_3": 6174
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 42403
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 12671,
        "round_2": 14930,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12671,
            "round_2": 14930,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "BR-BMIMS-PWP"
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
        "round_1": 8411,
        "round_2": 9508,
        "round_3": 11821,
        "by_category": {
          "OPEN": {
            "round_1": 8411,
            "round_2": 9508,
            "round_3": 11821
          },
          "OBC": {
            "round_1": 11535,
            "round_2": 11662,
            "round_3": 13302
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31846,
            "round_2": 33213,
            "round_3": 37328
          },
          "ST": {
            "round_1": 59956,
            "round_2": 63258,
            "round_3": 63698
          }
        }
      },
      "2025": {
        "round_1": 8354,
        "round_2": 9861,
        "round_3": 11637,
        "by_category": {
          "OPEN": {
            "round_1": 8354,
            "round_2": 9861,
            "round_3": 11637
          },
          "OBC": {
            "round_1": 10866,
            "round_2": 11134,
            "round_3": 11735
          },
          "EWS": {
            "round_1": 11026,
            "round_2": null,
            "round_3": 15563
          },
          "SC": {
            "round_1": 30029,
            "round_2": 35105,
            "round_3": 39534
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8577,
        "round_2": 12608,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8577,
            "round_2": 12608,
            "round_3": null
          },
          "OBC": {
            "round_1": 10716,
            "round_2": 13329,
            "round_3": null
          },
          "EWS": {
            "round_1": 11507,
            "round_2": 12833,
            "round_3": null
          },
          "SC": {
            "round_1": 33066,
            "round_2": 40525,
            "round_3": null
          },
          "ST": {
            "round_1": 60550,
            "round_2": 73580,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "BR-DMCH-DBG"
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
    "college_id": "BR-IGIMS-PAT",
    "college_name": "Indira Gandhi Institute of Medical Sciences (IGIMS)",
    "city": "Patna",
    "state": "Bihar",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 4175,
        "round_2": 4373,
        "round_3": 5138,
        "by_category": {
          "OPEN": {
            "round_1": 4175,
            "round_2": 4373,
            "round_3": 5138
          },
          "OBC": {
            "round_1": 6039,
            "round_2": null,
            "round_3": 8563
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 32770
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 3283,
        "round_2": 2986,
        "round_3": 4845,
        "by_category": {
          "OPEN": {
            "round_1": 3283,
            "round_2": 2986,
            "round_3": 4845
          },
          "OBC": {
            "round_1": 6850,
            "round_2": 8440,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 20464,
            "round_2": 20464,
            "round_3": 28042
          },
          "ST": {
            "round_1": 33092,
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
            "round_1": 2961,
            "round_2": 9303,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 19302,
            "round_2": 27996,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "BR-IGIMS-PAT"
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
        "round_1": 8615,
        "round_2": 10286,
        "round_3": 12332,
        "by_category": {
          "OPEN": {
            "round_1": 8615,
            "round_2": 10286,
            "round_3": 12332
          },
          "OBC": {
            "round_1": 9824,
            "round_2": 12708,
            "round_3": 13463
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31454,
            "round_2": 33344,
            "round_3": 38718
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 9093,
        "round_2": 11655,
        "round_3": 12525,
        "by_category": {
          "OPEN": {
            "round_1": 9093,
            "round_2": 11655,
            "round_3": 12525
          },
          "OBC": {
            "round_1": 11134,
            "round_2": 12099,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31259,
            "round_2": 35730,
            "round_3": 41747
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 10782,
        "round_2": 12671,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10782,
            "round_2": 12671,
            "round_3": null
          },
          "OBC": {
            "round_1": 11394,
            "round_2": 13663,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 39146,
            "round_2": 42769,
            "round_3": null
          },
          "ST": {
            "round_1": 73774,
            "round_2": 73772,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "BR-JLNMCH-BGP"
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
        "round_1": 7521,
        "round_2": 8104,
        "round_3": 10070,
        "by_category": {
          "OPEN": {
            "round_1": 7521,
            "round_2": 8104,
            "round_3": 10070
          },
          "OBC": {
            "round_1": 10488,
            "round_2": 12167,
            "round_3": 11914
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30982,
            "round_2": null,
            "round_3": 33330
          },
          "ST": {
            "round_1": 51892,
            "round_2": 62577,
            "round_3": 59956
          }
        }
      },
      "2025": {
        "round_1": 6780,
        "round_2": 8462,
        "round_3": 9151,
        "by_category": {
          "OPEN": {
            "round_1": 6780,
            "round_2": 8462,
            "round_3": 9151
          },
          "OBC": {
            "round_1": 8415,
            "round_2": 10207,
            "round_3": 11600
          },
          "EWS": {
            "round_1": 10187,
            "round_2": 11689,
            "round_3": 12783
          },
          "SC": {
            "round_1": 31112,
            "round_2": 34960,
            "round_3": 38039
          },
          "ST": {
            "round_1": 42992,
            "round_2": 60437,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5593,
        "round_2": 8116,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5593,
            "round_2": 8116,
            "round_3": null
          },
          "OBC": {
            "round_1": 8365,
            "round_2": 10488,
            "round_3": null
          },
          "EWS": {
            "round_1": 6375,
            "round_2": 10232,
            "round_3": null
          },
          "SC": {
            "round_1": 29258,
            "round_2": 33066,
            "round_3": null
          },
          "ST": {
            "round_1": 41179,
            "round_2": 41179,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "BR-NMCH-PAT"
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
        "round_1": 4156,
        "round_2": 2743,
        "round_3": 8077,
        "by_category": {
          "OPEN": {
            "round_1": 4156,
            "round_2": 2743,
            "round_3": 8077
          },
          "OBC": {
            "round_1": 6630,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 6114,
            "round_2": null,
            "round_3": 8792
          },
          "SC": {
            "round_1": 28264,
            "round_2": null,
            "round_3": 32451
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6008,
        "round_2": 3971,
        "round_3": 6618,
        "by_category": {
          "OPEN": {
            "round_1": 6008,
            "round_2": 3971,
            "round_3": 6618
          },
          "OBC": {
            "round_1": 7485,
            "round_2": 7979,
            "round_3": null
          },
          "EWS": {
            "round_1": 10134,
            "round_2": 8941,
            "round_3": null
          },
          "SC": {
            "round_1": 27032,
            "round_2": null,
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
        "round_1": 5406,
        "round_2": 7075,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5406,
            "round_2": 7075,
            "round_3": null
          },
          "OBC": {
            "round_1": 6443,
            "round_2": 8365,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25885,
            "round_2": 25885,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "BR-PMCH-PAT"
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
            "round_1": 12892,
            "round_2": 13288,
            "round_3": 14709
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 11251,
            "round_2": 12340,
            "round_3": 13036
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 12513,
        "round_2": 14039,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12513,
            "round_2": 14039,
            "round_3": null
          },
          "OBC": {
            "round_1": 12576,
            "round_2": 14256,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "BR-SKMCH-MFP"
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
        "round_1": 1264,
        "round_2": 1845,
        "round_3": 1845,
        "by_category": {
          "OPEN": {
            "round_1": 1264,
            "round_2": 1845,
            "round_3": 1845
          },
          "OBC": {
            "round_1": 4722,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 6444,
            "round_2": null,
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
        "round_1": 2191,
        "round_2": 2450,
        "round_3": 3433,
        "by_category": {
          "OPEN": {
            "round_1": 2191,
            "round_2": 2450,
            "round_3": 3433
          },
          "OBC": {
            "round_1": 4696,
            "round_2": 4696,
            "round_3": 6611
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 3112,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1705,
            "round_2": 3112,
            "round_3": null
          },
          "OBC": {
            "round_1": 1830,
            "round_2": 4747,
            "round_3": null
          },
          "EWS": {
            "round_1": 3041,
            "round_2": 3041,
            "round_3": null
          },
          "SC": {
            "round_1": 14427,
            "round_2": 17765,
            "round_3": null
          },
          "ST": {
            "round_1": 26896,
            "round_2": 49920,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "CH-GMCH-32"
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
        "round_1": 7697,
        "round_2": 9857,
        "round_3": 10982,
        "by_category": {
          "OPEN": {
            "round_1": 7697,
            "round_2": 9857,
            "round_3": 10982
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 29917,
            "round_2": 33040,
            "round_3": 36446
          },
          "ST": {
            "round_1": 52309,
            "round_2": 63500,
            "round_3": 67829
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
            "round_1": 13560,
            "round_2": 12114,
            "round_3": 18426
          },
          "EWS": {
            "round_1": 13756,
            "round_2": 15176,
            "round_3": 21438
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 42421,
            "round_2": 51165,
            "round_3": 62945
          }
        }
      },
      "2026": {
        "round_1": 12495,
        "round_2": 13116,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12495,
            "round_2": 13116,
            "round_3": null
          },
          "OBC": {
            "round_1": 15252,
            "round_2": 16059,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "CG-CIMS-BSP"
  },
  {
    "college_id": "CG-GMC-KRB",
    "college_name": "Government Medical College Korba",
    "city": "Korba",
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
            "round_2": 15969,
            "round_3": 19840
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 36635,
            "round_3": 41734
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
            "round_1": 14888,
            "round_2": 17404,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 35332,
            "round_2": 41915,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "CG-GMC-KRB"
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
        "round_2": 13027,
        "round_3": 17490,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13027,
            "round_3": 17490
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 39530,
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
            "round_1": 17451,
            "round_2": 20853,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 63553,
            "round_2": 69995,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "CG-BRKMGMC-JGD"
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
        "round_3": 16374,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 16374
          },
          "OBC": {
            "round_1": null,
            "round_2": 16208,
            "round_3": 19284
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 11558,
        "round_2": 14012,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11558,
            "round_2": 14012,
            "round_3": null
          },
          "OBC": {
            "round_1": 16053,
            "round_2": 16583,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "CG-LAMGMC-RGH"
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
        "round_1": 7418,
        "round_2": 8757,
        "round_3": 10519,
        "by_category": {
          "OPEN": {
            "round_1": 7418,
            "round_2": 8757,
            "round_3": 10519
          },
          "OBC": {
            "round_1": 12529,
            "round_2": 14345,
            "round_3": 15792
          },
          "EWS": {
            "round_1": 12338,
            "round_2": 14339,
            "round_3": null
          },
          "SC": {
            "round_1": 26251,
            "round_2": null,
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
        "round_1": 8848,
        "round_2": 9595,
        "round_3": 8219,
        "by_category": {
          "OPEN": {
            "round_1": 8848,
            "round_2": 9595,
            "round_3": 8219
          },
          "OBC": {
            "round_1": 11780,
            "round_2": 14639,
            "round_3": 17617
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28364,
            "round_2": 36023,
            "round_3": 40923
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 7490,
        "round_2": 9883,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7490,
            "round_2": 9883,
            "round_3": null
          },
          "OBC": {
            "round_1": 12004,
            "round_2": 12780,
            "round_3": null
          },
          "EWS": {
            "round_1": 15887,
            "round_2": 15911,
            "round_3": null
          },
          "SC": {
            "round_1": 27946,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "CG-PTJNM-RPR"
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
            "round_1": 14271,
            "round_2": 14654,
            "round_3": 15993
          },
          "EWS": {
            "round_1": 14840,
            "round_2": null,
            "round_3": 16960
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 14877,
            "round_2": null,
            "round_3": 18840
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32137,
            "round_2": 36132,
            "round_3": 44057
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 12789,
        "round_2": 15395,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12789,
            "round_2": 15395,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
            "round_1": 14265,
            "round_2": 14645,
            "round_3": 18154
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31263,
            "round_2": 32878,
            "round_3": 41184
          },
          "ST": {
            "round_1": 43882,
            "round_2": 55188,
            "round_3": 66177
          }
        }
      },
      "2025": {
        "round_1": 10141,
        "round_2": 14865,
        "round_3": 18058,
        "by_category": {
          "OPEN": {
            "round_1": 10141,
            "round_2": 14865,
            "round_3": 18058
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 15613,
            "round_2": 22784,
            "round_3": 22038
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 10306,
        "round_2": 14526,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10306,
            "round_2": 14526,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 73545,
            "round_2": 78378,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 479,
        "round_2": 823,
        "round_3": 145,
        "by_category": {
          "OPEN": {
            "round_1": 479,
            "round_2": 823,
            "round_3": 145
          },
          "OBC": {
            "round_1": 880,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 824,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 6205,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 19387,
            "round_2": 19635,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 419,
        "round_2": 456,
        "round_3": 494,
        "by_category": {
          "OPEN": {
            "round_1": 419,
            "round_2": 456,
            "round_3": 494
          },
          "OBC": {
            "round_1": 728,
            "round_2": 501,
            "round_3": null
          },
          "EWS": {
            "round_1": 803,
            "round_2": 2955,
            "round_3": null
          },
          "SC": {
            "round_1": 3400,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 9572,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 480,
        "round_2": 157,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 480,
            "round_2": 157,
            "round_3": null
          },
          "OBC": {
            "round_1": 536,
            "round_2": 876,
            "round_3": null
          },
          "EWS": {
            "round_1": 1288,
            "round_2": 1288,
            "round_3": null
          },
          "SC": {
            "round_1": 7407,
            "round_2": 3165,
            "round_3": null
          },
          "ST": {
            "round_1": 12123,
            "round_2": 12123,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "DL-ABVIMS-DEL"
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
        "round_1": 2951,
        "round_2": 4210,
        "round_3": 963,
        "by_category": {
          "OPEN": {
            "round_1": 2951,
            "round_2": 4210,
            "round_3": 963
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 4647,
            "round_2": 7123,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 3406,
        "round_2": 5038,
        "round_3": 5532,
        "by_category": {
          "OPEN": {
            "round_1": 3406,
            "round_2": 5038,
            "round_3": 5532
          },
          "OBC": {
            "round_1": 6113,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 6021,
            "round_2": 8003,
            "round_3": 7985
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 3221,
        "round_2": 3943,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3221,
            "round_2": 3943,
            "round_3": null
          },
          "OBC": {
            "round_1": 5448,
            "round_2": 5335,
            "round_3": null
          },
          "EWS": {
            "round_1": 3269,
            "round_2": 8661,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "DL-ESIC-BAS"
  },
  {
    "college_id": "DL-IRPGIMSR-DEL",
    "college_name": "Indian Railway PGIMSR & Northern Railway Central Hospital",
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
            "round_2": 9662,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 5115,
            "round_3": 8381
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 8175,
            "round_2": 8175,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "DL-IRPGIMSR-DEL"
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
        "round_1": 823,
        "round_2": 900,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 823,
            "round_2": 900,
            "round_3": null
          },
          "OBC": {
            "round_1": 2137,
            "round_2": 2799,
            "round_3": null
          },
          "EWS": {
            "round_1": 1816,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 5628,
            "round_2": 10939,
            "round_3": null
          },
          "ST": {
            "round_1": 19635,
            "round_2": 22211,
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
            "round_1": 1480,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 1687,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 4699,
            "round_2": null,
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
            "round_1": 1824,
            "round_2": 1807,
            "round_3": null
          },
          "EWS": {
            "round_1": 2206,
            "round_2": 2934,
            "round_3": null
          },
          "SC": {
            "round_1": 12214,
            "round_2": 12398,
            "round_3": null
          },
          "ST": {
            "round_1": 21939,
            "round_2": 21939,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "DL-LHMC-DEL"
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
        "round_1": 315,
        "round_2": 315,
        "round_3": 857,
        "by_category": {
          "OPEN": {
            "round_1": 315,
            "round_2": 315,
            "round_3": 857
          },
          "OBC": {
            "round_1": 1315,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 16057,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 123,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 123,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 1267,
            "round_2": null,
            "round_3": 4150
          },
          "EWS": {
            "round_1": 509,
            "round_2": 803,
            "round_3": null
          },
          "SC": {
            "round_1": 1214,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 6394,
            "round_2": null,
            "round_3": 8148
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
            "round_1": 1429,
            "round_2": 1739,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 8591,
            "round_2": 9836,
            "round_3": null
          },
          "ST": {
            "round_1": 4927,
            "round_2": 4927,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "DL-MAMC-DEL"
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
        "round_1": 663,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 663,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 1838,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 7071,
            "round_2": null,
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
            "round_1": 1807,
            "round_2": 3027,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 10256,
            "round_2": 14427,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "DL-UCMS-DEL"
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
        "round_1": 258,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 258,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 588,
            "round_2": null,
            "round_3": 658
          },
          "EWS": {
            "round_1": 683,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 2747,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 15624,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 322,
        "round_2": 349,
        "round_3": 451,
        "by_category": {
          "OPEN": {
            "round_1": 322,
            "round_2": 349,
            "round_3": 451
          },
          "OBC": {
            "round_1": 1072,
            "round_2": null,
            "round_3": 2659
          },
          "EWS": {
            "round_1": 906,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 6089,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 4296,
            "round_2": null,
            "round_3": 6394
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
            "round_1": 876,
            "round_2": 1219,
            "round_3": null
          },
          "EWS": {
            "round_1": 1501,
            "round_2": 1727,
            "round_3": null
          },
          "SC": {
            "round_1": 8805,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "DL-VMMC-DEL"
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
        "round_1": 5050,
        "round_2": 6473,
        "round_3": 7537,
        "by_category": {
          "OPEN": {
            "round_1": 5050,
            "round_2": 6473,
            "round_3": 7537
          },
          "OBC": {
            "round_1": 8563,
            "round_2": 8657,
            "round_3": 11570
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 22903,
            "round_2": 28079,
            "round_3": null
          },
          "ST": {
            "round_1": 22349,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 3628,
        "round_2": 5546,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 3628,
            "round_2": 5546,
            "round_3": null
          },
          "OBC": {
            "round_1": 7273,
            "round_2": 9721,
            "round_3": 11815
          },
          "EWS": {
            "round_1": 10264,
            "round_2": null,
            "round_3": 15582
          },
          "SC": {
            "round_1": 21996,
            "round_2": 21996,
            "round_3": 31445
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 4517,
        "round_2": 5309,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4517,
            "round_2": 5309,
            "round_3": null
          },
          "OBC": {
            "round_1": 8919,
            "round_2": 8919,
            "round_3": null
          },
          "EWS": {
            "round_1": 10353,
            "round_2": 10353,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 2209,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2209,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 5495,
            "round_2": 6467,
            "round_3": 10084
          },
          "EWS": {
            "round_1": 3950,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 18849,
            "round_2": 23736,
            "round_3": null
          },
          "ST": {
            "round_1": 29265,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 1830,
        "round_2": 3394,
        "round_3": 3974,
        "by_category": {
          "OPEN": {
            "round_1": 1830,
            "round_2": 3394,
            "round_3": 3974
          },
          "OBC": {
            "round_1": 7448,
            "round_2": 8168,
            "round_3": 9053
          },
          "EWS": {
            "round_1": 2791,
            "round_2": 4489,
            "round_3": 5119
          },
          "SC": {
            "round_1": 20820,
            "round_2": 24821,
            "round_3": 27047
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 41607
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
            "round_1": 6296,
            "round_2": 6793,
            "round_3": null
          },
          "EWS": {
            "round_1": 3777,
            "round_2": 3662,
            "round_3": null
          },
          "SC": {
            "round_1": 17558,
            "round_2": 16833,
            "round_3": null
          },
          "ST": {
            "round_1": 42747,
            "round_2": 46320,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "GJ-BJMC-AMD"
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
    "college_id": "GJ-GMC-BHV",
    "college_name": "Government Medical College Bhavnagar",
    "city": "Bhavnagar",
    "state": "Gujarat",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 6623,
        "round_2": 6976,
        "round_3": 11087,
        "by_category": {
          "OPEN": {
            "round_1": 6623,
            "round_2": 6976,
            "round_3": 11087
          },
          "OBC": {
            "round_1": 8261,
            "round_2": 12762,
            "round_3": 14884
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25159,
            "round_2": 28541,
            "round_3": 37417
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 56523
          }
        }
      },
      "2025": {
        "round_1": 5377,
        "round_2": 8156,
        "round_3": 12660,
        "by_category": {
          "OPEN": {
            "round_1": 5377,
            "round_2": 8156,
            "round_3": 12660
          },
          "OBC": {
            "round_1": 10360,
            "round_2": 13728,
            "round_3": 15863
          },
          "EWS": {
            "round_1": 6709,
            "round_2": 9532,
            "round_3": 15372
          },
          "SC": {
            "round_1": 25386,
            "round_2": 28536,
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
        "round_1": 7110,
        "round_2": 10030,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7110,
            "round_2": 10030,
            "round_3": null
          },
          "OBC": {
            "round_1": 11481,
            "round_2": 12545,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28722,
            "round_2": 29484,
            "round_3": null
          },
          "ST": {
            "round_1": 54897,
            "round_2": 67986,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "GJ-GMC-BHV"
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
        "round_1": 2537,
        "round_2": 4008,
        "round_3": 4673,
        "by_category": {
          "OPEN": {
            "round_1": 2537,
            "round_2": 4008,
            "round_3": 4673
          },
          "OBC": {
            "round_1": 5318,
            "round_2": 6625,
            "round_3": 10432
          },
          "EWS": {
            "round_1": 6158,
            "round_2": null,
            "round_3": 6376
          },
          "SC": {
            "round_1": 19619,
            "round_2": 20048,
            "round_3": 31263
          },
          "ST": {
            "round_1": 27183,
            "round_2": 43650,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 2476,
        "round_2": 4610,
        "round_3": 5074,
        "by_category": {
          "OPEN": {
            "round_1": 2476,
            "round_2": 4610,
            "round_3": 5074
          },
          "OBC": {
            "round_1": 7536,
            "round_2": 9346,
            "round_3": 10127
          },
          "EWS": {
            "round_1": 4441,
            "round_2": null,
            "round_3": 5764
          },
          "SC": {
            "round_1": 25231,
            "round_2": 26001,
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
        "round_2": 4026,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3788,
            "round_2": 4026,
            "round_3": null
          },
          "OBC": {
            "round_1": 7036,
            "round_2": 5078,
            "round_3": null
          },
          "EWS": {
            "round_1": 3816,
            "round_2": 5157,
            "round_3": null
          },
          "SC": {
            "round_1": 24652,
            "round_2": 26401,
            "round_3": null
          },
          "ST": {
            "round_1": 53670,
            "round_2": 51380,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "GJ-GMC-SRT"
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
        "round_1": 5390,
        "round_2": 6626,
        "round_3": 10417,
        "by_category": {
          "OPEN": {
            "round_1": 5390,
            "round_2": 6626,
            "round_3": 10417
          },
          "OBC": {
            "round_1": 7812,
            "round_2": 11859,
            "round_3": 14852
          },
          "EWS": {
            "round_1": 6900,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25454,
            "round_2": 31263,
            "round_3": 33865
          },
          "ST": {
            "round_1": 36269,
            "round_2": 51837,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5321,
        "round_2": 8854,
        "round_3": 9734,
        "by_category": {
          "OPEN": {
            "round_1": 5321,
            "round_2": 8854,
            "round_3": 9734
          },
          "OBC": {
            "round_1": 11557,
            "round_2": 13496,
            "round_3": 15544
          },
          "EWS": {
            "round_1": 6255,
            "round_2": 9233,
            "round_3": 11902
          },
          "SC": {
            "round_1": 24368,
            "round_2": 27047,
            "round_3": 28890
          },
          "ST": {
            "round_1": 36781,
            "round_2": 46626,
            "round_3": 53454
          }
        }
      },
      "2026": {
        "round_1": 5765,
        "round_2": 8416,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5765,
            "round_2": 8416,
            "round_3": null
          },
          "OBC": {
            "round_1": 10359,
            "round_2": 12763,
            "round_3": null
          },
          "EWS": {
            "round_1": 6357,
            "round_2": 9689,
            "round_3": null
          },
          "SC": {
            "round_1": 28295,
            "round_2": 28295,
            "round_3": null
          },
          "ST": {
            "round_1": 52381,
            "round_2": 54105,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 3772,
        "round_2": 4464,
        "round_3": 5757,
        "by_category": {
          "OPEN": {
            "round_1": 3772,
            "round_2": 4464,
            "round_3": 5757
          },
          "OBC": {
            "round_1": 6762,
            "round_2": 10250,
            "round_3": 14236
          },
          "EWS": {
            "round_1": 6376,
            "round_2": null,
            "round_3": 7950
          },
          "SC": {
            "round_1": 23736,
            "round_2": 26427,
            "round_3": 31981
          },
          "ST": {
            "round_1": 36042,
            "round_2": 43882,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 3976,
        "round_2": 5640,
        "round_3": 8145,
        "by_category": {
          "OPEN": {
            "round_1": 3976,
            "round_2": 5640,
            "round_3": 8145
          },
          "OBC": {
            "round_1": 8630,
            "round_2": 11735,
            "round_3": 12285
          },
          "EWS": {
            "round_1": 4651,
            "round_2": 6486,
            "round_3": 9233
          },
          "SC": {
            "round_1": 23628,
            "round_2": 25386,
            "round_3": 27356
          },
          "ST": {
            "round_1": 34353,
            "round_2": 41607,
            "round_3": 46626
          }
        }
      },
      "2026": {
        "round_1": 4595,
        "round_2": 5265,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4595,
            "round_2": 5265,
            "round_3": null
          },
          "OBC": {
            "round_1": 8488,
            "round_2": 8957,
            "round_3": null
          },
          "EWS": {
            "round_1": 5157,
            "round_2": 6124,
            "round_3": null
          },
          "SC": {
            "round_1": 20209,
            "round_2": 20209,
            "round_3": null
          },
          "ST": {
            "round_1": 48698,
            "round_2": 58198,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "GJ-MCB-BRC"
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
        "round_1": 5731,
        "round_2": 6945,
        "round_3": 9639,
        "by_category": {
          "OPEN": {
            "round_1": 5731,
            "round_2": 6945,
            "round_3": 9639
          },
          "OBC": {
            "round_1": 9546,
            "round_2": 8858,
            "round_3": 14005
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25026,
            "round_2": 27110,
            "round_3": 34241
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 4729,
        "round_2": 6365,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 4729,
            "round_2": 6365,
            "round_3": null
          },
          "OBC": {
            "round_1": 8975,
            "round_2": 12164,
            "round_3": 14714
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": 6709
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 35137
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 54902
          }
        }
      },
      "2026": {
        "round_1": 5037,
        "round_2": 7322,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5037,
            "round_2": 7322,
            "round_3": null
          },
          "OBC": {
            "round_1": 10090,
            "round_2": 12434,
            "round_3": null
          },
          "EWS": {
            "round_1": 5395,
            "round_2": 8765,
            "round_3": null
          },
          "SC": {
            "round_1": 27933,
            "round_2": 28722,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "GJ-PDUMC-RJK"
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
    "college_id": "HR-ESIC-FBD",
    "college_name": "ESIC Medical College & Hospital Faridabad",
    "city": "Faridabad",
    "state": "Haryana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 3658,
        "round_2": null,
        "round_3": 4368,
        "by_category": {
          "OPEN": {
            "round_1": 3658,
            "round_2": null,
            "round_3": 4368
          },
          "OBC": {
            "round_1": 6718,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 10939,
            "round_2": 27581,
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
        "round_1": 3051,
        "round_2": 4533,
        "round_3": 7092,
        "by_category": {
          "OPEN": {
            "round_1": 3051,
            "round_2": 4533,
            "round_3": 7092
          },
          "OBC": {
            "round_1": 7146,
            "round_2": 8204,
            "round_3": 9013
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 8498,
            "round_2": null,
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
            "round_1": 9432,
            "round_2": 12250,
            "round_3": null
          },
          "EWS": {
            "round_1": 8661,
            "round_2": 10207,
            "round_3": null
          },
          "SC": {
            "round_1": 29337,
            "round_2": 29337,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
    "college_id": "HR-PGIMS-RTK",
    "college_name": "Pt. B.D. Sharma PGIMS Rohtak",
    "city": "Rohtak",
    "state": "Haryana",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 2636,
        "round_2": 3199,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2636,
            "round_2": 3199,
            "round_3": null
          },
          "OBC": {
            "round_1": 6931,
            "round_2": 8059,
            "round_3": null
          },
          "EWS": {
            "round_1": 4537,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 14383,
            "round_2": 14383,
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
        "round_1": 2858,
        "round_2": 3715,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2858,
            "round_2": 3715,
            "round_3": null
          },
          "OBC": {
            "round_1": 6750,
            "round_2": 8911,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 16484,
            "round_2": 17211,
            "round_3": null
          },
          "ST": {
            "round_1": 26818,
            "round_2": 34353,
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
            "round_1": 5826,
            "round_2": 5992,
            "round_3": null
          },
          "EWS": {
            "round_1": 6124,
            "round_2": 6485,
            "round_3": null
          },
          "SC": {
            "round_1": 16594,
            "round_2": 16594,
            "round_3": null
          },
          "ST": {
            "round_1": 45794,
            "round_2": 45794,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "HR-PGIMS-RTK"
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
    "college_id": "HP-RPGMC-TND",
    "college_name": "Dr. Rajendra Prasad Government Medical College",
    "city": "Tanda (Kangra)",
    "state": "Himachal Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 7458,
        "round_2": 8462,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 7458,
            "round_2": 8462,
            "round_3": null
          },
          "OBC": {
            "round_1": 13246,
            "round_2": 15171,
            "round_3": 16825
          },
          "EWS": {
            "round_1": 11933,
            "round_2": 16236,
            "round_3": 19293
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8657,
        "round_2": 10828,
        "round_3": 11813,
        "by_category": {
          "OPEN": {
            "round_1": 8657,
            "round_2": 10828,
            "round_3": 11813
          },
          "OBC": {
            "round_1": 12990,
            "round_2": 17104,
            "round_3": 19945
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8208,
        "round_2": 11705,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8208,
            "round_2": 11705,
            "round_3": null
          },
          "OBC": {
            "round_1": 10515,
            "round_2": 10515,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 19130,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
    "college_id": "HP-IGMC-SHL",
    "college_name": "Indira Gandhi Medical College (IGMC)",
    "city": "Shimla",
    "state": "Himachal Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 4290,
        "round_2": 8463,
        "round_3": 9782,
        "by_category": {
          "OPEN": {
            "round_1": 4290,
            "round_2": 8463,
            "round_3": 9782
          },
          "OBC": {
            "round_1": 12949,
            "round_2": 15103,
            "round_3": 15501
          },
          "EWS": {
            "round_1": 11741,
            "round_2": 14638,
            "round_3": 18674
          },
          "SC": {
            "round_1": 23449,
            "round_2": 30227,
            "round_3": 34122
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 7757,
        "round_2": 9413,
        "round_3": 9879,
        "by_category": {
          "OPEN": {
            "round_1": 7757,
            "round_2": 9413,
            "round_3": 9879
          },
          "OBC": {
            "round_1": 11394,
            "round_2": 15843,
            "round_3": 18621
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 22757,
            "round_2": 24368,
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
        "round_1": 4861,
        "round_2": 6549,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4861,
            "round_2": 6549,
            "round_3": null
          },
          "OBC": {
            "round_1": 11353,
            "round_2": 15827,
            "round_3": null
          },
          "EWS": {
            "round_1": 14331,
            "round_2": 18995,
            "round_3": null
          },
          "SC": {
            "round_1": 21377,
            "round_2": 34364,
            "round_3": null
          },
          "ST": {
            "round_1": 36317,
            "round_2": 49073,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "HP-IGMC-SHL"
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
        "round_2": 11944,
        "round_3": 14849,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11944,
            "round_3": 14849
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 32086,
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
            "round_1": 16899,
            "round_2": 16899,
            "round_3": null
          },
          "EWS": {
            "round_1": 16419,
            "round_2": 20872,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "HP-SLBSGMC-MND"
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
        "round_2": 10295,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 10295,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 38039,
            "round_3": 44969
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
            "round_2": 18131,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "JK-GMC-ANT"
  },
  {
    "college_id": "JK-GMC-BML",
    "college_name": "Government Medical College Baramulla",
    "city": "Baramulla",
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
            "round_2": 18300,
            "round_3": 18905
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 37182,
            "round_3": 46366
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
        "round_2": 11221,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11221,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "JK-GMC-BML"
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
        "round_1": 7230,
        "round_2": 7458,
        "round_3": 10286,
        "by_category": {
          "OPEN": {
            "round_1": 7230,
            "round_2": 7458,
            "round_3": 10286
          },
          "OBC": {
            "round_1": 13302,
            "round_2": 14271,
            "round_3": 15939
          },
          "EWS": {
            "round_1": 11443,
            "round_2": 13573,
            "round_3": 14155
          },
          "SC": {
            "round_1": 19466,
            "round_2": 31307,
            "round_3": null
          },
          "ST": {
            "round_1": 23366,
            "round_2": 45244,
            "round_3": 36042
          }
        }
      },
      "2025": {
        "round_1": 8397,
        "round_2": 9787,
        "round_3": 10828,
        "by_category": {
          "OPEN": {
            "round_1": 8397,
            "round_2": 9787,
            "round_3": 10828
          },
          "OBC": {
            "round_1": 14112,
            "round_2": 16787,
            "round_3": 18300
          },
          "EWS": {
            "round_1": 14109,
            "round_2": 17946,
            "round_3": 18976
          },
          "SC": {
            "round_1": 25678,
            "round_2": 32500,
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
        "round_1": 9436,
        "round_2": 11202,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9436,
            "round_2": 11202,
            "round_3": null
          },
          "OBC": {
            "round_1": 15521,
            "round_2": 16609,
            "round_3": null
          },
          "EWS": {
            "round_1": 14979,
            "round_2": 17451,
            "round_3": null
          },
          "SC": {
            "round_1": 34082,
            "round_2": 42939,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "JK-GMC-JMU"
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
            "round_3": 43001
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 11202,
        "round_2": 11802,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11202,
            "round_2": 11802,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "JK-GMC-KTH"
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
        "round_1": 6146,
        "round_2": 6633,
        "round_3": 8550,
        "by_category": {
          "OPEN": {
            "round_1": 6146,
            "round_2": 6633,
            "round_3": 8550
          },
          "OBC": {
            "round_1": 15006,
            "round_2": 15125,
            "round_3": 15779
          },
          "EWS": {
            "round_1": 12786,
            "round_2": 14821,
            "round_3": 16853
          },
          "SC": {
            "round_1": 31307,
            "round_2": 34126,
            "round_3": 38986
          },
          "ST": {
            "round_1": 29545,
            "round_2": 44217,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 7218,
        "round_2": 9245,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 7218,
            "round_2": 9245,
            "round_3": null
          },
          "OBC": {
            "round_1": 13297,
            "round_2": 14277,
            "round_3": 18308
          },
          "EWS": {
            "round_1": 13985,
            "round_2": 18975,
            "round_3": null
          },
          "SC": {
            "round_1": 27144,
            "round_2": 37540,
            "round_3": 40674
          },
          "ST": {
            "round_1": 32831,
            "round_2": 38666,
            "round_3": 51025
          }
        }
      },
      "2026": {
        "round_1": 6137,
        "round_2": 8696,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6137,
            "round_2": 8696,
            "round_3": null
          },
          "OBC": {
            "round_1": 12196,
            "round_2": 14755,
            "round_3": null
          },
          "EWS": {
            "round_1": 14229,
            "round_2": 14229,
            "round_3": null
          },
          "SC": {
            "round_1": 36547,
            "round_2": 43860,
            "round_3": null
          },
          "ST": {
            "round_1": 36839,
            "round_2": 36839,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "JK-GMC-SGR"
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
        "round_1": 4173,
        "round_2": null,
        "round_3": 6960,
        "by_category": {
          "OPEN": {
            "round_1": 4173,
            "round_2": null,
            "round_3": 6960
          },
          "OBC": {
            "round_1": 12671,
            "round_2": 15015,
            "round_3": 15638
          },
          "EWS": {
            "round_1": 9920,
            "round_2": 11443,
            "round_3": 14840
          },
          "SC": {
            "round_1": 25351,
            "round_2": 33458,
            "round_3": 34842
          },
          "ST": {
            "round_1": 26786,
            "round_2": 43979,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5105,
        "round_2": 7218,
        "round_3": 7142,
        "by_category": {
          "OPEN": {
            "round_1": 5105,
            "round_2": 7218,
            "round_3": 7142
          },
          "OBC": {
            "round_1": 11946,
            "round_2": 12918,
            "round_3": 14112
          },
          "EWS": {
            "round_1": 11888,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26725,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 29567,
            "round_2": 36772,
            "round_3": 38666
          }
        }
      },
      "2026": {
        "round_1": 5016,
        "round_2": 8487,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5016,
            "round_2": 8487,
            "round_3": null
          },
          "OBC": {
            "round_1": 12250,
            "round_2": 14641,
            "round_3": null
          },
          "EWS": {
            "round_1": 13905,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 16877,
            "round_2": 34841,
            "round_3": null
          },
          "ST": {
            "round_1": 40972,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "JK-SKIMS-SGR"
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
        "round_1": 9298,
        "round_2": 9397,
        "round_3": 12295,
        "by_category": {
          "OPEN": {
            "round_1": 9298,
            "round_2": 9397,
            "round_3": 12295
          },
          "OBC": {
            "round_1": 14236,
            "round_2": 15344,
            "round_3": 15773
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 9377,
        "round_2": 12425,
        "round_3": 15635,
        "by_category": {
          "OPEN": {
            "round_1": 9377,
            "round_2": 12425,
            "round_3": 15635
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 11005,
        "round_2": 13087,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11005,
            "round_2": 13087,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 38048,
            "round_2": 36931,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "JH-MGMMC-JSR"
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
    "college_id": "JH-RIMS-RNC",
    "college_name": "Rajendra Institute of Medical Sciences (RIMS)",
    "city": "Ranchi",
    "state": "Jharkhand",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 5376,
        "round_2": 7070,
        "round_3": 9557,
        "by_category": {
          "OPEN": {
            "round_1": 5376,
            "round_2": 7070,
            "round_3": 9557
          },
          "OBC": {
            "round_1": 12167,
            "round_2": 12322,
            "round_3": 13288
          },
          "EWS": {
            "round_1": 10051,
            "round_2": 12786,
            "round_3": 14320
          },
          "SC": {
            "round_1": 19446,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 44130,
            "round_2": 48885,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 8065,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 8065,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 10200,
            "round_2": 10683,
            "round_3": 12756
          },
          "EWS": {
            "round_1": 11689,
            "round_2": 12783,
            "round_3": 14109
          },
          "SC": {
            "round_1": 24903,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 24278,
            "round_2": 42876,
            "round_3": 70487
          }
        }
      },
      "2026": {
        "round_1": 7620,
        "round_2": 9013,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7620,
            "round_2": 9013,
            "round_3": null
          },
          "OBC": {
            "round_1": 9507,
            "round_2": 12212,
            "round_3": null
          },
          "EWS": {
            "round_1": 11001,
            "round_2": 14030,
            "round_3": null
          },
          "SC": {
            "round_1": 34683,
            "round_2": 40143,
            "round_3": null
          },
          "ST": {
            "round_1": 43835,
            "round_2": 43835,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "JH-RIMS-RNC"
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
            "round_3": 18494
          },
          "EWS": {
            "round_1": null,
            "round_2": 17669,
            "round_3": 19317
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 11705,
        "round_2": 15028,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11705,
            "round_2": 15028,
            "round_3": null
          },
          "OBC": {
            "round_1": 14628,
            "round_2": 17511,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "JH-SNMMC-DHN"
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
    "college_id": "KA-BMCRI-BLR",
    "college_name": "Bangalore Medical College & Research Institute (BMCRI)",
    "city": "Bengaluru",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 3365,
        "round_2": 4302,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 3365,
            "round_2": 4302,
            "round_3": null
          },
          "OBC": {
            "round_1": 7185,
            "round_2": 7191,
            "round_3": 8202
          },
          "EWS": {
            "round_1": 5751,
            "round_2": 5751,
            "round_3": null
          },
          "SC": {
            "round_1": 20426,
            "round_2": 22523,
            "round_3": null
          },
          "ST": {
            "round_1": 21382,
            "round_2": null,
            "round_3": 55756
          }
        }
      },
      "2025": {
        "round_1": 2574,
        "round_2": 2323,
        "round_3": 1821,
        "by_category": {
          "OPEN": {
            "round_1": 2574,
            "round_2": 2323,
            "round_3": 1821
          },
          "OBC": {
            "round_1": 5915,
            "round_2": 4851,
            "round_3": 7422
          },
          "EWS": {
            "round_1": 6953,
            "round_2": 7889,
            "round_3": 4100
          },
          "SC": {
            "round_1": 21707,
            "round_2": 22672,
            "round_3": null
          },
          "ST": {
            "round_1": 24219,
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
            "round_1": 5753,
            "round_2": 6300,
            "round_3": null
          },
          "EWS": {
            "round_1": 7821,
            "round_2": 7821,
            "round_3": null
          },
          "SC": {
            "round_1": 17950,
            "round_2": 17950,
            "round_3": null
          },
          "ST": {
            "round_1": 33959,
            "round_2": 33959,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-BMCRI-BLR"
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
        "round_1": 7014,
        "round_2": 8257,
        "round_3": 11218,
        "by_category": {
          "OPEN": {
            "round_1": 7014,
            "round_2": 8257,
            "round_3": 11218
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 8668,
        "round_3": 13831,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8668,
            "round_3": 13831
          },
          "OBC": {
            "round_1": null,
            "round_2": 10676,
            "round_3": 15573
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 10807,
            "round_2": 15251,
            "round_3": null
          },
          "EWS": {
            "round_1": 11981,
            "round_2": 11981,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-BIMS-BGM"
  },
  {
    "college_id": "KA-BIMS-BDR",
    "college_name": "Bidar Institute of Medical Sciences",
    "city": "Bidar",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 8793,
        "round_2": 10241,
        "round_3": 13854,
        "by_category": {
          "OPEN": {
            "round_1": 8793,
            "round_2": 10241,
            "round_3": 13854
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 11437,
        "round_3": 15859,
        "by_category": {
          "OPEN": {
            "round_1": 7249,
            "round_2": 11437,
            "round_3": 15859
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 28632,
            "round_3": 38664
          },
          "ST": {
            "round_1": null,
            "round_2": 54306,
            "round_3": 72535
          }
        }
      },
      "2026": {
        "round_1": 10870,
        "round_2": 12566,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10870,
            "round_2": 12566,
            "round_3": null
          },
          "OBC": {
            "round_1": 13114,
            "round_2": 15819,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 36347,
            "round_2": 39170,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-BIMS-BDR"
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
        "round_3": 11830,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 11830
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27196,
            "round_2": 29933,
            "round_3": 36839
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
            "round_3": 17600
          },
          "EWS": {
            "round_1": 13289,
            "round_2": 18533,
            "round_3": 20394
          },
          "SC": {
            "round_1": 27730,
            "round_2": 31823,
            "round_3": 39475
          },
          "ST": {
            "round_1": null,
            "round_2": 64575,
            "round_3": 77122
          }
        }
      },
      "2026": {
        "round_1": 11086,
        "round_2": 14358,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11086,
            "round_2": 14358,
            "round_3": null
          },
          "OBC": {
            "round_1": 12627,
            "round_2": 15723,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 35697,
            "round_2": 39120,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-CIMS-CHM"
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
        "round_1": 4525,
        "round_2": 5589,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 4525,
            "round_2": 5589,
            "round_3": null
          },
          "OBC": {
            "round_1": 7191,
            "round_2": 7749,
            "round_3": 7910
          },
          "EWS": {
            "round_1": 10219,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 4404,
        "round_2": 5783,
        "round_3": 7236,
        "by_category": {
          "OPEN": {
            "round_1": 4404,
            "round_2": 5783,
            "round_3": 7236
          },
          "OBC": {
            "round_1": 6753,
            "round_2": 7582,
            "round_3": 8868
          },
          "EWS": {
            "round_1": 6330,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 29862,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 4988,
        "round_2": 5885,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4988,
            "round_2": 5885,
            "round_3": null
          },
          "OBC": {
            "round_1": 6884,
            "round_2": 7753,
            "round_3": null
          },
          "EWS": {
            "round_1": 10354,
            "round_2": 10973,
            "round_3": null
          },
          "SC": {
            "round_1": 16462,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 7749,
        "round_2": 8646,
        "round_3": 10206,
        "by_category": {
          "OPEN": {
            "round_1": 7749,
            "round_2": 8646,
            "round_3": 10206
          },
          "OBC": {
            "round_1": 9586,
            "round_2": 9832,
            "round_3": 12182
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25461,
            "round_2": 28989,
            "round_3": 34737
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5812,
        "round_2": 8599,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 5812,
            "round_2": 8599,
            "round_3": null
          },
          "OBC": {
            "round_1": 7621,
            "round_2": 10731,
            "round_3": 13496
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 5885,
        "round_2": 9364,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5885,
            "round_2": 9364,
            "round_3": null
          },
          "OBC": {
            "round_1": 9754,
            "round_2": 9754,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 34637,
            "round_2": 34637,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-ESIC-KLB"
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
        "round_1": 8453,
        "round_2": 9006,
        "round_3": 13248,
        "by_category": {
          "OPEN": {
            "round_1": 8453,
            "round_2": 9006,
            "round_3": 13248
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 10035,
        "round_3": 15109,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 10035,
            "round_3": 15109
          },
          "OBC": {
            "round_1": 8638,
            "round_2": 11645,
            "round_3": 16411
          },
          "EWS": {
            "round_1": 9529,
            "round_2": 15673,
            "round_3": 18564
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 50734,
            "round_2": 65196,
            "round_3": 70939
          }
        }
      },
      "2026": {
        "round_1": 10164,
        "round_2": 11357,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10164,
            "round_2": 11357,
            "round_3": null
          },
          "OBC": {
            "round_1": 13018,
            "round_2": 14042,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-GIMS-GDG"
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
        "round_1": 6973,
        "round_2": 8773,
        "round_3": 11941,
        "by_category": {
          "OPEN": {
            "round_1": 6973,
            "round_2": 8773,
            "round_3": 11941
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27719,
            "round_2": 29738,
            "round_3": 37383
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
            "round_1": 9759,
            "round_2": 11697,
            "round_3": 16340
          },
          "EWS": {
            "round_1": null,
            "round_2": 14267,
            "round_3": 18359
          },
          "SC": {
            "round_1": null,
            "round_2": 29378,
            "round_3": 34424
          },
          "ST": {
            "round_1": 51677,
            "round_2": 59843,
            "round_3": 70812
          }
        }
      },
      "2026": {
        "round_1": 8503,
        "round_2": 9639,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8503,
            "round_2": 9639,
            "round_3": null
          },
          "OBC": {
            "round_1": 11874,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 12034,
            "round_2": 12034,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-GIMS-KLB"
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
            "round_1": 7970,
            "round_2": null,
            "round_3": 11824
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 51595,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5504,
        "round_2": 7249,
        "round_3": 12665,
        "by_category": {
          "OPEN": {
            "round_1": 5504,
            "round_2": 7249,
            "round_3": 12665
          },
          "OBC": {
            "round_1": 7720,
            "round_2": 8765,
            "round_3": 15410
          },
          "EWS": {
            "round_1": 7343,
            "round_2": 14090,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7111,
        "round_2": 9565,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7111,
            "round_2": 9565,
            "round_3": null
          },
          "OBC": {
            "round_1": 9557,
            "round_2": 13777,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32962,
            "round_2": 32962,
            "round_3": null
          },
          "ST": {
            "round_1": 52516,
            "round_2": 64353,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-HIMS-HSN"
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
    "college_id": "KA-STATE-AIQ",
    "college_name": "Karnataka Govt Medical Colleges (State AIQ Closing)",
    "city": "Statewide",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": 211,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 8793,
        "round_2": 10457,
        "round_3": 13854,
        "by_category": {
          "OPEN": {
            "round_1": 8793,
            "round_2": 10457,
            "round_3": 13854
          },
          "OBC": {
            "round_1": 10506,
            "round_2": 13128,
            "round_3": 15610
          },
          "EWS": {
            "round_1": 11691,
            "round_2": 12954,
            "round_3": 13522
          },
          "SC": {
            "round_1": 28561,
            "round_2": 30507,
            "round_3": 37383
          },
          "ST": {
            "round_1": 56111,
            "round_2": 52852,
            "round_3": 62989
          }
        }
      },
      "2025": {
        "round_1": 7249,
        "round_2": 11437,
        "round_3": 15859,
        "by_category": {
          "OPEN": {
            "round_1": 7249,
            "round_2": 11437,
            "round_3": 15859
          },
          "OBC": {
            "round_1": 9759,
            "round_2": 12848,
            "round_3": 17600
          },
          "EWS": {
            "round_1": 13289,
            "round_2": 18533,
            "round_3": 20394
          },
          "SC": {
            "round_1": 28632,
            "round_2": 32555,
            "round_3": 46104
          },
          "ST": {
            "round_1": 53850,
            "round_2": 65650,
            "round_3": 80031
          }
        }
      },
      "2026": {
        "round_1": 11439,
        "round_2": 14893,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11439,
            "round_2": 14893,
            "round_3": null
          },
          "OBC": {
            "round_1": 13777,
            "round_2": 15819,
            "round_3": null
          },
          "EWS": {
            "round_1": 12034,
            "round_2": 12856,
            "round_3": null
          },
          "SC": {
            "round_1": 38662,
            "round_2": 39170,
            "round_3": null
          },
          "ST": {
            "round_1": 54839,
            "round_2": 64353,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment Karnataka State AIQ max closing AIRs (2024 R1-R3, 2025 R1-R3, 2026 R1-R2; PwD excluded).",
    "id": "KA-STATE-AIQ"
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
            "round_1": 7837,
            "round_2": 8047,
            "round_3": 12671
          },
          "EWS": {
            "round_1": 10624,
            "round_2": 8632,
            "round_3": 13522
          },
          "SC": {
            "round_1": 22137,
            "round_2": 25619,
            "round_3": 34486
          },
          "ST": {
            "round_1": 43013,
            "round_2": 52852,
            "round_3": 62461
          }
        }
      },
      "2025": {
        "round_1": 5926,
        "round_2": 6780,
        "round_3": 9242,
        "by_category": {
          "OPEN": {
            "round_1": 5926,
            "round_2": 6780,
            "round_3": 9242
          },
          "OBC": {
            "round_1": 7825,
            "round_2": 8431,
            "round_3": 14923
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25181,
            "round_2": null,
            "round_3": 31823
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5871,
        "round_2": 8465,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5871,
            "round_2": 8465,
            "round_3": null
          },
          "OBC": {
            "round_1": 6832,
            "round_2": 11375,
            "round_3": null
          },
          "EWS": {
            "round_1": 10461,
            "round_2": 12856,
            "round_3": null
          },
          "SC": {
            "round_1": 23051,
            "round_2": 25942,
            "round_3": null
          },
          "ST": {
            "round_1": 51232,
            "round_2": 44197,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-KIMS-HUB"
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
            "round_1": 9702,
            "round_2": 12766,
            "round_3": 15610
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6752,
        "round_2": 9577,
        "round_3": 15211,
        "by_category": {
          "OPEN": {
            "round_1": 6752,
            "round_2": 9577,
            "round_3": 15211
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28632,
            "round_2": 32167,
            "round_3": 39663
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 9829,
        "round_2": 12977,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9829,
            "round_2": 12977,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
            "round_1": 10506,
            "round_2": 13128,
            "round_3": 14799
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 56111,
            "round_2": null,
            "round_3": 62989
          }
        }
      },
      "2025": {
        "round_1": 6794,
        "round_2": 9454,
        "round_3": 15088,
        "by_category": {
          "OPEN": {
            "round_1": 6794,
            "round_2": 9454,
            "round_3": 15088
          },
          "OBC": {
            "round_1": 8868,
            "round_2": 12848,
            "round_3": 16978
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 9565,
        "round_2": 14893,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9565,
            "round_2": 14893,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-KIMS-KDG"
  },
  {
    "college_id": "KA-KIMS-KPL",
    "college_name": "Koppal Institute of Medical Sciences",
    "city": "Koppal",
    "state": "Karnataka",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 8553,
        "round_2": 10457,
        "round_3": 13737,
        "by_category": {
          "OPEN": {
            "round_1": 8553,
            "round_2": 10457,
            "round_3": 13737
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28561,
            "round_2": 30507,
            "round_3": 36018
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
            "round_1": 27488,
            "round_2": 32555,
            "round_3": 43493
          },
          "ST": {
            "round_1": 53850,
            "round_2": 65650,
            "round_3": 80031
          }
        }
      },
      "2026": {
        "round_1": 11439,
        "round_2": 11666,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11439,
            "round_2": 11666,
            "round_3": null
          },
          "OBC": {
            "round_1": 13142,
            "round_2": 15233,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-KIMS-KPL"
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
            "round_1": 8047,
            "round_2": 8711,
            "round_3": 9006
          },
          "EWS": {
            "round_1": 11691,
            "round_2": 12954,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 4395,
        "round_2": 8107,
        "round_3": 12531,
        "by_category": {
          "OPEN": {
            "round_1": 4395,
            "round_2": 8107,
            "round_3": 12531
          },
          "OBC": {
            "round_1": 5933,
            "round_2": 8638,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 13289,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6045,
        "round_2": 8901,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6045,
            "round_2": 8901,
            "round_3": null
          },
          "OBC": {
            "round_1": 7701,
            "round_2": 12135,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-MIMS-MND"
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
        "round_1": 3270,
        "round_2": 3426,
        "round_3": 4475,
        "by_category": {
          "OPEN": {
            "round_1": 3270,
            "round_2": 3426,
            "round_3": 4475
          },
          "OBC": {
            "round_1": 6918,
            "round_2": 7164,
            "round_3": 7191
          },
          "EWS": {
            "round_1": 5262,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 6719,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 25814,
            "round_2": null,
            "round_3": 56111
          }
        }
      },
      "2025": {
        "round_1": 3439,
        "round_2": 3884,
        "round_3": 4068,
        "by_category": {
          "OPEN": {
            "round_1": 3439,
            "round_2": 3884,
            "round_3": 4068
          },
          "OBC": {
            "round_1": 3575,
            "round_2": null,
            "round_3": 7621
          },
          "EWS": {
            "round_1": 5417,
            "round_2": 7269,
            "round_3": null
          },
          "SC": {
            "round_1": 20995,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 22720,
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
            "round_1": 6437,
            "round_2": 6832,
            "round_3": null
          },
          "EWS": {
            "round_1": 6304,
            "round_2": 6304,
            "round_3": null
          },
          "SC": {
            "round_1": 15083,
            "round_2": 23051,
            "round_3": null
          },
          "ST": {
            "round_1": 11416,
            "round_2": 33889,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-MMCRI-MYS"
  },
  {
    "college_id": "KA-NMCRI-CKB",
    "college_name": "Nandi Medical College & Research Institute",
    "city": "Chikkaballapura",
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
            "round_2": 29924,
            "round_3": 46104
          },
          "ST": {
            "round_1": null,
            "round_2": 64520,
            "round_3": 77049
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
            "round_1": 13777,
            "round_2": 15791,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 38662,
            "round_2": 38707,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "KA-NMCRI-CKB"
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
            "round_1": 9006,
            "round_2": 9586,
            "round_3": 13460
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28466,
            "round_2": 30138,
            "round_3": 36955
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
            "round_1": 26670,
            "round_2": 30492,
            "round_3": 39635
          },
          "ST": {
            "round_1": 53184,
            "round_2": 62896,
            "round_3": 78588
          }
        }
      },
      "2026": {
        "round_1": 11147,
        "round_2": 12290,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11147,
            "round_2": 12290,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-RIMS-RCH"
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
        "round_1": 6642,
        "round_2": 7537,
        "round_3": 11119,
        "by_category": {
          "OPEN": {
            "round_1": 6642,
            "round_2": 7537,
            "round_3": 11119
          },
          "OBC": {
            "round_1": 8202,
            "round_2": 8553,
            "round_3": 13750
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25740,
            "round_2": 26188,
            "round_3": 34445
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6370,
        "round_2": 6794,
        "round_3": 8668,
        "by_category": {
          "OPEN": {
            "round_1": 6370,
            "round_2": 6794,
            "round_3": 8668
          },
          "OBC": {
            "round_1": 6442,
            "round_2": null,
            "round_3": 11697
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25558,
            "round_2": 26166,
            "round_3": 38227
          },
          "ST": {
            "round_1": 40127,
            "round_2": 53184,
            "round_3": 73882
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
            "round_1": 10806,
            "round_2": 13018,
            "round_3": null
          },
          "EWS": {
            "round_1": 10823,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-SIMS-SHM"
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
            "round_2": 26670,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": 40127,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 7449,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 7449,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 7699,
            "round_3": null
          },
          "EWS": {
            "round_1": 9254,
            "round_2": 12277,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 54839,
            "round_2": 56828,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "KA-SABVMC-BLR"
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
        "round_1": 5589,
        "round_2": 4894,
        "round_3": 9586,
        "by_category": {
          "OPEN": {
            "round_1": 5589,
            "round_2": 4894,
            "round_3": 9586
          },
          "OBC": {
            "round_1": 7164,
            "round_2": 8202,
            "round_3": 12520
          },
          "EWS": {
            "round_1": 9910,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 8204,
            "round_2": 9759,
            "round_3": 13607
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 29924
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 54306
          }
        }
      },
      "2026": {
        "round_1": 4241,
        "round_2": 7535,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4241,
            "round_2": 7535,
            "round_3": null
          },
          "OBC": {
            "round_1": 10405,
            "round_2": 11986,
            "round_3": null
          },
          "EWS": {
            "round_1": 8907,
            "round_2": 12088,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 23169,
            "round_3": null
          },
          "ST": {
            "round_1": 54623,
            "round_2": 62026,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KA-VIMS-BLY"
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
        "round_2": 5933,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 5933,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 62484,
            "round_2": 64076,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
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
            "round_1": 13867,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 3980,
        "round_2": 5714,
        "round_3": 6370,
        "by_category": {
          "OPEN": {
            "round_1": 3980,
            "round_2": 5714,
            "round_3": 6370
          },
          "OBC": {
            "round_1": null,
            "round_2": 5717,
            "round_3": 7053
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 25576,
            "round_2": 36420,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KL-GMC-KNR"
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
        "round_2": 6370,
        "round_3": 7116,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 6370,
            "round_3": 7116
          },
          "OBC": {
            "round_1": null,
            "round_2": 6806,
            "round_3": 11140
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 4641,
            "round_2": 10422,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 33754,
            "round_2": 36461,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "KL-GMC-KLM"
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
        "round_1": 2288,
        "round_2": null,
        "round_3": 2775,
        "by_category": {
          "OPEN": {
            "round_1": 2288,
            "round_2": null,
            "round_3": 2775
          },
          "OBC": {
            "round_1": 3795,
            "round_2": 4089,
            "round_3": 7185
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 19791,
            "round_2": null,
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
        "round_1": 2138,
        "round_2": 3844,
        "round_3": 5088,
        "by_category": {
          "OPEN": {
            "round_1": 2138,
            "round_2": 3844,
            "round_3": 5088
          },
          "OBC": {
            "round_1": 3483,
            "round_2": 5079,
            "round_3": 5158
          },
          "EWS": {
            "round_1": 6705,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 1687,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1083,
            "round_2": 1687,
            "round_3": null
          },
          "OBC": {
            "round_1": 2634,
            "round_2": 3328,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25431,
            "round_2": 29393,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 2548,
        "round_2": 2979,
        "round_3": 5610,
        "by_category": {
          "OPEN": {
            "round_1": 2548,
            "round_2": 2979,
            "round_3": 5610
          },
          "OBC": {
            "round_1": 4862,
            "round_2": 3253,
            "round_3": 6600
          },
          "EWS": {
            "round_1": 6484,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 23062,
            "round_2": 24032,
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
        "round_1": 1035,
        "round_2": 3238,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 1035,
            "round_2": 3238,
            "round_3": null
          },
          "OBC": {
            "round_1": 3101,
            "round_2": null,
            "round_3": 4540
          },
          "EWS": {
            "round_1": 9046,
            "round_2": 13638,
            "round_3": 12381
          },
          "SC": {
            "round_1": 6266,
            "round_2": 10966,
            "round_3": null
          },
          "ST": {
            "round_1": 44094,
            "round_2": 50734,
            "round_3": 46355
          }
        }
      },
      "2026": {
        "round_1": 2418,
        "round_2": 2418,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2418,
            "round_2": 2418,
            "round_3": null
          },
          "OBC": {
            "round_1": 2680,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 6044,
            "round_2": 14109,
            "round_3": null
          },
          "SC": {
            "round_1": 18722,
            "round_2": 18722,
            "round_3": null
          },
          "ST": {
            "round_1": 51757,
            "round_2": 51757,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KL-GMC-KZK"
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
    "college_id": "KL-GMC-TVM",
    "college_name": "Government Medical College Thiruvananthapuram (Trivandrum)",
    "city": "Thiruvananthapuram",
    "state": "Kerala",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 3248,
        "round_2": 6085,
        "round_3": 6374,
        "by_category": {
          "OPEN": {
            "round_1": 3248,
            "round_2": 6085,
            "round_3": 6374
          },
          "OBC": {
            "round_1": 5237,
            "round_2": 6407,
            "round_3": 7837
          },
          "EWS": {
            "round_1": 11549,
            "round_2": 11710,
            "round_3": null
          },
          "SC": {
            "round_1": 14526,
            "round_2": 23083,
            "round_3": null
          },
          "ST": {
            "round_1": 30264,
            "round_2": 30264,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 2540,
        "round_2": 3748,
        "round_3": 4627,
        "by_category": {
          "OPEN": {
            "round_1": 2540,
            "round_2": 3748,
            "round_3": 4627
          },
          "OBC": {
            "round_1": 4540,
            "round_2": 4543,
            "round_3": 5173
          },
          "EWS": {
            "round_1": 10682,
            "round_2": 14618,
            "round_3": null
          },
          "SC": {
            "round_1": 12583,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 50137,
            "round_2": 56992,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2603,
        "round_2": 1682,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2603,
            "round_2": 1682,
            "round_3": null
          },
          "OBC": {
            "round_1": 3617,
            "round_2": 4641,
            "round_3": null
          },
          "EWS": {
            "round_1": 2873,
            "round_2": 6044,
            "round_3": null
          },
          "SC": {
            "round_1": 20385,
            "round_2": 26190,
            "round_3": null
          },
          "ST": {
            "round_1": 31759,
            "round_2": 54839,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 4521,
        "round_2": 7068,
        "round_3": 7235,
        "by_category": {
          "OPEN": {
            "round_1": 4521,
            "round_2": 7068,
            "round_3": 7235
          },
          "OBC": {
            "round_1": 6193,
            "round_2": 7185,
            "round_3": 8106
          },
          "EWS": {
            "round_1": 13698,
            "round_2": 13545,
            "round_3": 13698
          },
          "SC": {
            "round_1": 23928,
            "round_2": 26100,
            "round_3": null
          },
          "ST": {
            "round_1": 32983,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 3844,
        "round_2": 4993,
        "round_3": 5717,
        "by_category": {
          "OPEN": {
            "round_1": 3844,
            "round_2": 4993,
            "round_3": 5717
          },
          "OBC": {
            "round_1": 5079,
            "round_2": 5088,
            "round_3": 6614
          },
          "EWS": {
            "round_1": 13248,
            "round_2": 15308,
            "round_3": 16412
          },
          "SC": {
            "round_1": 10966,
            "round_2": 22623,
            "round_3": 25360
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
            "round_1": 3328,
            "round_2": 6498,
            "round_3": null
          },
          "EWS": {
            "round_1": 11752,
            "round_2": 15527,
            "round_3": null
          },
          "SC": {
            "round_1": 22517,
            "round_2": 35217,
            "round_3": null
          },
          "ST": {
            "round_1": 60915,
            "round_2": 63417,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
            "round_1": 6600,
            "round_2": 7696,
            "round_3": 8803
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 24032,
            "round_2": 27759,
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
        "round_2": 5201,
        "round_3": 5836,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 5201,
            "round_3": 5836
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 14618,
            "round_2": 16033,
            "round_3": 19305
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 4476,
            "round_2": 7066,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 29393,
            "round_2": 34984,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "KL-TDMC-ALP"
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
        "round_1": 9100,
        "round_2": 9371,
        "round_3": 11349,
        "by_category": {
          "OPEN": {
            "round_1": 9100,
            "round_2": 9371,
            "round_3": 11349
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 10987,
            "round_2": 12338,
            "round_3": 16236
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 10945,
            "round_2": 13978,
            "round_3": 17164
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25772,
            "round_2": 25282,
            "round_3": 39750
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 11490,
        "round_2": 14493,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11490,
            "round_2": 14493,
            "round_3": null
          },
          "OBC": {
            "round_1": 12122,
            "round_2": 15252,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-ABVGMC-VDS"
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
            "round_1": 12363,
            "round_2": 12707,
            "round_3": 14345
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30602,
            "round_2": 32764,
            "round_3": 34974
          },
          "ST": {
            "round_1": 50724,
            "round_2": 60258,
            "round_3": 64310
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
            "round_1": 11808,
            "round_2": 13560,
            "round_3": 16986
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31214,
            "round_2": null,
            "round_3": 42323
          },
          "ST": {
            "round_1": 44088,
            "round_2": 55743,
            "round_3": 68175
          }
        }
      },
      "2026": {
        "round_1": null,
        "round_2": 12482,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12482,
            "round_3": null
          },
          "OBC": {
            "round_1": 13503,
            "round_2": 15590,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 36857,
            "round_2": 37422,
            "round_3": null
          },
          "ST": {
            "round_1": 55909,
            "round_2": 68399,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-BMC-SGR"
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
            "round_3": 17652
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 15491,
            "round_2": 17658,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "MP-GMC-CWA"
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
        "round_1": 6065,
        "round_2": 6110,
        "round_3": 9276,
        "by_category": {
          "OPEN": {
            "round_1": 6065,
            "round_2": 6110,
            "round_3": 9276
          },
          "OBC": {
            "round_1": 11341,
            "round_2": 11584,
            "round_3": 14847
          },
          "EWS": {
            "round_1": 9682,
            "round_2": 10116,
            "round_3": 11470
          },
          "SC": {
            "round_1": 26188,
            "round_2": 29004,
            "round_3": 33458
          },
          "ST": {
            "round_1": 44238,
            "round_2": 51329,
            "round_3": 43457
          }
        }
      },
      "2025": {
        "round_1": 6149,
        "round_2": 7533,
        "round_3": 8897,
        "by_category": {
          "OPEN": {
            "round_1": 6149,
            "round_2": 7533,
            "round_3": 8897
          },
          "OBC": {
            "round_1": 11175,
            "round_2": 13076,
            "round_3": 13560
          },
          "EWS": {
            "round_1": 12049,
            "round_2": 13756,
            "round_3": 14291
          },
          "SC": {
            "round_1": 28091,
            "round_2": 32081,
            "round_3": 39114
          },
          "ST": {
            "round_1": 33561,
            "round_2": 44088,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 6669,
        "round_2": 8408,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6669,
            "round_2": 8408,
            "round_3": null
          },
          "OBC": {
            "round_1": 11697,
            "round_2": 13239,
            "round_3": null
          },
          "EWS": {
            "round_1": 12578,
            "round_2": 13056,
            "round_3": null
          },
          "SC": {
            "round_1": 30144,
            "round_2": 32837,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-GRMC-GWL"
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
        "round_1": 4901,
        "round_2": 5513,
        "round_3": 9249,
        "by_category": {
          "OPEN": {
            "round_1": 4901,
            "round_2": 5513,
            "round_3": 9249
          },
          "OBC": {
            "round_1": 10663,
            "round_2": 11028,
            "round_3": 12645
          },
          "EWS": {
            "round_1": 8632,
            "round_2": 8745,
            "round_3": 11465
          },
          "SC": {
            "round_1": 20705,
            "round_2": 23749,
            "round_3": 33838
          },
          "ST": {
            "round_1": 36990,
            "round_2": 42180,
            "round_3": 59757
          }
        }
      },
      "2025": {
        "round_1": 5533,
        "round_2": 6492,
        "round_3": 8407,
        "by_category": {
          "OPEN": {
            "round_1": 5533,
            "round_2": 6492,
            "round_3": 8407
          },
          "OBC": {
            "round_1": 10048,
            "round_2": 12245,
            "round_3": 13981
          },
          "EWS": {
            "round_1": 10410,
            "round_2": 13233,
            "round_3": 14145
          },
          "SC": {
            "round_1": 28042,
            "round_2": null,
            "round_3": 36100
          },
          "ST": {
            "round_1": 33541,
            "round_2": 44205,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 6265,
        "round_2": 7304,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6265,
            "round_2": 7304,
            "round_3": null
          },
          "OBC": {
            "round_1": 8638,
            "round_2": 11179,
            "round_3": null
          },
          "EWS": {
            "round_1": 9216,
            "round_2": 9216,
            "round_3": null
          },
          "SC": {
            "round_1": 29299,
            "round_2": 29299,
            "round_3": null
          },
          "ST": {
            "round_1": 53511,
            "round_2": 53511,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-GMC-BPL"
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
        "round_1": 6110,
        "round_2": 9315,
        "round_3": 11891,
        "by_category": {
          "OPEN": {
            "round_1": 6110,
            "round_2": 9315,
            "round_3": 11891
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 15107
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6424,
        "round_2": 11934,
        "round_3": 15426,
        "by_category": {
          "OPEN": {
            "round_1": 6424,
            "round_2": 11934,
            "round_3": 15426
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30460,
            "round_2": 35140,
            "round_3": 43199
          },
          "ST": {
            "round_1": 46626,
            "round_2": 57303,
            "round_3": 68119
          }
        }
      },
      "2026": {
        "round_1": 11056,
        "round_2": 15105,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11056,
            "round_2": 15105,
            "round_3": null
          },
          "OBC": {
            "round_1": 15251,
            "round_2": 15818,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-GMC-DTA"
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
        "round_1": 9164,
        "round_2": 8744,
        "round_3": 11499,
        "by_category": {
          "OPEN": {
            "round_1": 9164,
            "round_2": 8744,
            "round_3": 11499
          },
          "OBC": {
            "round_1": 12798,
            "round_2": 12798,
            "round_3": 15945
          },
          "EWS": {
            "round_1": 10742,
            "round_2": 11470,
            "round_3": 14151
          },
          "SC": {
            "round_1": 30369,
            "round_2": 32348,
            "round_3": 37440
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 7908,
        "round_2": 11472,
        "round_3": 12040,
        "by_category": {
          "OPEN": {
            "round_1": 7908,
            "round_2": 11472,
            "round_3": 12040
          },
          "OBC": {
            "round_1": 12322,
            "round_2": 14149,
            "round_3": 17372
          },
          "EWS": {
            "round_1": 12232,
            "round_2": 13759,
            "round_3": 18181
          },
          "SC": {
            "round_1": 31344,
            "round_2": 35061,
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
        "round_1": 9838,
        "round_2": 12142,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9838,
            "round_2": 12142,
            "round_3": null
          },
          "OBC": {
            "round_1": 14370,
            "round_2": 14424,
            "round_3": null
          },
          "EWS": {
            "round_1": 13019,
            "round_2": 15491,
            "round_3": null
          },
          "SC": {
            "round_1": 35217,
            "round_2": 37424,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-GMC-RTM"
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
        "round_1": 4368,
        "round_2": 4506,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 4368,
            "round_2": 4506,
            "round_3": null
          },
          "OBC": {
            "round_1": 10213,
            "round_2": 10795,
            "round_3": 12049
          },
          "EWS": {
            "round_1": 9282,
            "round_2": 6414,
            "round_3": null
          },
          "SC": {
            "round_1": 23514,
            "round_2": 27106,
            "round_3": 29004
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 4273,
        "round_2": 5905,
        "round_3": 6297,
        "by_category": {
          "OPEN": {
            "round_1": 4273,
            "round_2": 5905,
            "round_3": 6297
          },
          "OBC": {
            "round_1": 7885,
            "round_2": 11400,
            "round_3": 13379
          },
          "EWS": {
            "round_1": 7269,
            "round_2": 13314,
            "round_3": 13759
          },
          "SC": {
            "round_1": 22823,
            "round_2": 28364,
            "round_3": 30460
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
            "round_1": 9073,
            "round_2": 10348,
            "round_3": null
          },
          "EWS": {
            "round_1": 5598,
            "round_2": 12490,
            "round_3": null
          },
          "SC": {
            "round_1": 25942,
            "round_2": 22078,
            "round_3": null
          },
          "ST": {
            "round_1": 49656,
            "round_2": 49365,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-MGMMC-IDR"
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
    "college_id": "MP-NSCBMC-JBP",
    "college_name": "Netaji Subhash Chandra Bose Medical College",
    "city": "Jabalpur",
    "state": "Madhya Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 4373,
        "round_2": 5499,
        "round_3": 6614,
        "by_category": {
          "OPEN": {
            "round_1": 4373,
            "round_2": 5499,
            "round_3": 6614
          },
          "OBC": {
            "round_1": 9297,
            "round_2": 8183,
            "round_3": 12111
          },
          "EWS": {
            "round_1": 6552,
            "round_2": 7991,
            "round_3": 10260
          },
          "SC": {
            "round_1": 23395,
            "round_2": null,
            "round_3": 32764
          },
          "ST": {
            "round_1": 44489,
            "round_2": 50319,
            "round_3": 51362
          }
        }
      },
      "2025": {
        "round_1": 4960,
        "round_2": 5496,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 4960,
            "round_2": 5496,
            "round_3": null
          },
          "OBC": {
            "round_1": 9957,
            "round_2": 11808,
            "round_3": 12057
          },
          "EWS": {
            "round_1": 9948,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30801,
            "round_2": 31236,
            "round_3": 37182
          },
          "ST": {
            "round_1": 27520,
            "round_2": 33561,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 6979,
        "round_2": 7069,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6979,
            "round_2": 7069,
            "round_3": null
          },
          "OBC": {
            "round_1": 11494,
            "round_2": 11933,
            "round_3": null
          },
          "EWS": {
            "round_1": 10864,
            "round_2": 10871,
            "round_3": null
          },
          "SC": {
            "round_1": 25172,
            "round_2": 25172,
            "round_3": null
          },
          "ST": {
            "round_1": 54105,
            "round_2": 55909,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-NSCBMC-JBP"
  },
  {
    "college_id": "MP-SRVSGMC-SHV",
    "college_name": "Shrimant Rajmata Vijayaraje Scindia Govt Medical College",
    "city": "Shivpuri",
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
        "round_2": 10698,
        "round_3": 15746,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 10698,
            "round_3": 15746
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 12142,
        "round_2": 15039,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12142,
            "round_2": 15039,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "MP-SRVSGMC-SHV"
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
        "round_1": 7986,
        "round_2": 8728,
        "round_3": 10324,
        "by_category": {
          "OPEN": {
            "round_1": 7986,
            "round_2": 8728,
            "round_3": 10324
          },
          "OBC": {
            "round_1": 12049,
            "round_2": 12057,
            "round_3": 13380
          },
          "EWS": {
            "round_1": 10116,
            "round_2": 10519,
            "round_3": 12338
          },
          "SC": {
            "round_1": 30329,
            "round_2": 33263,
            "round_3": 35586
          },
          "ST": {
            "round_1": 49727,
            "round_2": 53655,
            "round_3": 62221
          }
        }
      },
      "2025": {
        "round_1": null,
        "round_2": 10989,
        "round_3": 13834,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 10989,
            "round_3": 13834
          },
          "OBC": {
            "round_1": null,
            "round_2": 14405,
            "round_3": 17527
          },
          "EWS": {
            "round_1": null,
            "round_2": 12510,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 32118,
            "round_3": 41784
          },
          "ST": {
            "round_1": null,
            "round_2": 53905,
            "round_3": 57591
          }
        }
      },
      "2026": {
        "round_1": 9401,
        "round_2": 11838,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9401,
            "round_2": 11838,
            "round_3": null
          },
          "OBC": {
            "round_1": 11933,
            "round_2": 14370,
            "round_3": null
          },
          "EWS": {
            "round_1": 12856,
            "round_2": 13260,
            "round_3": null
          },
          "SC": {
            "round_1": 34841,
            "round_2": 38378,
            "round_3": null
          },
          "ST": {
            "round_1": 56991,
            "round_2": 61494,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MP-SSMC-REW"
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
        "round_1": 2176,
        "round_2": 2847,
        "round_3": 3872,
        "by_category": {
          "OPEN": {
            "round_1": 2176,
            "round_2": 2847,
            "round_3": 3872
          },
          "OBC": {
            "round_1": 5090,
            "round_2": 6221,
            "round_3": 5116
          },
          "EWS": {
            "round_1": 3811,
            "round_2": 4818,
            "round_3": null
          },
          "SC": {
            "round_1": 11460,
            "round_2": 20705,
            "round_3": null
          },
          "ST": {
            "round_1": 30379,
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
            "round_1": 6230,
            "round_2": 7110,
            "round_3": 7373
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 18245,
            "round_2": 17725,
            "round_3": 21869
          },
          "ST": {
            "round_1": 17431,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2419,
        "round_2": 2595,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2419,
            "round_2": 2595,
            "round_3": null
          },
          "OBC": {
            "round_1": 4754,
            "round_2": 5444,
            "round_3": null
          },
          "EWS": {
            "round_1": 4856,
            "round_2": 4617,
            "round_3": null
          },
          "SC": {
            "round_1": 16463,
            "round_2": 16463,
            "round_3": null
          },
          "ST": {
            "round_1": 33452,
            "round_2": 33452,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-BJMC-PUN"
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
        "round_1": 4831,
        "round_2": 6984,
        "round_3": 9315,
        "by_category": {
          "OPEN": {
            "round_1": 4831,
            "round_2": 6984,
            "round_3": 9315
          },
          "OBC": {
            "round_1": 9365,
            "round_2": 9915,
            "round_3": null
          },
          "EWS": {
            "round_1": 7928,
            "round_2": 10191,
            "round_3": 13573
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6401,
        "round_2": 8923,
        "round_3": 11934,
        "by_category": {
          "OPEN": {
            "round_1": 6401,
            "round_2": 8923,
            "round_3": 11934
          },
          "OBC": {
            "round_1": 8906,
            "round_2": 9320,
            "round_3": 13716
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25826,
            "round_2": 27229,
            "round_3": null
          },
          "ST": {
            "round_1": 43447,
            "round_2": 51356,
            "round_3": 64575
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
            "round_1": 6773,
            "round_2": 6975,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26401,
            "round_2": 29880,
            "round_3": null
          },
          "ST": {
            "round_1": 48970,
            "round_2": 62484,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-DSCGMC-NND"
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
        "round_1": 4495,
        "round_2": 5646,
        "round_3": 7274,
        "by_category": {
          "OPEN": {
            "round_1": 4495,
            "round_2": 5646,
            "round_3": 7274
          },
          "OBC": {
            "round_1": 6361,
            "round_2": 9560,
            "round_3": 10749
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 48917,
            "round_2": 41129,
            "round_3": 62735
          }
        }
      },
      "2025": {
        "round_1": 4613,
        "round_2": 5089,
        "round_3": 6642,
        "by_category": {
          "OPEN": {
            "round_1": 4613,
            "round_2": 5089,
            "round_3": 6642
          },
          "OBC": {
            "round_1": 7841,
            "round_2": 8529,
            "round_3": 12020
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 24849,
            "round_2": 26225,
            "round_3": 36132
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5346,
        "round_2": 7111,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5346,
            "round_2": 7111,
            "round_3": null
          },
          "OBC": {
            "round_1": 7164,
            "round_2": 7448,
            "round_3": null
          },
          "EWS": {
            "round_1": 6718,
            "round_2": 6718,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-VMGMC-SLP"
  },
  {
    "college_id": "MH-GMC-LTM",
    "college_name": "Government Medical College & Hospital (GT Hospital / LT Marg)",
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
        "round_2": 5346,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 5346,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "MH-GMC-LTM"
  },
  {
    "college_id": "MH-GMC-BMT",
    "college_name": "Government Medical College & Hospital Baramati",
    "city": "Baramati",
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
        "round_2": 8576,
        "round_3": 12975,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8576,
            "round_3": 12975
          },
          "OBC": {
            "round_1": null,
            "round_2": 12840,
            "round_3": 15097
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7322,
        "round_2": 9591,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7322,
            "round_2": 9591,
            "round_3": null
          },
          "OBC": {
            "round_1": 9917,
            "round_2": 12906,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "MH-GMC-BMT"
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
    "college_id": "MH-GMC-CHD",
    "college_name": "Government Medical College Chandrapur",
    "city": "Chandrapur",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 7274,
        "round_2": 9049,
        "round_3": 11979,
        "by_category": {
          "OPEN": {
            "round_1": 7274,
            "round_2": 9049,
            "round_3": 11979
          },
          "OBC": {
            "round_1": 9915,
            "round_2": 10825,
            "round_3": 15031
          },
          "EWS": {
            "round_1": 10547,
            "round_2": 11772,
            "round_3": 14428
          },
          "SC": {
            "round_1": 25129,
            "round_2": 27956,
            "round_3": 35443
          },
          "ST": {
            "round_1": 46507,
            "round_2": 56439,
            "round_3": 62403
          }
        }
      },
      "2025": {
        "round_1": 7802,
        "round_2": 11146,
        "round_3": 14492,
        "by_category": {
          "OPEN": {
            "round_1": 7802,
            "round_2": 11146,
            "round_3": 14492
          },
          "OBC": {
            "round_1": 9206,
            "round_2": 13055,
            "round_3": 15843
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 12411,
            "round_2": 12850,
            "round_3": null
          },
          "EWS": {
            "round_1": 13260,
            "round_2": 17093,
            "round_3": null
          },
          "SC": {
            "round_1": 29352,
            "round_2": 27569,
            "round_3": null
          },
          "ST": {
            "round_1": 58250,
            "round_2": 58250,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GMC-CHD"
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
        "round_1": 4267,
        "round_2": 4690,
        "round_3": 6984,
        "by_category": {
          "OPEN": {
            "round_1": 4267,
            "round_2": 4690,
            "round_3": 6984
          },
          "OBC": {
            "round_1": 6081,
            "round_2": 9125,
            "round_3": 9560
          },
          "EWS": {
            "round_1": 6170,
            "round_2": 8814,
            "round_3": 10547
          },
          "SC": {
            "round_1": 16901,
            "round_2": 21883,
            "round_3": 25944
          },
          "ST": {
            "round_1": 40471,
            "round_2": 36990,
            "round_3": 60258
          }
        }
      },
      "2025": {
        "round_1": 4108,
        "round_2": 4613,
        "round_3": 6953,
        "by_category": {
          "OPEN": {
            "round_1": 4108,
            "round_2": 4613,
            "round_3": 6953
          },
          "OBC": {
            "round_1": 7739,
            "round_2": 8467,
            "round_3": 11101
          },
          "EWS": {
            "round_1": 4386,
            "round_2": 4895,
            "round_3": 10943
          },
          "SC": {
            "round_1": 24584,
            "round_2": 25231,
            "round_3": 35369
          },
          "ST": {
            "round_1": 29946,
            "round_2": 48240,
            "round_3": 52950
          }
        }
      },
      "2026": {
        "round_1": 4650,
        "round_2": 6276,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4650,
            "round_2": 6276,
            "round_3": null
          },
          "OBC": {
            "round_1": 5648,
            "round_2": 7164,
            "round_3": null
          },
          "EWS": {
            "round_1": 6192,
            "round_2": 8637,
            "round_3": null
          },
          "SC": {
            "round_1": 23791,
            "round_2": 22911,
            "round_3": null
          },
          "ST": {
            "round_1": 42877,
            "round_2": 52026,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GMC-CSN"
  },
  {
    "college_id": "MH-GMC-GND",
    "college_name": "Government Medical College Gondia",
    "city": "Gondia",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 8806,
        "round_2": 9162,
        "round_3": 11607,
        "by_category": {
          "OPEN": {
            "round_1": 8806,
            "round_2": 9162,
            "round_3": 11607
          },
          "OBC": {
            "round_1": 10249,
            "round_2": 12386,
            "round_3": 14948
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 27251,
            "round_2": 29651,
            "round_3": 39616
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 9259,
        "round_2": 9843,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9259,
            "round_2": 9843,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27569,
            "round_2": 36347,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GMC-GND"
  },
  {
    "college_id": "MH-GMC-HNG",
    "college_name": "Government Medical College Hingoli",
    "city": "Hingoli",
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
        "round_2": 12492,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12492,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 12944,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "MH-GMC-HNG"
  },
  {
    "college_id": "MH-GMC-JLG",
    "college_name": "Government Medical College Jalgaon",
    "city": "Jalgaon",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 8477,
        "round_2": 8421,
        "round_3": 11977,
        "by_category": {
          "OPEN": {
            "round_1": 8477,
            "round_2": 8421,
            "round_3": 11977
          },
          "OBC": {
            "round_1": 9486,
            "round_2": 10695,
            "round_3": 14654
          },
          "EWS": {
            "round_1": 10191,
            "round_2": 13333,
            "round_3": 13870
          },
          "SC": {
            "round_1": 24810,
            "round_2": 28238,
            "round_3": 36696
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
            "round_3": 13777
          },
          "EWS": {
            "round_1": 10943,
            "round_2": 12049,
            "round_3": 16785
          },
          "SC": {
            "round_1": 25138,
            "round_2": 32705,
            "round_3": 42559
          },
          "ST": {
            "round_1": 44397,
            "round_2": 52950,
            "round_3": 70398
          }
        }
      },
      "2026": {
        "round_1": 9133,
        "round_2": 9044,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9133,
            "round_2": 9044,
            "round_3": null
          },
          "OBC": {
            "round_1": 10106,
            "round_2": 12411,
            "round_3": null
          },
          "EWS": {
            "round_1": 11751,
            "round_2": 15212,
            "round_3": null
          },
          "SC": {
            "round_1": 26068,
            "round_2": 32971,
            "round_3": null
          },
          "ST": {
            "round_1": 55296,
            "round_2": 57194,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GMC-JLG"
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
        "round_1": 4613,
        "round_2": 5347,
        "round_3": 8224,
        "by_category": {
          "OPEN": {
            "round_1": 4613,
            "round_2": 5347,
            "round_3": 8224
          },
          "OBC": {
            "round_1": 9434,
            "round_2": 9952,
            "round_3": 12057
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 5546,
        "round_2": 6401,
        "round_3": 10525,
        "by_category": {
          "OPEN": {
            "round_1": 5546,
            "round_2": 6401,
            "round_3": 10525
          },
          "OBC": {
            "round_1": 8279,
            "round_2": 7476,
            "round_3": 12035
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 21351,
            "round_2": null,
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
        "round_1": 4991,
        "round_2": 6582,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4991,
            "round_2": 6582,
            "round_3": null
          },
          "OBC": {
            "round_1": 6875,
            "round_2": 9917,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 24942,
            "round_2": 28468,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GMC-MRJ"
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
        "round_1": 2923,
        "round_2": 3263,
        "round_3": 4690,
        "by_category": {
          "OPEN": {
            "round_1": 2923,
            "round_2": 3263,
            "round_3": 4690
          },
          "OBC": {
            "round_1": 5957,
            "round_2": 7328,
            "round_3": 7428
          },
          "EWS": {
            "round_1": 4818,
            "round_2": 5612,
            "round_3": 8814
          },
          "SC": {
            "round_1": 11624,
            "round_2": null,
            "round_3": 25793
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 51329
          }
        }
      },
      "2025": {
        "round_1": 2955,
        "round_2": 3140,
        "round_3": 5093,
        "by_category": {
          "OPEN": {
            "round_1": 2955,
            "round_2": 3140,
            "round_3": 5093
          },
          "OBC": {
            "round_1": 7053,
            "round_2": 8213,
            "round_3": 8467
          },
          "EWS": {
            "round_1": 3481,
            "round_2": null,
            "round_3": 7904
          },
          "SC": {
            "round_1": 22261,
            "round_2": 24584,
            "round_3": 26225
          },
          "ST": {
            "round_1": 25748,
            "round_2": 42421,
            "round_3": 42876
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
            "round_1": 4966,
            "round_2": 6779,
            "round_3": null
          },
          "EWS": {
            "round_1": 5248,
            "round_2": 9137,
            "round_3": null
          },
          "SC": {
            "round_1": 18873,
            "round_2": 21693,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GMC-NGP"
  },
  {
    "college_id": "MH-GMC-NDB",
    "college_name": "Government Medical College Nandurbar",
    "city": "Nandurbar",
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
        "round_2": 11384,
        "round_3": 15874,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11384,
            "round_3": 15874
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 10684,
        "round_2": 11739,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10684,
            "round_2": 11739,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "MH-GMC-NDB"
  },
  {
    "college_id": "MH-GMC-STR",
    "college_name": "Government Medical College Satara",
    "city": "Satara",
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
            "round_2": 14366,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 11910,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "MH-GMC-STR"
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
        "round_1": 661,
        "round_2": 874,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 661,
            "round_2": 874,
            "round_3": null
          },
          "OBC": {
            "round_1": 2799,
            "round_2": 2242,
            "round_3": 4643
          },
          "EWS": {
            "round_1": 1873,
            "round_2": null,
            "round_3": 2743
          },
          "SC": {
            "round_1": 4598,
            "round_2": 7108,
            "round_3": null
          },
          "ST": {
            "round_1": 11507,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 564,
        "round_2": 582,
        "round_3": 645,
        "by_category": {
          "OPEN": {
            "round_1": 564,
            "round_2": 582,
            "round_3": 645
          },
          "OBC": {
            "round_1": 1983,
            "round_2": null,
            "round_3": 3696
          },
          "EWS": {
            "round_1": 1719,
            "round_2": 2535,
            "round_3": null
          },
          "SC": {
            "round_1": 7025,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 13339,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 715,
        "round_2": 914,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 715,
            "round_2": 914,
            "round_3": null
          },
          "OBC": {
            "round_1": 1572,
            "round_2": 1638,
            "round_3": null
          },
          "EWS": {
            "round_1": 2462,
            "round_2": 2729,
            "round_3": null
          },
          "SC": {
            "round_1": 5135,
            "round_2": 9010,
            "round_3": null
          },
          "ST": {
            "round_1": 7507,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GGMC-MUM"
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
        "round_1": 2484,
        "round_2": 2896,
        "round_3": 4259,
        "by_category": {
          "OPEN": {
            "round_1": 2484,
            "round_2": 2896,
            "round_3": 4259
          },
          "OBC": {
            "round_1": 4643,
            "round_2": 8106,
            "round_3": 6918
          },
          "EWS": {
            "round_1": 3693,
            "round_2": 6552,
            "round_3": 8629
          },
          "SC": {
            "round_1": 13014,
            "round_2": 18506,
            "round_3": 24220
          },
          "ST": {
            "round_1": 33835,
            "round_2": 36251,
            "round_3": 53655
          }
        }
      },
      "2025": {
        "round_1": 2210,
        "round_2": null,
        "round_3": 2986,
        "by_category": {
          "OPEN": {
            "round_1": 2210,
            "round_2": null,
            "round_3": 2986
          },
          "OBC": {
            "round_1": 3954,
            "round_2": 7576,
            "round_3": 7868
          },
          "EWS": {
            "round_1": 3783,
            "round_2": 3876,
            "round_3": null
          },
          "SC": {
            "round_1": 21692,
            "round_2": 23684,
            "round_3": null
          },
          "ST": {
            "round_1": 27980,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2421,
        "round_2": 2421,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2421,
            "round_2": 2421,
            "round_3": null
          },
          "OBC": {
            "round_1": 5199,
            "round_2": 5689,
            "round_3": null
          },
          "EWS": {
            "round_1": 5044,
            "round_2": 5044,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-HBTMC-MUM"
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
        "round_1": 2896,
        "round_2": 4286,
        "round_3": 5347,
        "by_category": {
          "OPEN": {
            "round_1": 2896,
            "round_2": 4286,
            "round_3": 5347
          },
          "OBC": {
            "round_1": 5284,
            "round_2": 8317,
            "round_3": null
          },
          "EWS": {
            "round_1": 5611,
            "round_2": 8389,
            "round_3": 10191
          },
          "SC": {
            "round_1": 18506,
            "round_2": 23488,
            "round_3": null
          },
          "ST": {
            "round_1": 37809,
            "round_2": 36775,
            "round_3": 54702
          }
        }
      },
      "2025": {
        "round_1": 3076,
        "round_2": 3752,
        "round_3": 5089,
        "by_category": {
          "OPEN": {
            "round_1": 3076,
            "round_2": 3752,
            "round_3": 5089
          },
          "OBC": {
            "round_1": 7710,
            "round_2": 8367,
            "round_3": 8213
          },
          "EWS": {
            "round_1": 6486,
            "round_2": 8455,
            "round_3": null
          },
          "SC": {
            "round_1": 17725,
            "round_2": 25360,
            "round_3": 25826
          },
          "ST": {
            "round_1": 41849,
            "round_2": 42992,
            "round_3": 50734
          }
        }
      },
      "2026": {
        "round_1": 4247,
        "round_2": 4998,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4247,
            "round_2": 4998,
            "round_3": null
          },
          "OBC": {
            "round_1": 5444,
            "round_2": 6773,
            "round_3": null
          },
          "EWS": {
            "round_1": 8637,
            "round_2": 11195,
            "round_3": null
          },
          "SC": {
            "round_1": 18684,
            "round_2": 27235,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-IGGMC-NGP"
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
        "round_1": 1194,
        "round_2": 1795,
        "round_3": 2121,
        "by_category": {
          "OPEN": {
            "round_1": 1194,
            "round_2": 1795,
            "round_3": 2121
          },
          "OBC": {
            "round_1": 3680,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 2116,
            "round_2": 3486,
            "round_3": 3811
          },
          "SC": {
            "round_1": 10962,
            "round_2": 6364,
            "round_3": null
          },
          "ST": {
            "round_1": 23413,
            "round_2": null,
            "round_3": 36990
          }
        }
      },
      "2025": {
        "round_1": 1257,
        "round_2": 1777,
        "round_3": 2158,
        "by_category": {
          "OPEN": {
            "round_1": 1257,
            "round_2": 1777,
            "round_3": 2158
          },
          "OBC": {
            "round_1": 2919,
            "round_2": 3099,
            "round_3": 5716
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 9476,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 21850,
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
            "round_1": 1995,
            "round_2": 4371,
            "round_3": null
          },
          "EWS": {
            "round_1": 4617,
            "round_2": 4856,
            "round_3": null
          },
          "SC": {
            "round_1": 5744,
            "round_2": 15739,
            "round_3": null
          },
          "ST": {
            "round_1": 22528,
            "round_2": 11416,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-LTMMC-MUM"
  },
  {
    "college_id": "MH-MPGI-NSK",
    "college_name": "Maharashtra PG Institute of Medical Education & Research (MUHS)",
    "city": "Nashik",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 4690,
        "round_2": 5463,
        "round_3": 8477,
        "by_category": {
          "OPEN": {
            "round_1": 4690,
            "round_2": 5463,
            "round_3": 8477
          },
          "OBC": {
            "round_1": 9125,
            "round_2": 10433,
            "round_3": 13551
          },
          "EWS": {
            "round_1": 7147,
            "round_2": 11454,
            "round_3": 14305
          },
          "SC": {
            "round_1": 23488,
            "round_2": 22137,
            "round_3": 33397
          },
          "ST": {
            "round_1": 44485,
            "round_2": null,
            "round_3": 60048
          }
        }
      },
      "2025": {
        "round_1": 6183,
        "round_2": 7579,
        "round_3": 11620,
        "by_category": {
          "OPEN": {
            "round_1": 6183,
            "round_2": 7579,
            "round_3": 11620
          },
          "OBC": {
            "round_1": 8765,
            "round_2": 9881,
            "round_3": 13670
          },
          "EWS": {
            "round_1": 10363,
            "round_2": 10943,
            "round_3": 15596
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7203,
        "round_2": 9497,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7203,
            "round_2": 9497,
            "round_3": null
          },
          "OBC": {
            "round_1": 12069,
            "round_2": 11412,
            "round_3": null
          },
          "EWS": {
            "round_1": 9239,
            "round_2": 14677,
            "round_3": null
          },
          "SC": {
            "round_1": 28468,
            "round_2": 36295,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-MPGI-NSK"
  },
  {
    "college_id": "MH-MGIMS-SWG",
    "college_name": "Mahatma Gandhi Institute of Medical Sciences (MGIMS Sevagram)",
    "city": "Wardha (Sevagram)",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 5347,
        "round_2": 6614,
        "round_3": 9199,
        "by_category": {
          "OPEN": {
            "round_1": 5347,
            "round_2": 6614,
            "round_3": 9199
          },
          "OBC": {
            "round_1": 8657,
            "round_2": 9727,
            "round_3": 13246
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 21883,
            "round_2": 25026,
            "round_3": 31152
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5911,
        "round_2": 7600,
        "round_3": 8373,
        "by_category": {
          "OPEN": {
            "round_1": 5911,
            "round_2": 7600,
            "round_3": 8373
          },
          "OBC": {
            "round_1": 8367,
            "round_2": 9738,
            "round_3": 12759
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26225,
            "round_2": 27620,
            "round_3": 37415
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5831,
        "round_2": 7187,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5831,
            "round_2": 7187,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28517,
            "round_2": 32443,
            "round_3": null
          },
          "ST": {
            "round_1": 57852,
            "round_2": 65905,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-MGIMS-SWG"
  },
  {
    "college_id": "MH-PCMC-PMP",
    "college_name": "Pimpri Chinchwad Municipal Corporation PG Institute (YCMH)",
    "city": "Pimpri-Chinchwad (Pune)",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 2698,
        "round_2": 4267,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2698,
            "round_2": 4267,
            "round_3": null
          },
          "OBC": {
            "round_1": 8784,
            "round_2": 9045,
            "round_3": 9159
          },
          "EWS": {
            "round_1": 7577,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 3083,
        "round_2": 2672,
        "round_3": 4785,
        "by_category": {
          "OPEN": {
            "round_1": 3083,
            "round_2": 2672,
            "round_3": 4785
          },
          "OBC": {
            "round_1": 6680,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 4467,
        "round_2": 4870,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4467,
            "round_2": 4870,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 10775,
            "round_2": 10733,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-PCMC-PMP"
  },
  {
    "college_id": "MH-PGIMS-NVM",
    "college_name": "Post Graduate Institute of Medical Sciences (PGIMS)",
    "city": "Navi Mumbai",
    "state": "Maharashtra",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": null,
        "round_2": 4831,
        "round_3": 9269,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 4831,
            "round_3": 9269
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 3670,
        "round_2": 4627,
        "round_3": 5905,
        "by_category": {
          "OPEN": {
            "round_1": 3670,
            "round_2": 4627,
            "round_3": 5905
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 9647,
            "round_2": 12188,
            "round_3": 15308
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 5027,
        "round_2": 8529,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5027,
            "round_2": 8529,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 20081,
            "round_2": 29929,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-PGIMS-NVM"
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
            "round_1": 19996,
            "round_2": 25793,
            "round_3": 30331
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 4161,
        "round_2": 4161,
        "round_3": 8387,
        "by_category": {
          "OPEN": {
            "round_1": 4161,
            "round_2": 4161,
            "round_3": 8387
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 8448,
            "round_2": 11129,
            "round_3": 11426
          },
          "SC": {
            "round_1": null,
            "round_2": 29397,
            "round_3": 38551
          },
          "ST": {
            "round_1": null,
            "round_2": 52465,
            "round_3": 64737
          }
        }
      },
      "2026": {
        "round_1": 5329,
        "round_2": 6265,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5329,
            "round_2": 6265,
            "round_3": null
          },
          "OBC": {
            "round_1": 7570,
            "round_2": 8923,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 26068,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-RCSM-KLP"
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
        "round_1": 2948,
        "round_2": 5329,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2948,
            "round_2": 5329,
            "round_3": null
          },
          "OBC": {
            "round_1": 7551,
            "round_2": 7551,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "MH-RGMC-THN"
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
        "round_1": 1051,
        "round_2": 1664,
        "round_3": 3109,
        "by_category": {
          "OPEN": {
            "round_1": 1051,
            "round_2": 1664,
            "round_3": 3109
          },
          "OBC": {
            "round_1": 3976,
            "round_2": 2978,
            "round_3": 6221
          },
          "EWS": {
            "round_1": 2606,
            "round_2": 3811,
            "round_3": 4502
          },
          "SC": {
            "round_1": 7108,
            "round_2": 11460,
            "round_3": null
          },
          "ST": {
            "round_1": 24547,
            "round_2": 25331,
            "round_3": 41129
          }
        }
      },
      "2025": {
        "round_1": 1328,
        "round_2": 1992,
        "round_3": 2058,
        "by_category": {
          "OPEN": {
            "round_1": 1328,
            "round_2": 1992,
            "round_3": 2058
          },
          "OBC": {
            "round_1": 3099,
            "round_2": 4068,
            "round_3": 6230
          },
          "EWS": {
            "round_1": 2556,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 10953,
            "round_2": 13224,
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
            "round_1": 2272,
            "round_2": 3011,
            "round_3": null
          },
          "EWS": {
            "round_1": 4597,
            "round_2": 4904,
            "round_3": null
          },
          "SC": {
            "round_1": 9010,
            "round_2": 18873,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-KEM-MUM"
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
        "round_3": 10665,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 10665
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 23781,
            "round_2": 27401,
            "round_3": null
          },
          "ST": {
            "round_1": 51329,
            "round_2": 57243,
            "round_3": 64675
          }
        }
      },
      "2025": {
        "round_1": 6642,
        "round_2": null,
        "round_3": 13471,
        "by_category": {
          "OPEN": {
            "round_1": 6642,
            "round_2": null,
            "round_3": 13471
          },
          "OBC": {
            "round_1": 8529,
            "round_2": 11562,
            "round_3": 13998
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8529,
        "round_2": 10843,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8529,
            "round_2": 10843,
            "round_3": null
          },
          "OBC": {
            "round_1": 12624,
            "round_2": 13044,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28553,
            "round_2": 28553,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-SBHGMC-DHL"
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
        "round_1": 8224,
        "round_2": 8917,
        "round_3": 12025,
        "by_category": {
          "OPEN": {
            "round_1": 8224,
            "round_2": 8917,
            "round_3": 12025
          },
          "OBC": {
            "round_1": 9560,
            "round_2": 10663,
            "round_3": 14087
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7713,
        "round_2": 8702,
        "round_3": 14069,
        "by_category": {
          "OPEN": {
            "round_1": 7713,
            "round_2": 8702,
            "round_3": 14069
          },
          "OBC": {
            "round_1": 8965,
            "round_2": 12035,
            "round_3": 14685
          },
          "EWS": {
            "round_1": 12353,
            "round_2": 14145,
            "round_3": 17080
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8474,
        "round_2": 8838,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8474,
            "round_2": 8838,
            "round_3": null
          },
          "OBC": {
            "round_1": 12545,
            "round_2": 12863,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26670,
            "round_2": 30141,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-GMC-YVT"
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
        "round_1": 6984,
        "round_2": 8477,
        "round_3": 11006,
        "by_category": {
          "OPEN": {
            "round_1": 6984,
            "round_2": 8477,
            "round_3": 11006
          },
          "OBC": {
            "round_1": 9697,
            "round_2": 10749,
            "round_3": 13040
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7533,
        "round_2": 9377,
        "round_3": 12814,
        "by_category": {
          "OPEN": {
            "round_1": 7533,
            "round_2": 9377,
            "round_3": 12814
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 11129,
            "round_2": 11426,
            "round_3": 16306
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7069,
        "round_2": 9392,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7069,
            "round_2": 9392,
            "round_3": null
          },
          "OBC": {
            "round_1": 7964,
            "round_2": 12069,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27235,
            "round_2": 35697,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-SRTRGMC-AMB"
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
        "round_1": 1262,
        "round_2": 2520,
        "round_3": 2896,
        "by_category": {
          "OPEN": {
            "round_1": 1262,
            "round_2": 2520,
            "round_3": 2896
          },
          "OBC": {
            "round_1": 3907,
            "round_2": 4214,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 6364,
            "round_2": 11484,
            "round_3": 16237
          },
          "ST": {
            "round_1": 25331,
            "round_2": 35981,
            "round_3": 53793
          }
        }
      },
      "2025": {
        "round_1": 1777,
        "round_2": 2176,
        "round_3": 2672,
        "by_category": {
          "OPEN": {
            "round_1": 1777,
            "round_2": 2176,
            "round_3": 2672
          },
          "OBC": {
            "round_1": 3696,
            "round_2": 4700,
            "round_3": 4500
          },
          "EWS": {
            "round_1": 2535,
            "round_2": 2779,
            "round_3": 3481
          },
          "SC": {
            "round_1": 9720,
            "round_2": 12034,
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
        "round_2": 1697,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1351,
            "round_2": 1697,
            "round_3": null
          },
          "OBC": {
            "round_1": 3131,
            "round_2": 4039,
            "round_3": null
          },
          "EWS": {
            "round_1": 2937,
            "round_2": 2937,
            "round_3": null
          },
          "SC": {
            "round_1": 13013,
            "round_2": 13013,
            "round_3": null
          },
          "ST": {
            "round_1": 28728,
            "round_2": 28728,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-TNMC-MUM"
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
        "round_1": 5879,
        "round_2": 5879,
        "round_3": 8917,
        "by_category": {
          "OPEN": {
            "round_1": 5879,
            "round_2": 5879,
            "round_3": 8917
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 11706
          },
          "EWS": {
            "round_1": 8674,
            "round_2": 11691,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 43886,
            "round_2": 56633,
            "round_3": 63001
          }
        }
      },
      "2025": {
        "round_1": 7122,
        "round_2": 7802,
        "round_3": 12139,
        "by_category": {
          "OPEN": {
            "round_1": 7122,
            "round_2": 7802,
            "round_3": 12139
          },
          "OBC": {
            "round_1": 8213,
            "round_2": 9308,
            "round_3": 13301
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27229,
            "round_2": 30807,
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
        "round_1": 6219,
        "round_2": 8474,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6219,
            "round_2": 8474,
            "round_3": null
          },
          "OBC": {
            "round_1": 8923,
            "round_2": 10912,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28726,
            "round_2": 29352,
            "round_3": null
          },
          "ST": {
            "round_1": 52495,
            "round_2": 66037,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MH-VDGMC-LTR"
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
        "round_1": 10919,
        "round_2": 12192,
        "round_3": 13603,
        "by_category": {
          "OPEN": {
            "round_1": 10919,
            "round_2": 12192,
            "round_3": 13603
          },
          "OBC": {
            "round_1": 15019,
            "round_2": 15779,
            "round_3": 17084
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30094,
            "round_2": 32770,
            "round_3": 39568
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
        "round_2": 14794,
        "round_3": 16957,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 14794,
            "round_3": 16957
          },
          "OBC": {
            "round_1": null,
            "round_2": 15724,
            "round_3": 18179
          },
          "EWS": {
            "round_1": null,
            "round_2": 20988,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 13116,
        "round_2": 15226,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 13116,
            "round_2": 15226,
            "round_3": null
          },
          "OBC": {
            "round_1": 15140,
            "round_2": 17489,
            "round_3": null
          },
          "EWS": {
            "round_1": 20899,
            "round_2": 23304,
            "round_3": null
          },
          "SC": {
            "round_1": 37933,
            "round_2": 42940,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MN-JNIMS-IMP"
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
        "round_1": 9441,
        "round_2": 10410,
        "round_3": 11927,
        "by_category": {
          "OPEN": {
            "round_1": 9441,
            "round_2": 10410,
            "round_3": 11927
          },
          "OBC": {
            "round_1": 11693,
            "round_2": 13122,
            "round_3": 15616
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 16809,
            "round_2": null,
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
        "round_1": 9517,
        "round_2": 12313,
        "round_3": 12332,
        "by_category": {
          "OPEN": {
            "round_1": 9517,
            "round_2": 12313,
            "round_3": 12332
          },
          "OBC": {
            "round_1": 11083,
            "round_2": 13916,
            "round_3": 15456
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 20034,
            "round_2": null,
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
        "round_1": 8207,
        "round_2": 10189,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8207,
            "round_2": 10189,
            "round_3": null
          },
          "OBC": {
            "round_1": 13707,
            "round_2": 13707,
            "round_3": null
          },
          "EWS": {
            "round_1": 9741,
            "round_2": 14979,
            "round_3": null
          },
          "SC": {
            "round_1": 27947,
            "round_2": 27947,
            "round_3": null
          },
          "ST": {
            "round_1": 27877,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "MN-RIMS-IMP"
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
        "round_3": 18552,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 18552
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "MZ-ZMC-FLK"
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
        "round_3": 12581,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 12581
          },
          "OBC": {
            "round_1": null,
            "round_2": 13137,
            "round_3": 16777
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 11480,
        "round_2": 11818,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 11480,
            "round_2": 11818,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 18278,
            "round_2": 18772,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "OD-BBMCH-BGR"
  },
  {
    "college_id": "OD-FMMCH-BLS",
    "college_name": "Fakir Mohan Medical College & Hospital",
    "city": "Balasore",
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
        "round_2": 11480,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11480,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 15761,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 14106,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 42928,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "OD-FMMCH-BLS"
  },
  {
    "college_id": "OD-GMCH-PHL",
    "college_name": "Government Medical College & Hospital Phulbani",
    "city": "Phulbani (Kandhamal)",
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
            "round_2": 16456,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 44550,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "OD-GMCH-PHL"
  },
  {
    "college_id": "OD-GMCH-SDG",
    "college_name": "Government Medical College & Hospital Sundargarh",
    "city": "Sundargarh",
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
        "round_2": 13935,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13935,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "OD-GMCH-SDG"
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
        "round_1": 5505,
        "round_2": 7190,
        "round_3": 7249,
        "by_category": {
          "OPEN": {
            "round_1": 5505,
            "round_2": 7190,
            "round_3": 7249
          },
          "OBC": {
            "round_1": 10522,
            "round_2": 14566,
            "round_3": null
          },
          "EWS": {
            "round_1": 8306,
            "round_2": null,
            "round_3": 16270
          },
          "SC": {
            "round_1": 26619,
            "round_2": 29917,
            "round_3": null
          },
          "ST": {
            "round_1": 49029,
            "round_2": 56308,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 4807,
        "round_2": 5407,
        "round_3": 8825,
        "by_category": {
          "OPEN": {
            "round_1": 4807,
            "round_2": 5407,
            "round_3": 8825
          },
          "OBC": {
            "round_1": 12245,
            "round_2": 13041,
            "round_3": 13137
          },
          "EWS": {
            "round_1": 10872,
            "round_2": null,
            "round_3": 17862
          },
          "SC": {
            "round_1": 26701,
            "round_2": 27424,
            "round_3": null
          },
          "ST": {
            "round_1": 47261,
            "round_2": 60560,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 6962,
        "round_2": 9079,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6962,
            "round_2": 9079,
            "round_3": null
          },
          "OBC": {
            "round_1": 11776,
            "round_2": 10502,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27431,
            "round_2": 27431,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "OD-MKCG-BAM"
  },
  {
    "college_id": "OD-PGIMER-BHU",
    "college_name": "PGIMER & Capital Hospital Bhubaneswar",
    "city": "Bhubaneswar",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 6510,
        "round_2": 6914,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 6510,
            "round_2": 6914,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28237,
            "round_2": 25681,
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
        "round_1": 5292,
        "round_2": 6489,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 5292,
            "round_2": 6489,
            "round_3": null
          },
          "OBC": {
            "round_1": 9905,
            "round_2": 12832,
            "round_3": 13095
          },
          "EWS": {
            "round_1": 13177,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6770,
        "round_2": 9467,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6770,
            "round_2": 9467,
            "round_3": null
          },
          "OBC": {
            "round_1": 9089,
            "round_2": 9089,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "OD-PGIMER-BHU"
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
            "round_2": 15286,
            "round_3": 19972
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 10941,
        "round_2": 10941,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10941,
            "round_2": 10941,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 36475,
            "round_2": 38431,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "OD-PRMMCH-BPD"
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
        "round_2": 3938,
        "round_3": 6203,
        "by_category": {
          "OPEN": {
            "round_1": 5449,
            "round_2": 3938,
            "round_3": 6203
          },
          "OBC": {
            "round_1": 8305,
            "round_2": null,
            "round_3": 8663
          },
          "EWS": {
            "round_1": 7702,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 16407,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 35981,
            "round_2": 42853,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 4358,
        "round_2": 4710,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 4358,
            "round_2": 4710,
            "round_3": null
          },
          "OBC": {
            "round_1": 7998,
            "round_2": 11478,
            "round_3": 11879
          },
          "EWS": {
            "round_1": 8892,
            "round_2": 10410,
            "round_3": 10872
          },
          "SC": {
            "round_1": 22077,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 34092,
            "round_2": 58052,
            "round_3": 50191
          }
        }
      },
      "2026": {
        "round_1": 4388,
        "round_2": 4388,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4388,
            "round_2": 4388,
            "round_3": null
          },
          "OBC": {
            "round_1": 7825,
            "round_2": 7254,
            "round_3": null
          },
          "EWS": {
            "round_1": 8965,
            "round_2": 8965,
            "round_3": null
          },
          "SC": {
            "round_1": 27279,
            "round_2": 27279,
            "round_3": null
          },
          "ST": {
            "round_1": 55259,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "OD-SCBMC-CTC"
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
    "college_id": "OD-VIMSAR-BRL",
    "college_name": "Veer Surendra Sai Institute of Medical Sciences and Research (VIMSAR)",
    "city": "Burla (Sambalpur)",
    "state": "Odisha",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 6821,
        "round_2": 7486,
        "round_3": 8119,
        "by_category": {
          "OPEN": {
            "round_1": 6821,
            "round_2": 7486,
            "round_3": 8119
          },
          "OBC": {
            "round_1": 9703,
            "round_2": null,
            "round_3": 15543
          },
          "EWS": {
            "round_1": 11333,
            "round_2": 16270,
            "round_3": 16112
          },
          "SC": {
            "round_1": 28585,
            "round_2": 33600,
            "round_3": 38954
          },
          "ST": {
            "round_1": 42853,
            "round_2": 53793,
            "round_3": 65418
          }
        }
      },
      "2025": {
        "round_1": 5677,
        "round_2": 6415,
        "round_3": 10233,
        "by_category": {
          "OPEN": {
            "round_1": 5677,
            "round_2": 6415,
            "round_3": 10233
          },
          "OBC": {
            "round_1": 11974,
            "round_2": 12661,
            "round_3": 14149
          },
          "EWS": {
            "round_1": 15187,
            "round_2": 14852,
            "round_3": null
          },
          "SC": {
            "round_1": 27424,
            "round_2": 29600,
            "round_3": null
          },
          "ST": {
            "round_1": 35833,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8674,
        "round_2": 9317,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8674,
            "round_2": 9317,
            "round_3": null
          },
          "OBC": {
            "round_1": 10530,
            "round_2": 14898,
            "round_3": null
          },
          "EWS": {
            "round_1": 10104,
            "round_2": 10864,
            "round_3": null
          },
          "SC": {
            "round_1": 28137,
            "round_2": 36475,
            "round_3": null
          },
          "ST": {
            "round_1": 49090,
            "round_2": 72730,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "OD-VIMSAR-BRL"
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
        "round_1": 6613,
        "round_2": 9276,
        "round_3": 10975,
        "by_category": {
          "OPEN": {
            "round_1": 6613,
            "round_2": 9276,
            "round_3": 10975
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 14151,
            "round_2": 15584,
            "round_3": 16625
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 9346,
            "round_2": 11321,
            "round_3": 12784
          },
          "EWS": {
            "round_1": 13233,
            "round_2": 17862,
            "round_3": 20395
          },
          "SC": {
            "round_1": null,
            "round_2": 23411,
            "round_3": 37177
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
            "round_1": 10363,
            "round_2": 10870,
            "round_3": null
          },
          "EWS": {
            "round_1": 16132,
            "round_2": 20336,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 46925,
            "round_2": 71047,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "PY-IGMCRI-PDY"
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
    "college_id": "PB-GMC-ASR",
    "college_name": "Government Medical College Amritsar",
    "city": "Amritsar",
    "state": "Punjab",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 5138,
        "round_2": 5975,
        "round_3": 9777,
        "by_category": {
          "OPEN": {
            "round_1": 5138,
            "round_2": 5975,
            "round_3": 9777
          },
          "OBC": {
            "round_1": 11260,
            "round_2": 12529,
            "round_3": 15134
          },
          "EWS": {
            "round_1": 11465,
            "round_2": null,
            "round_3": 15478
          },
          "SC": {
            "round_1": 24220,
            "round_2": 30094,
            "round_3": 26342
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6909,
        "round_2": 8397,
        "round_3": 9551,
        "by_category": {
          "OPEN": {
            "round_1": 6909,
            "round_2": 8397,
            "round_3": 9551
          },
          "OBC": {
            "round_1": 10938,
            "round_2": 14236,
            "round_3": 15763
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 17344,
            "round_2": null,
            "round_3": 30244
          },
          "ST": {
            "round_1": 35743,
            "round_2": 51740,
            "round_3": 63346
          }
        }
      },
      "2026": {
        "round_1": 5961,
        "round_2": 5961,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5961,
            "round_2": 5961,
            "round_3": null
          },
          "OBC": {
            "round_1": 11749,
            "round_2": 13862,
            "round_3": null
          },
          "EWS": {
            "round_1": 11624,
            "round_2": 14662,
            "round_3": null
          },
          "SC": {
            "round_1": 34059,
            "round_2": 34059,
            "round_3": null
          },
          "ST": {
            "round_1": 54021,
            "round_2": 54021,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 6615,
        "round_2": 6727,
        "round_3": 7853,
        "by_category": {
          "OPEN": {
            "round_1": 6615,
            "round_2": 6727,
            "round_3": 7853
          },
          "OBC": {
            "round_1": 12304,
            "round_2": 13075,
            "round_3": 15400
          },
          "EWS": {
            "round_1": 11470,
            "round_2": 12444,
            "round_3": 14304
          },
          "SC": {
            "round_1": 24647,
            "round_2": 27137,
            "round_3": null
          },
          "ST": {
            "round_1": 45244,
            "round_2": 46923,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6297,
        "round_2": 5917,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 6297,
            "round_2": 5917,
            "round_3": null
          },
          "OBC": {
            "round_1": 11427,
            "round_2": 13090,
            "round_3": 17410
          },
          "EWS": {
            "round_1": 10701,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 21564,
            "round_2": 23350,
            "round_3": 24953
          },
          "ST": {
            "round_1": 43007,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 7713,
        "round_2": 10352,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7713,
            "round_2": 10352,
            "round_3": null
          },
          "OBC": {
            "round_1": 12176,
            "round_2": 14137,
            "round_3": null
          },
          "EWS": {
            "round_1": 14371,
            "round_2": 14331,
            "round_3": null
          },
          "SC": {
            "round_1": 17765,
            "round_2": 31983,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_1": 6419,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 6419,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 12191,
            "round_2": null,
            "round_3": 15672
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 23073,
            "round_2": 27645,
            "round_3": 33718
          },
          "ST": {
            "round_1": 47160,
            "round_2": 44957,
            "round_3": 63258
          }
        }
      },
      "2025": {
        "round_1": 5889,
        "round_2": 9361,
        "round_3": 12487,
        "by_category": {
          "OPEN": {
            "round_1": 5889,
            "round_2": 9361,
            "round_3": 12487
          },
          "OBC": {
            "round_1": 12948,
            "round_2": 14861,
            "round_3": 18548
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 23350,
            "round_2": 24953,
            "round_3": 41648
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 7858,
        "round_2": 8615,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7858,
            "round_2": 8615,
            "round_3": null
          },
          "OBC": {
            "round_1": 13809,
            "round_2": 15000,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 58099,
            "round_2": 70111,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "PB-GGSMC-FDK"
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
        "round_1": 2822,
        "round_2": 5617,
        "round_3": 7285,
        "by_category": {
          "OPEN": {
            "round_1": 2822,
            "round_2": 5617,
            "round_3": 7285
          },
          "OBC": {
            "round_1": 7661,
            "round_2": 7966,
            "round_3": null
          },
          "EWS": {
            "round_1": 7819,
            "round_2": 7355,
            "round_3": 10616
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 40033,
            "round_2": null,
            "round_3": 42405
          }
        }
      },
      "2025": {
        "round_1": 4449,
        "round_2": 4883,
        "round_3": 8697,
        "by_category": {
          "OPEN": {
            "round_1": 4449,
            "round_2": 4883,
            "round_3": 8697
          },
          "OBC": {
            "round_1": 6448,
            "round_2": 9697,
            "round_3": 12841
          },
          "EWS": {
            "round_1": 6658,
            "round_2": 10682,
            "round_3": 13391
          },
          "SC": {
            "round_1": 25989,
            "round_2": 27356,
            "round_3": 36126
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5256,
        "round_2": 7152,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5256,
            "round_2": 7152,
            "round_3": null
          },
          "OBC": {
            "round_1": 8376,
            "round_2": 8978,
            "round_3": null
          },
          "EWS": {
            "round_1": 7722,
            "round_2": 9391,
            "round_3": null
          },
          "SC": {
            "round_1": 23981,
            "round_2": 24893,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-SNMC-JDP"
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
    "college_id": "RJ-GMC-BTP",
    "college_name": "Government Medical College Bharatpur",
    "city": "Bharatpur",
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
            "round_2": 14333,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "RJ-GMC-BTP"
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
        "round_1": 3998,
        "round_2": 6927,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 3998,
            "round_2": 6927,
            "round_3": null
          },
          "OBC": {
            "round_1": 9027,
            "round_2": 9413,
            "round_3": 9741
          },
          "EWS": {
            "round_1": 6706,
            "round_2": 7819,
            "round_3": 11454
          },
          "SC": {
            "round_1": 22253,
            "round_2": 28658,
            "round_3": null
          },
          "ST": {
            "round_1": 34599,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6348,
        "round_2": 8921,
        "round_3": 9366,
        "by_category": {
          "OPEN": {
            "round_1": 6348,
            "round_2": 8921,
            "round_3": 9366
          },
          "OBC": {
            "round_1": 9697,
            "round_2": 11175,
            "round_3": 13228
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28843,
            "round_2": 29471,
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
        "round_1": 4566,
        "round_2": 7726,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4566,
            "round_2": 7726,
            "round_3": null
          },
          "OBC": {
            "round_1": 8978,
            "round_2": 11109,
            "round_3": null
          },
          "EWS": {
            "round_1": 9228,
            "round_2": 11799,
            "round_3": null
          },
          "SC": {
            "round_1": 24893,
            "round_2": 23116,
            "round_3": null
          },
          "ST": {
            "round_1": 50255,
            "round_2": 50255,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-GMC-KOT"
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
        "round_1": 9082,
        "round_2": 9991,
        "round_3": 10182,
        "by_category": {
          "OPEN": {
            "round_1": 9082,
            "round_2": 9991,
            "round_3": 10182
          },
          "OBC": {
            "round_1": 14088,
            "round_2": 13918,
            "round_3": 15015
          },
          "EWS": {
            "round_1": 12457,
            "round_2": 14151,
            "round_3": 15676
          },
          "SC": {
            "round_1": 31165,
            "round_2": 30719,
            "round_3": 35311
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 7980,
        "round_2": 11648,
        "round_3": 14108,
        "by_category": {
          "OPEN": {
            "round_1": 7980,
            "round_2": 11648,
            "round_3": 14108
          },
          "OBC": {
            "round_1": 11393,
            "round_2": 13853,
            "round_3": 15579
          },
          "EWS": {
            "round_1": 13591,
            "round_2": 15426,
            "round_3": 18121
          },
          "SC": {
            "round_1": 29188,
            "round_2": 35449,
            "round_3": 41217
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 10052,
        "round_2": 13380,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10052,
            "round_2": 13380,
            "round_3": null
          },
          "OBC": {
            "round_1": 14428,
            "round_2": 14708,
            "round_3": null
          },
          "EWS": {
            "round_1": 12582,
            "round_2": 15937,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-GMC-PLI"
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
        "round_1": 5821,
        "round_2": 8701,
        "round_3": 8728,
        "by_category": {
          "OPEN": {
            "round_1": 5821,
            "round_2": 8701,
            "round_3": 8728
          },
          "OBC": {
            "round_1": 11028,
            "round_2": 11161,
            "round_3": null
          },
          "EWS": {
            "round_1": 10616,
            "round_2": null,
            "round_3": 12444
          },
          "SC": {
            "round_1": 26099,
            "round_2": 25740,
            "round_3": 32348
          },
          "ST": {
            "round_1": 42405,
            "round_2": null,
            "round_3": 61428
          }
        }
      },
      "2025": {
        "round_1": 5388,
        "round_2": 8512,
        "round_3": 12547,
        "by_category": {
          "OPEN": {
            "round_1": 5388,
            "round_2": 8512,
            "round_3": 12547
          },
          "OBC": {
            "round_1": 10304,
            "round_2": 11393,
            "round_3": 14049
          },
          "EWS": {
            "round_1": 10022,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28659,
            "round_2": 30412,
            "round_3": null
          },
          "ST": {
            "round_1": 42176,
            "round_2": 42582,
            "round_3": 49459
          }
        }
      },
      "2026": {
        "round_1": 6793,
        "round_2": 9108,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6793,
            "round_2": 9108,
            "round_3": null
          },
          "OBC": {
            "round_1": 10424,
            "round_2": 11697,
            "round_3": null
          },
          "EWS": {
            "round_1": 9885,
            "round_2": 12537,
            "round_3": null
          },
          "SC": {
            "round_1": 20272,
            "round_2": 26802,
            "round_3": null
          },
          "ST": {
            "round_1": 38185,
            "round_2": 38185,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-JLNMC-AJM"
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
        "round_1": 8701,
        "round_2": 9625,
        "round_3": 11258,
        "by_category": {
          "OPEN": {
            "round_1": 8701,
            "round_2": 9625,
            "round_3": 11258
          },
          "OBC": {
            "round_1": 11546,
            "round_2": 12100,
            "round_3": 14895
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7118,
        "round_2": 9510,
        "round_3": 14324,
        "by_category": {
          "OPEN": {
            "round_1": 7118,
            "round_2": 9510,
            "round_3": 14324
          },
          "OBC": {
            "round_1": 10364,
            "round_2": 14049,
            "round_3": 14362
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25389,
            "round_2": 34315,
            "round_3": 36224
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 10533,
        "round_2": 11259,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10533,
            "round_2": 11259,
            "round_3": null
          },
          "OBC": {
            "round_1": 12178,
            "round_2": 12253,
            "round_3": null
          },
          "EWS": {
            "round_1": 12537,
            "round_2": 13004,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_2": 8250,
        "round_3": 10558,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 8250,
            "round_3": 10558
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 29188,
            "round_3": 36755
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
            "round_1": 11109,
            "round_2": 13834,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "RJ-RUHS-JPR"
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
        "round_1": 4174,
        "round_2": 5820,
        "round_3": 9384,
        "by_category": {
          "OPEN": {
            "round_1": 4174,
            "round_2": 5820,
            "round_3": 9384
          },
          "OBC": {
            "round_1": 10182,
            "round_2": 9771,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 21462,
            "round_2": 28585,
            "round_3": 25740
          },
          "ST": {
            "round_1": 29367,
            "round_2": 37733,
            "round_3": 58358
          }
        }
      },
      "2025": {
        "round_1": 6492,
        "round_2": 8657,
        "round_3": 10989,
        "by_category": {
          "OPEN": {
            "round_1": 6492,
            "round_2": 8657,
            "round_3": 10989
          },
          "OBC": {
            "round_1": 9235,
            "round_2": 9828,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 36042
          },
          "ST": {
            "round_1": 38220,
            "round_2": 42176,
            "round_3": 47555
          }
        }
      },
      "2026": {
        "round_1": 5509,
        "round_2": 7731,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5509,
            "round_2": 7731,
            "round_3": null
          },
          "OBC": {
            "round_1": 9306,
            "round_2": 9432,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26185,
            "round_2": 29634,
            "round_3": null
          },
          "ST": {
            "round_1": 48967,
            "round_2": 48967,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-RNTMC-UDR"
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
        "round_1": 8978,
        "round_2": 10187,
        "round_3": 11592,
        "by_category": {
          "OPEN": {
            "round_1": 8978,
            "round_2": 10187,
            "round_3": 11592
          },
          "OBC": {
            "round_1": 13748,
            "round_2": 12363,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 10711,
        "round_3": 13664,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 10711,
            "round_3": 13664
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 13591,
            "round_3": 19652
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6951,
        "round_2": 12153,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6951,
            "round_2": 12153,
            "round_3": null
          },
          "OBC": {
            "round_1": 14333,
            "round_2": 13204,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 29634,
            "round_2": 36592,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-GMC-BHL"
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
        "round_1": 6058,
        "round_2": 7351,
        "round_3": 9829,
        "by_category": {
          "OPEN": {
            "round_1": 6058,
            "round_2": 7351,
            "round_3": 9829
          },
          "OBC": {
            "round_1": 8858,
            "round_2": 11501,
            "round_3": 10701
          },
          "EWS": {
            "round_1": 10391,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 5365,
        "round_2": 9287,
        "round_3": 9116,
        "by_category": {
          "OPEN": {
            "round_1": 5365,
            "round_2": 9287,
            "round_3": 9116
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 13975
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 22379,
            "round_2": 22379,
            "round_3": 31214
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5327,
        "round_2": 5327,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5327,
            "round_2": 5327,
            "round_3": null
          },
          "OBC": {
            "round_1": 10246,
            "round_2": 10424,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26802,
            "round_2": 30774,
            "round_3": null
          },
          "ST": {
            "round_1": 49365,
            "round_2": 47068,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-SPMC-BKN"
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
        "round_1": 1913,
        "round_2": 2735,
        "round_3": 2822,
        "by_category": {
          "OPEN": {
            "round_1": 1913,
            "round_2": 2735,
            "round_3": 2822
          },
          "OBC": {
            "round_1": 4717,
            "round_2": 4585,
            "round_3": 2954
          },
          "EWS": {
            "round_1": 3315,
            "round_2": null,
            "round_3": 7819
          },
          "SC": {
            "round_1": 19410,
            "round_2": 21462,
            "round_3": null
          },
          "ST": {
            "round_1": 26625,
            "round_2": null,
            "round_3": 40033
          }
        }
      },
      "2025": {
        "round_1": 2450,
        "round_2": 4528,
        "round_3": 4883,
        "by_category": {
          "OPEN": {
            "round_1": 2450,
            "round_2": 4528,
            "round_3": 4883
          },
          "OBC": {
            "round_1": 5249,
            "round_2": 6448,
            "round_3": 8774
          },
          "EWS": {
            "round_1": 4100,
            "round_2": 5417,
            "round_3": 6008
          },
          "SC": {
            "round_1": 16999,
            "round_2": 20820,
            "round_3": null
          },
          "ST": {
            "round_1": 18986,
            "round_2": 38394,
            "round_3": 43732
          }
        }
      },
      "2026": {
        "round_1": 2273,
        "round_2": 2506,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2273,
            "round_2": 2506,
            "round_3": null
          },
          "OBC": {
            "round_1": 3998,
            "round_2": 3998,
            "round_3": null
          },
          "EWS": {
            "round_1": 3226,
            "round_2": 7722,
            "round_3": null
          },
          "SC": {
            "round_1": 18587,
            "round_2": 20200,
            "round_3": null
          },
          "ST": {
            "round_1": 25257,
            "round_2": 32982,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "RJ-SMS-JPR"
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
        "round_1": 5225,
        "round_2": 8214,
        "round_3": 10439,
        "by_category": {
          "OPEN": {
            "round_1": 5225,
            "round_2": 8214,
            "round_3": 10439
          },
          "OBC": {
            "round_1": 7364,
            "round_2": 8715,
            "round_3": 12165
          },
          "EWS": {
            "round_1": 14653,
            "round_2": null,
            "round_3": 18830
          },
          "SC": {
            "round_1": 25493,
            "round_2": null,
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
        "round_1": 5909,
        "round_2": 5976,
        "round_3": 7407,
        "by_category": {
          "OPEN": {
            "round_1": 5909,
            "round_2": 5976,
            "round_3": 7407
          },
          "OBC": {
            "round_1": 7672,
            "round_2": 7830,
            "round_3": 10791
          },
          "EWS": {
            "round_1": 13117,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 23411
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 6744,
        "round_2": 8573,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6744,
            "round_2": 8573,
            "round_3": null
          },
          "OBC": {
            "round_1": 7064,
            "round_2": 8685,
            "round_3": null
          },
          "EWS": {
            "round_1": 17517,
            "round_2": 17517,
            "round_3": null
          },
          "SC": {
            "round_1": 20238,
            "round_2": 26842,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-CHMC-CGL"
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
        "round_1": 1118,
        "round_2": null,
        "round_3": 9081,
        "by_category": {
          "OPEN": {
            "round_1": 1118,
            "round_2": null,
            "round_3": 9081
          },
          "OBC": {
            "round_1": 6999,
            "round_2": 9316,
            "round_3": 11636
          },
          "EWS": {
            "round_1": 13872,
            "round_2": null,
            "round_3": 16275
          },
          "SC": {
            "round_1": 25389,
            "round_2": 28235,
            "round_3": 28580
          },
          "ST": {
            "round_1": 48510,
            "round_2": 61277,
            "round_3": 62417
          }
        }
      },
      "2025": {
        "round_1": 4855,
        "round_2": 7948,
        "round_3": 8820,
        "by_category": {
          "OPEN": {
            "round_1": 4855,
            "round_2": 7948,
            "round_3": 8820
          },
          "OBC": {
            "round_1": 6686,
            "round_2": 8474,
            "round_3": 10915
          },
          "EWS": {
            "round_1": 14090,
            "round_2": 16909,
            "round_3": 17338
          },
          "SC": {
            "round_1": 20664,
            "round_2": 24281,
            "round_3": 35612
          },
          "ST": {
            "round_1": 46355,
            "round_2": 46355,
            "round_3": 74344
          }
        }
      },
      "2026": {
        "round_1": 6155,
        "round_2": 7399,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6155,
            "round_2": 7399,
            "round_3": null
          },
          "OBC": {
            "round_1": 7169,
            "round_2": 9957,
            "round_3": null
          },
          "EWS": {
            "round_1": 14109,
            "round_2": 16450,
            "round_3": null
          },
          "SC": {
            "round_1": 22098,
            "round_2": 31971,
            "round_3": null
          },
          "ST": {
            "round_1": 64353,
            "round_2": 61127,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-CMC-CBE"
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
        "round_1": 3067,
        "round_2": 8582,
        "round_3": 9316,
        "by_category": {
          "OPEN": {
            "round_1": 3067,
            "round_2": 8582,
            "round_3": 9316
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 16741,
            "round_2": 16741,
            "round_3": 27336
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 4511,
        "round_2": 5527,
        "round_3": 7397,
        "by_category": {
          "OPEN": {
            "round_1": 4511,
            "round_2": 5527,
            "round_3": 7397
          },
          "OBC": {
            "round_1": 5203,
            "round_2": 6921,
            "round_3": 8151
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 4507,
        "round_2": 4507,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4507,
            "round_2": 4507,
            "round_3": null
          },
          "OBC": {
            "round_1": 7023,
            "round_2": 7023,
            "round_3": null
          },
          "EWS": {
            "round_1": 14447,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 45862,
            "round_2": 45862,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-ESIC-CHN"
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
        "round_1": 9128,
        "round_2": 11033,
        "round_3": 13154,
        "by_category": {
          "OPEN": {
            "round_1": 9128,
            "round_2": 11033,
            "round_3": 13154
          },
          "OBC": {
            "round_1": 9524,
            "round_2": 11050,
            "round_3": 13514
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7265,
        "round_2": 10547,
        "round_3": 13012,
        "by_category": {
          "OPEN": {
            "round_1": 7265,
            "round_2": 10547,
            "round_3": 13012
          },
          "OBC": {
            "round_1": 8902,
            "round_2": 10675,
            "round_3": 13489
          },
          "EWS": {
            "round_1": 17338,
            "round_2": 18594,
            "round_3": 25603
          },
          "SC": {
            "round_1": 23411,
            "round_2": 26509,
            "round_3": 34691
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8855,
        "round_2": 9468,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8855,
            "round_2": 9468,
            "round_3": null
          },
          "OBC": {
            "round_1": 9378,
            "round_2": 9658,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30575,
            "round_2": 35701,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-DGMCH-DMP"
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
        "round_1": 9133,
        "round_2": 11390,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 9133,
            "round_2": 11390,
            "round_3": null
          },
          "OBC": {
            "round_1": 10074,
            "round_2": 11480,
            "round_3": 9236
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8530,
        "round_2": 10362,
        "round_3": 10675,
        "by_category": {
          "OPEN": {
            "round_1": 8530,
            "round_2": 10362,
            "round_3": 10675
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8883,
        "round_2": 10903,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8883,
            "round_2": 10903,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 18387,
            "round_2": 18387,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GIRTMC-ERD"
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
            "round_1": 6621,
            "round_2": null,
            "round_3": 11480
          },
          "EWS": {
            "round_1": 14493,
            "round_2": null,
            "round_3": 14821
          },
          "SC": {
            "round_1": 22523,
            "round_2": 25389,
            "round_3": 27359
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5357,
        "round_2": 6600,
        "round_3": 7394,
        "by_category": {
          "OPEN": {
            "round_1": 5357,
            "round_2": 6600,
            "round_3": 7394
          },
          "OBC": {
            "round_1": 5785,
            "round_2": 7053,
            "round_3": 8797
          },
          "EWS": {
            "round_1": 12749,
            "round_2": 15836,
            "round_3": 16909
          },
          "SC": {
            "round_1": 18391,
            "round_2": 20133,
            "round_3": 22823
          },
          "ST": {
            "round_1": 46018,
            "round_2": 50434,
            "round_3": 69479
          }
        }
      },
      "2026": {
        "round_1": 5167,
        "round_2": 7456,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5167,
            "round_2": 7456,
            "round_3": null
          },
          "OBC": {
            "round_1": 5935,
            "round_2": 7760,
            "round_3": null
          },
          "EWS": {
            "round_1": 15116,
            "round_2": 15116,
            "round_3": null
          },
          "SC": {
            "round_1": 12605,
            "round_2": 22098,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-KMC-CHN"
  },
  {
    "college_id": "TN-GMC-CDL",
    "college_name": "Government Medical College & Hospital Cuddalore (Rajah Muthiah)",
    "city": "Cuddalore",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 9195,
        "round_2": 11329,
        "round_3": 13236,
        "by_category": {
          "OPEN": {
            "round_1": 9195,
            "round_2": 11329,
            "round_3": 13236
          },
          "OBC": {
            "round_1": 10217,
            "round_2": 12001,
            "round_3": 15280
          },
          "EWS": {
            "round_1": 16891,
            "round_2": null,
            "round_3": 20774
          },
          "SC": {
            "round_1": 27623,
            "round_2": 28673,
            "round_3": 32584
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 9084,
        "round_2": 10636,
        "round_3": 14657,
        "by_category": {
          "OPEN": {
            "round_1": 9084,
            "round_2": 10636,
            "round_3": 14657
          },
          "OBC": {
            "round_1": 9312,
            "round_2": 10868,
            "round_3": 15356
          },
          "EWS": {
            "round_1": 17049,
            "round_2": 17957,
            "round_3": 20601
          },
          "SC": {
            "round_1": 25625,
            "round_2": 30541,
            "round_3": 37387
          },
          "ST": {
            "round_1": 55932,
            "round_2": 60086,
            "round_3": 77827
          }
        }
      },
      "2026": {
        "round_1": 9957,
        "round_2": 12362,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9957,
            "round_2": 12362,
            "round_3": null
          },
          "OBC": {
            "round_1": 10587,
            "round_2": 12682,
            "round_3": null
          },
          "EWS": {
            "round_1": 17626,
            "round_2": 21794,
            "round_3": null
          },
          "SC": {
            "round_1": 29547,
            "round_2": 39981,
            "round_3": null
          },
          "ST": {
            "round_1": 65905,
            "round_2": 76500,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GMC-CDL"
  },
  {
    "college_id": "TN-GMC-DGL",
    "college_name": "Government Medical College Dindigul",
    "city": "Dindigul",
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
        "round_2": 12444,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12444,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 12946,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": 79085,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-DGL"
  },
  {
    "college_id": "TN-GMC-KLK",
    "college_name": "Government Medical College Kallakurichi",
    "city": "Kallakurichi",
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
        "round_2": 13132,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13132,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 13521,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-KLK"
  },
  {
    "college_id": "TN-GMC-NMK",
    "college_name": "Government Medical College Namakkal",
    "city": "Namakkal",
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
        "round_2": 13183,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13183,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 13427,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 39488,
            "round_3": null
          },
          "ST": {
            "round_1": null,
            "round_2": 77007,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-NMK"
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
        "round_1": 6142,
        "round_2": 7999,
        "round_3": 8575,
        "by_category": {
          "OPEN": {
            "round_1": 6142,
            "round_2": 7999,
            "round_3": 8575
          },
          "OBC": {
            "round_1": 6472,
            "round_2": 8630,
            "round_3": 9660
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 3072,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 3072,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 6843,
            "round_2": 4380,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 14383,
            "round_2": null,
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
        "round_1": 4453,
        "round_2": 6155,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4453,
            "round_2": 6155,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 14265,
            "round_2": 21301,
            "round_3": null
          },
          "ST": {
            "round_1": 60217,
            "round_2": 60217,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GOMC-CHN"
  },
  {
    "college_id": "TN-GMC-PDK",
    "college_name": "Government Medical College Pudukkottai",
    "city": "Pudukkottai",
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
        "round_2": 11655,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11655,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 13216,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 23244,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-PDK"
  },
  {
    "college_id": "TN-GMC-RMD",
    "college_name": "Government Medical College Ramanathapuram",
    "city": "Ramanathapuram",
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
        "round_2": 13736,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13736,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 13776,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-RMD"
  },
  {
    "college_id": "TN-GMC-TVL",
    "college_name": "Government Medical College Thiruvallur",
    "city": "Thiruvallur",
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
        "round_2": 11930,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11930,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 33754,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-TVL"
  },
  {
    "college_id": "TN-GMC-TPR",
    "college_name": "Government Medical College Tiruppur",
    "city": "Tiruppur",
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
        "round_2": 12450,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12450,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 13347,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 38670,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-TPR"
  },
  {
    "college_id": "TN-GMC-VRD",
    "college_name": "Government Medical College Virudhunagar",
    "city": "Virudhunagar",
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
        "round_2": 12216,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12216,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 13391,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TN-GMC-VRD"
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
        "round_1": 7392,
        "round_2": 9081,
        "round_3": 11908,
        "by_category": {
          "OPEN": {
            "round_1": 7392,
            "round_2": 9081,
            "round_3": 11908
          },
          "OBC": {
            "round_1": 8339,
            "round_2": 9400,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27336,
            "round_2": 27623,
            "round_3": null
          },
          "ST": {
            "round_1": 56543,
            "round_2": 63029,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 7394,
        "round_2": 8189,
        "round_3": 11961,
        "by_category": {
          "OPEN": {
            "round_1": 7394,
            "round_2": 8189,
            "round_3": 11961
          },
          "OBC": {
            "round_1": 7892,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 15785,
            "round_2": 17889,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7399,
        "round_2": 8855,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7399,
            "round_2": 8855,
            "round_3": null
          },
          "OBC": {
            "round_1": 7946,
            "round_2": 7946,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28045,
            "round_2": 37105,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GMKMC-SLM"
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
            "round_1": 9687,
            "round_2": 11998,
            "round_3": 15143
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 17957,
            "round_2": 20601,
            "round_3": 23913
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 10638,
        "round_2": 12285,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10638,
            "round_2": 12285,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GSGMC-SVP"
  },
  {
    "college_id": "TN-GMC-TVM",
    "college_name": "Government Thiruvannamalai Medical College",
    "city": "Thiruvannamalai",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 8888,
        "round_2": 10957,
        "round_3": 12814,
        "by_category": {
          "OPEN": {
            "round_1": 8888,
            "round_2": 10957,
            "round_3": 12814
          },
          "OBC": {
            "round_1": 9056,
            "round_2": 11388,
            "round_3": 14021
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27359,
            "round_2": null,
            "round_3": 33600
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 3928,
        "round_2": 9424,
        "round_3": 13887,
        "by_category": {
          "OPEN": {
            "round_1": 3928,
            "round_2": 9424,
            "round_3": 13887
          },
          "OBC": {
            "round_1": 8797,
            "round_2": 9522,
            "round_3": 13978
          },
          "EWS": {
            "round_1": 17699,
            "round_2": 19305,
            "round_3": 25761
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 52950,
            "round_2": 68175,
            "round_3": 77917
          }
        }
      },
      "2026": {
        "round_1": 9468,
        "round_2": 11102,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9468,
            "round_2": 11102,
            "round_3": null
          },
          "OBC": {
            "round_1": 9658,
            "round_2": 11192,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 31971,
            "round_2": 39019,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GMC-TVM"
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
        "round_3": 11388,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 11388
          },
          "OBC": {
            "round_1": 10026,
            "round_2": 10785,
            "round_3": 14190
          },
          "EWS": {
            "round_1": 16925,
            "round_2": 16625,
            "round_3": 21200
          },
          "SC": {
            "round_1": 26384,
            "round_2": null,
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
        "round_1": 8401,
        "round_2": 9368,
        "round_3": 14306,
        "by_category": {
          "OPEN": {
            "round_1": 8401,
            "round_2": 9368,
            "round_3": 14306
          },
          "OBC": {
            "round_1": 8733,
            "round_2": 9826,
            "round_3": 14639
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25987,
            "round_2": 28639,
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
        "round_1": 10005,
        "round_2": 11793,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 10005,
            "round_2": 11793,
            "round_3": null
          },
          "OBC": {
            "round_1": 10050,
            "round_2": 12037,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GTHMC-TVR"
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
        "round_1": 8102,
        "round_2": 10439,
        "round_3": 12316,
        "by_category": {
          "OPEN": {
            "round_1": 8102,
            "round_2": 10439,
            "round_3": 12316
          },
          "OBC": {
            "round_1": 8630,
            "round_2": 10442,
            "round_3": 12777
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8004,
        "round_2": 8797,
        "round_3": 12485,
        "by_category": {
          "OPEN": {
            "round_1": 8004,
            "round_2": 8797,
            "round_3": 12485
          },
          "OBC": {
            "round_1": 8107,
            "round_2": 9398,
            "round_3": 13258
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 8884,
            "round_2": 9427,
            "round_3": null
          },
          "EWS": {
            "round_1": 16450,
            "round_2": 16888,
            "round_3": null
          },
          "SC": {
            "round_1": 26842,
            "round_2": 27230,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GVMCH-VLR"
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
        "round_1": 7999,
        "round_2": 9993,
        "round_3": 11033,
        "by_category": {
          "OPEN": {
            "round_1": 7999,
            "round_2": 9993,
            "round_3": 11033
          },
          "OBC": {
            "round_1": 8654,
            "round_2": 10026,
            "round_3": null
          },
          "EWS": {
            "round_1": 16995,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26724,
            "round_2": 26724,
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
        "round_1": 7407,
        "round_2": 8401,
        "round_3": 10868,
        "by_category": {
          "OPEN": {
            "round_1": 7407,
            "round_2": 8401,
            "round_3": 10868
          },
          "OBC": {
            "round_1": 7523,
            "round_2": 8733,
            "round_3": null
          },
          "EWS": {
            "round_1": 16486,
            "round_2": 20548,
            "round_3": null
          },
          "SC": {
            "round_1": 24281,
            "round_2": 27774,
            "round_3": 27975
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8685,
        "round_2": 9378,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8685,
            "round_2": 9378,
            "round_3": null
          },
          "OBC": {
            "round_1": 9321,
            "round_2": 9321,
            "round_3": null
          },
          "EWS": {
            "round_1": 12117,
            "round_2": 21384,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 66356,
            "round_2": 77884,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GVMC-VPM"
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
        "round_1": 7384,
        "round_2": 9056,
        "round_3": 11896,
        "by_category": {
          "OPEN": {
            "round_1": 7384,
            "round_2": 9056,
            "round_3": 11896
          },
          "OBC": {
            "round_1": 8575,
            "round_2": 10074,
            "round_3": 12112
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25102,
            "round_2": 20830,
            "round_3": null
          },
          "ST": {
            "round_1": 54759,
            "round_2": 62417,
            "round_3": 64163
          }
        }
      },
      "2025": {
        "round_1": 7167,
        "round_2": 7407,
        "round_3": 10565,
        "by_category": {
          "OPEN": {
            "round_1": 7167,
            "round_2": 7407,
            "round_3": 10565
          },
          "OBC": {
            "round_1": 7948,
            "round_2": 8175,
            "round_3": 12527
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 17732,
            "round_2": 23124,
            "round_3": 32167
          },
          "ST": {
            "round_1": 52379,
            "round_2": 62706,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 7423,
        "round_2": 8948,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7423,
            "round_2": 8948,
            "round_3": null
          },
          "OBC": {
            "round_1": 8429,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 15588,
            "round_2": 17825,
            "round_3": null
          },
          "SC": {
            "round_1": 28241,
            "round_2": 28241,
            "round_3": null
          },
          "ST": {
            "round_1": 67741,
            "round_2": 69661,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-KAPV-TRY"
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
        "round_1": 8728,
        "round_2": 10072,
        "round_3": 9659,
        "by_category": {
          "OPEN": {
            "round_1": 8728,
            "round_2": 10072,
            "round_3": 9659
          },
          "OBC": {
            "round_1": 9456,
            "round_2": 10217,
            "round_3": 10217
          },
          "EWS": {
            "round_1": 16275,
            "round_2": null,
            "round_3": 19915
          },
          "SC": {
            "round_1": 25701,
            "round_2": 28923,
            "round_3": 33345
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 8119,
        "round_2": 8820,
        "round_3": 13454,
        "by_category": {
          "OPEN": {
            "round_1": 8119,
            "round_2": 8820,
            "round_3": 13454
          },
          "OBC": {
            "round_1": 8439,
            "round_2": 10915,
            "round_3": 13995
          },
          "EWS": {
            "round_1": 15308,
            "round_2": 19747,
            "round_3": 21289
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 9841,
        "round_2": 11127,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9841,
            "round_2": 11127,
            "round_3": null
          },
          "OBC": {
            "round_1": 10307,
            "round_2": 11845,
            "round_3": null
          },
          "EWS": {
            "round_1": 19130,
            "round_2": 23300,
            "round_3": null
          },
          "SC": {
            "round_1": 33351,
            "round_2": 32792,
            "round_3": null
          },
          "ST": {
            "round_1": 65144,
            "round_2": 65144,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-KGMCH-KK"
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
        "round_1": 2676,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2676,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 4692,
            "round_2": 3067,
            "round_3": 7384
          },
          "EWS": {
            "round_1": 10709,
            "round_2": 14018,
            "round_3": 14653
          },
          "SC": {
            "round_1": 15968,
            "round_2": 14526,
            "round_3": null
          },
          "ST": {
            "round_1": 41129,
            "round_2": 56299,
            "round_3": 55188
          }
        }
      },
      "2025": {
        "round_1": 2883,
        "round_2": 3545,
        "round_3": 4275,
        "by_category": {
          "OPEN": {
            "round_1": 2883,
            "round_2": 3545,
            "round_3": 4275
          },
          "OBC": {
            "round_1": 4494,
            "round_2": 5419,
            "round_3": 8175
          },
          "EWS": {
            "round_1": 12381,
            "round_2": 12749,
            "round_3": 15836
          },
          "SC": {
            "round_1": 15070,
            "round_2": 18391,
            "round_3": 20133
          },
          "ST": {
            "round_1": 32538,
            "round_2": 47281,
            "round_3": 63444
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
            "round_1": 5039,
            "round_2": 5304,
            "round_3": null
          },
          "EWS": {
            "round_1": 11936,
            "round_2": 13775,
            "round_3": null
          },
          "SC": {
            "round_1": 17082,
            "round_2": 20238,
            "round_3": null
          },
          "ST": {
            "round_1": 43989,
            "round_2": 43989,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-MMC-CHN"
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
        "round_1": 3970,
        "round_2": 6068,
        "round_3": 7364,
        "by_category": {
          "OPEN": {
            "round_1": 3970,
            "round_2": 6068,
            "round_3": 7364
          },
          "OBC": {
            "round_1": 6202,
            "round_2": 6409,
            "round_3": 8160
          },
          "EWS": {
            "round_1": 12336,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 14957,
            "round_2": null,
            "round_3": 24530
          },
          "ST": {
            "round_1": 48918,
            "round_2": 57839,
            "round_3": 63892
          }
        }
      },
      "2025": {
        "round_1": 3278,
        "round_2": 5723,
        "round_3": 6734,
        "by_category": {
          "OPEN": {
            "round_1": 3278,
            "round_2": 5723,
            "round_3": 6734
          },
          "OBC": {
            "round_1": 5379,
            "round_2": 6216,
            "round_3": 6769
          },
          "EWS": {
            "round_1": 12640,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 5886,
            "round_2": null,
            "round_3": 20664
          },
          "ST": {
            "round_1": 50324,
            "round_2": 63149,
            "round_3": 70651
          }
        }
      },
      "2026": {
        "round_1": 3558,
        "round_2": 5873,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3558,
            "round_2": 5873,
            "round_3": null
          },
          "OBC": {
            "round_1": 4806,
            "round_2": 5901,
            "round_3": null
          },
          "EWS": {
            "round_1": 12088,
            "round_2": 13990,
            "round_3": null
          },
          "SC": {
            "round_1": 9737,
            "round_2": 9737,
            "round_3": null
          },
          "ST": {
            "round_1": 59355,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-MMC-MDU"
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
        "round_1": 2031,
        "round_2": 1629,
        "round_3": 3888,
        "by_category": {
          "OPEN": {
            "round_1": 2031,
            "round_2": 1629,
            "round_3": 3888
          },
          "OBC": {
            "round_1": 4129,
            "round_2": 2533,
            "round_3": 4429
          },
          "EWS": {
            "round_1": 7950,
            "round_2": 9239,
            "round_3": 13872
          },
          "SC": {
            "round_1": 14465,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 46089,
            "round_2": null,
            "round_3": 57941
          }
        }
      },
      "2025": {
        "round_1": 2082,
        "round_2": null,
        "round_3": 4277,
        "by_category": {
          "OPEN": {
            "round_1": 2082,
            "round_2": null,
            "round_3": 4277
          },
          "OBC": {
            "round_1": 3591,
            "round_2": null,
            "round_3": 6921
          },
          "EWS": {
            "round_1": 2779,
            "round_2": 8130,
            "round_3": null
          },
          "SC": {
            "round_1": 7563,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 10239,
            "round_2": 49459,
            "round_3": 68472
          }
        }
      },
      "2026": {
        "round_1": 2566,
        "round_2": 2618,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2566,
            "round_2": 2618,
            "round_3": null
          },
          "OBC": {
            "round_1": 2991,
            "round_2": 4779,
            "round_3": null
          },
          "EWS": {
            "round_1": 10222,
            "round_2": 10222,
            "round_3": null
          },
          "SC": {
            "round_1": 7904,
            "round_2": 7904,
            "round_3": null
          },
          "ST": {
            "round_1": 49157,
            "round_2": 51959,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-SMC-CHN"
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
        "round_1": 6374,
        "round_2": 7943,
        "round_3": 11500,
        "by_category": {
          "OPEN": {
            "round_1": 6374,
            "round_2": 7943,
            "round_3": 11500
          },
          "OBC": {
            "round_1": 6401,
            "round_2": null,
            "round_3": 11669
          },
          "EWS": {
            "round_1": 16241,
            "round_2": 14403,
            "round_3": 15584
          },
          "SC": {
            "round_1": 21703,
            "round_2": null,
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
        "round_1": 6434,
        "round_2": 7172,
        "round_3": 9427,
        "by_category": {
          "OPEN": {
            "round_1": 6434,
            "round_2": 7172,
            "round_3": 9427
          },
          "OBC": {
            "round_1": 6769,
            "round_2": null,
            "round_3": 10362
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 17206,
            "round_2": null,
            "round_3": 25625
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 5547,
        "round_2": 6367,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5547,
            "round_2": 6367,
            "round_3": null
          },
          "OBC": {
            "round_1": 5937,
            "round_2": 7051,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 25287,
            "round_2": 25287,
            "round_3": null
          },
          "ST": {
            "round_1": 64971,
            "round_2": 71222,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-TMC-TJ"
  },
  {
    "college_id": "TN-GMC-THN",
    "college_name": "Theni Government Medical College",
    "city": "Theni",
    "state": "Tamil Nadu",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 6371,
        "round_2": 9524,
        "round_3": 12744,
        "by_category": {
          "OPEN": {
            "round_1": 6371,
            "round_2": 9524,
            "round_3": 12744
          },
          "OBC": {
            "round_1": 8160,
            "round_2": null,
            "round_3": 12929
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 26100,
            "round_2": 27336,
            "round_3": 33242
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5328,
        "round_2": null,
        "round_3": 9346,
        "by_category": {
          "OPEN": {
            "round_1": 5328,
            "round_2": null,
            "round_3": 9346
          },
          "OBC": {
            "round_1": 6157,
            "round_2": 8439,
            "round_3": 10674
          },
          "EWS": {
            "round_1": 17889,
            "round_2": 19596,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6707,
        "round_2": 8883,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6707,
            "round_2": 8883,
            "round_3": null
          },
          "OBC": {
            "round_1": 7760,
            "round_2": 10307,
            "round_3": null
          },
          "EWS": {
            "round_1": 19110,
            "round_2": 20480,
            "round_3": null
          },
          "SC": {
            "round_1": 24476,
            "round_2": 30575,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-GMC-THN"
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
        "round_1": 7943,
        "round_2": 10626,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 7943,
            "round_2": 10626,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 13078
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 31352
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 66123
          }
        }
      },
      "2025": {
        "round_1": 6312,
        "round_2": 8813,
        "round_3": 12076,
        "by_category": {
          "OPEN": {
            "round_1": 6312,
            "round_2": 8813,
            "round_3": 12076
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": 12837
          },
          "EWS": {
            "round_1": 17170,
            "round_2": 19691,
            "round_3": 22675
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 35063
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8630,
        "round_2": 10005,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8630,
            "round_2": 10005,
            "round_3": null
          },
          "OBC": {
            "round_1": 9119,
            "round_2": 11329,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28913,
            "round_2": 34280,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-TKMCH-TTK"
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
        "round_1": 7182,
        "round_2": 9236,
        "round_3": 12699,
        "by_category": {
          "OPEN": {
            "round_1": 7182,
            "round_2": 9236,
            "round_3": 12699
          },
          "OBC": {
            "round_1": 7268,
            "round_2": 9396,
            "round_3": 13709
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 23296,
            "round_2": 28466,
            "round_3": 31552
          },
          "ST": {
            "round_1": 54043,
            "round_2": 62461,
            "round_3": 63500
          }
        }
      },
      "2025": {
        "round_1": 6600,
        "round_2": 7976,
        "round_3": 9739,
        "by_category": {
          "OPEN": {
            "round_1": 6600,
            "round_2": 7976,
            "round_3": 9739
          },
          "OBC": {
            "round_1": 7905,
            "round_2": null,
            "round_3": 12678
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": 19691
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 34886
          },
          "ST": {
            "round_1": 45737,
            "round_2": 63444,
            "round_3": 75844
          }
        }
      },
      "2026": {
        "round_1": 7514,
        "round_2": 9841,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7514,
            "round_2": 9841,
            "round_3": null
          },
          "OBC": {
            "round_1": 8281,
            "round_2": 10895,
            "round_3": null
          },
          "EWS": {
            "round_1": 15185,
            "round_2": 15185,
            "round_3": null
          },
          "SC": {
            "round_1": 20734,
            "round_2": 29547,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TN-TVMC-TEN"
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
        "round_1": 2588,
        "round_2": null,
        "round_3": 4525,
        "by_category": {
          "OPEN": {
            "round_1": 2588,
            "round_2": null,
            "round_3": 4525
          },
          "OBC": {
            "round_1": 4116,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 1988,
        "round_2": 5081,
        "round_3": 6389,
        "by_category": {
          "OPEN": {
            "round_1": 1988,
            "round_2": 5081,
            "round_3": 6389
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 5726,
            "round_2": 7473,
            "round_3": null
          },
          "EWS": {
            "round_1": 8084,
            "round_2": 8084,
            "round_3": null
          },
          "SC": {
            "round_1": 22135,
            "round_2": 30504,
            "round_3": null
          },
          "ST": {
            "round_1": 28767,
            "round_2": 51256,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TG-ESIC-HYD"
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
        "round_1": 1447,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 1447,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 3188,
            "round_2": 2663,
            "round_3": 3555
          },
          "EWS": {
            "round_1": 4262,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 14872,
            "round_2": 22306,
            "round_3": null
          },
          "ST": {
            "round_1": 36136,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 2436,
        "round_2": 2882,
        "round_3": 3041,
        "by_category": {
          "OPEN": {
            "round_1": 2436,
            "round_2": 2882,
            "round_3": 3041
          },
          "OBC": {
            "round_1": 3926,
            "round_2": 6086,
            "round_3": 8445
          },
          "EWS": {
            "round_1": 2747,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 22009
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 47356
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
            "round_1": 5263,
            "round_2": 6988,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 19498,
            "round_2": 22135,
            "round_3": null
          },
          "ST": {
            "round_1": 19007,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TG-GMC-SEC"
  },
  {
    "college_id": "TG-GMC-JNG",
    "college_name": "Government Medical College Jangaon",
    "city": "Jangaon",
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
        "round_2": 15444,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 15444,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 16590,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-JNG"
  },
  {
    "college_id": "TG-GMC-KMD",
    "college_name": "Government Medical College Kamareddy",
    "city": "Kamareddy",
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
        "round_2": 14247,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 14247,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 16471,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-KMD"
  },
  {
    "college_id": "TG-GMC-KRM",
    "college_name": "Government Medical College Karimnagar",
    "city": "Karimnagar",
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
        "round_2": 13997,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13997,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 15515,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-KRM"
  },
  {
    "college_id": "TG-GMC-KHM",
    "college_name": "Government Medical College Khammam",
    "city": "Khammam",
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
            "round_2": 13404,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 36994,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-KHM"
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
        "round_2": 10938,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 10938,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 14162,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-MBNR"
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
        "round_2": 11942,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11942,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 14423,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-NLG"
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
        "round_1": 8968,
        "round_2": 10324,
        "round_3": 10352,
        "by_category": {
          "OPEN": {
            "round_1": 8968,
            "round_2": 10324,
            "round_3": 10352
          },
          "OBC": {
            "round_1": 10731,
            "round_2": 11658,
            "round_3": 13022
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27716,
            "round_2": null,
            "round_3": 30885
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6822,
        "round_2": 9816,
        "round_3": 7058,
        "by_category": {
          "OPEN": {
            "round_1": 6822,
            "round_2": 9816,
            "round_3": 7058
          },
          "OBC": {
            "round_1": 9816,
            "round_2": 10623,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 24466,
            "round_2": null,
            "round_3": 32125
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 6445,
        "round_2": 8981,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6445,
            "round_2": 8981,
            "round_3": null
          },
          "OBC": {
            "round_1": 9511,
            "round_2": 10388,
            "round_3": null
          },
          "EWS": {
            "round_1": 9001,
            "round_2": 9001,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 39447,
            "round_2": 51538,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TG-GMC-NZB"
  },
  {
    "college_id": "TG-GMC-RMG",
    "college_name": "Government Medical College Ramagundam",
    "city": "Ramagundam",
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
        "round_2": 13588,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13588,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 15208,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-RMG"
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
            "round_1": 11550,
            "round_2": 12651,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 42012,
            "round_2": null,
            "round_3": 62577
          }
        }
      },
      "2025": {
        "round_1": 9385,
        "round_2": 10587,
        "round_3": 11505,
        "by_category": {
          "OPEN": {
            "round_1": 9385,
            "round_2": 10587,
            "round_3": 11505
          },
          "OBC": {
            "round_1": 10423,
            "round_2": 11831,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8209,
        "round_2": 8209,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8209,
            "round_2": 8209,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32069,
            "round_2": 33222,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TG-GMC-SDPT"
  },
  {
    "college_id": "TG-GMC-SRP",
    "college_name": "Government Medical College Suryapet",
    "city": "Suryapet",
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
            "round_2": 14880,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 36251,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "TG-GMC-SRP"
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
        "round_1": 6068,
        "round_2": 6582,
        "round_3": 9053,
        "by_category": {
          "OPEN": {
            "round_1": 6068,
            "round_2": 6582,
            "round_3": 9053
          },
          "OBC": {
            "round_1": 8867,
            "round_2": 8331,
            "round_3": 12386
          },
          "EWS": {
            "round_1": 9239,
            "round_2": 10186,
            "round_3": 9684
          },
          "SC": {
            "round_1": 24835,
            "round_2": 16572,
            "round_3": 27716
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5081,
        "round_2": 6464,
        "round_3": 5879,
        "by_category": {
          "OPEN": {
            "round_1": 5081,
            "round_2": 6464,
            "round_3": 5879
          },
          "OBC": {
            "round_1": 7453,
            "round_2": 6989,
            "round_3": 10178
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 18022,
            "round_2": 19961,
            "round_3": 28425
          },
          "ST": {
            "round_1": 27674,
            "round_2": null,
            "round_3": 46608
          }
        }
      },
      "2026": {
        "round_1": 5986,
        "round_2": 6650,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5986,
            "round_2": 6650,
            "round_3": null
          },
          "OBC": {
            "round_1": 7389,
            "round_2": 9220,
            "round_3": null
          },
          "EWS": {
            "round_1": 7237,
            "round_2": 7237,
            "round_3": null
          },
          "SC": {
            "round_1": 26190,
            "round_2": 27681,
            "round_3": null
          },
          "ST": {
            "round_1": 20518,
            "round_2": 37961,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TG-KMC-WGL"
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
        "round_1": 4044,
        "round_2": 3888,
        "round_3": 5617,
        "by_category": {
          "OPEN": {
            "round_1": 4044,
            "round_2": 3888,
            "round_3": 5617
          },
          "OBC": {
            "round_1": 7104,
            "round_2": 7587,
            "round_3": 8990
          },
          "EWS": {
            "round_1": 5274,
            "round_2": 8256,
            "round_3": 8632
          },
          "SC": {
            "round_1": 20526,
            "round_2": 16171,
            "round_3": 27098
          },
          "ST": {
            "round_1": 37953,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 2395,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2395,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 5198,
            "round_2": 5840,
            "round_3": 8204
          },
          "EWS": {
            "round_1": 3788,
            "round_2": 4080,
            "round_3": null
          },
          "SC": {
            "round_1": 16065,
            "round_2": 18022,
            "round_3": 25348
          },
          "ST": {
            "round_1": 23773,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 3011,
        "round_2": 4318,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3011,
            "round_2": 4318,
            "round_3": null
          },
          "OBC": {
            "round_1": 5592,
            "round_2": 5957,
            "round_3": null
          },
          "EWS": {
            "round_1": 4313,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 12387,
            "round_2": 19498,
            "round_3": null
          },
          "ST": {
            "round_1": 19929,
            "round_2": 20518,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TG-OMC-HYD"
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
        "round_1": 9017,
        "round_2": 9017,
        "round_3": 10457,
        "by_category": {
          "OPEN": {
            "round_1": 9017,
            "round_2": 9017,
            "round_3": 10457
          },
          "OBC": {
            "round_1": 11151,
            "round_2": null,
            "round_3": 14381
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28126,
            "round_2": 28126,
            "round_3": 37776
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 7058,
        "round_2": 8928,
        "round_3": 11968,
        "by_category": {
          "OPEN": {
            "round_1": 7058,
            "round_2": 8928,
            "round_3": 11968
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 9856,
            "round_2": 11386,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 10932,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9767,
            "round_2": 10932,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TG-RIMS-ADB"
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
        "round_1": 9017,
        "round_2": 10324,
        "round_3": 10457,
        "by_category": {
          "OPEN": {
            "round_1": 9017,
            "round_2": 10324,
            "round_3": 10457
          },
          "OBC": {
            "round_1": 11151,
            "round_2": 11658,
            "round_3": 14381
          },
          "EWS": {
            "round_1": 11550,
            "round_2": 12651,
            "round_3": 9684
          },
          "SC": {
            "round_1": 28126,
            "round_2": 28126,
            "round_3": 37776
          },
          "ST": {
            "round_1": 42012,
            "round_2": null,
            "round_3": 62577
          }
        }
      },
      "2025": {
        "round_1": 9385,
        "round_2": 10587,
        "round_3": 11968,
        "by_category": {
          "OPEN": {
            "round_1": 9385,
            "round_2": 10587,
            "round_3": 11968
          },
          "OBC": {
            "round_1": 10423,
            "round_2": 11831,
            "round_3": 10178
          },
          "EWS": {
            "round_1": 9856,
            "round_2": 11386,
            "round_3": null
          },
          "SC": {
            "round_1": 24466,
            "round_2": 19961,
            "round_3": 32125
          },
          "ST": {
            "round_1": 27674,
            "round_2": null,
            "round_3": 47356
          }
        }
      },
      "2026": {
        "round_1": 9767,
        "round_2": 15444,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9767,
            "round_2": 15444,
            "round_3": null
          },
          "OBC": {
            "round_1": 9511,
            "round_2": 16471,
            "round_3": null
          },
          "EWS": {
            "round_1": 9001,
            "round_2": 16590,
            "round_3": null
          },
          "SC": {
            "round_1": 32069,
            "round_2": 36994,
            "round_3": null
          },
          "ST": {
            "round_1": 39447,
            "round_2": 51538,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment Telangana State AIQ max closing AIRs (2024 R1-R3, 2025 R1-R3, 2026 R1-R2; PwD excluded).",
    "id": "TG-STATE-AIQ"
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
        "round_1": 7582,
        "round_2": 10417,
        "round_3": 12917,
        "by_category": {
          "OPEN": {
            "round_1": 7582,
            "round_2": 10417,
            "round_3": 12917
          },
          "OBC": {
            "round_1": 15140,
            "round_2": 15620,
            "round_3": 18134
          },
          "EWS": {
            "round_1": 15622,
            "round_2": 19116,
            "round_3": 20877
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 9185,
        "round_2": 12975,
        "round_3": 15243,
        "by_category": {
          "OPEN": {
            "round_1": 9185,
            "round_2": 12975,
            "round_3": 15243
          },
          "OBC": {
            "round_1": 13481,
            "round_2": 15041,
            "round_3": 20768
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32607,
            "round_2": 39475,
            "round_3": 45819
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
            "round_1": 16825,
            "round_2": 20460,
            "round_3": null
          },
          "EWS": {
            "round_1": 17443,
            "round_2": 24248,
            "round_3": null
          },
          "SC": {
            "round_1": 31068,
            "round_2": 41775,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "TR-AGMC-AGT"
  },
  {
    "college_id": "UP-ASMC-FZD",
    "college_name": "Autonomous State Medical College Firozabad",
    "city": "Firozabad",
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
        "round_2": 12487,
        "round_3": 14495,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12487,
            "round_3": 14495
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 15743,
            "round_3": 17890
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 12517,
        "round_2": 14463,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12517,
            "round_2": 14463,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "UP-ASMC-FZD"
  },
  {
    "college_id": "UP-ASMC-ETH",
    "college_name": "Autonomous State Medical College Society Etah",
    "city": "Etah",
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
            "round_2": 15826,
            "round_3": 18762
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 13408,
            "round_2": 19489,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "UP-ASMC-ETH"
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
        "round_1": 5883,
        "round_2": 8242,
        "round_3": 8666,
        "by_category": {
          "OPEN": {
            "round_1": 5883,
            "round_2": 8242,
            "round_3": 8666
          },
          "OBC": {
            "round_1": 9629,
            "round_2": 11877,
            "round_3": 12304
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27212,
            "round_2": 30931,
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
        "round_1": 6945,
        "round_2": 9351,
        "round_3": 10533,
        "by_category": {
          "OPEN": {
            "round_1": 6945,
            "round_2": 9351,
            "round_3": 10533
          },
          "OBC": {
            "round_1": 11561,
            "round_2": 12756,
            "round_3": 14548
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30519,
            "round_2": 33786,
            "round_3": 37540
          },
          "ST": {
            "round_1": 42876,
            "round_2": 51933,
            "round_3": 70637
          }
        }
      },
      "2026": {
        "round_1": 6384,
        "round_2": 7097,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6384,
            "round_2": 7097,
            "round_3": null
          },
          "OBC": {
            "round_1": 10434,
            "round_2": 14098,
            "round_3": null
          },
          "EWS": {
            "round_1": 10850,
            "round_2": 15994,
            "round_3": null
          },
          "SC": {
            "round_1": 31069,
            "round_2": 34201,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-BRDMC-GKP"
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
        "round_1": 1669,
        "round_2": 3551,
        "round_3": 4848,
        "by_category": {
          "OPEN": {
            "round_1": 1669,
            "round_2": 3551,
            "round_3": 4848
          },
          "OBC": {
            "round_1": 6874,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 16705,
            "round_2": 18519,
            "round_3": 30374
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 3231,
        "round_2": 4796,
        "round_3": 6492,
        "by_category": {
          "OPEN": {
            "round_1": 3231,
            "round_2": 4796,
            "round_3": 6492
          },
          "OBC": {
            "round_1": 4312,
            "round_2": 9013,
            "round_3": 10200
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 4612,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3355,
            "round_2": 4612,
            "round_3": null
          },
          "OBC": {
            "round_1": 8544,
            "round_2": 8544,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-RMLIMS-LKO"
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
        "round_1": 3615,
        "round_2": 5725,
        "round_3": 6473,
        "by_category": {
          "OPEN": {
            "round_1": 3615,
            "round_2": 5725,
            "round_3": 6473
          },
          "OBC": {
            "round_1": 7266,
            "round_2": 9507,
            "round_3": 9579
          },
          "EWS": {
            "round_1": 7123,
            "round_2": 9682,
            "round_3": null
          },
          "SC": {
            "round_1": 14880,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 41592,
            "round_2": null,
            "round_3": 54759
          }
        }
      },
      "2025": {
        "round_1": 4298,
        "round_2": 6805,
        "round_3": 7585,
        "by_category": {
          "OPEN": {
            "round_1": 4298,
            "round_2": 6805,
            "round_3": 7585
          },
          "OBC": {
            "round_1": 9052,
            "round_2": 10612,
            "round_3": 11561
          },
          "EWS": {
            "round_1": 5887,
            "round_2": 7904,
            "round_3": 11335
          },
          "SC": {
            "round_1": 23750,
            "round_2": null,
            "round_3": 36689
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 53647
          }
        }
      },
      "2026": {
        "round_1": 5172,
        "round_2": 6194,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5172,
            "round_2": 6194,
            "round_3": null
          },
          "OBC": {
            "round_1": 10242,
            "round_2": 10486,
            "round_3": null
          },
          "EWS": {
            "round_1": 7099,
            "round_2": 8727,
            "round_3": null
          },
          "SC": {
            "round_1": 29309,
            "round_2": 30148,
            "round_3": null
          },
          "ST": {
            "round_1": 46320,
            "round_2": 63632,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-GSVMMC-KNP"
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
        "round_1": 6570,
        "round_2": 6104,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 6570,
            "round_2": 6104,
            "round_3": null
          },
          "OBC": {
            "round_1": 10525,
            "round_2": 12304,
            "round_3": 13748
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 22112,
            "round_2": null,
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
        "round_1": 6962,
        "round_2": 9185,
        "round_3": 9172,
        "by_category": {
          "OPEN": {
            "round_1": 6962,
            "round_2": 9185,
            "round_3": 9172
          },
          "OBC": {
            "round_1": 9643,
            "round_2": 13057,
            "round_3": 11427
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7097,
        "round_2": 11515,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7097,
            "round_2": 11515,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 13892,
            "round_3": null
          },
          "SC": {
            "round_1": 23137,
            "round_2": 35535,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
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
        "round_2": 9852,
        "round_3": 11439,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 9852,
            "round_3": 11439
          },
          "OBC": {
            "round_1": null,
            "round_2": 13641,
            "round_3": 14600
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 32069,
            "round_3": 36213
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 8921,
        "round_2": 11508,
        "round_3": 14309,
        "by_category": {
          "OPEN": {
            "round_1": 8921,
            "round_2": 11508,
            "round_3": 14309
          },
          "OBC": {
            "round_1": 9023,
            "round_2": 14617,
            "round_3": 15324
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 13228,
        "round_2": 14231,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 13228,
            "round_2": 14231,
            "round_3": null
          },
          "OBC": {
            "round_1": 14100,
            "round_2": 14100,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-GMC-KJN"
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
        "round_1": 963,
        "round_2": null,
        "round_3": 939,
        "by_category": {
          "OPEN": {
            "round_1": 963,
            "round_2": null,
            "round_3": 939
          },
          "OBC": {
            "round_1": 3812,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 1764,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 12037,
            "round_2": 13314,
            "round_3": null
          },
          "ST": {
            "round_1": 22211,
            "round_2": 26786,
            "round_3": 35981
          }
        }
      },
      "2025": {
        "round_1": 1221,
        "round_2": 1257,
        "round_3": 1310,
        "by_category": {
          "OPEN": {
            "round_1": 1221,
            "round_2": 1257,
            "round_3": 1310
          },
          "OBC": {
            "round_1": 3422,
            "round_2": null,
            "round_3": 2597
          },
          "EWS": {
            "round_1": 2507,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 8347,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 24192,
            "round_2": 26818,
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
            "round_1": 3027,
            "round_2": 3131,
            "round_3": null
          },
          "EWS": {
            "round_1": 1727,
            "round_2": 4330,
            "round_3": null
          },
          "SC": {
            "round_1": 14838,
            "round_2": 15756,
            "round_3": null
          },
          "ST": {
            "round_1": 24883,
            "round_2": 24883,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-IMSBHU-VNS"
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
        "round_1": 2948,
        "round_2": 3316,
        "round_3": 4633,
        "by_category": {
          "OPEN": {
            "round_1": 2948,
            "round_2": 3316,
            "round_3": 4633
          },
          "OBC": {
            "round_1": 5443,
            "round_2": 6918,
            "round_3": 7254
          },
          "EWS": {
            "round_1": 6414,
            "round_2": 6015,
            "round_3": null
          },
          "SC": {
            "round_1": 13895,
            "round_2": 24220,
            "round_3": 18506
          },
          "ST": {
            "round_1": 24155,
            "round_2": 36042,
            "round_3": 36775
          }
        }
      },
      "2025": {
        "round_1": 3470,
        "round_2": 5136,
        "round_3": 6806,
        "by_category": {
          "OPEN": {
            "round_1": 3470,
            "round_2": 5136,
            "round_3": 6806
          },
          "OBC": {
            "round_1": 4769,
            "round_2": 5400,
            "round_3": 7448
          },
          "EWS": {
            "round_1": 5115,
            "round_2": 7985,
            "round_3": 10363
          },
          "SC": {
            "round_1": 12208,
            "round_2": 16484,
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
        "round_2": 5765,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4127,
            "round_2": 5765,
            "round_3": null
          },
          "OBC": {
            "round_1": 7208,
            "round_2": 8335,
            "round_3": null
          },
          "EWS": {
            "round_1": 5179,
            "round_2": 5179,
            "round_3": null
          },
          "SC": {
            "round_1": 16709,
            "round_2": 16709,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-JNMCA-ALG"
  },
  {
    "college_id": "UP-KSGMC-BLD",
    "college_name": "Kalyan Singh Government Medical College",
    "city": "Bulandshahr",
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
        "round_2": 9977,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 9977,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "UP-KSGMC-BLD"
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
        "round_1": 1635,
        "round_2": 1669,
        "round_3": 3881,
        "by_category": {
          "OPEN": {
            "round_1": 1635,
            "round_2": 1669,
            "round_3": 3881
          },
          "OBC": {
            "round_1": 5105,
            "round_2": 5245,
            "round_3": 7457
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 13314,
            "round_2": 16705,
            "round_3": 30227
          },
          "ST": {
            "round_1": 26903,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 2918,
        "round_2": 3283,
        "round_3": 3544,
        "by_category": {
          "OPEN": {
            "round_1": 2918,
            "round_2": 3283,
            "round_3": 3544
          },
          "OBC": {
            "round_1": 4910,
            "round_2": 7758,
            "round_3": 9109
          },
          "EWS": {
            "round_1": 4247,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 21656,
            "round_2": 24988,
            "round_3": null
          },
          "ST": {
            "round_1": 28525,
            "round_2": null,
            "round_3": 43543
          }
        }
      },
      "2026": {
        "round_1": 3239,
        "round_2": 3239,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 3239,
            "round_2": 3239,
            "round_3": null
          },
          "OBC": {
            "round_1": 7873,
            "round_2": 7362,
            "round_3": null
          },
          "EWS": {
            "round_1": 4573,
            "round_2": 6362,
            "round_3": null
          },
          "SC": {
            "round_1": 19586,
            "round_2": 19093,
            "round_3": null
          },
          "ST": {
            "round_1": 37972,
            "round_2": null,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-KGMU-LKO"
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
        "round_1": 5165,
        "round_2": 6562,
        "round_3": 6939,
        "by_category": {
          "OPEN": {
            "round_1": 5165,
            "round_2": 6562,
            "round_3": 6939
          },
          "OBC": {
            "round_1": 9608,
            "round_2": 11535,
            "round_3": 12226
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 23939,
            "round_2": 27488,
            "round_3": 30369
          },
          "ST": {
            "round_1": 45206,
            "round_2": null,
            "round_3": 64838
          }
        }
      },
      "2025": {
        "round_1": 4415,
        "round_2": 4903,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 4415,
            "round_2": 4903,
            "round_3": null
          },
          "OBC": {
            "round_1": 10917,
            "round_2": 12065,
            "round_3": null
          },
          "EWS": {
            "round_1": 7850,
            "round_2": 7850,
            "round_3": null
          },
          "SC": {
            "round_1": 23754,
            "round_2": 30299,
            "round_3": 36464
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": 69247
          }
        }
      },
      "2026": {
        "round_1": 5348,
        "round_2": 7248,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 5348,
            "round_2": 7248,
            "round_3": null
          },
          "OBC": {
            "round_1": 10486,
            "round_2": 11083,
            "round_3": null
          },
          "EWS": {
            "round_1": 8727,
            "round_2": 12105,
            "round_3": null
          },
          "SC": {
            "round_1": 27906,
            "round_2": 22857,
            "round_3": null
          },
          "ST": {
            "round_1": 54393,
            "round_2": 54393,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-LLRMMC-MRT"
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
            "round_2": 34743,
            "round_3": 39697
          },
          "ST": {
            "round_1": null,
            "round_2": 61699,
            "round_3": 70609
          }
        }
      },
      "2026": {
        "round_1": 12471,
        "round_2": 14395,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12471,
            "round_2": 14395,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 35535,
            "round_2": 42401,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "UP-GMC-AMB"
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
    "college_id": "UP-MLBMC-JHS",
    "college_name": "Maharani Laxmi Bai Medical College",
    "city": "Jhansi",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 7214,
        "round_2": 8552,
        "round_3": 9510,
        "by_category": {
          "OPEN": {
            "round_1": 7214,
            "round_2": 8552,
            "round_3": 9510
          },
          "OBC": {
            "round_1": 7457,
            "round_2": null,
            "round_3": 12529
          },
          "EWS": {
            "round_1": 9405,
            "round_2": 10987,
            "round_3": 15305
          },
          "SC": {
            "round_1": 27449,
            "round_2": 31777,
            "round_3": 32069
          },
          "ST": {
            "round_1": 51362,
            "round_2": null,
            "round_3": 66750
          }
        }
      },
      "2025": {
        "round_1": 7585,
        "round_2": 10435,
        "round_3": 11382,
        "by_category": {
          "OPEN": {
            "round_1": 7585,
            "round_2": 10435,
            "round_3": 11382
          },
          "OBC": {
            "round_1": 11491,
            "round_2": 13465,
            "round_3": 15826
          },
          "EWS": {
            "round_1": 10396,
            "round_2": 13846,
            "round_3": 15743
          },
          "SC": {
            "round_1": 24988,
            "round_2": 35939,
            "round_3": null
          },
          "ST": {
            "round_1": 46258,
            "round_2": null,
            "round_3": 64190
          }
        }
      },
      "2026": {
        "round_1": 8619,
        "round_2": 12471,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8619,
            "round_2": 12471,
            "round_3": null
          },
          "OBC": {
            "round_1": 13119,
            "round_2": 14177,
            "round_3": null
          },
          "EWS": {
            "round_1": 13010,
            "round_2": 16056,
            "round_3": null
          },
          "SC": {
            "round_1": 32133,
            "round_2": 34767,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-MLBMC-JHS"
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
        "round_1": 5158,
        "round_2": 6315,
        "round_3": 8411,
        "by_category": {
          "OPEN": {
            "round_1": 5158,
            "round_2": 6315,
            "round_3": 8411
          },
          "OBC": {
            "round_1": 8789,
            "round_2": 9598,
            "round_3": 9629
          },
          "EWS": {
            "round_1": 9015,
            "round_2": 10883,
            "round_3": null
          },
          "SC": {
            "round_1": 17445,
            "round_2": 30369,
            "round_3": 27449
          },
          "ST": {
            "round_1": 48885,
            "round_2": 54759,
            "round_3": 66061
          }
        }
      },
      "2025": {
        "round_1": 5814,
        "round_2": 8308,
        "round_3": 9351,
        "by_category": {
          "OPEN": {
            "round_1": 5814,
            "round_2": 8308,
            "round_3": 9351
          },
          "OBC": {
            "round_1": 9109,
            "round_2": 11491,
            "round_3": 14054
          },
          "EWS": {
            "round_1": 7174,
            "round_2": 11093,
            "round_3": null
          },
          "SC": {
            "round_1": 30232,
            "round_2": 32088,
            "round_3": 36915
          },
          "ST": {
            "round_1": 35721,
            "round_2": 47555,
            "round_3": 51933
          }
        }
      },
      "2026": {
        "round_1": 6858,
        "round_2": 7942,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6858,
            "round_2": 7942,
            "round_3": null
          },
          "OBC": {
            "round_1": 9948,
            "round_2": 12343,
            "round_3": null
          },
          "EWS": {
            "round_1": 9827,
            "round_2": 13010,
            "round_3": null
          },
          "SC": {
            "round_1": 30727,
            "round_2": 34306,
            "round_3": null
          },
          "ST": {
            "round_1": 52253,
            "round_2": 63553,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-MLNMC-PRY"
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
        "round_1": 13111,
        "round_2": 13111,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 13111,
            "round_2": 13111,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 36843,
            "round_2": 39146,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "UP-ASMC-AYD"
  },
  {
    "college_id": "UP-RMC-JLN",
    "college_name": "Rajkiya Medical College Jalaun (Orai)",
    "city": "Jalaun (Orai)",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 9153,
        "round_2": 9510,
        "round_3": 10887,
        "by_category": {
          "OPEN": {
            "round_1": 9153,
            "round_2": 9510,
            "round_3": 10887
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 9172,
        "round_2": 11775,
        "round_3": 14708,
        "by_category": {
          "OPEN": {
            "round_1": 9172,
            "round_2": 11775,
            "round_3": 14708
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 15212,
            "round_2": 17895,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 63499,
            "round_2": 74926,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-RMC-JLN"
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
        "round_1": 8242,
        "round_2": 9212,
        "round_3": 11553,
        "by_category": {
          "OPEN": {
            "round_1": 8242,
            "round_2": 9212,
            "round_3": 11553
          },
          "OBC": {
            "round_1": 12645,
            "round_2": 13750,
            "round_3": 15447
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 29169,
            "round_2": 32084,
            "round_3": 34850
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 10416,
        "round_2": 10526,
        "round_3": 14794,
        "by_category": {
          "OPEN": {
            "round_1": 10416,
            "round_2": 10526,
            "round_3": 14794
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 51933,
            "round_2": 55066,
            "round_3": 71110
          }
        }
      },
      "2026": {
        "round_1": 12956,
        "round_2": 15011,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 12956,
            "round_2": 15011,
            "round_3": null
          },
          "OBC": {
            "round_1": 14641,
            "round_2": 16606,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-GMC-BND"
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
        "round_1": 5725,
        "round_2": 7281,
        "round_3": 8552,
        "by_category": {
          "OPEN": {
            "round_1": 5725,
            "round_2": 7281,
            "round_3": 8552
          },
          "OBC": {
            "round_1": 9688,
            "round_2": 12012,
            "round_3": 12191
          },
          "EWS": {
            "round_1": 7933,
            "round_2": 9462,
            "round_3": 11443
          },
          "SC": {
            "round_1": 21141,
            "round_2": 30374,
            "round_3": 26799
          },
          "ST": {
            "round_1": 43979,
            "round_2": 53286,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6687,
        "round_2": 9237,
        "round_3": 10435,
        "by_category": {
          "OPEN": {
            "round_1": 6687,
            "round_2": 9237,
            "round_3": 10435
          },
          "OBC": {
            "round_1": 10469,
            "round_2": 13362,
            "round_3": 14877
          },
          "EWS": {
            "round_1": 10562,
            "round_2": 13302,
            "round_3": null
          },
          "SC": {
            "round_1": 27356,
            "round_2": 32833,
            "round_3": 36378
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 7898,
        "round_2": 8879,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7898,
            "round_2": 8879,
            "round_3": null
          },
          "OBC": {
            "round_1": 11188,
            "round_2": 11835,
            "round_3": null
          },
          "EWS": {
            "round_1": 11020,
            "round_2": 13408,
            "round_3": null
          },
          "SC": {
            "round_1": 30386,
            "round_2": 32933,
            "round_3": null
          },
          "ST": {
            "round_1": 61519,
            "round_2": 56268,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-SNMC-AGR"
  },
  {
    "college_id": "UP-SMMHMC-SRP",
    "college_name": "Shaikh-Ul-Hind Maulana Mahmood Hasan Medical College",
    "city": "Saharanpur",
    "state": "Uttar Pradesh",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 6815,
        "round_2": 9192,
        "round_3": 11437,
        "by_category": {
          "OPEN": {
            "round_1": 6815,
            "round_2": 9192,
            "round_3": 11437
          },
          "OBC": {
            "round_1": 12226,
            "round_2": 13748,
            "round_3": 15140
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28684,
            "round_2": 31897,
            "round_3": 33344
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
            "round_1": 11723,
            "round_2": 14850,
            "round_3": 16103
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30811,
            "round_2": 32048,
            "round_3": 38713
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
        "round_2": 12789,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 12789,
            "round_3": null
          },
          "OBC": {
            "round_1": 11835,
            "round_2": 16053,
            "round_3": null
          },
          "EWS": {
            "round_1": 14378,
            "round_2": 16419,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 65891,
            "round_2": 65891,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-SMMHMC-SRP"
  },
  {
    "college_id": "UP-ASMC-JNP",
    "college_name": "Uma Nath Singh Autonomous State Medical College",
    "city": "Jaunpur",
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
            "round_2": 16042,
            "round_3": 19326
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
            "round_1": 14896,
            "round_2": 16493,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "UP-ASMC-JNP"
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
        "round_1": 7409,
        "round_2": 8561,
        "round_3": 9921,
        "by_category": {
          "OPEN": {
            "round_1": 7409,
            "round_2": 8561,
            "round_3": 9921
          },
          "OBC": {
            "round_1": 9926,
            "round_2": 12220,
            "round_3": 12762
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27269,
            "round_2": null,
            "round_3": 32401
          },
          "ST": {
            "round_1": 53286,
            "round_2": 56523,
            "round_3": 66581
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
            "round_1": 11149,
            "round_2": 12921,
            "round_3": 13362
          },
          "EWS": {
            "round_1": 11093,
            "round_2": 13821,
            "round_3": 15554
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 37617
          },
          "ST": {
            "round_1": 42060,
            "round_2": 55932,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 9522,
        "round_2": 12428,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9522,
            "round_2": 12428,
            "round_3": null
          },
          "OBC": {
            "round_1": 13885,
            "round_2": 14174,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32111,
            "round_2": 39699,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UP-UPUMS-SFI"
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
        "round_1": 7281,
        "round_2": 8970,
        "round_3": 9680,
        "by_category": {
          "OPEN": {
            "round_1": 7281,
            "round_2": 8970,
            "round_3": 9680
          },
          "OBC": {
            "round_1": 11652,
            "round_2": 14292,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6420,
        "round_2": null,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 6420,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": 10127,
            "round_2": 16394,
            "round_3": 16173
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6799,
        "round_2": null,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6799,
            "round_2": null,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 32808,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UK-GDMC-DDN"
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
            "round_1": 13193,
            "round_2": 14236,
            "round_3": 15464
          },
          "EWS": {
            "round_1": 11131,
            "round_2": 14155,
            "round_3": 16837
          },
          "SC": {
            "round_1": 28923,
            "round_2": 33037,
            "round_3": 38516
          },
          "ST": {
            "round_1": 50763,
            "round_2": 59431,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 9652,
        "round_2": 9638,
        "round_3": 12846,
        "by_category": {
          "OPEN": {
            "round_1": 9652,
            "round_2": 9638,
            "round_3": 12846
          },
          "OBC": {
            "round_1": 11735,
            "round_2": 15538,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 30757,
            "round_2": 33550,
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
        "round_1": 9497,
        "round_2": 12436,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9497,
            "round_2": 12436,
            "round_3": null
          },
          "OBC": {
            "round_1": 15000,
            "round_2": 16793,
            "round_3": null
          },
          "EWS": {
            "round_1": 9993,
            "round_2": 19136,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "UK-GMC-HLD"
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
    "college_id": "WB-BSMC-BNK",
    "college_name": "Bankura Sammilani Medical College",
    "city": "Bankura",
    "state": "West Bengal",
    "college_type": "G",
    "quota": "AIQ",
    "seats": null,
    "cutoffs_by_year": {
      "2024": {
        "round_1": 4669,
        "round_2": 7419,
        "round_3": 7990,
        "by_category": {
          "OPEN": {
            "round_1": 4669,
            "round_2": 7419,
            "round_3": 7990
          },
          "OBC": {
            "round_1": 13869,
            "round_2": 16226,
            "round_3": 19340
          },
          "EWS": {
            "round_1": 15157,
            "round_2": 18356,
            "round_3": 18366
          },
          "SC": {
            "round_1": 25039,
            "round_2": 30453,
            "round_3": null
          },
          "ST": {
            "round_1": 53793,
            "round_2": 64310,
            "round_3": 67749
          }
        }
      },
      "2025": {
        "round_1": 7816,
        "round_2": 7993,
        "round_3": 10093,
        "by_category": {
          "OPEN": {
            "round_1": 7816,
            "round_2": 7993,
            "round_3": 10093
          },
          "OBC": {
            "round_1": 13632,
            "round_2": 16792,
            "round_3": 18414
          },
          "EWS": {
            "round_1": 15563,
            "round_2": 18655,
            "round_3": 21432
          },
          "SC": {
            "round_1": 23802,
            "round_2": 24025,
            "round_3": 28653
          },
          "ST": {
            "round_1": 48989,
            "round_2": 59541,
            "round_3": 75473
          }
        }
      },
      "2026": {
        "round_1": 6578,
        "round_2": 10048,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6578,
            "round_2": 10048,
            "round_3": null
          },
          "OBC": {
            "round_1": 14710,
            "round_2": 15411,
            "round_3": null
          },
          "EWS": {
            "round_1": 19847,
            "round_2": 19847,
            "round_3": null
          },
          "SC": {
            "round_1": 33479,
            "round_2": 33781,
            "round_3": null
          },
          "ST": {
            "round_1": 70737,
            "round_2": 70985,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-BSMC-BNK"
  },
  {
    "college_id": "WB-BMCH-BRS",
    "college_name": "Barasat Government Medical College & Hospital",
    "city": "Barasat",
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
        "round_2": 11464,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11464,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": 21988,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "WB-BMCH-BRS"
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
        "round_1": 4568,
        "round_2": 5890,
        "round_3": 7884,
        "by_category": {
          "OPEN": {
            "round_1": 4568,
            "round_2": 5890,
            "round_3": 7884
          },
          "OBC": {
            "round_1": 13285,
            "round_2": 15792,
            "round_3": 17442
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": 16672
          },
          "SC": {
            "round_1": 26901,
            "round_2": 31466,
            "round_3": 30862
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 6135,
        "round_2": 6683,
        "round_3": 8012,
        "by_category": {
          "OPEN": {
            "round_1": 6135,
            "round_2": 6683,
            "round_3": 8012
          },
          "OBC": {
            "round_1": 14311,
            "round_2": 15427,
            "round_3": 18396
          },
          "EWS": {
            "round_1": 15286,
            "round_2": 15563,
            "round_3": 20528
          },
          "SC": {
            "round_1": 20912,
            "round_2": 23802,
            "round_3": 28592
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 4766,
        "round_2": 8287,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 4766,
            "round_2": 8287,
            "round_3": null
          },
          "OBC": {
            "round_1": 14376,
            "round_2": 17341,
            "round_3": null
          },
          "EWS": {
            "round_1": 18221,
            "round_2": 18221,
            "round_3": null
          },
          "SC": {
            "round_1": 24612,
            "round_2": 29919,
            "round_3": null
          },
          "ST": {
            "round_1": 67328,
            "round_2": 73867,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-BMC-BWN"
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
        "round_1": 4330,
        "round_2": 4568,
        "round_3": 5890,
        "by_category": {
          "OPEN": {
            "round_1": 4330,
            "round_2": 4568,
            "round_3": 5890
          },
          "OBC": {
            "round_1": 12125,
            "round_2": 12420,
            "round_3": 15734
          },
          "EWS": {
            "round_1": 11344,
            "round_2": 15935,
            "round_3": 16395
          },
          "SC": {
            "round_1": 19564,
            "round_2": 27521,
            "round_3": null
          },
          "ST": {
            "round_1": 50319,
            "round_2": 61042,
            "round_3": 63708
          }
        }
      },
      "2025": {
        "round_1": 5475,
        "round_2": 6117,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 5475,
            "round_2": 6117,
            "round_3": null
          },
          "OBC": {
            "round_1": 12991,
            "round_2": 13813,
            "round_3": 17173
          },
          "EWS": {
            "round_1": 13846,
            "round_2": 15555,
            "round_3": 15755
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 28221
          },
          "ST": {
            "round_1": 50334,
            "round_2": 65954,
            "round_3": 73201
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
            "round_1": 13026,
            "round_2": 13973,
            "round_3": null
          },
          "EWS": {
            "round_1": 12490,
            "round_2": 16239,
            "round_3": null
          },
          "SC": {
            "round_1": 22071,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-CNMC-KOL"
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
            "round_1": 55188,
            "round_2": 64675,
            "round_3": 69585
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
            "round_1": 15555,
            "round_2": 20528,
            "round_3": 21772
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 9233,
        "round_2": 11258,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 9233,
            "round_2": 11258,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 17197,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-COMJNMH-KLY"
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
    "college_id": "WB-DMMCH-PRL",
    "college_name": "Deben Mahata Government Medical College & Hospital",
    "city": "Purulia",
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
        "round_2": 11263,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 11263,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 18868,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "WB-DMMCH-PRL"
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
        "round_2": 13053,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13053,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 36053,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "WB-DIAMCH-DHR"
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
        "round_1": 4735,
        "round_2": null,
        "round_3": 7691,
        "by_category": {
          "OPEN": {
            "round_1": 4735,
            "round_2": null,
            "round_3": 7691
          },
          "OBC": {
            "round_1": 13430,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 3031,
        "round_2": null,
        "round_3": 10611,
        "by_category": {
          "OPEN": {
            "round_1": 3031,
            "round_2": null,
            "round_3": 10611
          },
          "OBC": {
            "round_1": 10685,
            "round_2": 14073,
            "round_3": 15086
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 7028,
        "round_2": 9401,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 7028,
            "round_2": 9401,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 35720,
            "round_2": 35720,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-ESIC-JOK"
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
        "round_1": 826,
        "round_2": null,
        "round_3": 863,
        "by_category": {
          "OPEN": {
            "round_1": 826,
            "round_2": null,
            "round_3": 863
          },
          "OBC": {
            "round_1": 6766,
            "round_2": null,
            "round_3": 12420
          },
          "EWS": {
            "round_1": 7953,
            "round_2": null,
            "round_3": 15935
          },
          "SC": {
            "round_1": 6239,
            "round_2": null,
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
        "round_1": 3061,
        "round_2": null,
        "round_3": 3976,
        "by_category": {
          "OPEN": {
            "round_1": 3061,
            "round_2": null,
            "round_3": 3976
          },
          "OBC": {
            "round_1": 9252,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 5141,
            "round_2": null,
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
        "round_2": 1881,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 1761,
            "round_2": 1881,
            "round_3": null
          },
          "OBC": {
            "round_1": 4149,
            "round_2": 3827,
            "round_3": null
          },
          "EWS": {
            "round_1": 6362,
            "round_2": 11507,
            "round_3": null
          },
          "SC": {
            "round_1": 3321,
            "round_2": 20785,
            "round_3": null
          },
          "ST": {
            "round_1": 49920,
            "round_2": 60550,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-IPGMER-KOL"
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
        "round_3": 12934,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 12934
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": 37319
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8850,
        "round_2": 10818,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8850,
            "round_2": 10818,
            "round_3": null
          },
          "OBC": {
            "round_1": 17288,
            "round_2": 17359,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2025, 2026; PwD excluded).",
    "id": "WB-MALMC-MLD"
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
        "round_1": 1664,
        "round_2": 2982,
        "round_3": 4185,
        "by_category": {
          "OPEN": {
            "round_1": 1664,
            "round_2": 2982,
            "round_3": 4185
          },
          "OBC": {
            "round_1": 11474,
            "round_2": 11918,
            "round_3": 6766
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 16276,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 37606,
            "round_2": 55838,
            "round_3": 60319
          }
        }
      },
      "2025": {
        "round_1": 2667,
        "round_2": 3081,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2667,
            "round_2": 3081,
            "round_3": null
          },
          "OBC": {
            "round_1": 8799,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 8941,
            "round_2": 14109,
            "round_3": 15286
          },
          "SC": {
            "round_1": 13615,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 23210,
            "round_2": 67111,
            "round_3": 72900
          }
        }
      },
      "2026": {
        "round_1": 2204,
        "round_2": 3062,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2204,
            "round_2": 3062,
            "round_3": null
          },
          "OBC": {
            "round_1": 9782,
            "round_2": 9814,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 3120,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-MCK-KOL"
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
        "round_1": 5462,
        "round_2": 7691,
        "round_3": 9819,
        "by_category": {
          "OPEN": {
            "round_1": 5462,
            "round_2": 7691,
            "round_3": 9819
          },
          "OBC": {
            "round_1": 15103,
            "round_2": 16217,
            "round_3": 19553
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 27521,
            "round_2": 31772,
            "round_3": null
          },
          "ST": {
            "round_1": 57450,
            "round_2": 60319,
            "round_3": 68520
          }
        }
      },
      "2025": {
        "round_1": 8012,
        "round_2": 8915,
        "round_3": 11438,
        "by_category": {
          "OPEN": {
            "round_1": 8012,
            "round_2": 8915,
            "round_3": 11438
          },
          "OBC": {
            "round_1": 14531,
            "round_2": 17491,
            "round_3": 19280
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 28592,
            "round_2": 28653,
            "round_3": 39857
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 8500,
        "round_2": 10172,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8500,
            "round_2": 10172,
            "round_3": null
          },
          "OBC": {
            "round_1": 16971,
            "round_2": 18787,
            "round_3": null
          },
          "EWS": {
            "round_1": 20480,
            "round_2": 20300,
            "round_3": null
          },
          "SC": {
            "round_1": 33384,
            "round_2": 33384,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-MMCH-MID"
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
        "round_1": 5539,
        "round_2": 8107,
        "round_3": 10778,
        "by_category": {
          "OPEN": {
            "round_1": 5539,
            "round_2": 8107,
            "round_3": 10778
          },
          "OBC": {
            "round_1": 14398,
            "round_2": 16699,
            "round_3": 19588
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8621,
        "round_2": 11074,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 8621,
            "round_2": 11074,
            "round_3": null
          },
          "OBC": {
            "round_1": 14614,
            "round_2": 17531,
            "round_3": 19576
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 8287,
        "round_2": 10770,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 8287,
            "round_2": 10770,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": 20767,
            "round_2": 19096,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-MURMC-MSD"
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
        "round_1": 2718,
        "round_2": 4159,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 2718,
            "round_2": 4159,
            "round_3": null
          },
          "OBC": {
            "round_1": 11256,
            "round_2": 11669,
            "round_3": 15210
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 17988,
            "round_2": 19564,
            "round_3": 19564
          },
          "ST": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 4157,
        "round_2": 4562,
        "round_3": null,
        "by_category": {
          "OPEN": {
            "round_1": 4157,
            "round_2": 4562,
            "round_3": null
          },
          "OBC": {
            "round_1": 11745,
            "round_2": 12151,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "ST": {
            "round_1": 54306,
            "round_2": 57881,
            "round_3": null
          }
        }
      },
      "2026": {
        "round_1": 2088,
        "round_2": 3404,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2088,
            "round_2": 3404,
            "round_3": null
          },
          "OBC": {
            "round_1": 10819,
            "round_2": 13724,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 7705,
            "round_2": 7705,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-NRSMC-KOL"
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
        "round_3": 9298,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": null,
            "round_3": 9298
          },
          "OBC": {
            "round_1": 12420,
            "round_2": 14347,
            "round_3": 18818
          },
          "EWS": {
            "round_1": 15014,
            "round_2": 16494,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_2": 9751,
        "round_3": 10092,
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 9751,
            "round_3": 10092
          },
          "OBC": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": null,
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
        "round_1": 6759,
        "round_2": 10585,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 6759,
            "round_2": 10585,
            "round_3": null
          },
          "OBC": {
            "round_1": 14392,
            "round_2": 17615,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
            "round_2": 36683,
            "round_3": null
          },
          "ST": {
            "round_1": 72889,
            "round_2": 72904,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-NBMC-SLG"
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
        "round_1": 4494,
        "round_2": 4734,
        "round_3": 5462,
        "by_category": {
          "OPEN": {
            "round_1": 4494,
            "round_2": 4734,
            "round_3": 5462
          },
          "OBC": {
            "round_1": 11918,
            "round_2": 15637,
            "round_3": 16535
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 18523,
            "round_2": 27393,
            "round_3": null
          },
          "ST": {
            "round_1": 50749,
            "round_2": null,
            "round_3": null
          }
        }
      },
      "2025": {
        "round_1": 5330,
        "round_2": 5475,
        "round_3": 6630,
        "by_category": {
          "OPEN": {
            "round_1": 5330,
            "round_2": 5475,
            "round_3": 6630
          },
          "OBC": {
            "round_1": 12841,
            "round_2": 14311,
            "round_3": 17185
          },
          "EWS": {
            "round_1": 13645,
            "round_2": null,
            "round_3": 15555
          },
          "SC": {
            "round_1": 19392,
            "round_2": null,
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
        "round_2": 4252,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": 2721,
            "round_2": 4252,
            "round_3": null
          },
          "OBC": {
            "round_1": 10977,
            "round_2": 8166,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": 20785,
            "round_2": 26912,
            "round_3": null
          },
          "ST": {
            "round_1": 57588,
            "round_2": 65845,
            "round_3": null
          }
        }
      }
    },
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2024, 2025, 2026; PwD excluded).",
    "id": "WB-RGKMC-KOL"
  },
  {
    "college_id": "WB-RGMCH-RPH",
    "college_name": "Rampurhat Government Medical College & Hospital",
    "city": "Rampurhat",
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
            "round_1": 36053,
            "round_2": 37491,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "WB-RGMCH-RPH"
  },
  {
    "college_id": "WB-TGMCH-TML",
    "college_name": "Tamralipto Government Medical College & Hospital",
    "city": "Tamluk",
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
        "round_2": 13827,
        "round_3": null,
        "round_3_status": "Not Yet Done",
        "by_category": {
          "OPEN": {
            "round_1": null,
            "round_2": 13827,
            "round_3": null
          },
          "OBC": {
            "round_1": null,
            "round_2": 19463,
            "round_3": null
          },
          "EWS": {
            "round_1": null,
            "round_2": null,
            "round_3": null
          },
          "SC": {
            "round_1": null,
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
    "source_note": "Exact MCC Final Allotment AIQ MS General Surgery closing AIRs (2026; PwD excluded).",
    "id": "WB-TGMCH-TML"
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
