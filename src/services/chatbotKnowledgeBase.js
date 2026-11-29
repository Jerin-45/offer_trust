/**
 * VerifyHire AI Knowledge Base & Semantic Query Engine
 * Provides intelligent, context-rich responses and direct navigation actions
 * for all website-related questions.
 */

export const INITIAL_GREETING = {
  id: 'welcome',
  sender: 'ai',
  text: `Hello! 👋 I'm **VerifyHire AI**, your intelligent recruitment security assistant.

I can answer any question about our verification engine, spotting scam offers, uploading documents, or navigating this portal.

**What would you like to explore?**`,
  actions: [
    { label: '🔍 How to verify an offer?', query: 'How does offer verification work?' },
    { label: '⚠️ Spotting fake offers', query: 'What are the warning signs of a fake offer letter?' },
    { label: '📤 Upload an offer letter', path: '/upload-offer' },
    { label: '🔒 Candidate salary privacy', query: 'How does salary privacy and consent work?' },
    { label: '🚨 Report recruitment fraud', path: '/fraud-reporting' }
  ],
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
};

export const QUICK_SUGGESTIONS = [
  'How does offer verification work?',
  'What are fake offer warning signs?',
  'How do I upload an offer letter?',
  'How does salary privacy work?',
  'How do I report recruitment fraud?',
  'What are the Admin login credentials?',
  'How does MCA CIN validation work?',
  'How do I switch Night Mode?'
];

