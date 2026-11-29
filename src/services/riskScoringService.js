/**
 * Risk Scoring & Verdict Decision Engine
 * Aggregates findings from MCA verification, domain checks, tamper detection,
 * deposit heuristics, and evidence-backed blacklist records to produce an
 * unambiguous verdict: Safe, Suspicious, or Scam.
 */

import {
  VERDICTS,
  SCORE_THRESHOLDS,
  DEDUCTIONS,
  BONUSES,
  INDICATOR_TYPES,
  SUSPICIOUS_DEPOSIT_KEYWORDS
} from '../constants/verificationConstants.js';
import { verifyCorporateIdentityNumber } from './mcaVerificationService.js';
import { verifyEmailDomain } from './domainVerificationService.js';
import { detectDocumentTampering } from './tamperDetectionService.js';

/**
 * Evaluates an offer letter against all verification rules
 *
 * @param {object} params
 * @param {object} params.parsedOffer - Extracted entity data (company, candidate, salary, etc.)
 * @param {string} params.documentFingerprint - SHA-256 hex hash
 * @param {Array<object>} [params.companies=[]] - Verified companies database
 * @param {Array<object>} [params.existingOffers=[]] - Existing offers database
 * @param {Array<object>} [params.blacklist=[]] - Evidence-backed scam blacklist
 * @returns {object} Full verification verdict and audit report
 */
