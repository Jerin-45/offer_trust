// Initial Seed Database for OfferTrust
// Transparent and Verified Recruitment Offer Portal

export const INITIAL_COMPANIES = [
  {
    id: 'comp-google',
    name: 'Google India Pvt Ltd',
    legalName: 'Google India Private Limited',
    cin: 'U72900KA2003PTC033028',
    domain: 'google.com',
    allowedDomains: ['google.com', 'alphabet.com'],
    authorizedEmail: 'recruitment-india@google.com',
    industry: 'Technology & Cloud',
    headquarters: 'Bengaluru, Karnataka, India',
    verificationStatus: 'verified', // 'verified', 'pending', 'rejected'
    verifiedAt: '2024-01-15T10:30:00Z',
    trustScore: 99,
    badge: 'Tier-1 Enterprise Verified',
    authorizedSignatories: [
      { name: 'Sundar P.', designation: 'Authorized HR Officer', email: 'sundar-hr@google.com' },
      { name: 'Ananya Deshmukh', designation: 'Head of Talent Acquisition', email: 'ananya.d@google.com' }
    ],
    offerIdPrefix: 'GOOG-IN-',
    website: 'https://careers.google.com',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=120&q=80',
    documentsSubmitted: ['Certificate of Incorporation', 'GST Registration', 'Authorized HR Signatory Resolution']
  },
  {
    id: 'comp-microsoft',
    name: 'Microsoft India',
    legalName: 'Microsoft Corporation (India) Private Limited',
    cin: 'U72200DL1988PTC031238',
    domain: 'microsoft.com',
    allowedDomains: ['microsoft.com'],
    authorizedEmail: 'careers-india@microsoft.com',
    industry: 'Enterprise Software & Cloud',
    headquarters: 'Hyderabad, Telangana, India',
    verificationStatus: 'verified',
    verifiedAt: '2024-02-10T09:15:00Z',
    trustScore: 98,
    badge: 'Tier-1 Enterprise Verified',
    authorizedSignatories: [
      { name: 'David Miller', designation: 'Director of HR Operations', email: 'david.m@microsoft.com' }
    ],
    offerIdPrefix: 'MSFT-IND-',
    website: 'https://careers.microsoft.com',
    logo: 'https://images.unsplash.com/photo-1642132652075-2b23a5e88417?auto=format&fit=crop&w=120&q=80',
    documentsSubmitted: ['MCA Registration', 'Form 18 Filing', 'Board Resolution']
  },
  {
    id: 'comp-tcs',
    name: 'Tata Consultancy Services',
    legalName: 'Tata Consultancy Services Limited',
    cin: 'L22210MH1995PLC084781',
    domain: 'tcs.com',
    allowedDomains: ['tcs.com', 'tataconsultancy.com'],
    authorizedEmail: 'careers@tcs.com',
    industry: 'IT Services & Consulting',
    headquarters: 'Mumbai, Maharashtra, India',
    verificationStatus: 'verified',
    verifiedAt: '2024-01-20T14:00:00Z',
    trustScore: 97,
    badge: 'Public Listed Enterprise',
    authorizedSignatories: [
      { name: 'Sarah Jenkins', designation: 'VP Talent Acquisition', email: 'sarah.j@tcs.com' }
    ],
    offerIdPrefix: 'TCS-REC-',
    website: 'https://www.tcs.com/careers',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=120&q=80',
    documentsSubmitted: ['BSE Listing Record', 'GST Certificate', 'HR Signatory Authorization']
  },
  {
    id: 'comp-infosys',
    name: 'Infosys Limited',
    legalName: 'Infosys Limited',
    cin: 'L85110KA1981PLC013115',
    domain: 'infosys.com',
    allowedDomains: ['infosys.com'],
    authorizedEmail: 'talent@infosys.com',
    industry: 'Digital Services & Consulting',
    headquarters: 'Bengaluru, Karnataka, India',
    verificationStatus: 'verified',
    verifiedAt: '2024-03-05T11:45:00Z',
    trustScore: 96,
    badge: 'Public Listed Enterprise',
    authorizedSignatories: [
      { name: 'Rajesh K.', designation: 'AVP Human Resources', email: 'rajesh.k@infosys.com' }
    ],
    offerIdPrefix: 'INFY-OFF-',
    website: 'https://www.infosys.com/careers',
    logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=120&q=80',
    documentsSubmitted: ['NSE Filing Certificate', 'CIN Verification', 'PAN Card Copy']
  },
  {
    id: 'comp-zylotech',
    name: 'Zylotech Innovations Ltd',
    legalName: 'Zylotech Innovations Private Limited',
    cin: 'U74999MH2021PTC359812',
    domain: 'zylotech.io',
    allowedDomains: ['zylotech.io'],
    authorizedEmail: 'hr@zylotech.io',
    industry: 'Artificial Intelligence & SaaS',
    headquarters: 'Pune, Maharashtra, India',
    verificationStatus: 'pending',
    verifiedAt: null,
    trustScore: 60,
    badge: 'Verification In Review',
    authorizedSignatories: [
      { name: 'Vikram Mehta', designation: 'Co-Founder & COO', email: 'vikram@zylotech.io' }
    ],
    offerIdPrefix: 'ZYLO-2024-',
    website: 'https://zylotech.io',
    logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=120&q=80',
    documentsSubmitted: ['Certificate of Incorporation', 'Startup India Certificate']
  }
];