const KNOWLEDGE_TOPICS = [
  {
    id: 'verification_process',
    keywords: [
      'how to verify', 'verification work', 'how does verification', 'process',
      'steps', 'algorithm', 'pipeline', 'checks', 'what is verified', 'confidence score'
    ],
    answer: `VerifyHire utilizes a **5-stage forensic verification pipeline** to evaluate recruitment offers:

1. **Document Ingestion & Validation**: Verifies document format (PDF, JPG, PNG, TXT) and ensures size is under 10MB.
2. **Cryptographic SHA-256 Hashing**: Generates an immutable, collision-resistant 256-bit hash. Any byte alteration completely changes this fingerprint.
3. **Optical Entity Extraction (OCR)**: Parses company name, Corporate CIN, candidate recipient, designation, CTC compensation, and joining date.
4. **Corporate Cross-Validation**: Cross-checks corporate domain DNS records (eradicating generic webmail spoofs like \`@gmail.com\`) and validates Ministry of Corporate Affairs (MCA) registration status.
5. **Calibrated Confidence Score**: Generates a 0–100% score categorized as **Verified Genuine**, **Needs Manual Review**, or **Suspicious**.`,
    actions: [
      { label: '🚀 Test Instant Verification', path: '/verify-offer' },
      { label: '📤 Upload an Offer', path: '/upload-offer' },
      { label: '📘 Learn More on How It Works', path: '/how-it-works' }
    ],
    followUps: [
      'What are fake offer warning signs?',
      'How does SHA-256 hashing work?',
      'What is MCA CIN verification?'
    ]
  },
  {
    id: 'fake_offer_warning_signs',
    keywords: [
      'fake', 'scam', 'fraud', 'warning signs', 'red flags', 'spotting fake',
      'suspicious', 'deposit', 'laptop fee', 'training fee', 'counterfeit'
    ],
    answer: `Here are the top **red flags** that indicate a counterfeit or fraudulent offer letter:

- 💸 **Upfront Payment Demands**: Legitimate enterprises **NEVER** ask for refundable laptop deposits, caution money, medical exam fees, or training charges.
- 📧 **Generic Webmail Addresses**: Genuine recruiters email from official corporate domains (e.g. \`@google.com\`, \`@tcs.com\`), never generic freemail like \`@gmail.com\`, \`@yahoo.com\`, or \`@outlook.com\`.
- 🏢 **Unverifiable Corporate CIN**: Absence of a valid Ministry of Corporate Affairs (MCA) 21-digit Corporate Identity Number.
- 🔀 **Altered Salary Figures**: Forgers often tamper with compensation or designation lines, creating SHA-256 collisions or optical anomalies.
- ⏳ **Urgent Coercive Deadlines**: Pressure to transfer money within 24–48 hours to "reserve" a job seat.`,
    actions: [
      { label: '🚨 Report a Problem or Scam', path: '/fraud-reporting' },
      { label: '🛑 View Public Blacklist Directory', path: '/blacklist-directory' },
      { label: '🧪 Test Suspicious Offer Preset', path: '/upload-offer?preset=sample-forged-tcs' }
    ],
    followUps: [
      'How do I report recruitment fraud?',
      'What is the Blacklist Directory?',
      'How to verify an offer?'
    ]
  },
  {
    id: 'upload_instructions',
    keywords: [
      'how to upload', 'upload offer', 'upload letter', 'file format', 'file size',
      'preset', 'test offer', 'sample offer', 'drag and drop', 'supported files'
    ],
    answer: `Uploading an offer letter to VerifyHire is fast and secure:

- **Supported Formats**: Official PDF documents, scans/images (\`.png\`, \`.jpg\`, \`.jpeg\`), or text files (\`.txt\`).
- **File Limit**: Maximum 10 MB per file.
- **Upload Methods**: Drag & drop your file directly into the upload area or click **Browse Files on Device**.
- **Instant Test Presets**: You can also test the platform with one click using our pre-loaded samples:
  - 🟢 **Genuine Google Offer**: Demonstrates valid corporate DNS and high confidence.
  - 🔴 **Suspicious Forged TCS Offer**: Demonstrates fee extortion and freemail spoof detection.
  - 🟡 **Duplicate Detection Check**: Demonstrates SHA-256 collision alerts.`,
    actions: [
      { label: '📤 Open Upload Portal', path: '/upload-offer' },
      { label: '🧪 Test Genuine Google Sample', path: '/upload-offer?preset=sample-genuine-google' },
      { label: '🧪 Test Suspicious TCS Sample', path: '/upload-offer?preset=sample-forged-tcs' }
    ],
    followUps: [
      'How does salary privacy work?',
      'How does SHA-256 hashing work?',
      'What happens if my offer is a duplicate?'
    ]
  },
  {
    id: 'salary_privacy_consent',
    keywords: [
      'salary', 'privacy', 'consent', 'ctc', 'mask', 'confidential',
      'compensation', 'hide salary', 'zero knowledge', 'permission'
    ],
    answer: `VerifyHire follows a strict **Candidate-First Privacy Architecture**:

- **Zero-Knowledge CTC**: Your verified compensation is stored securely with candidate-level encryption switches.
- **Masked by Default**: If an HR recruiter searches for your profile or background check, your salary is automatically masked (displayed as \`₹ ••,••,••• LPA\`).
- **One-Click Consent Toggle**: You can enable or disable third-party recruiter compensation disclosure with a simple toggle on your **Candidate Dashboard** or **Privacy Settings**.
- **Instant Revocation**: You can revoke access at any time with immediate cryptographic enforcement.`,
    actions: [
      { label: '🔒 Manage Salary Privacy Settings', path: '/privacy-settings' },
      { label: '📊 View Candidate Dashboard', path: '/candidate-dashboard' }
    ],
    followUps: [
      'Who can see my uploaded offer letters?',
      'How do HR recruiters verify my offer?',
      'How does offer verification work?'
    ]
  },
  {
    id: 'fraud_reporting',
    keywords: [
      'report fraud', 'report scam', 'file complaint', 'report problem',
      'tracking id', 'incident', 'evidence', 'my reports', 'investigation'
    ],
    answer: `If you encountered a recruitment scam, you can file an official incident report:

1. Navigate to the **Fraud Reporting Portal** (\`/fraud-reporting\`).
2. Provide incident details across our 10 structured fields (Company Name, Recruiter Name, Email, Job Role, Description, Incident Date).
3. Attach digital evidence such as payment receipts, WhatsApp screenshots, or counterfeit PDF files (up to 10 MB).
4. Upon submission, you will receive a unique **Report Tracking ID** (e.g. \`REP-2026-XXXX\`).
5. Track progress in real-time on your **My Reports** page as administrators review evidence and coordinate corporate rebuttals.`,
    actions: [
      { label: '🚨 Report Recruitment Fraud', path: '/fraud-reporting' },
      { label: '📋 View My Submitted Reports', path: '/my-reports' },
      { label: '🛑 Browse Blacklist Directory', path: '/blacklist-directory' }
    ],
    followUps: [
      'What is the Blacklist Directory?',
      'What are fake offer warning signs?',
      'How does the Admin review reports?'
    ]
  },
  {
    id: 'blacklist_directory',
    keywords: [
      'blacklist', 'blacklisted', 'scam consultancies', 'appeals',
      'banned companies', 'fake recruiters', 'fraud registry', 'directory'
    ],
    answer: `The **Blacklist Directory** is VerifyHire's publicly accessible registry of verified fraudulent recruitment agencies, scam consultancies, and imposter domains:

- **Strict Evidence Standard**: No entity is blacklisted based on unsubstantiated claims. Listings require corroborated evidence (banking mule logs, counterfeit documents, or police FIR records).
- **Transparency**: Each blacklist record includes the entity name, registration status, scam category, date blacklisted, and forensic notes.
- **Due Process Appeals**: Entities have a formal appeal mechanism where corporate legal representatives can submit rebuttal evidence for administrative review.`,
    actions: [
      { label: '🛑 Open Blacklist Directory', path: '/blacklist-directory' },
      { label: '🚨 Submit Fraud Report', path: '/fraud-reporting' }
    ],
    followUps: [
      'How to report a scam consultancy?',
      'What are fake offer warning signs?',
      'How do I verify an employer?'
    ]
  },
  {
    id: 'user_roles',
    keywords: [
      'roles', 'role', 'candidate vs hr', 'personas', 'admin vs hr',
      'who can use', 'account types', 'permissions', 'rbac'
    ],
    answer: `VerifyHire provides dedicated portals tailored to three specific roles:

1. **Candidate**:
   - Upload & verify offer letters.
   - Control salary disclosure consent switches.
   - Report recruitment scams and track investigation timelines.
   - Download official cryptographic Verification Certificates.

2. **HR / Verified Enterprise**:
   - Upload authentic corporate offer letter templates to the registry.
   - Cross-check lateral hire previous offer validity (respecting candidate consent).
   - Register MCA Corporate Identity Numbers (CIN) to earn the **Verified Enterprise Badge**.
   - Issue official disclaimers and corporate rebuttals against scammers impersonating their brand.

3. **Admin Trust Bureau**:
   - Master triage of fraud complaints and evidence review.
   - Approve or reject corporate registration applications.
   - Maintain the public Blacklist Directory and manage appeals.
   - Monitor system health, rate limits, and cryptographic audit logs.`,
    actions: [
      { label: '👤 Candidate Hub', path: '/candidate-dashboard' },
      { label: '🏢 HR & Enterprise Desk', path: '/hr-dashboard' },
      { label: '🛡️ Admin Trust Bureau', path: '/admin-dashboard' }
    ],
    followUps: [
      'What are the Admin login credentials?',
      'How do I register a company?',
      'How does salary privacy work?'
    ]
  },
  {
    id: 'admin_credentials',
    keywords: [
      'admin login', 'admin password', 'admin credentials', 'admin access',
      'master login', 'demo admin', 'how to login as admin'
    ],
    answer: `For system governance and demonstration, the dedicated **Master Admin** credentials are:

- **Admin User ID**: \`admin@offertrust.org\`
- **Master Password**: \`Admin@OfferTrust2026!\`
- **Access Level**: Level 4 Master Clearance

You can click **⚡ Auto-Fill Specific Admin Credentials** on the Login Page to authenticate instantly!`,
    actions: [
      { label: '🔐 Go to Login Page', path: '/login?role=admin' },
      { label: '🛡️ Admin Console', path: '/admin-dashboard' },
      { label: '📋 Admin Reports Triage', path: '/admin-reports' }
    ],
    followUps: [
      'What can the Admin do?',
      'What are the user roles on the platform?',
      'How does report triage work?'
    ]
  },
  {
    id: 'mca_verification',
    keywords: [
      'mca', 'cin', 'company verification', 'corporate registry',
      'ministry of corporate affairs', 'trust score', 'verified enterprise'
    ],
    answer: `**MCA Corporate Verification** connects VerifyHire to corporate incorporation records:

- **CIN (Corporate Identity Number)**: A unique 21-digit alphanumeric identifier assigned by the Ministry of Corporate Affairs (e.g. \`L22210MH1995PLC084781\` for TCS).
- **Verified Enterprise Badge**: Awarded to registered corporations after successful domain DNS validation and official signatory matching.
- **Trust Score**: Evaluated on a 0–100 scale factoring incorporation age, dispute history, and response speed to imposter scam advisories.`,
    actions: [
      { label: '🏢 Company Verification Portal', path: '/company-verification' },
      { label: '📊 HR Enterprise Dashboard', path: '/hr-dashboard' }
    ],
    followUps: [
      'How does offer verification work?',
      'How to register a company?',
      'What are fake offer warning signs?'
    ]
  },
  {
    id: 'sha256_fingerprint',
    keywords: [
      'sha-256', 'hash', 'hashing', 'fingerprint', 'cryptographic',
      'duplicate check', 'immutable', 'tamper'
    ],
    answer: `**SHA-256 (Secure Hash Algorithm 256-bit)** is the cryptographic foundation of VerifyHire:

- **One-Way Mathematical Hash**: Takes all bytes of an uploaded document and produces a unique 64-character hexadecimal fingerprint.
- **Tamper Evident**: Even changing a single period, comma, or salary figure produces a completely different hash string.
- **Collision Detection**: If the exact same document has been issued to multiple candidates or submitted under conflicting names, VerifyHire instantly flags a **Duplicate Collision**.
- **Zero Document Leakage**: Documents can be verified for authenticity without revealing sensitive underlying text.`,
    actions: [
      { label: '🔍 Test Duplicate Check Preset', path: '/upload-offer?preset=sample-duplicate-check' },
      { label: '📘 Read Technical Architecture', path: '/system-architecture' }
    ],
    followUps: [
      'How does offer verification work?',
      'What are the 20 system concepts?',
      'How does salary privacy work?'
    ]
  },
  {
    id: 'night_mode',
    keywords: [
      'night mode', 'dark mode', 'theme', 'switch theme', 'light mode',
      'colors', 'dark theme', 'black mode'
    ],
    answer: `VerifyHire includes a complete, high-contrast **Night Mode (Dark Mode)**:

- **How to Toggle**: Click the **Sun ☀️ / Moon 🌙** button in the top navigation bar.
- **Mobile Devices**: Open the mobile menu drawer to toggle the Night Mode switch.
- **Color Palette**: Midnight Black & Deep Navy (\`#070B19\` & \`#0A1128\`) with luminous Royal-Blue (\`#2B2BFF\`) and Electric Neon-Green (\`#39FF14\`) accents.
- **Persistence**: Your preference is saved in your browser's \`localStorage\`, so your choice remains intact across page reloads.`,
    actions: [
      { label: '🏠 Go to Homepage', path: '/' },
      { label: '🎨 Explore Services Suite', path: '/services' }
    ],
    followUps: [
      'What are the design colors of VerifyHire?',
      'How does offer verification work?'
    ]
  },
  {
    id: 'system_architecture_20_concepts',
    keywords: [
      'system concepts', '20 concepts', 'architecture', 'telemetry',
      'rate limiter', 'circuit breaker', 'sanitizer', 'audit log', 'engineering'
    ],
    answer: `VerifyHire is engineered according to **20 Enterprise System Design Concepts**:

1. **API Gateway & RBAC**: Strict role enforcement for Candidate, HR, and Admin.
2. **Rate Limiting**: Sliding-window algorithm preventing brute-force document uploads.
3. **Input Sanitization**: Multi-layer XSS defense and dangerous script removal.
4. **Circuit Breakers**: Graceful failover protection during external registry outages.
5. **Cryptographic SHA-256 Hashing**: Tamper-proof fingerprinting for document integrity.
6. **Zero-Knowledge Salary Masking**: Cryptographic consent switches protecting candidate CTC.
7. **Idempotency Safeguards**: Prevents duplicate transactions on network resubmissions.
8. **Transient Retry Handlers**: Exponential backoff for transient connection retries.
9. **Tamper-Evident Audit Trails**: Immutable log records tracking all verification events.
10. **And 11 more enterprise security modules**!`,
    actions: [
      { label: '⚡ View 20 System Concepts Console', path: '/system-architecture' },
      { label: '📜 View Verification Audit Trail', path: '/verification-history' }
    ],
    followUps: [
      'How does SHA-256 hashing work?',
      'How does rate limiting work?',
      'What are the user roles on VerifyHire?'
    ]
  },
  {
    id: 'pricing_plans',
    keywords: [
      'price', 'pricing', 'cost', 'plans', 'free', 'is it free',
      'subscription', 'pro', 'enterprise shield'
    ],
    answer: `VerifyHire offers transparent, role-focused pricing tiers:

- 🟢 **Candidate Basic (Forever Free - ₹ 0)**:
  - Instant SHA-256 offer letter hashing.
  - Optical entity extraction (OCR).
  - Domain and freemail spoof screening.
  - Candidate-controlled salary consent switches.
  - Official downloadable Verification Certificates.
  - Anonymous scam reporting desk.

- 🔵 **HR Pro Verified (₹ 3,999 / mo billed annually)**:
  - Verified Enterprise Badge & corporate registry listing.
  - Automated brand impersonation alerts.
  - Lateral hire previous offer cross-checks.
  - Corporate disclaimer & rebuttal issuance desk.

- 🛡️ **Enterprise Shield (₹ 11,999 / mo)**:
  - Dedicated compliance officer, ATS/HRIS webhook connectors, and 99.9% uptime SLA.`,
    actions: [
      { label: '💳 View Pricing Details', path: '/services#pricing' },
      { label: '🚀 Verify Free Offer Now', path: '/upload-offer' }
    ],
    followUps: [
      'Is VerifyHire really free for job seekers?',
      'How do companies get verified?',
      'How to verify an offer?'
    ]
  },
  {
    id: 'greetings_identity',
    keywords: [
      'hello', 'hi', 'hey', 'who are you', 'what are you', 'help',
      'what can you do', 'good morning', 'good afternoon', 'good evening', 'about you'
    ],
    answer: `Hello! 👋 I am **VerifyHire AI**, your dedicated recruitment security assistant.

I can guide you through:
- **Verifying Offer Letters**: Validating authenticity via SHA-256 hashing & OCR.
- **Detecting Scams**: Spotting fake consultation letters and fee demands.
- **Candidate Privacy**: Masking or sharing your CTC compensation securely.
- **Incident Reporting**: Filing complaints with evidence and tracking resolution.
- **Navigating VerifyHire**: Finding dashboards, tools, directories, and demo accounts.

How may I assist you today?`,
    actions: [
      { label: '🔍 How does verification work?', query: 'How does offer verification work?' },
      { label: '⚠️ Warning signs of fake offers', query: 'What are fake offer warning signs?' },
      { label: '📤 Upload an offer letter', path: '/upload-offer' },
      { label: '🛡️ Admin demo credentials', query: 'What are the Admin login credentials?' }
    ],
    followUps: [
      'How do I upload an offer letter?',
      'What are the Admin login credentials?',
      'How to report recruitment fraud?'
    ]
  }
];

