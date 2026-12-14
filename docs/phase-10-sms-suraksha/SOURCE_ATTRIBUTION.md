# Source Attribution & Migration Analysis

## Original Source Repository
- **Project Name:** Fake SMS Detection System
- **Repository URL:** `https://github.com/securitywithhem/Fake-SMS-Detection-System.git`
- **Inspected Commit SHA:** `f66092f6ba77d683233c2eff301e4899ba541e5c`
- **Author Attribution:** Hem Nikesh Gabhawala (`Hem Gabhawala <163339687+securitywithhem@users.noreply.github.com>`)
- **Source File Inspected:** `Fake Sms Detection System/final_script.py` (126 lines) and `README.md` (118 lines)
- **License Status:** `README.md` states MIT License; no standalone `LICENSE` file is present in commit `f66092f6ba77d683233c2eff301e4899ba541e5c`.

## Original Rules Inventoried (`final_script.py`)

### 1. `GOVERNMENT_KEYWORDS` (18 substring rules on `message.lower()`)
| Rule ID | Keyword | Original Match Semantics |
|---|---|---|
| `ORIG-KW-01` | `aadhaar` | Substring in `message.lower()` |
| `ORIG-KW-02` | `pan card` | Substring in `message.lower()` |
| `ORIG-KW-03` | `income tax` | Substring in `message.lower()` |
| `ORIG-KW-04` | `gst` | Substring in `message.lower()` |
| `ORIG-KW-05` | `epf` | Substring in `message.lower()` |
| `ORIG-KW-06` | `pm kisan` | Substring in `message.lower()` |
| `ORIG-KW-07` | `pmjay` | Substring in `message.lower()` |
| `ORIG-KW-08` | `uidai` | Substring in `message.lower()` |
| `ORIG-KW-09` | `itr` | Substring in `message.lower()` |
| `ORIG-KW-10` | `seva kendra` | Substring in `message.lower()` |
| `ORIG-KW-11` | `kyc` | Substring in `message.lower()` |
| `ORIG-KW-12` | `upi` | Substring in `message.lower()` |
| `ORIG-KW-13` | `bank` | Substring in `message.lower()` |
| `ORIG-KW-14` | `neft` | Substring in `message.lower()` |
| `ORIG-KW-15` | `rtgs` | Substring in `message.lower()` |
| `ORIG-KW-16` | `voter id` | Substring in `message.lower()` |
| `ORIG-KW-17` | `pf withdrawal` | Substring in `message.lower()` |
| `ORIG-KW-18` | `tax refund` | Substring in `message.lower()` |

### 2. `SCAM_PATTERNS` (6 regex rules via `re.search(pattern, msg_lower)`)
| Rule ID | Python Pattern | Semantics & Notes |
|---|---|---|
| `ORIG-RX-01` | `\b(verify\|update\|reactivate)\b.*\b(aadhaar\|pan\|kyc)\b` | Single-line (`.*` does not cross `\n`), case-insensitive via `msg_lower` |
| `ORIG-RX-02` | `\b(won\|winner\|prize\|reward)\b.*\b(gov\|government\|india)\b` | Single-line, case-insensitive via `msg_lower` |
| `ORIG-RX-03` | `\b(urgent\|immediate)\b.*\b(action\|response)\b` | Single-line, case-insensitive via `msg_lower` |
| `ORIG-RX-04` | `\b(otp\|password\|pin)\b.*\b(share\|provide\|enter)\b` | Single-line, case-insensitive via `msg_lower` |
| `ORIG-RX-05` | `\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b` | Aadhaar-like 12-digit number |
| `ORIG-RX-06` | `\b[A-Z]{5}\d{4}[A-Z]{1}\b` | **Original Python Defect:** `re.search` runs against `msg_lower`, so uppercase `[A-Z]` never matches in `final_script.py`. Fixed in Digital Saathi enhanced engine with case-insensitive `/i` flag while preserving original parity mode for `ORIG-RX-06` testing. |

### 3. Original Classification & Recommendations
- Binary classification: `bool(matched_patterns)` -> `FAKE` vs `legitimate`.
- Category mapping (`analyze_message_type`): `financial` (`bank`, `upi`, `account`, `money`, `payment`), `identity` (`aadhaar`, `pan`, `voter`, `identity`), fallback `general`.
- False-positive risks in original: substring matching (`gst` in `august`, `itr` in `litre`) and flagging any message mentioning `bank`, `upi`, `otp`, or `aadhaar` even in legitimate alerts.
- Unicode/multilingual limitations in original: English-only lowercase matching; no Hindi/Gujarati support; no URL analysis; no ReDoS input length guard.
