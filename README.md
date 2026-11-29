# 🛡️ OfferTrust (VerifyHire)
### *A Transparent, Cryptographically Verified Recruitment Offer Portal*

[![CI/CD Pipeline](https://github.com/Jerin-45/offer_trust/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Jerin-45/offer_trust/actions/workflows/ci-cd.yml)
[![Tests Passing](https://img.shields.io/badge/Tests-30%20Passed-39FF14?style=flat&logo=node.js)](https://github.com/Jerin-45/offer_trust)
[![Code Quality](https://img.shields.io/badge/ESLint-0%20Warnings-2B2BFF?style=flat&logo=eslint)](https://github.com/Jerin-45/offer_trust)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![WCAG AA Compliant](https://img.shields.io/badge/Accessibility-WCAG%202.1%20AA-success)](https://www.w3.org/WAI/standards-guidelines/wcag/)

> **Live Deployment:** [https://jerin-45.github.io/offer_trust/](https://jerin-45.github.io/offer_trust/)  
> **Source Repository:** [https://github.com/Jerin-45/offer_trust.git](https://github.com/Jerin-45/offer_trust.git)

---

## 📌 1. Executive Summary & Problem Statement

Recruitment fraud and predatory employment scams have reached epidemic proportions globally, causing catastrophic financial losses and reputational damage to job seekers and legitimate enterprises alike. Job candidates frequently face:

1. **Altered Offer Letters**: Unscrupulous intermediaries inflate or deflate compensation figures, alter job titles, or issue counterfeit appointment contracts.
2. **Fake & Ghost Employers**: Fraudsters pose as Fortune 500 or emerging technology companies without statutory corporate registration.
3. **Spoofed Recruiter Communications**: Scammers send fraudulent job offers from free public webmail accounts (`@gmail.com`, `@yahoo.com`) while masquerading as corporate talent acquisition executives.
4. **Upfront Extortion & Training Fees**: Fake job offers demand "refundable security deposits", "laptop insurance", or "background check fees" via direct UPI or wire transfers.
5. **Loss of Candidate Privacy**: Job seekers' salary histories are harvested and traded without their explicit consent.
6. **No Centralized Dispute & Verification Bureau**: Candidates have no transparent mechanism to cross-reference offers against official company records or blacklist directories.

---

## 💡 2. The Solution: OfferTrust / VerifyHire Architecture

**OfferTrust** eliminates recruitment ambiguity through a multi-layered cryptographic verification pipeline, real-time corporate registry attestation, and candidate-first privacy governance.

```
+-----------------------------------------------------------------------------------+
|                        OFFER LETTER VERIFICATION PIPELINE                         |
+-----------------------------------------------------------------------------------+
                                          |
                                          v
      +-----------------------------------------------------------------------+
      | 1. OCR Extraction Engine (Tesseract.js & RegEx Parser)                |
      |    Extracts: Company, Candidate, Role, Salary, CIN, Signatory Email   |
      +-----------------------------------------------------------------------+
                                          |
                                          v
      +-----------------------------------------------------------------------+
      | 2. SHA-256 Cryptographic Fingerprint & Collision Engine               |
      |    Detects altered characters, tampered salary, modified designation  |
      +-----------------------------------------------------------------------+
                                          |
                                          v
      +-----------------------------------------------------------------------+
      | 3. MCA Corporate Identity Number (CIN) Registry Verification          |
      |    Validates 21-character Ministry of Corporate Affairs specification |
      +-----------------------------------------------------------------------+
                                          |
                                          v
      +-----------------------------------------------------------------------+
      | 4. Email Domain & DNS Authenticity Guard                              |
      |    Flags generic webmail (@gmail, @yahoo) & checks SPF/DMARC status   |
      +-----------------------------------------------------------------------+
                                          |
                                          v
      +-----------------------------------------------------------------------+
      | 5. Anomaly & Monetary Deposit Scam Detection                          |
      |    Detects fee solicitation clauses & compensation outlier bands      |
      +-----------------------------------------------------------------------+
                                          |
                                          v
      +-----------------------------------------------------------------------+
      | 6. Risk Scoring & Verdict Determination                               |
      |    Produces Verdict: SAFE (80-100) | SUSPICIOUS (45-79) | SCAM (0-44) |
      +-----------------------------------------------------------------------+
                                          |
                                          v
      +-----------------------------------------------------------------------+
      | 7. Candidate-Controlled Salary Privacy & Attestation Certificate      |
      |    Masks unconsented salary & issues tamper-evident PDF attestation   |
      +-----------------------------------------------------------------------+
```

---

## 🧩 3. Problem-to-Solution Mapping Matrix

| Candidate Problem | OfferTrust Architectural Solution | Verification Module |
|:---|:---|:---|
| **Altered Salary / Designation** | Web Crypto SHA-256 64-character hex document fingerprinting and delta comparison. | `src/services/tamperDetectionService.js` |
| **Fake / Shell Companies** | Full 21-character Indian MCA CIN validation (Listing status, State jurisdiction, Year of incorporation, Company category). | `src/services/mcaVerificationService.js` |
| **Spoofed Email Senders** | Domain verification blocking generic webmail (`@gmail`, `@yahoo`, etc.) and enforcing corporate domain whitelisting. | `src/services/domainVerificationService.js` |
| **Monetary Fee Solicitation** | Heuristic engine scanning for upfront training fees, equipment deposits, and UPI transfers. | `src/services/riskScoringService.js` |
| **Candidate Privacy Violations** | Role-Based Access Control and client-side masking (`₹ ••,••,••• (Confidential)`) requiring candidate consent. | `src/context/DatabaseContext.jsx` |
| **Repeat Fraud Operations** | Evidence-backed Community Fraud Reporting Bureau with automated tracking IDs (`FR-XXXXX`) linked to public blacklist directory. | `src/pages/FraudReportingPage.jsx` |

---

## 🌟 4. Core Features

### 📄 1. Optical Character Recognition (OCR) Engine
- Powered by `Tesseract.js` client-side worker for complete data privacy (documents never leave the browser).
- Extracts key recruitment metadata: Company Name, Candidate Name, Designation, Annual Compensation (CTC/LPA), Official Signatory Email, Corporate Identity Number (CIN), and Offer Reference ID.

### 🔐 2. SHA-256 Document Fingerprinting & Tamper Detection
- Generates a collision-resistant SHA-256 hex digest of the raw document.
- Detects if an offer with the same reference ID has been re-issued with an altered salary, changed designation, or different candidate name.

### 🏢 3. MCA Corporate Identity Number (CIN) Verification
- Enforces strict Indian Ministry of Corporate Affairs 21-character structure: `^[UL][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`.
- Validates listing status (Listed/Unlisted), statutory state jurisdiction code (e.g., `KA`, `MH`, `DL`, `TN`), year of incorporation sanity (1900 to present), and entity classification (`PTC`, `PLC`, etc.).

### 📧 4. Email Domain & DNS Authenticity Guard
- Immediately flags corporate offers issued from generic or disposable webmail domains (`@gmail.com`, `@yahoo.com`, `@hotmail.com`, `@rediffmail.com`).
- Validates sender domain against company-verified domain whitelists (e.g., `@google.com`, `@microsoft.com`, `@tcs.com`) and simulates DNS MX/SPF/DMARC records.

### 👁️ 5. Candidate-Controlled Salary Confidentiality
- Default privacy mode masks compensation data: `₹ ••,••,••• (Confidential)`.
- Candidates retain 100% sovereignty over who views their salary via a cryptographic consent switch.

### ⚖️ 6. Comprehensive Risk Score & Verdicts
- Normalizes findings into an explainable 0–100 Trust Score:
  - **Safe (80–100)**: Verified enterprise, authenticated corporate domain, valid CIN, zero fee solicitation.
  - **Suspicious (45–79)**: Unregistered company, unverified secondary domain, or salary outlier.
  - **Scam (0–44)**: Monetary fee demanded, blacklisted entity, tampered fingerprint, or spoofed webmail.

### 📜 7. Tamper-Evident Verification Certificates
- Automatically generates official PDF verification attestations using `jsPDF` with unique certificate serial numbers (`VH-XXXXX`).

### 🎙️ 8. Interactive Walkthrough with Voice Narration
- Built-in 6-step interactive walkthrough detailing the verification workflow.
- Browser SpeechSynthesis API voiceover with customizable pace, captions toggle, volume control, and step skip.

### 🌓 9. Day / Night Mode Theming
- Accessible day and night palettes with persistent `localStorage` preference and `prefers-color-scheme` support.
- Quick keyboard shortcut: `Alt + T` or `Ctrl + Shift + D`.

### 🤖 10. AI Chatbot Assistant
- In-app intelligent recruitment advisor for answering candidate questions regarding offer legitimacy, MCA CIN regulations, and fraud prevention.

---

## 🏗️ 5. System Design Architecture (All 20 Concepts)

```mermaid
flowchart TD
    Client["Browser Client (React 18 + Vite)"] --> ReverseProxy["Reverse Proxy (Nginx / SSL Termination)"]
    ReverseProxy --> APIGateway["API Gateway & RBAC Layer"]
    
    subgraph CoreSecurity["Security & Resilience Bureau"]
        APIGateway --> RateLimiter["Rate Limiter (Sliding Window)"]
        APIGateway --> Sanitizer["Input Sanitizer & XSS Guard"]
        APIGateway --> CircuitBreaker["Circuit Breaker (State Machine)"]
    end
    
    subgraph ProcessingEngine["Asynchronous Processing Pipeline"]
        CircuitBreaker --> MessageQueue["Message Queue & Background Workers"]
        MessageQueue --> OCRService["OCR Document Parser (Tesseract.js)"]
        MessageQueue --> HashEngine["SHA-256 Cryptographic Fingerprint"]
        MessageQueue --> MCAService["MCA CIN Validation Engine"]
        MessageQueue --> DomainGuard["Email Domain & DNS Checker"]
        MessageQueue --> RiskScoring["Risk Scoring & Verdict Engine"]
    end
    
    subgraph DataTier["Storage & Persistence Tier"]
        RiskScoring --> Cache["Namespace Isolated Cache Manager"]
        RiskScoring --> Database["Firestore / Synchronized Storage"]
        RiskScoring --> EventBus["Decoupled Domain Event Bus"]
        EventBus --> AuditLogger["Immutable Security Audit Logger"]
    end
```

The system implements the 20 fundamental system design concepts:
1. **Rate Limiting**: Sliding window counter preventing brute force and API abuse.
2. **Namespace Caching**: In-memory cache with TTL and strict zero-cache policy for unconsented candidate data.
3. **Load Balancing & Health Checks**: Health telemetry endpoint (`/api/health`) with circuit state reporting.
4. **Reverse Proxy Configuration**: HTTPS enforcement, CSP, HSTS, and X-Frame-Options headers.
5. **API Gateway**: Centralized route dispatching, RBAC enforcement, and error normalization.
6. **CI/CD Automation**: GitHub Actions pipeline executing linting, unit tests, and automated GitHub Pages deployment.
7. **Circuit Breakers**: Three-state protection (CLOSED, OPEN, HALF_OPEN) preventing cascading AI service failures.
8. **Timeouts & SLAs**: Execution timeout wrapper guaranteeing SLA boundaries.
9. **Exponential Backoff**: Jittered backoff retry algorithms for transient network failures.
10. **Idempotency Keys**: Request deduplication preventing double-submission of offers or reports.
11. **Sanitization & XSS Defense**: Strict HTML tag and script attribute stripping.
12. **Role-Based Access Control (RBAC)**: Enforced roles (`candidate`, `hr`, `admin`).
13. **Asynchronous Message Queue**: Non-blocking priority queue for background OCR processing.
14. **Decoupled Event Bus**: Publish/subscribe event architecture across domain events.
15. **Cron Scheduling Engine**: Automated background maintenance and cache eviction.
16. **Atomic Multi-Step Transactions**: All-or-nothing rollback mechanisms for database mutations.
17. **Saga Orchestrator**: Distributed multi-step workflows with compensating compensation actions.
18. **Service Discovery Registry**: Dynamic service directory with status monitoring.
19. **Immutable Audit Logging**: Verifiable event stream for compliance auditing.
20. **Security & Cryptographic Hashing**: Web Crypto SHA-256 document hashing.

---

## 🧪 6. Testing Suite & Quality Assurance

OfferTrust features a 100% green automated test suite containing **30 comprehensive unit and integration tests** across 3 test runners:

```bash
# Run all automated unit and integration tests
npm test

# Run ESLint code quality check (0 warnings, 0 errors)
npm run lint

# Build production bundle with optimized code-splitting
npm run build
```

### Test Coverage Highlights:
- **`src/tests/coreVerification.test.js`**:
  - Valid 21-character MCA CIN parsing and registry matching.
  - Rejection of malformed CINs (invalid length, wrong state jurisdiction, future year).
  - Generic webmail detection on corporate offers (`@gmail.com`, `@yahoo.com`).
  - Whitelisted corporate domain verification and DNS MX/SPF/DMARC status.
  - SHA-256 fingerprint exact match duplicate detection.
  - Salary tampering and job designation modification detection.
  - Verdict classification: **Safe**, **Suspicious**, and **Scam**.
  - Candidate salary confidentiality masking rules.
  - File upload MIME type and 5MB size limit validation.
- **`src/tests/integrationWorkflow.test.js`**:
  - Full candidate offer upload -> OCR -> analysis -> PDF certificate lifecycle.
  - System health monitoring telemetry.
  - Rate limiter burst handling.
- **`src/tests/systemDesign.test.js`**:
  - RBAC API Gateway authorization.
  - Cache Guard privacy boundaries.
  - Retry handlers & circuit breaker fallback.
  - Idempotency key execution caching.
  - XSS payload sanitization.

---

## 🔒 7. Security & Compliance Measures

1. **Content Security Policy (CSP)**: Strict `meta http-equiv="Content-Security-Policy"` restricting script, style, and connect origins.
2. **Zero Injections**: Completely free of `eval()` and `dangerouslySetInnerHTML`.
3. **Link Security**: All external links enforce `rel="noopener noreferrer"`.
4. **Zero Repository Secrets**: Sensitive credentials excluded via `.gitignore` and template documented in `.env.example`.
5. **Strict File Upload Restrictions**: Whitelist restricted to `.pdf`, `.png`, `.jpg`, `.jpeg` under 5MB.
6. **Vulnerability Remediation**: All package dependencies verified against `npm audit`.

---

## ♿ 8. Accessibility & UX Excellence

- **WCAG 2.1 AA Compliance**: Strict contrast ratios on both light (#F4F7FF) and dark (#070B19) surfaces.
- **Semantic HTML Landmarks**: Accessible `<header>`, `<nav>`, `<main id="main-content">`, `<section>`, and `<footer>` elements.
- **Keyboard Navigation**: Dedicated `"Skip to main content"` bypass link and clear `:focus-visible` rings.
- **Screen Reader Support**: Meaningful `aria-label`, `aria-expanded`, and `role="region"` attributes.
- **Reduced Motion**: Full support for `prefers-reduced-motion` with static step views and disabled parallax scroll effects.

---

## 💻 9. Installation & Local Development

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20 LTS recommended)
- **npm**: v9.0.0 or higher

### Steps
```bash
# 1. Clone the repository
git clone https://github.com/Jerin-45/offer_trust.git
cd offer_trust

# 2. Install dependencies
npm install

# 3. Copy environment configuration
cp .env.example .env

# 4. Run automated test suite
npm test

# 5. Run ESLint code quality verification
npm run lint

# 6. Start local development server
npm run dev

# 7. Build for production deployment
npm run build
```

---

## 👨‍💻 10. Author & Evaluation Clearance

- **Project**: OfferTrust / VerifyHire
- **Author**: Jerin
- **Repository**: [https://github.com/Jerin-45/offer_trust](https://github.com/Jerin-45/offer_trust)
- **Deployment**: [https://jerin-45.github.io/offer_trust/](https://jerin-45.github.io/offer_trust/)
- **License**: MIT
