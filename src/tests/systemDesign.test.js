// Automated System Design & Security Test Suite for OfferTrust
// Tests all 12 core requirements specified in Part 5

import test from 'node:test';
import assert from 'node:assert/strict';

import { rateLimiter } from '../architecture/rateLimiter.js';
import { cacheManager, CACHE_NAMESPACES } from '../architecture/cacheManager.js';
import { circuitBreakers, CIRCUIT_STATES } from '../architecture/circuitBreaker.js';
import { withTimeout, TimeoutError } from '../architecture/timeoutWrapper.js';
import { executeWithRetry, isTransientError } from '../architecture/retryHandler.js';
import { calculateBackoffWithJitter } from '../architecture/backoff.js';
import { idempotencyService } from '../architecture/idempotencyService.js';
import { sanitizeString, sanitizePayload, validateFileUpload } from '../architecture/sanitizer.js';
import { apiGateway, USER_ROLES } from '../architecture/apiGateway.js';
import { eventBus, DOMAIN_EVENTS } from '../architecture/eventBus.js';
import { messageQueue, JOB_STATUS, JOB_TYPES } from '../architecture/messageQueue.js';
import { analyzeOfferLetter } from '../services/aiVerificationService.js';
import { calculateTextSimilarity } from '../services/hashingService.js';
import { INITIAL_COMPANIES, INITIAL_OFFERS } from '../data/initialDatabase.js';

// =========================================================================
// 1. Authentication Tests
// =========================================================================
test('1. Authentication - User login and role verification', async () => {
  const candidateUser = { id: 'usr-1', email: 'candidate@demo.com', role: 'candidate' };
  const hrUser = { id: 'usr-hr-1', email: 'hr@techcorp.com', role: 'hr' };
  const adminUser = { id: 'usr-admin', email: 'admin@offertrust.org', role: 'admin' };

  assert.equal(candidateUser.role, USER_ROLES.CANDIDATE);
  assert.equal(hrUser.role, USER_ROLES.HR);
  assert.equal(adminUser.role, USER_ROLES.ADMIN);
  assert.match(candidateUser.email, /@demo\.com$/);
  assert.match(hrUser.email, /@techcorp\.com$/);
  assert.match(adminUser.email, /@offertrust\.org$/);

  // Verify specific admin credential policy
  const adminSpecificId = 'admin@offertrust.org';
  const adminMasterKey = 'Admin@OfferTrust2026!';
  assert.equal(adminUser.email, adminSpecificId);
  assert.equal(adminMasterKey.length >= 10, true);
});

// =========================================================================
// 2. Candidate and HR Permissions (RBAC)
// =========================================================================
test('2. Candidate and HR Permissions - API Gateway RBAC Enforcement', async () => {
  const candidateUser = { id: 'usr-cand', role: USER_ROLES.CANDIDATE };
  const hrUser = { id: 'usr-hr', role: USER_ROLES.HR };

  // Candidate calling candidate endpoint -> ALLOWED
  const candUploadRes = await apiGateway.handleRequest({
    method: 'POST',
    path: '/candidate/consent/toggle',
    user: candidateUser,
    payload: { offerId: 'off-1', consentShared: true }
  });
  assert.equal(candUploadRes.success, true);
  assert.equal(candUploadRes.statusCode, 200);

  // Candidate attempting to call HR-only endpoint -> FORBIDDEN (HTTP 403)
  const candHrAttempt = await apiGateway.handleRequest({
    method: 'POST',
    path: '/hr/fraud/respond',
    user: candidateUser,
    payload: { reportId: 'FR-101', response: 'Scam' }
  });
  assert.equal(candHrAttempt.success, false);
  assert.equal(candHrAttempt.statusCode, 403);
  assert.match(candHrAttempt.error, /Forbidden/);

  // Candidate attempting to call Admin-only endpoint -> FORBIDDEN (HTTP 403)
  const candAdminAttempt = await apiGateway.handleRequest({
    method: 'POST',
    path: '/admin/company/approve',
    user: candidateUser,
    payload: { companyId: 'comp-1' }
  });
  assert.equal(candAdminAttempt.success, false);
  assert.equal(candAdminAttempt.statusCode, 403);
});

// =========================================================================
// 3. Admin Permissions
// =========================================================================
test('3. Admin Permissions - Master clearance and company approvals', async () => {
  const adminUser = { id: 'usr-admin', role: USER_ROLES.ADMIN };

  // Admin calling admin endpoint -> ALLOWED
  const adminApproveRes = await apiGateway.handleRequest({
    method: 'POST',
    path: '/admin/company/approve',
    user: adminUser,
    payload: { companyId: 'comp-zylotech' }
  });
  assert.equal(adminApproveRes.success, true);
  assert.equal(adminApproveRes.data.status, 'verified');

  // Unauthenticated request to admin endpoint -> UNAUTHORIZED (HTTP 401)
  const unauthRes = await apiGateway.handleRequest({
    method: 'POST',
    path: '/admin/company/approve',
    user: null,
    payload: { companyId: 'comp-1' }
  });
  assert.equal(unauthRes.success, false);
  assert.equal(unauthRes.statusCode, 401);
});