export const INITIAL_USERS = [
  {
    id: 'user-candidate-1',
    name: 'Alex Morgan',
    email: 'candidate@demo.com',
    role: 'candidate',
    title: 'Senior Software Engineer',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    consentSettings: {
      shareSalaryWithAuthorizedHR: true,
      shareSalaryWithVerifiedCompaniesOnly: true,
      anonymizeProfileInPublicSearches: true,
      allowAuditLogging: true
    },
    createdAt: '2024-02-01T08:00:00Z'
  },
  {
    id: 'user-hr-1',
    name: 'Sarah Jenkins',
    email: 'hr@techcorp.com',
    role: 'hr',
    title: 'VP of Talent Acquisition',
    companyId: 'comp-tcs',
    companyName: 'Tata Consultancy Services',
    phone: '+91 22 6778 9999',
    location: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    authorizedBadge: 'Authorized HR Signatory',
    createdAt: '2024-01-18T10:00:00Z'
  },
  {
    id: 'user-hr-2',
    name: 'David Miller',
    email: 'hr@microsoft.com',
    role: 'hr',
    title: 'Lead Technical Recruiter',
    companyId: 'comp-microsoft',
    companyName: 'Microsoft India',
    phone: '+91 40 6699 8888',
    location: 'Hyderabad, India',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    authorizedBadge: 'Authorized HR Signatory',
    createdAt: '2024-02-12T11:00:00Z'
  },
  {
    id: 'user-admin-1',
    name: 'Evelyn Reed',
    email: 'admin@offertrust.org',
    role: 'admin',
    title: 'Chief Trust & Safety Officer',
    department: 'Platform Governance & Compliance',
    phone: '+1 415 555 0199',
    location: 'Global Compliance HQ',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    securityClearance: 'Level 4 Master Admin',
    createdAt: '2023-11-01T00:00:00Z'
  }
];

