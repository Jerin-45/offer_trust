/**
 * OfferTrust Platform Demo - Narration Script & Step Configuration
 * 
 * Edit the narration text, step titles, or optional audio file paths below.
 * When MP3 files exist in /public/audio/ (step-1.mp3 to step-6.mp3),
 * they will be preferred over the browser's speechSynthesis voice synthesis.
 */

export const DEMO_STEPS = [
  {
    stepIndex: 0,
    stepNumber: 1,
    title: 'Offer Letter Upload & OCR Entity Parsing',
    shortTitle: 'Upload & OCR Parsing',
    narration:
      'Welcome to OfferTrust. Start by uploading your offer letter. Our OCR engine reads the document and highlights the company name, designation and salary.',
    audioFile: '/audio/step-1.mp3',
    minDurationMs: 8000,
    forensicAction:
      'Candidate uploads offer document (PDF/Image). Optical Character Recognition (OCR) extracts key metadata entities: company name, designation, compensation, and signatory credentials.'
  },
  {
    stepIndex: 1,
    stepNumber: 2,
    title: 'Cryptographic SHA-256 Document Hashing',
    shortTitle: 'SHA-256 Fingerprint',
    narration:
      'Next, the SHA-256 engine creates a unique digital fingerprint of the document. If even one character of the salary or designation was changed, the fingerprint will not match, and you will be alerted.',
    audioFile: '/audio/step-2.mp3',
    minDurationMs: 10000,
    forensicAction:
      'SHA-256 cryptographic engine generates an immutable 64-character hexadecimal fingerprint. Altering even a single salary character completely mutates the hash.'
  },
  {
    stepIndex: 2,
    stepNumber: 3,
    title: 'MCA Corporate Registry & CIN Validation',
    shortTitle: 'MCA CIN Validation',
    narration:
      'Now we verify the company. OfferTrust checks the Corporate Identity Number against the MCA registry to confirm the business is legally registered.',
    audioFile: '/audio/step-3.mp3',
    minDurationMs: 8500,
    forensicAction:
      'MCA 21-digit Corporate Identity Number (CIN) cross-examined against public corporate incorporation registry. Confirmed active legal standing.'
  },
  {
    stepIndex: 3,
    stepNumber: 4,
    title: 'Corporate Domain DNS & Anti-Spoofing',
    shortTitle: 'Domain DNS Check',
    narration:
      'Then we run an email domain check. If an offer claims to be from a major tech company but was sent from a free Gmail or Yahoo account, it is immediately flagged.',
    audioFile: '/audio/step-4.mp3',
    minDurationMs: 9500,
    forensicAction:
      'Deep DNS MX and SPF domain analysis catches imposter recruiters sending counterfeit letters from unauthorized freemail services (@gmail, @yahoo).'
  },
  {
    stepIndex: 4,
    stepNumber: 5,
    title: 'Zero-Knowledge Salary Privacy Switch',
    shortTitle: 'Salary Confidentiality',
    narration:
      'Your compensation details are safe. Our salary confidentiality switch keeps compensation figures masked until candidate consent is verified.',
    audioFile: '/audio/step-5.mp3',
    minDurationMs: 8500,
    forensicAction:
      'Candidate-controlled cryptographic consent switch. Verified compensation remains confidential and masked from external queries until the candidate explicitly authorizes disclosure.'
  },
  {
    stepIndex: 5,
    stepNumber: 6,
    title: 'Forensic Verification Report & QR Seal',
    shortTitle: 'Report & QR Seal',
    narration:
      'Finally, the candidate and HR receive a real-time notification with a tamper-proof verification report and a digital QR seal.',
    audioFile: '/audio/step-6.mp3',
    minDurationMs: 9000,
    forensicAction:
      'Multi-vector evaluation finalized. Authentic corporate offer verified with 96% confidence index. Official cryptographic certificate and tamper-proof digital QR seal generated.'
  }
];

export const VOICE_CONFIG = {
  defaultRate: 0.95,
  defaultPitch: 1.0,
  defaultVolume: 1.0,
  pauseBetweenStepsMs: 900,
  preferredVoiceLocales: ['en-IN', 'en_IN', 'en-GB', 'en-US', 'en']
};
