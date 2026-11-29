// Preset Sample Offers for instant Hackathon testing & demo walkthroughs

export const PRESET_SAMPLE_OFFERS = [
  {
    id: 'sample-genuine-google',
    name: 'Genuine Google India Offer Letter',
    badge: 'Verified Genuine',
    badgeColor: 'success',
    fileName: 'Google_SoftwareEngineer_L5_Official.pdf',
    fileSize: '388 KB',
    candidateName: 'Alex Morgan',
    companyName: 'Google India Pvt Ltd',
    jobTitle: 'Senior Software Engineer (L5)',
    salary: '₹ 38,50,000 LPA',
    rawSalary: 3850000,
    currency: 'INR',
    joiningDate: '2024-08-15',
    offerId: 'GOOG-IN-2024-9981',
    hrEmail: 'ananya.d@google.com',
    signatoryName: 'Ananya Deshmukh',
    signatoryTitle: 'Head of Talent Acquisition',
    cin: 'U72900KA2003PTC033028',
    expectedStatus: 'Verified',
    expectedScore: 98,
    sampleContent: `GOOGLE INDIA PRIVATE LIMITED
Registered Office: RMZ Infinity, Old Madras Road, Bengaluru, Karnataka 560016
CIN: U72900KA2003PTC033028 | https://careers.google.com

REF NO: GOOG-IN-2024-9981
Date of Issuance: May 10, 2024

Dear Alex Morgan,

We are delighted to extend to you an offer of employment for the full-time position of Senior Software Engineer (L5) within Google Cloud Core Infrastructure Engineering, based in Bengaluru, Karnataka.

Summary of Offer Terms:
- Position / Role: Senior Software Engineer (L5)
- Total Target Annual Compensation (CTC): ₹ 38,50,000 (INR Thirty-Eight Lakhs Fifty Thousand Only)
- Base Annual Salary: ₹ 28,00,000
- Annual Performance Bonus: ₹ 4,20,000 target
- Google Stock Units (GSU): ₹ 6,30,000 annualized
- Scheduled Joining Date: August 15, 2024
- Reporting Location: Google Bengaluru RMZ Campus

This offer has been formally reviewed and registered in the Google Corporate Talent Operations Registry. Please confirm acceptance by signing and submitting via the verified corporate portal.

Authorized Corporate Signatory:
Ananya Deshmukh
Head of Talent Acquisition, Google India
Contact: ananya.d@google.com`
  },
  {
    id: 'sample-forged-tcs',
    name: 'Suspicious / Forged TCS Offer with Webmail & Extortion',
    badge: 'Suspicious / Phishing',
    badgeColor: 'danger',
    fileName: 'TCS_Appointment_Letter_Lead_Architect.pdf',
    fileSize: '298 KB',
    candidateName: 'Alex Morgan',
    companyName: 'Tata Consultancy Services',
    jobTitle: 'Lead Cloud Architect',
    salary: '₹ 85,00,000 LPA',
    rawSalary: 8500000,
    currency: 'INR',
    joiningDate: '2024-09-01',
    offerId: 'TCS-FAKE-OFF-9921',
    hrEmail: 'tcs.recruitment.official@gmail.com', // RED FLAG
    signatoryName: 'Recruitment Board Manager',
    signatoryTitle: 'General HR',
    cin: 'UNKNOWN-OR-MISSING',
    expectedStatus: 'Suspicious',
    expectedScore: 28,
    sampleContent: `TATA CONSULTANCY SERVICES (TCS GLOBAL CAREERS)
Branch: TCS Direct Hiring Division, Bangalore Office

CONFIDENTIAL OFFER OF APPOINTMENT
Ref: TCS-FAKE-OFF-9921
Date: May 12, 2024

Attention: Alex Morgan,

We are pleased to inform you that following your online document assessment, you have been selected for the position of Lead Cloud Architect.

Package & Benefits:
- Position: Lead Cloud Architect
- Guaranteed Gross CTC: ₹ 85,00,000 Per Annum
- Joining Date: September 1, 2024

MANDATORY ONBOARDING CLAUSE:
In accordance with expedited recruitment policy, the candidate is required to deposit a refundable Training & Equipment Security Deposit of ₹ 9,500 via immediate UPI transfer prior to official credentials dispatch. The deposit will be refunded in the first month payroll.

HR Signatory Contact:
tcs.recruitment.official@gmail.com
Phone: +91 99881 12233`
  },
  {
    id: 'sample-duplicate-check',
    name: 'Duplicate Offer Submission (Hash Collision)',
    badge: 'Duplicate Detected',
    badgeColor: 'warning',
    fileName: 'Google_SoftwareEngineer_Duplicate_Reupload.pdf',
    fileSize: '388 KB',
    candidateName: 'Alex Morgan',
    companyName: 'Google India Pvt Ltd',
    jobTitle: 'Senior Software Engineer (L5)',
    salary: '₹ 38,50,000 LPA',
    rawSalary: 3850000,
    currency: 'INR',
    joiningDate: '2024-08-15',
    offerId: 'GOOG-IN-2024-9981',
    hrEmail: 'ananya.d@google.com',
    signatoryName: 'Ananya Deshmukh',
    signatoryTitle: 'Head of Talent Acquisition',
    cin: 'U72900KA2003PTC033028',
    expectedStatus: 'Duplicate Detected',
    expectedScore: 95,
    sampleContent: `[EXACT DUPLICATE OF REGISTERED OFFER: GOOG-IN-2024-9981]
SHA-256: 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
Previously uploaded to OfferTrust database by Alex Morgan on 2024-05-10.`
  },
  {
    id: 'sample-unverified-startup',
    name: 'Offer from Unverified / Pending Entity',
    badge: 'Needs Manual Review',
    badgeColor: 'warning',
    fileName: 'Zylotech_Frontend_Engineer_Offer.pdf',
    fileSize: '310 KB',
    candidateName: 'Alex Morgan',
    companyName: 'Zylotech Innovations Ltd',
    jobTitle: 'Senior Frontend Developer',
    salary: '₹ 22,00,000 LPA',
    rawSalary: 2200000,
    currency: 'INR',
    joiningDate: '2024-07-20',
    offerId: 'ZYLO-2024-0199',
    hrEmail: 'vikram@zylotech.io',
    signatoryName: 'Vikram Mehta',
    signatoryTitle: 'Co-Founder & COO',
    cin: 'U74999MH2021PTC359812',
    expectedStatus: 'Needs Manual Review',
    expectedScore: 68,
    sampleContent: `ZYLOTECH INNOVATIONS PRIVATE LIMITED
Pune, Maharashtra, India | https://zylotech.io

OFFER LETTER
ID: ZYLO-2024-0199
Date: May 18, 2024

Dear Alex Morgan,

We are pleased to offer you the position of Senior Frontend Developer at Zylotech Innovations Ltd.
- Annual CTC: ₹ 22,00,000
- Joining Date: July 20, 2024
- Company Status: Verification In Review with OfferTrust Admin

Authorized Signatory:
Vikram Mehta, Co-Founder
vikram@zylotech.io`
  }
];