export const INITIAL_OFFERS = [
  {
    id: 'off-goog-101',
    userId: 'user-candidate-1',
    candidateName: 'Alex Morgan',
    candidateEmail: 'candidate@demo.com',
    companyId: 'comp-google',
    companyName: 'Google India Pvt Ltd',
    jobTitle: 'Senior Software Engineer (L5)',
    salary: '₹ 38,50,000 LPA',
    rawSalaryValue: 3850000,
    currency: 'INR',
    joiningDate: '2024-08-15',
    offerId: 'GOOG-IN-2024-9981',
    officialEmail: 'ananya.d@google.com',
    signatoryName: 'Ananya Deshmukh',
    signatoryTitle: 'Head of Talent Acquisition',
    uploadedAt: '2024-05-10T14:22:00Z',
    documentName: 'Google_India_L5_Offer_Letter_Alex_Morgan.pdf',
    documentFingerprint: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    fileSize: '412 KB',
    fileType: 'application/pdf',
    status: 'Verified', // 'Verified', 'Suspicious', 'Duplicate Detected', 'Needs Manual Review', 'Unable to Verify'
    confidenceScore: 98,
    consentShared: true,
    verificationSummary: 'Genuine offer letter verified against Google India official registry and authorized signatory digital cert.',
    riskIndicators: [
      { type: 'PASS', title: 'Corporate Domain Verified', detail: 'Sent/issued through authorized corporate domain @google.com' },
      { type: 'PASS', title: 'CIN & MCA Match', detail: 'CIN U72900KA2003PTC033028 verified with Ministry of Corporate Affairs' },
      { type: 'PASS', title: 'Offer ID Pattern Match', detail: 'Offer ID adheres to approved standard prefix GOOG-IN-XXXX' },
      { type: 'PASS', title: 'Standard Compensation Band', detail: 'Offered CTC falls strictly within L5 engineering market benchmark' },
      { type: 'PASS', title: 'Digital Fingerprint Unique', detail: 'First recorded authentic submission in OfferTrust registry' }
    ]
  },
  {
    id: 'off-suspicious-202',
    userId: 'user-candidate-1',
    candidateName: 'Alex Morgan',
    candidateEmail: 'candidate@demo.com',
    companyId: 'comp-tcs',
    companyName: 'Tata Consultancy Services',
    jobTitle: 'Lead Cloud Architect',
    salary: '₹ 85,00,000 LPA',
    rawSalaryValue: 8500000,
    currency: 'INR',
    joiningDate: '2024-09-01',
    offerId: 'TCS-FAKE-OFF-9921',
    officialEmail: 'tcs.global.careers.recruitment@gmail.com',
    signatoryName: 'Unknown HR Lead',
    signatoryTitle: 'Manager HR',
    uploadedAt: '2024-05-12T11:05:00Z',
    documentName: 'TCS_Appointment_Letter_Lead_Architect.pdf',
    documentFingerprint: 'c3ab8ff13720e8ad9047dd39466b3c8974e592f2fa383d4a3960714caef0c4f2',
    fileSize: '298 KB',
    fileType: 'application/pdf',
    status: 'Suspicious',
    confidenceScore: 28,
    consentShared: false,
    verificationSummary: 'Severe red flags detected: Issued from unauthorized generic webmail domain (@gmail.com) and non-standard Offer ID format.',
    riskIndicators: [
      { type: 'CRITICAL', title: 'Free Webmail Domain Used', detail: 'HR contact email uses @gmail.com instead of official corporate domain @tcs.com' },
      { type: 'CRITICAL', title: 'Abnormal Compensation Anomaly', detail: 'Offered CTC (₹ 85 LPA) exceeds authorized standard grade threshold by 125%' },
      { type: 'WARNING', title: 'Invalid Offer ID Schema', detail: 'Prefix "TCS-FAKE-OFF" does not match TCS registry prefix rule "TCS-REC-"' },
      { type: 'WARNING', title: 'Security Deposit Clause Found', detail: 'Document mentions mandatory ₹9,500 training deposit refundable on joining (classic scam marker)' }
    ]
  },
  {
    id: 'off-duplicate-303',
    userId: 'user-candidate-1',
    candidateName: 'Alex Morgan',
    candidateEmail: 'candidate@demo.com',
    companyId: 'comp-google',
    companyName: 'Google India Pvt Ltd',
    jobTitle: 'Senior Software Engineer (L5)',
    salary: '₹ 38,50,000 LPA',
    rawSalaryValue: 3850000,
    currency: 'INR',
    joiningDate: '2024-08-15',
    offerId: 'GOOG-IN-2024-9981',
    officialEmail: 'ananya.d@google.com',
    signatoryName: 'Ananya Deshmukh',
    signatoryTitle: 'Head of Talent Acquisition',
    uploadedAt: '2024-05-15T09:40:00Z',
    documentName: 'Google_India_L5_Offer_Letter_Alex_Morgan_Copy.pdf',
    documentFingerprint: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08', // EXACT MATCH TO off-goog-101
    fileSize: '412 KB',
    fileType: 'application/pdf',
    status: 'Duplicate Detected',
    confidenceScore: 95,
    consentShared: true,
    verificationSummary: 'Identical SHA-256 cryptographic document hash already exists in OfferTrust registry under submission off-goog-101.',
    riskIndicators: [
      { type: 'INFO', title: 'Document Hash Collision', detail: 'SHA-256 fingerprint matches existing record off-goog-101 uploaded on 2024-05-10' },
      { type: 'PASS', title: 'Same Candidate Match', detail: 'Uploaded by same candidate identity; categorized as benign duplicate re-upload' }
    ]
  },
  {
    id: 'off-msft-404',
    userId: 'user-candidate-2',
    candidateName: 'Priya Sharma',
    candidateEmail: 'priya.sharma@example.com',
    companyId: 'comp-microsoft',
    companyName: 'Microsoft India',
    jobTitle: 'Principal Cloud Solution Architect',
    salary: '₹ 46,00,000 LPA',
    rawSalaryValue: 4600000,
    currency: 'INR',
    joiningDate: '2024-07-01',
    offerId: 'MSFT-IND-8812',
    officialEmail: 'david.m@microsoft.com',
    signatoryName: 'David Miller',
    signatoryTitle: 'Director of HR Operations',
    uploadedAt: '2024-04-20T16:10:00Z',
    documentName: 'Microsoft_CSA_Offer_Priya_Sharma.pdf',
    documentFingerprint: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    fileSize: '520 KB',
    fileType: 'application/pdf',
    status: 'Verified',
    confidenceScore: 99,
    consentShared: false, // Candidate kept salary private!
    verificationSummary: 'Authentic offer letter confirmed by Microsoft India HR signatory registry.',
    riskIndicators: [
      { type: 'PASS', title: 'Digital Signature Verified', detail: 'Cryptographic PDF signature matches Microsoft India Corporate Root' },
      { type: 'PASS', title: 'HR Signatory Validated', detail: 'David Miller confirmed active in HR authorization matrix' }
    ]
  }
];

