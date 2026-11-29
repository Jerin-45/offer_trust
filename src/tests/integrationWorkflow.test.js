/**
 * End-to-End Integration Workflow Tests
 * Simulates complete candidate verification lifecycle and administrative workflows
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { analyzeOfferLetter } from '../services/aiVerificationService.js';
import { generateVerificationCertificate } from '../services/certificateService.js';
import { rateLimiter } from '../architecture/rateLimiter.js';
import { getSystemHealthReport } from '../architecture/healthCheck.js';
import { INITIAL_COMPANIES, INITIAL_OFFERS, INITIAL_BLACKLIST } from '../data/initialDatabase.js';

test('Integration Workflow - End-to-end candidate offer verification and certificate generation', () => {
  // Step 1: Candidate submits offer
  const incomingOffer = {
    companyName: 'Microsoft India',
    candidateName: 'Siddharth Roy',
    jobTitle: 'Principal Cloud Architect',
    salary: '₹ 52,00,000 LPA',
    rawSalaryValue: 5200000,
    offerId: 'MSFT-IND-2024-9102',
    officialEmail: 'careers-india@microsoft.com',
    cin: 'U72200DL1988PTC031238',
    rawText: 'Microsoft India is proud to offer Siddharth Roy the role of Principal Cloud Architect.'
  };

  const documentFingerprint = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

  // Step 2: Verification Analysis
  const analysis = analyzeOfferLetter({
    parsedOffer: incomingOffer,
    documentFingerprint,
    companies: INITIAL_COMPANIES,
    existingOffers: INITIAL_OFFERS,
    blacklist: INITIAL_BLACKLIST
  });

  assert.equal(analysis.verdict, 'Safe');
  assert.equal(analysis.isDuplicate, false);
  assert.ok(analysis.confidenceScore >= 80);
  assert.equal(analysis.matchedCompany.name, 'Microsoft India');

  // Step 3: Certificate Generation
  const verifiedRecord = {
    ...incomingOffer,
    verificationStatus: 'Verified',
    trustScore: analysis.confidenceScore,
    documentFingerprint,
    verifiedAt: new Date().toISOString()
  };

  const certificate = generateVerificationCertificate(verifiedRecord, analysis.matchedCompany);
  assert.ok(certificate, 'Certificate object must be generated');
  assert.match(certificate.certificateId, /^VH-/);
  assert.equal(certificate.candidateName, 'Siddharth Roy');
  assert.equal(certificate.status, 'AUTHENTIC');
});

test('Integration Workflow - System health monitoring check', () => {
  const health = getSystemHealthReport();
  assert.equal(health.status, 'HEALTHY');
  assert.ok(health.timestamp);
  assert.ok(health.uptimeSeconds >= 0);
  assert.equal(health.services.apiGateway.status, 'HEALTHY');
});

test('Integration Workflow - Rate Limiter handles burst requests gracefully', () => {
  const burstClientId = `test_burst_${Date.now()}`;
  rateLimiter.reset('general', burstClientId);

  // Send requests within limit
  let passedCount = 0;
  for (let i = 0; i < 20; i++) {
    const res = rateLimiter.checkLimit('general', burstClientId);
    if (res.allowed) passedCount++;
  }

  assert.equal(passedCount, 20);

  // Clean metrics retrieval
  const metrics = rateLimiter.getMetrics();
  assert.equal(metrics.status, 'ACTIVE');
  assert.ok(metrics.totalTrackedBuckets >= 1);
});