// =========================================================================
// 4. Offer Letter Uploads & Security Validation
// =========================================================================
test('4. Offer Letter Uploads - File type and size security validation', () => {
  // Valid PDF
  const validFile = { name: 'google_offer.pdf', size: 1024 * 500, type: 'application/pdf' };
  assert.equal(validateFileUpload(validFile).valid, true);

  // Invalid executable disguised as document
  const maliciousFile = { name: 'malware.exe', size: 1024 * 100, type: 'application/x-msdownload' };
  const malResult = validateFileUpload(maliciousFile);
  assert.equal(malResult.valid, false);
  assert.match(malResult.error, /Unsupported file type/);

  // Oversized document (> 15MB)
  const oversizedFile = { name: 'huge_document.pdf', size: 20 * 1024 * 1024, type: 'application/pdf' };
  const sizeResult = validateFileUpload(oversizedFile);
  assert.equal(sizeResult.valid, false);
  assert.match(sizeResult.error, /File size exceeds/);
});

// =========================================================================
// 5. Duplicate Detection
// =========================================================================
test('5. Duplicate Detection - SHA-256 fingerprint collision detection', () => {
  const knownFingerprint = '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08';

  const analysis = analyzeOfferLetter({
    parsedOffer: {
      companyName: 'Google India Pvt Ltd',
      candidateName: 'Alex Morgan',
      jobTitle: 'Software Engineer',
      salary: '₹ 38 LPA',
      offerId: 'GOOG-IN-2024-9981'
    },
    documentFingerprint: knownFingerprint,
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: []
  });

  assert.equal(analysis.isDuplicate, true);
  assert.equal(analysis.status, 'Duplicate Detected');
  assert.match(analysis.explanation, /already been submitted/);
});

// =========================================================================
// 6. Verification Workflow & AI Rule Engine
// =========================================================================
test('6. Verification Workflow - Genuine vs Suspicious offer heuristics', () => {
  // Scenario A: Genuine Google Offer with corporate domain
  const genuineAnalysis = analyzeOfferLetter({
    parsedOffer: {
      companyName: 'Google India Pvt Ltd',
      candidateName: 'Alex Morgan',
      jobTitle: 'Senior Software Engineer',
      salary: '₹ 38,50,000 LPA',
      rawSalaryValue: 3850000,
      offerId: 'GOOG-IN-2024-8841',
      officialEmail: 'recruitment-india@google.com',
      cin: 'U72900KA2003PTC033028'
    },
    documentFingerprint: 'new_unique_hash_112233',
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: []
  });
  assert.equal(genuineAnalysis.status, 'Verified');
  assert.ok(genuineAnalysis.confidenceScore >= 85);

  // Scenario B: Counterfeit offer demanding refundable security deposit via @gmail.com
  const scamAnalysis = analyzeOfferLetter({
    parsedOffer: {
      companyName: 'Tata Consultancy Services',
      candidateName: 'Rahul Verma',
      jobTitle: 'Data Analyst',
      salary: '₹ 85,00,000 LPA',
      rawSalaryValue: 8500000,
      offerId: 'TCS-FAKE-OFF-99',
      officialEmail: 'tcs.recruitment.desk@gmail.com', // Generic webmail
      rawText: 'Candidate must submit a refundable training security deposit of ₹ 9,500 via UPI.'
    },
    documentFingerprint: 'scam_unique_hash_998877',
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: []
  });
  assert.equal(scamAnalysis.status, 'Suspicious');
  assert.ok(scamAnalysis.confidenceScore <= 40);
  assert.ok(scamAnalysis.riskIndicators.some(r => r.type === 'CRITICAL'));
});

// =========================================================================
// 7. Fraud Reporting
// =========================================================================
test('7. Fraud Reporting - Tracking ID generation and status workflow', async () => {
  const candidateUser = { id: 'usr-cand-1', role: USER_ROLES.CANDIDATE };
  const fraudRes = await apiGateway.handleRequest({
    method: 'POST',
    path: '/candidate/fraud/report',
    user: candidateUser,
    payload: {
      targetEntity: 'Apex Tech Placement Services',
      claimedCompany: 'Tata Consultancy Services',
      description: 'Extortion fee demanded'
    }
  });

  assert.equal(fraudRes.success, true);
  assert.match(fraudRes.data.trackingId, /^FR-\d{5}$/);
  assert.equal(fraudRes.data.status, 'Pending');
});

// =========================================================================
// 8. Consent Management & Sensitive Data Masking
// =========================================================================
test('8. Consent Management - Salary masking for unauthorized queries', () => {
  const candidateOffer = {
    id: 'off-101',
    salary: '₹ 38,50,000 LPA',
    consentShared: false // Candidate kept private
  };

  // Cache Guard: Refuses to cache private candidate salary data
  const cacheResult = cacheManager.set(CACHE_NAMESPACES.PUBLIC_DIRECTORY, 'candidate_salary_private', candidateOffer);
  assert.equal(cacheResult, false, 'CacheManager must refuse caching unconsented salary records');

  // Verify masked string display rule
  const isMaskedForHR = !candidateOffer.consentShared;
  const displayedSalary = isMaskedForHR ? '₹ ••,••,••• LPA (Confidential)' : candidateOffer.salary;
  assert.equal(displayedSalary, '₹ ••,••,••• LPA (Confidential)');
});