export const REPORT_CATEGORIES = [
  'Fake offer letters',
  'Fraudulent recruitment companies',
  'Fake HR recruiters',
  'Job scams',
  'Payment demands for recruitment',
  'Duplicate offer letters',
  'Suspicious interview invitations',
  'Misleading job advertisements',
  'Other recruitment-related fraud'
];

export const REPORT_STATUSES = [
  'Submitted',
  'Under Review',
  'Additional Information Required',
  'Investigation in Progress',
  'Resolved',
  'Rejected',
  'Closed'
];

export const REPORT_PRIORITIES = [
  'Low',
  'Medium',
  'High',
  'Critical'
];

export const INITIAL_FRAUD_REPORTS = [
  {
    id: 'REP-2026-78219',
    reportTrackingId: 'REP-2026-78219',
    reportId: 'REP-2026-78219',
    reporterId: 'user-candidate-1',
    reportedBy: 'Alex Morgan',
    reporterEmail: 'candidate@demo.com',
    reporterRole: 'candidate',
    title: 'Extortion Demand for Laptop & Training Fees under TCS brand',
    category: 'Payment demands for recruitment',
    companyName: 'Tata Consultancy Services',
    companyId: 'comp-tcs',
    targetEntity: 'Apex Tech Careers & Placement Services',
    claimedCompany: 'Tata Consultancy Services (Impersonation)',
    recruiterName: 'Ramesh Sharma (Fake Recruiter)',
    recruiterEmail: 'careers.tcs.desk@gmail.com',
    targetEmailOrContact: 'careers.tcs.desk@gmail.com / +91 99881 12233',
    jobRole: 'Senior Cloud Architect',
    offerId: 'TCS-BLR-88192',
    incidentDate: '2026-05-08',
    description: 'Received an offer letter claiming to be from TCS Bangalore requiring ₹8,500 security deposit for laptop and company credentials. When questioned, they threatened blacklisting.',
    evidenceFiles: [
      {
        evidenceId: 'ev-1',
        fileName: 'Fake_TCS_Letter.pdf',
        fileSize: '1.2 MB',
        fileType: 'application/pdf',
        uploadedBy: 'Alex Morgan',
        uploadedAt: '2026-05-08T10:30:00Z',
        description: 'Forged TCS offer letter with fraudulent UPI QR code'
      },
      {
        evidenceId: 'ev-2',
        fileName: 'UPI_Payment_QR_Screenshot.png',
        fileSize: '480 KB',
        fileType: 'image/png',
        uploadedBy: 'Alex Morgan',
        uploadedAt: '2026-05-08T10:32:00Z',
        description: 'WhatsApp extortion message demanding UPI transfer'
      }
    ],
    priority: 'Critical',
    status: 'Resolved',
    assignedAdminId: 'user-admin-1',
    assignedAdminName: 'Evelyn Reed',
    resolutionReason: 'Confirmed extortion syndicate operating via spoofed emails. Blacklisted entity and forwarded report to Cyber Crime Cell.',
    adminNotes: 'Confirmed extortion syndicate operating via spoofed emails. Blacklisted entity and forwarded report to Cyber Crime Cell.',
    companyResponse: 'TCS confirms that no such offer was issued. TCS never asks for deposits or money at any stage of hiring.',
    internalNotes: [
      {
        noteId: 'in-1',
        adminId: 'user-admin-1',
        adminName: 'Evelyn Reed',
        note: 'Cross-checked domain @gmail.com against official TCS domain registry. Fake letter with unauthorized signatures.',
        createdAt: '2026-05-09T11:00:00Z'
      },
      {
        noteId: 'in-2',
        adminId: 'user-admin-1',
        adminName: 'Evelyn Reed',
        note: 'Coordinated with TCS Legal & Cyber Intelligence team. Added perpetrator syndicate to OfferTrust Blacklist.',
        createdAt: '2026-05-11T15:30:00Z'
      }
    ],
    candidateResponses: [
      {
        responseId: 'cr-1',
        senderId: 'user-admin-1',
        senderName: 'Evelyn Reed (Admin)',
        senderRole: 'admin',
        message: 'Hello Alex, we have examined your evidence. This is an extortion ring. Please do not transfer any money.',
        createdAt: '2026-05-09T11:15:00Z'
      },
      {
        responseId: 'cr-2',
        senderId: 'user-candidate-1',
        senderName: 'Alex Morgan (Candidate)',
        senderRole: 'candidate',
        message: 'Thank you for confirming! I blocked their contact number immediately.',
        createdAt: '2026-05-09T12:00:00Z'
      }
    ],
    companyResponses: [
      {
        responseId: 'cmpr-1',
        senderId: 'user-hr-1',
        senderName: 'Sarah Jenkins (TCS VP Talent)',
        senderRole: 'hr',
        companyName: 'Tata Consultancy Services',
        message: 'TCS confirms that no such offer was issued. TCS never asks for deposits or money at any stage of hiring. We have logged this fraudulent entity with our corporate legal division.',
        attachments: ['TCS_Corporate_Fraud_Notice.pdf'],
        createdAt: '2026-05-10T14:00:00Z'
      }
    ],
    timeline: [
      {
        timelineId: 'tl-1',
        action: 'Report Submitted',
        performedBy: 'Alex Morgan (Candidate)',
        timestamp: '2026-05-08T10:30:00Z',
        publicMessage: 'Report filed with 2 supporting evidence attachments.',
        visibility: 'public'
      },
      {
        timelineId: 'tl-2',
        action: 'Admin Assigned & Priority Escalated',
        performedBy: 'Evelyn Reed (Admin)',
        timestamp: '2026-05-09T09:00:00Z',
        publicMessage: 'Assigned to Evelyn Reed. Priority escalated to Critical due to payment extortion demands.',
        visibility: 'public'
      },
      {
        timelineId: 'tl-3',
        action: 'Company Explanation Requested',
        performedBy: 'OfferTrust Governance',
        timestamp: '2026-05-09T09:30:00Z',
        publicMessage: 'Authorized notification dispatched to Tata Consultancy Services HR.',
        visibility: 'public'
      },
      {
        timelineId: 'tl-4',
        action: 'Company Official Statement Received',
        performedBy: 'Sarah Jenkins (TCS HR)',
        timestamp: '2026-05-10T14:00:00Z',
        publicMessage: 'TCS officially disavowed the offer and verified counterfeit status.',
        visibility: 'public'
      },
      {
        timelineId: 'tl-5',
        action: 'Report Resolved & Blacklist Escalation',
        performedBy: 'Evelyn Reed (Admin)',
        timestamp: '2026-05-11T16:00:00Z',
        publicMessage: 'Scam confirmed. Apex Tech Careers added to OfferTrust Public Blacklist (Entry #BL-001).',
        visibility: 'public'
      }
    ],
    createdAt: '2026-05-08T10:30:00Z',
    updatedAt: '2026-05-11T16:00:00Z'
  },
  {
    id: 'REP-2026-89012',
    reportTrackingId: 'REP-2026-89012',
    reportId: 'REP-2026-89012',
    reporterId: 'user-candidate-2',
    reportedBy: 'Rohan Deshmukh',
    reporterEmail: 'rohan.d@example.com',
    reporterRole: 'candidate',
    title: 'Telegram Phishing Bot Impersonating Infosys Remote Hiring',
    category: 'Job scams',
    companyName: 'Infosys Limited',
    companyId: 'comp-infosys',
    targetEntity: 'NextGen Remote Tech Recruiters',
    claimedCompany: 'Infosys Limited (Impersonation)',
    recruiterName: 'Infosys HR Bot Admin',
    recruiterEmail: 't.me/InfosysRemoteHiring2024',
    targetEmailOrContact: 't.me/InfosysRemoteHiring2024',
    jobRole: 'Full Stack Java Developer',
    offerId: 'INFY-REM-4412',
    incidentDate: '2026-05-14',
    description: 'Telegram group admin conducted a 5-minute automated bot interview and generated a counterfeit Infosys offer within 30 minutes, asking for bank account login details for payroll.',
    evidenceFiles: [
      {
        evidenceId: 'ev-3',
        fileName: 'Telegram_Chat_Logs.pdf',
        fileSize: '2.4 MB',
        fileType: 'application/pdf',
        uploadedBy: 'Rohan Deshmukh',
        uploadedAt: '2026-05-14T12:00:00Z',
        description: 'Transcript of Telegram bot conversation and credential requests'
      }
    ],
    priority: 'High',
    status: 'Investigation in Progress',
    assignedAdminId: 'user-admin-1',
    assignedAdminName: 'Evelyn Reed',
    resolutionReason: null,
    adminNotes: 'Investigating Telegram handles and domain registrant IP addresses.',
    companyResponse: 'Infosys does not conduct interviews over Telegram. Awaiting forensic verification.',
    internalNotes: [
      {
        noteId: 'in-3',
        adminId: 'user-admin-1',
        adminName: 'Evelyn Reed',
        note: 'Confirmed Telegram bot uses unauthorized Infosys logo and fake letterhead.',
        createdAt: '2026-05-14T14:00:00Z'
      }
    ],
    candidateResponses: [
      {
        responseId: 'cr-3',
        senderId: 'user-admin-1',
        senderName: 'Evelyn Reed (Admin)',
        senderRole: 'admin',
        message: 'Investigation is in progress. Please do not provide any OTP or banking credentials.',
        createdAt: '2026-05-14T14:30:00Z'
      }
    ],
    companyResponses: [],
    timeline: [
      {
        timelineId: 'tl-6',
        action: 'Report Submitted',
        performedBy: 'Rohan Deshmukh (Candidate)',
        timestamp: '2026-05-14T12:00:00Z',
        publicMessage: 'Report filed with Telegram chat log evidence.',
        visibility: 'public'
      },
      {
        timelineId: 'tl-7',
        action: 'Investigation in Progress',
        performedBy: 'Evelyn Reed (Admin)',
        timestamp: '2026-05-14T14:00:00Z',
        publicMessage: 'Compliance investigator actively probing Telegram handle.',
        visibility: 'public'
      }
    ],
    createdAt: '2026-05-14T12:00:00Z',
    updatedAt: '2026-05-15T08:30:00Z'
  },
  {
    id: 'REP-2026-90145',
    reportTrackingId: 'REP-2026-90145',
    reportId: 'REP-2026-90145',
    reporterId: 'user-candidate-1',
    reportedBy: 'Alex Morgan',
    reporterEmail: 'candidate@demo.com',
    reporterRole: 'candidate',
    title: 'Forged Offer Letter with Altered CTC Clauses',
    category: 'Fake offer letters',
    companyName: 'Zylotech Innovations Ltd',
    companyId: 'comp-zylotech',
    targetEntity: 'Global Prime Solutions Pvt Ltd',
    claimedCompany: 'Zylotech Innovations Ltd',
    recruiterName: 'Vikram Seth',
    recruiterEmail: 'offers@prime-solutions-global.fake',
    targetEmailOrContact: 'offers@prime-solutions-global.fake',
    jobRole: 'Lead UI/UX Architect',
    offerId: 'ZYLO-IN-5509',
    incidentDate: '2026-05-16',
    description: 'Third-party placement consultancy altered the original CTC numbers on an offer letter to pocket a high agency commission fee.',
    evidenceFiles: [
      {
        evidenceId: 'ev-4',
        fileName: 'Altered_Document_Comparison.pdf',
        fileSize: '890 KB',
        fileType: 'application/pdf',
        uploadedBy: 'Alex Morgan',
        uploadedAt: '2026-05-16T15:20:00Z',
        description: 'Side-by-side comparison of genuine vs altered salary breakdown'
      }
    ],
    priority: 'Medium',
    status: 'Additional Information Required',
    assignedAdminId: 'user-admin-1',
    assignedAdminName: 'Evelyn Reed',
    resolutionReason: null,
    adminNotes: 'Assigned to compliance officer for document metadata cross-comparison.',
    companyResponse: null,
    internalNotes: [
      {
        noteId: 'in-4',
        adminId: 'user-admin-1',
        adminName: 'Evelyn Reed',
        note: 'Requested candidate to upload the original email header (.eml) to verify sender IP.',
        createdAt: '2026-05-17T10:00:00Z'
      }
    ],
    candidateResponses: [
      {
        responseId: 'cr-4',
        senderId: 'user-admin-1',
        senderName: 'Evelyn Reed (Admin)',
        senderRole: 'admin',
        message: 'Please upload the raw .eml file or forwarded email headers from the recruiter so we can verify the SMTP relay server.',
        createdAt: '2026-05-17T10:05:00Z'
      }
    ],
    companyResponses: [],
    timeline: [
      {
        timelineId: 'tl-8',
        action: 'Report Submitted',
        performedBy: 'Alex Morgan (Candidate)',
        timestamp: '2026-05-16T15:20:00Z',
        publicMessage: 'Report registered for document tampering.',
        visibility: 'public'
      },
      {
        timelineId: 'tl-9',
        action: 'Additional Information Requested',
        performedBy: 'Evelyn Reed (Admin)',
        timestamp: '2026-05-17T10:05:00Z',
        publicMessage: 'Admin requested email header evidence from candidate.',
        visibility: 'public'
      }
    ],
    createdAt: '2026-05-16T15:20:00Z',
    updatedAt: '2026-05-17T10:05:00Z'
  },
  {
    id: 'REP-2026-95201',
    reportTrackingId: 'REP-2026-95201',
    reportId: 'REP-2026-95201',
    reporterId: 'user-candidate-3',
    reportedBy: 'Priya Sundaram',
    reporterEmail: 'priya.s@example.com',
    reporterRole: 'candidate',
    title: 'Suspicious Interview Invitation demanding Registration Fee via Google Forms',
    category: 'Suspicious interview invitations',
    companyName: 'Microsoft India',
    companyId: 'comp-microsoft',
    targetEntity: 'CloudTech Recruiters Hub',
    claimedCompany: 'Microsoft India (Spoofed)',
    recruiterName: 'Anil Gupta',
    recruiterEmail: 'careers.msft.interview@outlook-hiring.in',
    targetEmailOrContact: 'careers.msft.interview@outlook-hiring.in',
    jobRole: 'Azure DevOps Specialist',
    offerId: null,
    incidentDate: '2026-05-18',
    description: 'Received email claiming selection for Microsoft direct technical round, requiring ₹2,000 interview slot booking fee via an unverified Google Form link.',
    evidenceFiles: [
      {
        evidenceId: 'ev-5',
        fileName: 'Google_Form_Screenshot.png',
        fileSize: '520 KB',
        fileType: 'image/png',
        uploadedBy: 'Priya Sundaram',
        uploadedAt: '2026-05-18T11:00:00Z',
        description: 'Screenshot of slot booking fee form'
      }
    ],
    priority: 'High',
    status: 'Submitted',
    assignedAdminId: null,
    assignedAdminName: null,
    resolutionReason: null,
    adminNotes: 'Awaiting initial compliance intake review.',
    companyResponse: null,
    internalNotes: [],
    candidateResponses: [],
    companyResponses: [],
    timeline: [
      {
        timelineId: 'tl-10',
        action: 'Report Submitted',
        performedBy: 'Priya Sundaram (Candidate)',
        timestamp: '2026-05-18T11:00:00Z',
        publicMessage: 'Report successfully submitted with initial evidence.',
        visibility: 'public'
      }
    ],
    createdAt: '2026-05-18T11:00:00Z',
    updatedAt: '2026-05-18T11:00:00Z'
  }
];

