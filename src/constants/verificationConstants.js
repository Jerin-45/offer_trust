/**
 * Verification Constants & Configuration Values
 * Eliminates magic numbers and standardizes thresholds across the portal
 */

export const VERDICTS = Object.freeze({
  SAFE: 'Safe',
  SUSPICIOUS: 'Suspicious',
  SCAM: 'Scam',
  DUPLICATE: 'Duplicate Detected'
});

export const SCORE_THRESHOLDS = Object.freeze({
  SAFE_MIN: 80,
  SUSPICIOUS_MIN: 45,
  MAX_SCORE: 100,
  MIN_SCORE: 10,
  STARTING_BASELINE: 90
});

export const DEDUCTIONS = Object.freeze({
  BLACKLIST_MATCH: 75,
  GENERIC_WEBMAIL_CRITICAL: 45,
  UNREGISTERED_EMAIL_DOMAIN: 20,
  MONETARY_DEPOSIT_DEMAND: 50,
  OFFER_ID_REUSE_TAMPERED: 35,
  SALARY_OUTLIER_INFLATION: 20,
  COMPANY_NOT_IN_REGISTRY: 30,
  COMPANY_VERIFICATION_PENDING: 25,
  IRREGULAR_OFFER_ID_PREFIX: 15,
  INVALID_MCA_CIN: 30
});

export const BONUSES = Object.freeze({
  AUTHORIZED_CORPORATE_DOMAIN: 10,
  VERIFIED_MCA_CIN_MATCH: 10,
  OFFER_ID_MATCH: 5
});

export const INDICATOR_TYPES = Object.freeze({
  PASS: 'PASS',
  WARNING: 'WARNING',
  CRITICAL: 'CRITICAL',
  INFO: 'INFO'
});

export const GENERIC_WEBMAIL_DOMAINS = Object.freeze([
  'gmail.com',
  'yahoo.com',
  'yahoo.co.in',
  'hotmail.com',
  'outlook.com',
  'rediffmail.com',
  'zoho.com',
  'protonmail.com',
  'yopmail.com',
  'mailinator.com',
  'tempmail.com',
  '10minutemail.com',
  'guerrillamail.com',
  'aol.com',
  'icloud.com'
]);

export const SUSPICIOUS_DEPOSIT_KEYWORDS = Object.freeze([
  'refundable deposit',
  'security deposit',
  'equipment deposit',
  'training fee',
  'laptop fee',
  'processing charge',
  'upi transfer',
  'qr code',
  'registration fee',
  'onboarding fee',
  'document verification fee',
  'background check fee',
  'pay within 24 hours',
  'pay to confirm'
]);

export const VALID_INDIAN_STATE_CODES = Object.freeze([
  'AN', 'AP', 'AR', 'AS', 'BR', 'CH', 'CG', 'DN', 'DD', 'DL',
  'GA', 'GJ', 'HR', 'HP', 'JK', 'JH', 'KA', 'KL', 'LA', 'LD',
  'MP', 'MH', 'MN', 'ML', 'MZ', 'NL', 'OR', 'PY', 'PB', 'RJ',
  'SK', 'TN', 'TS', 'TR', 'UP', 'UK', 'WB'
]);

export const VALID_COMPANY_TYPES = Object.freeze([
  'PTC', // Private Limited
  'PLC', // Public Limited
  'GOI', // Government of India
  'SGC', // State Government Company
  'ULL', // Unlimited Liability
  'FTC', // Foreign Company
  'GAP', // General Association Public
  'NPL'  // Non-Profit License
]);

export const FILE_UPLOAD_LIMITS = Object.freeze({
  MAX_FILE_SIZE_BYTES: 5 * 1024 * 1024, // 5 MB
  ALLOWED_EXTENSIONS: ['.pdf', '.png', '.jpg', '.jpeg'],
  ALLOWED_MIME_TYPES: [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'image/jpg'
  ]
});
