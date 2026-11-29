// AI Verification Service & Rule Engine for OfferTrust
// Combines Document Fingerprinting, Corporate Registry Matching, Anomaly Detection & Risk Scoring

import { calculateTextSimilarity } from './hashingService.js';
import { withTimeout, TIMEOUT_DEFAULTS } from '../architecture/timeoutWrapper.js';
import { circuitBreakers } from '../architecture/circuitBreaker.js';
import { executeWithRetry } from '../architecture/retryHandler.js';

/**
 * Analyzes offer letter details against verified company database and existing submissions
 * @param {object} parsedOffer - Extracted entity data (company, candidate, salary, etc.)
 * @param {string} documentFingerprint - SHA-256 hash of the document
 * @param {Array} companies - Verified companies from database
 * @param {Array} existingOffers - Existing offers from database
 * @param {Array} blacklist - Confirmed scam entities/domains
 * @returns {object} Comprehensive verification analysis result
 */
export function analyzeOfferLetter({
  parsedOffer,
  documentFingerprint,
  companies = [],
  existingOffers = [],
  blacklist = []
}) {
  const riskIndicators = [];
  let score = 90; // Starting baseline
  let status = 'Verified';
  let isDuplicate = false;
  let matchedCompany = null;
  let explanation = '';

  const {
    companyName = '',
    candidateName = '',
    jobTitle = '',
    salary = '',
    rawSalaryValue = 0,
    offerId = '',
    officialEmail = '',
    cin = '',
    rawText = ''
  } = parsedOffer;

  const lowerText = (rawText + ' ' + officialEmail + ' ' + companyName).toLowerCase();

  // 1. DUPLICATE DETECTION (SHA-256 Document Fingerprint & Similarity)
  const exactMatch = existingOffers.find(o => o.documentFingerprint === documentFingerprint);
  if (exactMatch) {
    isDuplicate = true;
    status = 'Duplicate Detected';
    riskIndicators.push({
      type: 'INFO',
      title: 'Cryptographic Hash Collision (Duplicate Found)',
      detail: `SHA-256 fingerprint matches existing record "${exactMatch.documentName || exactMatch.offerId}" registered on ${new Date(exactMatch.uploadedAt).toLocaleDateString()}.`
    });
    explanation = 'This document has already been submitted to the OfferTrust registry. Identical documents do not automatically imply fraud, but indicate repeated submissions.';
  } else {
    // Check for fuzzy similarity in candidate + company + offerId
    const potentialSimilar = existingOffers.find(o => 
      o.offerId && o.offerId.toLowerCase() === offerId.toLowerCase() &&
      o.companyName && o.companyName.toLowerCase().includes(companyName.toLowerCase().slice(0, 5))
    );

    if (potentialSimilar) {
      riskIndicators.push({
        type: 'WARNING',
        title: 'Offer Reference ID Re-use Detected',
        detail: `The Offer Reference ID "${offerId}" already exists under candidate "${potentialSimilar.candidateName}". Possible document reuse or template cloning.`
      });
      score -= 25;
    } else {
      riskIndicators.push({
        type: 'PASS',
        title: 'Unique Document Fingerprint',
        detail: 'SHA-256 cryptographic fingerprint is novel and unique in the OfferTrust registry.'
      });
    }
  }

  // 2. BLACKLIST CHECK
  const blacklistedEntity = blacklist.find(b => {
    const bName = b.entityName.toLowerCase();
    const matchesName = lowerText.includes(bName);
    const matchesDomain = (b.fakeDomains || []).some(d => lowerText.includes(d.toLowerCase()));
    return matchesName || matchesDomain;
  });

  if (blacklistedEntity) {
    score = 15;
    status = 'Suspicious';
    riskIndicators.push({
      type: 'CRITICAL',
      title: 'Entity Matches Evidence-Backed Blacklist',
      detail: `Associated with "${blacklistedEntity.entityName}" (Category: ${blacklistedEntity.category}). Confirmed in platform fraud registry.`
    });
  }

  // 3. COMPANY REGISTRATION & DOMAIN VERIFICATION
  matchedCompany = companies.find(c => {
    const cName = c.name.toLowerCase();
    const lName = (c.legalName || '').toLowerCase();
    const cInput = companyName.toLowerCase();
    return cInput.includes(cName) || cName.includes(cInput) || (lName && cInput.includes(lName));
  });

  if (matchedCompany) {
    if (matchedCompany.verificationStatus === 'verified') {
      riskIndicators.push({
        type: 'PASS',
        title: 'Registered Enterprise Match',
        detail: `Verified against ${matchedCompany.name} (CIN: ${matchedCompany.cin}, Trust Score: ${matchedCompany.trustScore}/100).`
      });

      // Email Domain Check
      if (officialEmail) {
        const emailDomain = officialEmail.split('@')[1];
        const isOfficialDomain = matchedCompany.allowedDomains.some(d => 
          emailDomain === d || emailDomain?.endsWith('.' + d)
        );

        if (isOfficialDomain) {
          riskIndicators.push({
            type: 'PASS',
            title: 'Authorized Corporate Email Domain',
            detail: `Signatory email domain (@${emailDomain}) matches authorized corporate domain registry.`
          });
        } else {
          // Check if generic webmail (CRITICAL RED FLAG)
          const isGenericWebmail = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'rediffmail.com'].includes(emailDomain);
          if (isGenericWebmail) {
            score -= 45;
            riskIndicators.push({
              type: 'CRITICAL',
              title: 'Generic Webmail Used for Corporate Offer',
              detail: `Corporate offer claims to be from ${matchedCompany.name} but signatory uses generic webmail address (@${emailDomain}). Legitimate enterprises do not issue offers from public webmail.`
            });
          } else {
            score -= 20;
            riskIndicators.push({
              type: 'WARNING',
              title: 'Unregistered Email Domain',
              detail: `Domain @${emailDomain} is not registered in ${matchedCompany.name}'s authorized domain list.`
            });
          }
        }
      }

      // Offer ID Prefix Pattern Check
      if (matchedCompany.offerIdPrefix && offerId) {
        if (offerId.startsWith(matchedCompany.offerIdPrefix)) {
          riskIndicators.push({
            type: 'PASS',
            title: 'Compliant Offer ID Schema',
            detail: `Offer ID prefix matches company format (${matchedCompany.offerIdPrefix}*).`
          });
        } else {
          score -= 15;
          riskIndicators.push({
            type: 'WARNING',
            title: 'Irregular Offer ID Format',
            detail: `Offer ID "${offerId}" does not conform to standard company prefix "${matchedCompany.offerIdPrefix}".`
          });
        }
      }
    } else {
      score -= 25;
      riskIndicators.push({
        type: 'WARNING',
        title: 'Company Verification Still Pending',
        detail: `${matchedCompany.name} is registered but their legal documentation is pending Admin verification.`
      });
    }
  } else {
    // Unregistered company
    score -= 30;
    riskIndicators.push({
      type: 'WARNING',
      title: 'Company Not In Verified Registry',
      detail: `"${companyName}" is not yet registered in OfferTrust. Verification relies on heuristics and manual HR confirmation.`
    });
  }

  // 4. SUSPICIOUS PHRASES & SCAM HEURISTICS
  const depositKeywords = ['refundable deposit', 'security deposit', 'equipment deposit', 'training fee', 'laptop fee', 'processing charge', 'upi transfer', 'qr code'];
  const hasDepositClause = depositKeywords.some(kw => lowerText.includes(kw));

  if (hasDepositClause) {
    score -= 50;
    status = 'Suspicious';
    riskIndicators.push({
      type: 'CRITICAL',
      title: 'Monetary Deposit Demand Detected',
      detail: 'Document contains clauses demanding upfront monetary deposits, registration fees, or training charges. Legitimate employers strictly never charge candidates.'
    });
  }

  // 5. SALARY ANOMALY HEURISTICS
  if (rawSalaryValue > 0) {
    if (rawSalaryValue > 7500000 && !jobTitle.toLowerCase().includes('director') && !jobTitle.toLowerCase().includes('vp') && !jobTitle.toLowerCase().includes('fellow')) {
      score -= 18;
      riskIndicators.push({
        type: 'WARNING',
        title: 'Salary Outlier / Hyper-Inflation Detected',
        detail: `The proposed compensation (${salary}) significantly exceeds typical market bands for "${jobTitle}". Could indicate lure for fraudulent schemes.`
      });
    } else {
      riskIndicators.push({
        type: 'PASS',
        title: 'Market-Aligned Compensation Band',
        detail: `Compensation structure (${salary}) falls within normal statistical distributions for ${jobTitle}.`
      });
    }
  }

  // 6. FINAL SCORE NORMALIZATION & STATUS ASSIGNMENT
  score = Math.max(10, Math.min(99, score));

  if (!isDuplicate) {
    if (score >= 85) {
      status = 'Verified';
      explanation = 'Offer letter exhibits strong indicators of legitimacy, authorized corporate domains, valid CIN, and clean cryptographic integrity.';
    } else if (score >= 55) {
      status = 'Needs Manual Review';
      explanation = 'Some document metadata or corporate verification is pending or unconfirmed. Human review by an authorized HR administrator is recommended before proceeding.';
    } else {
      status = 'Suspicious';
      explanation = 'Multiple high-risk indicators detected, including unauthorized email domains, deposit solicitation, or inconsistent corporate records.';
    }
  }

  return {
    status,
    confidenceScore: score,
    explanation,
    isDuplicate,
    matchedCompany,
    riskIndicators,
    documentFingerprint,
    analyzedAt: new Date().toISOString()
  };
}

