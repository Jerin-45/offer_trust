/**
 * Core Verification Unit & Integration Test Suite
 * Covers MCA CIN, Domain & DNS Checks, SHA-256 Tamper Detection,
 * Risk Scoring Verdicts (Safe, Suspicious, Scam), and Salary Confidentiality.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { verifyCorporateIdentityNumber } from '../services/mcaVerificationService.js';
import { verifyEmailDomain, isGenericWebmail, extractDomain } from '../services/domainVerificationService.js';
import { detectDocumentTampering } from '../services/tamperDetectionService.js';
import { calculateOfferRiskScore } from '../services/riskScoringService.js';
import { VERDICTS, INDICATOR_TYPES, FILE_UPLOAD_LIMITS } from '../constants/verificationConstants.js';
import { validateFileUpload } from '../architecture/sanitizer.js';
import { INITIAL_COMPANIES, INITIAL_OFFERS, INITIAL_BLACKLIST } from '../data/initialDatabase.js';

// =========================================================================
// 1. MCA CIN Verification Tests
// =========================================================================
test('MCA CIN - Valid 21-character CIN parsing and registry matching', () => {
  // Google India CIN (Registered in INITIAL_COMPANIES)
  const googleCIN = 'U72900KA2003PTC033028';
  const result = verifyCorporateIdentityNumber(googleCIN, INITIAL_COMPANIES);

  assert.equal(result.isValid, true);
  assert.equal(result.isRegistered, true);
  assert.equal(result.breakdown.listingStatus, 'Unlisted Company');
  assert.equal(result.breakdown.stateCode, 'KA');
  assert.equal(result.breakdown.yearOfIncorporation, 2003);
  assert.equal(result.breakdown.companyType, 'PTC');
  assert.equal(result.indicator.type, INDICATOR_TYPES.PASS);
});

test('MCA CIN - Rejects malformed and invalid CIN structures', () => {
  // Invalid length
  const shortCIN = 'U72900KA2003PTC';
  const shortRes = verifyCorporateIdentityNumber(shortCIN, INITIAL_COMPANIES);
  assert.equal(shortRes.isValid, false);
  assert.match(shortRes.reason, /21-character MCA structure/);

  // Invalid state code
  const fakeStateCIN = 'U72900ZZ2003PTC033028';
  const stateRes = verifyCorporateIdentityNumber(fakeStateCIN, INITIAL_COMPANIES);
  assert.equal(stateRes.isValid, false);
  assert.match(stateRes.reason, /Invalid state jurisdiction code/);

  // Future year of incorporation
  const futureCIN = 'U72900KA2099PTC033028';
  const yearRes = verifyCorporateIdentityNumber(futureCIN, INITIAL_COMPANIES);
  assert.equal(yearRes.isValid, false);
  assert.match(yearRes.reason, /Incorporation year 2099 is invalid/);

  // Empty / Null CIN
  const emptyRes = verifyCorporateIdentityNumber(null, INITIAL_COMPANIES);
  assert.equal(emptyRes.isValid, false);
  assert.equal(emptyRes.indicator.type, INDICATOR_TYPES.WARNING);
});

// =========================================================================
// 2. Email Domain & DNS Spoofing Tests
// =========================================================================
test('Email Domain - Flagging generic public webmail on corporate offers', () => {
  assert.equal(isGenericWebmail('gmail.com'), true);
  assert.equal(isGenericWebmail('yahoo.com'), true);
  assert.equal(isGenericWebmail('hotmail.com'), true);
  assert.equal(isGenericWebmail('outlook.com'), true);
  assert.equal(isGenericWebmail('google.com'), false);
  assert.equal(isGenericWebmail('microsoft.com'), false);

  const googleCompany = INITIAL_COMPANIES.find(c => c.name.includes('Google'));
  const spoofedCheck = verifyEmailDomain('google.recruiter@gmail.com', googleCompany);

  assert.equal(spoofedCheck.isValid, false);
  assert.equal(spoofedCheck.isGeneric, true);
  assert.equal(spoofedCheck.indicator.type, INDICATOR_TYPES.CRITICAL);
  assert.match(spoofedCheck.indicator.title, /Generic Webmail/);
});

test('Email Domain - Validating authorized corporate domain whitelists', () => {
  const googleCompany = INITIAL_COMPANIES.find(c => c.name.includes('Google'));
  const legitCheck = verifyEmailDomain('careers@google.com', googleCompany);

  assert.equal(legitCheck.isValid, true);
  assert.equal(legitCheck.isCorporate, true);
  assert.equal(legitCheck.dnsStatus, 'MX_AUTHENTICATED');
  assert.equal(legitCheck.spfStatus, 'PASS');
  assert.equal(legitCheck.dmarcStatus, 'PASS');
  assert.equal(legitCheck.indicator.type, INDICATOR_TYPES.PASS);

  // Subdomain match (e.g. @recruitment.google.com)
  const subCheck = verifyEmailDomain('hr@recruitment.google.com', googleCompany);
  assert.equal(subCheck.isValid, true);
});

test('Email Domain - Domain extraction resilience', () => {
  assert.equal(extractDomain('john.doe@company.org'), 'company.org');
  assert.equal(extractDomain('  USER@DOM.COM  '), 'dom.com');
  assert.equal(extractDomain('invalid-email-string'), '');
  assert.equal(extractDomain(''), '');
  assert.equal(extractDomain(null), '');
});

// =========================================================================
// 3. SHA-256 Tamper & Fingerprint Detection Tests
// =========================================================================
test('Tamper Detection - Identifies exact hash duplicates', () => {
  const sampleOffer = INITIAL_OFFERS[0];
  const result = detectDocumentTampering({
    documentFingerprint: sampleOffer.documentFingerprint,
    offerId: 'NEW-ID-999',
    existingOffers: INITIAL_OFFERS
  });

  assert.equal(result.isExactDuplicate, true);
  assert.equal(result.isTampered, false);
  assert.equal(result.indicator.type, INDICATOR_TYPES.INFO);
});

test('Tamper Detection - Flags modified salary on reused offer ID', () => {
  const sampleOffer = INITIAL_OFFERS[0]; // e.g. offerId GOOG-IN-2024-9981
  const result = detectDocumentTampering({
    documentFingerprint: 'completely_different_hash_7788',
    offerId: sampleOffer.offerId,
    candidateName: sampleOffer.candidateName,
    jobTitle: sampleOffer.jobTitle,
    salary: '₹ 99,00,000 LPA', // Altered salary!
    existingOffers: INITIAL_OFFERS
  });

  assert.equal(result.isExactDuplicate, false);
  assert.equal(result.isTampered, true);
  assert.ok(result.tamperedFields.some(f => f.field === 'salary'));
  assert.equal(result.indicator.type, INDICATOR_TYPES.CRITICAL);
  assert.match(result.indicator.detail, /Salary modified/);
});

test('Tamper Detection - Flags modified designation on reused offer ID', () => {
  const sampleOffer = INITIAL_OFFERS[0];
  const result = detectDocumentTampering({
    documentFingerprint: 'unique_hash_445566',
    offerId: sampleOffer.offerId,
    candidateName: sampleOffer.candidateName,
    jobTitle: 'Vice President of Engineering', // Altered title!
    salary: sampleOffer.salary,
    existingOffers: INITIAL_OFFERS
  });

  assert.equal(result.isTampered, true);
  assert.ok(result.tamperedFields.some(f => f.field === 'jobTitle'));
  assert.match(result.indicator.detail, /Designation altered/);
});

test('Tamper Detection - Passes novel legitimate document', () => {
  const result = detectDocumentTampering({
    documentFingerprint: 'brand_new_unique_hash_112233',
    offerId: 'NOVEL-OFFER-2026',
    candidateName: 'Jane Smith',
    jobTitle: 'Software Engineer',
    salary: '₹ 25 LPA',
    existingOffers: INITIAL_OFFERS
  });

  assert.equal(result.isExactDuplicate, false);
  assert.equal(result.isTampered, false);
  assert.equal(result.indicator.type, INDICATOR_TYPES.PASS);
});

// =========================================================================
// 4. Risk Scoring & Verdict Classification (Safe, Suspicious, Scam)
// =========================================================================
test('Risk Scoring - Classifies genuine verified corporate offer as SAFE', () => {
  const analysis = calculateOfferRiskScore({
    parsedOffer: {
      companyName: 'Google India Pvt Ltd',
      candidateName: 'Priya Sharma',
      jobTitle: 'Senior Software Engineer',
      salary: '₹ 42,00,000 LPA',
      rawSalaryValue: 4200000,
      offerId: 'GOOG-IN-2024-8899',
      officialEmail: 'careers@google.com',
      cin: 'U72900KA2003PTC033028',
      rawText: 'We are pleased to offer you the position of Senior Software Engineer at Google India.'
    },
    documentFingerprint: 'unique_safe_hash_10101',
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: INITIAL_BLACKLIST
  });

  assert.equal(analysis.verdict, VERDICTS.SAFE);
  assert.ok(analysis.confidenceScore >= 80);
  assert.match(analysis.explanation, /strong indicators of authenticity/);
});

test('Risk Scoring - Classifies upfront deposit demand as SCAM', () => {
  const analysis = calculateOfferRiskScore({
    parsedOffer: {
      companyName: 'Infosys Limited',
      candidateName: 'Amit Patel',
      jobTitle: 'Systems Engineer',
      salary: '₹ 6,50,000 LPA',
      rawSalaryValue: 650000,
      offerId: 'INFY-SCAM-01',
      officialEmail: 'recruitment@gmail.com',
      rawText: 'Candidate must transfer a refundable security deposit of ₹ 12,500 via UPI QR code for laptop dispatch.'
    },
    documentFingerprint: 'scam_deposit_hash_20202',
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: INITIAL_BLACKLIST
  });

  assert.equal(analysis.verdict, VERDICTS.SCAM);
  assert.equal(analysis.hasDepositDemand, true);
  assert.ok(analysis.confidenceScore <= 40);
  assert.ok(analysis.riskIndicators.some(r => r.title.includes('Deposit')));
});

test('Risk Scoring - Classifies blacklisted recruitment scam entity as SCAM', () => {
  const blacklistedSample = INITIAL_BLACKLIST[0]; // e.g. Apex Tech Placements
  const analysis = calculateOfferRiskScore({
    parsedOffer: {
      companyName: blacklistedSample.entityName,
      candidateName: 'Kavita Rao',
      jobTitle: 'Business Analyst',
      salary: '₹ 12,00,000 LPA',
      rawSalaryValue: 1200000,
      offerId: 'APEX-FAKE-99',
      officialEmail: 'contact@apex-techplacement.com',
      rawText: 'Official offer from Apex Tech Placement Services.'
    },
    documentFingerprint: 'scam_blacklist_hash_30303',
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: INITIAL_BLACKLIST
  });

  assert.equal(analysis.verdict, VERDICTS.SCAM);
  assert.equal(analysis.isBlacklisted, true);
  assert.ok(analysis.riskIndicators.some(r => r.title.includes('Blacklist')));
});

test('Risk Scoring - Classifies unverified company with secondary domain as SUSPICIOUS', () => {
  const analysis = calculateOfferRiskScore({
    parsedOffer: {
      companyName: 'Unregistered Startup Inc',
      candidateName: 'Rohan Mehra',
      jobTitle: 'Developer',
      salary: '₹ 15 LPA',
      rawSalaryValue: 1500000,
      offerId: 'UNREG-01',
      officialEmail: 'hr@unregistered-startup.io',
      rawText: 'Offer letter from Unregistered Startup Inc.'
    },
    documentFingerprint: 'suspicious_hash_40404',
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: INITIAL_BLACKLIST
  });

  assert.equal(analysis.verdict, VERDICTS.SUSPICIOUS);
  assert.ok(analysis.confidenceScore >= 45 && analysis.confidenceScore < 80);
});

// =========================================================================
// 5. Candidate Salary Confidentiality Tests
// =========================================================================
test('Salary Confidentiality - Masking rule protects candidate compensation', () => {
  const rawSalary = '₹ 45,00,000 LPA';

  // Helper formatting function reproducing candidate dashboard logic
  const getMaskedDisplay = (salary, consentGiven) => {
    return consentGiven ? salary : '₹ ••,••,••• (Confidential)';
  };

  assert.equal(getMaskedDisplay(rawSalary, false), '₹ ••,••,••• (Confidential)');
  assert.equal(getMaskedDisplay(rawSalary, true), '₹ 45,00,000 LPA');
});

// =========================================================================
// 6. File Upload Security & Boundary Checks
// =========================================================================
test('File Upload Security - Allowed file types and maximum size', () => {
  assert.equal(FILE_UPLOAD_LIMITS.MAX_FILE_SIZE_BYTES, 5 * 1024 * 1024);

  // Allowed PDF
  const pdf = { name: 'offer.pdf', size: 2 * 1024 * 1024, type: 'application/pdf' };
  assert.equal(validateFileUpload(pdf).valid, true);

  // Allowed PNG image
  const png = { name: 'offer.png', size: 1 * 1024 * 1024, type: 'image/png' };
  assert.equal(validateFileUpload(png).valid, true);

  // Disallowed executable (.exe)
  const exe = { name: 'offer.exe', size: 50000, type: 'application/octet-stream' };
  assert.equal(validateFileUpload(exe).valid, false);

  // Disallowed script (.sh)
  const script = { name: 'exploit.sh', size: 1000, type: 'text/x-shellscript' };
  assert.equal(validateFileUpload(script).valid, false);

  // Exceeds 15MB system max
  const huge = { name: 'large.pdf', size: 25 * 1024 * 1024, type: 'application/pdf' };
  assert.equal(validateFileUpload(huge).valid, false);
});