export const INITIAL_BLACKLIST = [
  {
    id: 'bl-001',
    entityName: 'Apex Tech Global Careers & Placement',
    category: 'Fraudulent Recruitment Agency',
    contactDetails: 'apextechcareers@gmail.com | +91 99881 12233',
    fakeDomains: ['apextechcareers.in', 'tcs-recruitment-portal.xyz'],
    impersonatedCompanies: ['Tata Consultancy Services', 'Wipro Technologies'],
    evidenceSummary: 'Documented evidence of issuing fake offer letters with forged corporate seals and demanding non-refundable processing fees via UPI.',
    confirmedVictimsCount: 42,
    blacklistedAt: '2024-05-11T16:00:00Z',
    blacklistedBy: 'Evelyn Reed (Chief Trust Officer)',
    status: 'Active Blacklist', // 'Active Blacklist', 'Under Appeal', 'Revoked'
    appealStatus: 'None',
    evidenceDocuments: [
      'FIR Registered: Cyber Crime Bangalore #CY-2024-4412',
      'Bank transaction logs to mule accounts',
      'Forensic comparison of forged signature seals'
    ]
  },
  {
    id: 'bl-002',
    entityName: 'CloudVertex Talent Solutions',
    category: 'Counterfeit Document Syndicate',
    contactDetails: 'hr@cloudvertex-hiring.top | +91 88776 55443',
    fakeDomains: ['cloudvertex-hiring.top', 'microsoft-careers-apac.online'],
    impersonatedCompanies: ['Microsoft India', 'Google India'],
    evidenceSummary: 'Operated phishing domains cloning Microsoft recruitment portal to harvest candidate credentials and distribute altered offer letters.',
    confirmedVictimsCount: 29,
    blacklistedAt: '2024-04-02T11:20:00Z',
    blacklistedBy: 'Evelyn Reed (Chief Trust Officer)',
    status: 'Active Blacklist',
    appealStatus: 'Under Appeal',
    appealNotes: 'Entity submitted an appeal claiming identity theft of their agency name. Admin currently reviewing corporate tax records.',
    evidenceDocuments: [
      'Domain WHOIS and IP forensic traces',
      'Digital signature certificate mismatches',
      'Candidate victim affidavit'
    ]
  },
  {
    id: 'bl-003',
    entityName: 'NextGen IT Recruiters Network',
    category: 'Telegram Recruitment Bot Scam',
    contactDetails: 'Telegram: @NextGen_Recruits_2024',
    fakeDomains: ['nextgen-jobs-india.cc'],
    impersonatedCompanies: ['Infosys Limited', 'Cognizant'],
    evidenceSummary: 'Automated Telegram bots generating fake offer letters within 15 minutes and requiring banking OTP verifications.',
    confirmedVictimsCount: 65,
    blacklistedAt: '2024-03-19T14:45:00Z',
    blacklistedBy: 'Evelyn Reed (Chief Trust Officer)',
    status: 'Active Blacklist',
    appealStatus: 'None',
    evidenceDocuments: [
      'Telegram API forensic logs',
      'Phishing landing page source snapshots'
    ]
  }
];

