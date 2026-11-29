// AI Verification Service & Rule Engine for VerifyHire
// Combines Document Fingerprinting, Corporate Registry Matching, Anomaly Detection & Risk Scoring

import { withTimeout, TIMEOUT_DEFAULTS } from '../architecture/timeoutWrapper.js';
import { circuitBreakers } from '../architecture/circuitBreaker.js';
import { executeWithRetry } from '../architecture/retryHandler.js';
import { calculateOfferRiskScore } from './riskScoringService.js';

export {
  calculateOfferRiskScore
};

/**
 * Analyzes offer letter details against verified company database and existing submissions
 * Maintains backward-compatibility while routing to the modular Risk Scoring Engine.
 *
 * @param {object} params
 * @param {object} params.parsedOffer - Extracted entity data (company, candidate, salary, etc.)
 * @param {string} params.documentFingerprint - SHA-256 hash of the document
 * @param {Array<object>} [params.companies=[]] - Verified companies from database
 * @param {Array<object>} [params.existingOffers=[]] - Existing offers from database
 * @param {Array<object>} [params.blacklist=[]] - Confirmed scam entities/domains
 * @returns {object} Comprehensive verification analysis result
 */
export function analyzeOfferLetter({
  parsedOffer,
  documentFingerprint,
  companies = [],
  existingOffers = [],
  blacklist = []
}) {
  return calculateOfferRiskScore({
    parsedOffer,
    documentFingerprint,
    companies,
    existingOffers,
    blacklist
  });
}

/**
 * Executes AI verification wrapped in Circuit Breaker, Timeout SLA, and Safe Retries
 *
 * @param {object} params - Input parameters for offer analysis
 * @returns {Promise<object>} Safe verification result with fallback protection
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
      console.warn('[AI Service Fallback Triggered]:', fallbackContext?.reason || 'Service Degraded');
      return {
        verdict: 'Suspicious',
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
        documentFingerprint: params?.documentFingerprint || '',
        analyzedAt: new Date().toISOString(),
        circuitFallback: true
      };
    }
  );
}