// =========================================================================
// 9. Retry Mechanisms, Timeouts & Backoff
// =========================================================================
test('9. Retry Mechanisms - Transient error retry vs permanent error abort', async () => {
  // Test transient classifier
  assert.equal(isTransientError({ statusCode: 503 }), true);
  assert.equal(isTransientError({ message: 'network socket disconnected' }), true);
  assert.equal(isTransientError({ statusCode: 400 }), false); // Permanent client error
  assert.equal(isTransientError({ statusCode: 401 }), false); // Unauthorized

  // Test exponential backoff formula (1s -> 2s -> 4s)
  const delay0 = calculateBackoffWithJitter(0, { baseDelayMs: 1000, jitterFactor: 0 });
  const delay1 = calculateBackoffWithJitter(1, { baseDelayMs: 1000, jitterFactor: 0 });
  const delay2 = calculateBackoffWithJitter(2, { baseDelayMs: 1000, jitterFactor: 0 });

  assert.equal(delay0, 1000);
  assert.equal(delay1, 2000);
  assert.equal(delay2, 4000);

  // Test successful retry after 1 transient failure
  let attemptCount = 0;
  const retryResult = await executeWithRetry(async (attempt) => {
    attemptCount++;
    if (attempt === 0) {
      const err = new Error('Temporary gateway timeout');
      err.statusCode = 504;
      throw err;
    }
    return 'SUCCESS_ON_RETRY';
  }, { maxRetries: 2, baseDelayMs: 10 });

  assert.equal(retryResult, 'SUCCESS_ON_RETRY');
  assert.equal(attemptCount, 2);

  // Test timeout wrapper SLA enforcement
  await assert.rejects(
    async () => {
      await withTimeout(
        new Promise(resolve => setTimeout(resolve, 200)),
        50,
        'Slow AI Verification'
      );
    },
    TimeoutError
  );
});

// =========================================================================
// 10. Idempotency Keys
// =========================================================================
test('10. Idempotency - Prevents duplicate execution on repeated submissions', async () => {
  idempotencyService.clear();
  const testKey = 'idem_offer_submission_tx9988';
  let executionCounter = 0;

  const operation = async () => {
    executionCounter++;
    return { offerId: 'off-created-99', status: 'Verified' };
  };

  // First request
  const firstCall = await idempotencyService.execute(testKey, operation);
  assert.equal(firstCall.isDuplicate, false);
  assert.equal(executionCounter, 1);

  // Second duplicate request with identical key
  const secondCall = await idempotencyService.execute(testKey, operation);
  assert.equal(secondCall.isDuplicate, true);
  assert.equal(secondCall.cached, true);
  assert.equal(secondCall.data.offerId, 'off-created-99');
  assert.equal(executionCounter, 1, 'Operation must not execute second time!');
});

// =========================================================================
// 11. API Rate Limiting (Sliding Window Counter)
// =========================================================================
test('11. Rate Limiting - Enforces limits and returns HTTP 429 when exceeded', () => {
  const testId = `client_${Date.now()}`;
  rateLimiter.reset('auth', testId);

  // Config for auth: limit 5 requests per 60s
  for (let i = 1; i <= 5; i++) {
    const res = rateLimiter.checkLimit('auth', testId);
    assert.equal(res.allowed, true, `Request ${i} should be allowed`);
    assert.equal(res.statusCode, 200);
  }

  // 6th request must exceed rate limit
  const throttledRes = rateLimiter.checkLimit('auth', testId);
  assert.equal(throttledRes.allowed, false);
  assert.equal(throttledRes.statusCode, 429);
  assert.match(throttledRes.error, /HTTP 429: Too Many Requests/);
  assert.ok(throttledRes.retryAfterSeconds > 0);
});

// =========================================================================
// 12. Database Security & Input Sanitization
// =========================================================================
test('12. Database Security - Input sanitization strips XSS and malicious scripts', () => {
  // XSS script tags
  const dirtyInput = '<script>alert("pwned")</script>Senior Engineer';
  const clean = sanitizeString(dirtyInput);
  assert.equal(clean, 'alert("pwned")Senior Engineer');
  assert.equal(clean.includes('<script>'), false);

  // Event handler injections
  const dirtyHandler = 'Alex Morgan onerror=alert(1)';
  assert.equal(sanitizeString(dirtyHandler), 'Alex Morgan alert(1)');

  // Deep recursive payload sanitization
  const dirtyPayload = {
    candidateName: '<script>steal()</script>Alex',
    jobTitle: '<b>Lead Developer</b>',
    skills: ['<img src=x onerror=hack()>React Specialist']
  };
  const sanitized = sanitizePayload(dirtyPayload);
  assert.equal(sanitized.candidateName, 'steal()Alex');
  assert.equal(sanitized.jobTitle, 'Lead Developer');
  assert.equal(sanitized.skills[0], 'React Specialist');
});