export const INITIAL_CONSENT_RECORDS = [
  {
    id: 'consent-001',
    candidateId: 'user-candidate-1',
    candidateName: 'Alex Morgan',
    offerId: 'off-goog-101',
    authorizedEntityId: 'comp-tcs',
    authorizedEntityName: 'Tata Consultancy Services',
    authorizedHRName: 'Sarah Jenkins',
    permission: 'VIEW_COMPENSATION',
    status: 'ACTIVE', // 'ACTIVE', 'REVOKED'
    grantedAt: '2024-05-10T15:00:00Z',
    revokedAt: null,
    purpose: 'Background check and lateral compensation verification for Senior Staff role'
  },
  {
    id: 'consent-002',
    candidateId: 'user-candidate-1',
    candidateName: 'Alex Morgan',
    offerId: 'off-goog-101',
    authorizedEntityId: 'comp-microsoft',
    authorizedEntityName: 'Microsoft India',
    authorizedHRName: 'David Miller',
    permission: 'VIEW_COMPENSATION',
    status: 'ACTIVE',
    grantedAt: '2024-05-11T09:20:00Z',
    revokedAt: null,
    purpose: 'Offer counter-matching and background credential verification'
  },
  {
    id: 'consent-003',
    candidateId: 'user-candidate-1',
    candidateName: 'Alex Morgan',
    offerId: 'off-goog-101',
    authorizedEntityId: 'agency-external',
    authorizedEntityName: 'Global Staffing Partners',
    authorizedHRName: 'John Recruiter',
    permission: 'VIEW_COMPENSATION',
    status: 'REVOKED',
    grantedAt: '2024-05-02T10:00:00Z',
    revokedAt: '2024-05-05T14:15:00Z',
    purpose: 'Initial screening evaluation (Permission revoked by candidate)'
  }
];