/**
 * Intelligent matcher that evaluates user input against the knowledge base
 */
export function getAIResponse(userInput) {
  if (!userInput || !userInput.trim()) {
    return {
      text: "I didn't quite catch that. Could you please rephrase or pick one of the recommended topics below?",
      actions: [
        { label: '🔍 How to verify an offer?', query: 'How does offer verification work?' },
        { label: '⚠️ Spot fake offers', query: 'What are fake offer warning signs?' },
        { label: '📤 Upload an offer', path: '/upload-offer' }
      ],
      followUps: QUICK_SUGGESTIONS.slice(0, 3)
    };
  }

  const query = userInput.toLowerCase().trim();

  // Score each topic based on matching keywords
  let bestMatch = null;
  let highestScore = 0;

  for (const topic of KNOWLEDGE_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (query.includes(kw)) {
        score += kw.length; // weight longer phrases higher
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = topic;
    }
  }

  if (bestMatch && highestScore > 0) {
    return {
      text: bestMatch.answer,
      actions: bestMatch.actions || [],
      followUps: bestMatch.followUps || QUICK_SUGGESTIONS.slice(0, 3)
    };
  }

  // Fallback response with helpful guide
  return {
    text: `I'm happy to help with that! Here is what you can do on **VerifyHire**:

- **Verify an Offer**: Check if an offer letter is genuine using mathematical SHA-256 hashing and MCA registry checks.
- **Detect Scams**: Review common red flags like laptop deposit demands or unauthorized recruiters.
- **Candidate Privacy**: Control whether hiring recruiters can view your verified CTC.
- **Report Fraud**: Submit a complaint with evidence and track investigation progress.

Could you specify which of these you would like to know more about?`,
    actions: [
      { label: '🔍 Verification Workflow', query: 'How does offer verification work?' },
      { label: '⚠️ Scam Red Flags', query: 'What are fake offer warning signs?' },
      { label: '📤 Upload Offer', path: '/upload-offer' },
      { label: '🚨 Report Fraud', path: '/fraud-reporting' }
    ],
    followUps: [
      'How do I upload an offer letter?',
      'How does salary privacy work?',
      'What are the Admin login credentials?'
    ]
  };
}
