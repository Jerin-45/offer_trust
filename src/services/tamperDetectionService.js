/**
 * Document Tamper & Cryptographic Fingerprint Detection Service
 * Evaluates SHA-256 hashes against previous submissions to detect altered salary,
 * modified job designation, or template cloning.
 */

import { calculateTextSimilarity } from './hashingService.js';
import { INDICATOR_TYPES } from '../constants/verificationConstants.js';

/**
 * Evaluates document cryptographic integrity and checks for altered fields
 *
 * @param {object} params
 * @param {string} params.documentFingerprint - SHA-256 hash of the submitted document
 * @param {string} params.offerId - Offer Reference ID extracted from document
 * @param {string} params.candidateName - Extracted candidate name
 * @param {string} params.jobTitle - Extracted job title
 * @param {string|number} params.salary - Extracted compensation
 * @param {Array<object>} params.existingOffers - List of previously registered offers
 * @returns {object} Tamper detection analysis with collision status and modification details
 */
export function detectDocumentTampering({
  documentFingerprint,
  offerId = '',
  candidateName = '',
  jobTitle = '',
  salary = '',
  existingOffers = []
}) {
  // 1. Exact Cryptographic Hash Match (Identical Document)
  const exactHashMatch = existingOffers.find(
    o => o.documentFingerprint && o.documentFingerprint === documentFingerprint
  );

  if (exactHashMatch) {
    return {
      isExactDuplicate: true,
      isTampered: false,
      matchedRecord: exactHashMatch,
      tamperedFields: [],
      indicator: {
        type: INDICATOR_TYPES.INFO,
        title: 'Cryptographic SHA-256 Hash Match',
        detail: `Exact SHA-256 fingerprint match found for record "${exactHashMatch.documentName || exactHashMatch.offerId}". Document is bit-for-bit identical to prior submission.`
      }
    };
  }

  // 2. Reference ID Collision with Differing Content (Altered Document)
  if (offerId && offerId.trim()) {
    const cleanOfferId = offerId.trim().toLowerCase();
    const existingById = existingOffers.find(
      o => o.offerId && o.offerId.trim().toLowerCase() === cleanOfferId
    );

    if (existingById) {
      const tamperedFields = [];

      // Check salary discrepancy
      const cleanExistingSalary = String(existingById.salary || '').replace(/[^0-9]/g, '');
      const cleanIncomingSalary = String(salary || '').replace(/[^0-9]/g, '');

      if (cleanExistingSalary && cleanIncomingSalary && cleanExistingSalary !== cleanIncomingSalary) {
        tamperedFields.push({
          field: 'salary',
          original: existingById.salary,
          altered: salary,
          message: `Salary modified: Original "${existingById.salary}" vs Current "${salary}"`
        });
      }

      // Check job title discrepancy
      if (existingById.jobTitle && jobTitle && existingById.jobTitle.trim().toLowerCase() !== jobTitle.trim().toLowerCase()) {
        tamperedFields.push({
          field: 'jobTitle',
          original: existingById.jobTitle,
          altered: jobTitle,
          message: `Designation altered: Original "${existingById.jobTitle}" vs Current "${jobTitle}"`
        });
      }

      // Check candidate discrepancy
      if (existingById.candidateName && candidateName && existingById.candidateName.trim().toLowerCase() !== candidateName.trim().toLowerCase()) {
        tamperedFields.push({
          field: 'candidateName',
          original: existingById.candidateName,
          altered: candidateName,
          message: `Recipient name altered: Original "${existingById.candidateName}" vs Current "${candidateName}"`
        });
      }

      const isTampered = tamperedFields.length > 0;

      return {
        isExactDuplicate: false,
        isTampered,
        matchedRecord: existingById,
        tamperedFields,
        indicator: {
          type: isTampered ? INDICATOR_TYPES.CRITICAL : INDICATOR_TYPES.WARNING,
          title: isTampered ? 'Document Tampering Detected' : 'Offer ID Re-used',
          detail: isTampered
            ? `Offer Reference "${offerId}" exhibits field tampering: ${tamperedFields.map(f => f.message).join('; ')}.`
            : `Offer Reference ID "${offerId}" re-submitted with identical metadata.`
        }
      };
    }
  }

  // 3. Document is novel & un-tampered
  return {
    isExactDuplicate: false,
    isTampered: false,
    matchedRecord: null,
    tamperedFields: [],
    indicator: {
      type: INDICATOR_TYPES.PASS,
      title: 'Novel Cryptographic Fingerprint',
      detail: 'SHA-256 document fingerprint is distinct and uncollided in the verification registry.'
    }
  };
}

/**
 * Calculates similarity coefficient between two document texts
 * @param {string} textA
 * @param {string} textB
 * @returns {number} 0 to 1
 */
export function getDocumentTextSimilarity(textA, textB) {
  return calculateTextSimilarity(textA, textB);
}