export const INITIAL_AUDIT_LOGS = [
  {
    id: 'audit-001',
    timestamp: '2024-05-16T15:20:00Z',
    actorName: 'Kavita Patel',
    actorEmail: 'kavita.p@example.com',
    actorRole: 'candidate',
    action: 'FRAUD_REPORT_FILED',
    target: 'FR-90145 (Global Prime Solutions)',
    details: 'New fraud report submitted with 1 evidence attachment.',
    severity: 'MEDIUM'
  },
  {
    id: 'audit-002',
    timestamp: '2024-05-15T09:40:00Z',
    actorName: 'Alex Morgan',
    actorEmail: 'candidate@demo.com',
    actorRole: 'candidate',
    action: 'OFFER_LETTER_UPLOADED',
    target: 'off-duplicate-303',
    details: 'Uploaded offer letter. Fingerprint hash matched existing document off-goog-101. Flagged as duplicate.',
    severity: 'LOW'
  },
  {
    id: 'audit-003',
    timestamp: '2024-05-12T11:05:00Z',
    actorName: 'Alex Morgan',
    actorEmail: 'candidate@demo.com',
    actorRole: 'candidate',
    action: 'SUSPICIOUS_OFFER_FLAGGED',
    target: 'off-suspicious-202',
    details: 'Document analysis detected unauthorized free webmail domain and CTC anomaly. Confidence: 28%.',
    severity: 'HIGH'
  },
  {
    id: 'audit-004',
    timestamp: '2024-05-11T16:00:00Z',
    actorName: 'Evelyn Reed',
    actorEmail: 'admin@offertrust.org',
    actorRole: 'admin',
    action: 'BLACKLIST_ENTRY_CREATED',
    target: 'bl-001 (Apex Tech Global Careers)',
    details: 'Entity added to evidence-backed blacklist following verified investigation of FR-78219.',
    severity: 'CRITICAL'
  },
  {
    id: 'audit-005',
    timestamp: '2024-05-10T15:00:00Z',
    actorName: 'Alex Morgan',
    actorEmail: 'candidate@demo.com',
    actorRole: 'candidate',
    action: 'CONSENT_GRANTED',
    target: 'Tata Consultancy Services',
    details: 'Granted verified compensation disclosure permission to Sarah Jenkins (TCS).',
    severity: 'LOW'
  },
  {
    id: 'audit-006',
    timestamp: '2024-05-10T14:22:00Z',
    actorName: 'AI Verification Engine',
    actorEmail: 'system@offertrust.org',
    actorRole: 'system',
    action: 'OFFER_VERIFIED_GENUINE',
    target: 'off-goog-101 (Google India)',
    details: 'Cryptographic hash generated. Corporate registry matched. Confidence score: 98%.',
    severity: 'LOW'
  }
];