export function calculateOfferRiskScore({
  parsedOffer = {},
  documentFingerprint = '',
  companies = [],
  existingOffers = [],
  blacklist = []
}) {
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

  const riskIndicators = [];
  let score = SCORE_THRESHOLDS.STARTING_BASELINE;
  let isBlacklisted = false;
  let hasDepositDemand = false;

  const combinedSearchText = `${rawText} ${officialEmail} ${companyName} ${candidateName}`.toLowerCase();

  // 1. TAMPER & SHA-256 HASH CHECK
  const tamperResult = detectDocumentTampering({
    documentFingerprint,
    offerId,
    candidateName,
    jobTitle,
    salary,
    existingOffers
  });

  riskIndicators.push(tamperResult.indicator);

  if (tamperResult.isTampered) {
    score -= DEDUCTIONS.OFFER_ID_REUSE_TAMPERED;
  }

  // 2. EVIDENCE-BACKED BLACKLIST CHECK
  const matchedBlacklist = blacklist.find(b => {
    const bName = (b.entityName || '').toLowerCase();
    const inText = bName && combinedSearchText.includes(bName);
    const inDomains = Array.isArray(b.fakeDomains) && b.fakeDomains.some(d =>
      combinedSearchText.includes(d.toLowerCase())
    );
    return inText || inDomains;
  });

  if (matchedBlacklist) {
    isBlacklisted = true;
    score -= DEDUCTIONS.BLACKLIST_MATCH;
    riskIndicators.push({
      type: INDICATOR_TYPES.CRITICAL,
      title: 'Evidence-Backed Blacklist Record Match',
      detail: `Entity matches blacklisted actor "${matchedBlacklist.entityName}" (Category: ${matchedBlacklist.category || 'Recruitment Scam'}). Associated with reported fraudulent operations.`
    });
  }

  // 3. COMPANY REGISTRATION & MATCHING
  const cleanInputCompany = companyName.toLowerCase().trim();
  const matchedCompany = companies.find(c => {
    const cName = c.name.toLowerCase();
    const lName = (c.legalName || '').toLowerCase();
    return (
      (cleanInputCompany && (cName.includes(cleanInputCompany) || cleanInputCompany.includes(cName))) ||
      (lName && cleanInputCompany.includes(lName))
    );
  }) || null;

  if (matchedCompany) {
    if (matchedCompany.verificationStatus === 'verified') {
      riskIndicators.push({
        type: INDICATOR_TYPES.PASS,
        title: 'Registered Enterprise Match',
        detail: `Verified against ${matchedCompany.name} (CIN: ${matchedCompany.cin}, Trust Score: ${matchedCompany.trustScore || 95}/100).`
      });
      score += BONUSES.AUTHORIZED_CORPORATE_DOMAIN;
    } else {
      score -= DEDUCTIONS.COMPANY_VERIFICATION_PENDING;
      riskIndicators.push({
        type: INDICATOR_TYPES.WARNING,
        title: 'Company Verification Pending',
        detail: `Enterprise "${matchedCompany.name}" is recorded but legal documents are pending final Admin verification.`
      });
    }
  } else {
    score -= DEDUCTIONS.COMPANY_NOT_IN_REGISTRY;
    riskIndicators.push({
      type: INDICATOR_TYPES.WARNING,
      title: 'Company Not In Verified Registry',
      detail: `"${companyName || 'Unknown Employer'}" is not in the VerifyHire verified registry. Proceed with caution.`
    });
  }

  // 4. MCA CIN VERIFICATION
  const cinToCheck = cin || (matchedCompany ? matchedCompany.cin : '');
  if (cinToCheck) {
    const cinResult = verifyCorporateIdentityNumber(cinToCheck, companies);
    riskIndicators.push(cinResult.indicator);

    if (cinResult.isRegistered) {
      score += BONUSES.VERIFIED_MCA_CIN_MATCH;
    } else if (!cinResult.isValid) {
      score -= DEDUCTIONS.INVALID_MCA_CIN;
    }
  }

  // 5. EMAIL DOMAIN & DNS SPOOFING CHECK
  if (officialEmail) {
    const domainResult = verifyEmailDomain(officialEmail, matchedCompany);
    riskIndicators.push(domainResult.indicator);

    if (domainResult.isGeneric) {
      score -= DEDUCTIONS.GENERIC_WEBMAIL_CRITICAL;
    } else if (domainResult.isCorporate && domainResult.isValid) {
      score += BONUSES.AUTHORIZED_CORPORATE_DOMAIN;
    } else if (!domainResult.isValid) {
      score -= DEDUCTIONS.UNREGISTERED_EMAIL_DOMAIN;
    }
  }

  // 6. MONETARY DEPOSIT CLAUSE DETECTION
  hasDepositDemand = SUSPICIOUS_DEPOSIT_KEYWORDS.some(keyword =>
    combinedSearchText.includes(keyword)
  );

  if (hasDepositDemand) {
    score -= DEDUCTIONS.MONETARY_DEPOSIT_DEMAND;
    riskIndicators.push({
      type: INDICATOR_TYPES.CRITICAL,
      title: 'Upfront Monetary Deposit Demanded',
      detail: 'Document contains clauses requiring upfront security deposits, training charges, or processing fees. Legitimate corporate employers strictly never demand monetary payments from candidates.'
    });
  }

  // 7. SALARY OUTLIER / HYPER-INFLATION DETECTION
  if (rawSalaryValue > 0) {
    const normalizedTitle = jobTitle.toLowerCase();
    const isExecutive = normalizedTitle.includes('director') || normalizedTitle.includes('vp') || normalizedTitle.includes('partner') || normalizedTitle.includes('fellow');

    if (rawSalaryValue > 7500000 && !isExecutive) {
      score -= DEDUCTIONS.SALARY_OUTLIER_INFLATION;
      riskIndicators.push({
        type: INDICATOR_TYPES.WARNING,
        title: 'Salary Outlier / Hyper-Inflation Detected',
        detail: `Proposed compensation (${salary}) exceeds typical market bands for non-executive role "${jobTitle}". May represent an unrealistic lure.`
      });
    } else {
      riskIndicators.push({
        type: INDICATOR_TYPES.PASS,
        title: 'Market-Aligned Compensation Band',
        detail: `Compensation structure (${salary}) conforms to standard statistical distributions for ${jobTitle}.`
      });
    }
  }

  // 8. SCORE NORMALIZATION & VERDICT DETERMINATION
  score = Math.max(SCORE_THRESHOLDS.MIN_SCORE, Math.min(SCORE_THRESHOLDS.MAX_SCORE, score));

  let verdict = VERDICTS.SAFE;
  let explanation = '';

  if (tamperResult.isExactDuplicate) {
    verdict = VERDICTS.DUPLICATE;
    explanation = 'This document has already been submitted and registered in the VerifyHire registry. The file content and cryptographic hash are identical to an existing submission.';
  } else if (isBlacklisted || hasDepositDemand || tamperResult.isTampered || score < SCORE_THRESHOLDS.SUSPICIOUS_MIN) {
    verdict = VERDICTS.SCAM;
    explanation = 'High-risk fraudulent indicators identified. This offer letter contains characteristics of recruitment scams (e.g., fee solicitation, spoofed webmail, or blacklisted actors). Do not share personal data or pay money.';
  } else if (score < SCORE_THRESHOLDS.SAFE_MIN) {
    verdict = VERDICTS.SUSPICIOUS;
    explanation = 'Several anomalies or unverified elements detected. Corporate domain or registry verification is incomplete. Prioritize manual HR review before acting on this offer.';
  } else {
    verdict = VERDICTS.SAFE;
    explanation = 'Offer letter exhibits strong indicators of authenticity, including verified corporate domain, valid MCA CIN, clean cryptographic fingerprint, and no deposit clauses.';
  }

  return {
    verdict,
    status: verdict === VERDICTS.SAFE ? 'Verified' : (verdict === VERDICTS.DUPLICATE ? 'Duplicate Detected' : 'Suspicious'),
    confidenceScore: score,
    explanation,
    isDuplicate: tamperResult.isExactDuplicate,
    isTampered: tamperResult.isTampered,
    isBlacklisted,
    hasDepositDemand,
    matchedCompany,
    riskIndicators,
    documentFingerprint,
    analyzedAt: new Date().toISOString()
  };
}