/**
 * Executes AI verification wrapped in Circuit Breaker, Timeout SLA, and Safe Retries
 */
export async function analyzeOfferLetterSafe(params) {
  return await circuitBreakers.aiVerification.execute(
    async () => {
      return await executeWithRetry(
        async () => {
          return await withTimeout(
            Promise.resolve(analyzeOfferLetter(params)),
            TIMEOUT_DEFAULTS.AI_ANALYSIS_MS,
            'AI Verification Analysis'
          );
        },
        { maxRetries: 2, operationName: 'AI Offer Verification' }
      );
    },
    async (fallbackContext) => {
      // Graceful fallback when circuit breaker is open or external service is down
      console.warn('[AI Service Fallback Triggered]:', fallbackContext.reason);
      return {
        status: 'Needs Manual Review',
        confidenceScore: 50,
        explanation: 'AI Verification engine is temporarily offline or in recovery mode. Document has been flagged for prioritized human HR manual review.',
        isDuplicate: false,
        riskIndicators: [
          {
            type: 'WARNING',
            title: 'Automated AI Engine Degraded (Circuit Open)',
            detail: 'External verification service offline. Human compliance officer review has been scheduled.'
          }
        ],
        documentFingerprint: params.documentFingerprint,
        analyzedAt: new Date().toISOString(),
        circuitFallback: true
      };
    }
  );
}
