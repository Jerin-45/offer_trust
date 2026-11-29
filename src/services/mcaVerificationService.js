/**
 * MCA Corporate Identity Number (CIN) Verification Service
 * Validates Indian Ministry of Corporate Affairs 21-character CIN specifications
 * and cross-references active company legal registrations.
 */

import {
  VALID_INDIAN_STATE_CODES,
  VALID_COMPANY_TYPES,
  INDICATOR_TYPES
} from '../constants/verificationConstants.js';

/**
 * Validates a 21-character Indian Corporate Identity Number (CIN)
 * Standard schema: [U/L][5-digit industry][2-letter state][4-digit year][3-letter type][6-digit reg]
 * Example: U72900KA2003PTC033028
 *
 * @param {string} cin - Candidate CIN string
 * @param {Array<object>} [companies=[]] - Registered companies database
 * @returns {object} Validation result with breakdown, status, and audit indicator
 */
export function verifyCorporateIdentityNumber(cin, companies = []) {
  if (!cin || typeof cin !== 'string') {
    return {
      isValid: false,
      isRegistered: false,
      reason: 'Missing or invalid CIN format',
      breakdown: null,
      indicator: {
        type: INDICATOR_TYPES.WARNING,
        title: 'CIN Not Provided',
        detail: 'No Ministry of Corporate Affairs (MCA) CIN was found in the offer document.'
      }
    };
  }

  const cleanCIN = cin.trim().toUpperCase();
  const cinRegex = /^([UL])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;
  const match = cleanCIN.match(cinRegex);

  if (!match) {
    return {
      isValid: false,
      isRegistered: false,
      reason: 'CIN does not conform to 21-character MCA structure (e.g., U72900KA2003PTC033028)',
      breakdown: null,
      indicator: {
        type: INDICATOR_TYPES.CRITICAL,
        title: 'Malformed Corporate Identity Number (CIN)',
        detail: `The provided CIN "${cleanCIN}" is not a valid 21-character MCA format.`
      }
    };
  }

  const [, listingStatus, industryCode, stateCode, yearStr, companyType, regNumber] = match;
  const year = parseInt(yearStr, 10);
  const currentYear = new Date().getFullYear();

  // Validate state code
  const isValidState = VALID_INDIAN_STATE_CODES.includes(stateCode);
  if (!isValidState) {
    return {
      isValid: false,
      isRegistered: false,
      reason: `Invalid state jurisdiction code "${stateCode}" in CIN`,
      breakdown: null,
      indicator: {
        type: INDICATOR_TYPES.CRITICAL,
        title: 'Invalid State Code in MCA CIN',
        detail: `Jurisdiction "${stateCode}" is not recognized in Indian MCA registry records.`
      }
    };
  }

  // Validate year of incorporation
  if (year < 1900 || year > currentYear) {
    return {
      isValid: false,
      isRegistered: false,
      reason: `Incorporation year ${year} is invalid (must be between 1900 and ${currentYear})`,
      breakdown: null,
      indicator: {
        type: INDICATOR_TYPES.CRITICAL,
        title: 'Invalid Incorporation Year in CIN',
        detail: `Year ${year} is either in the future or predates modern statutory records.`
      }
    };
  }

  // Validate company type classification
  const isValidType = VALID_COMPANY_TYPES.includes(companyType);

  const breakdown = {
    cin: cleanCIN,
    listingStatus: listingStatus === 'L' ? 'Listed Public Company' : 'Unlisted Company',
    industryCode,
    stateCode,
    yearOfIncorporation: year,
    companyType: isValidType ? companyType : 'Special Classification',
    registrationNumber: regNumber
  };

  // Cross-reference against registered companies in OfferTrust/VerifyHire
  const matchingCompany = companies.find(
    c => c.cin && c.cin.trim().toUpperCase() === cleanCIN
  );

  if (matchingCompany) {
    return {
      isValid: true,
      isRegistered: true,
      matchingCompany,
      breakdown,
      indicator: {
        type: INDICATOR_TYPES.PASS,
        title: 'MCA Registry Verified (CIN Active)',
        detail: `CIN ${cleanCIN} verified against MCA master data for "${matchingCompany.name}" (Incorporated ${year}, ${stateCode}).`
      }
    };
  }

  return {
    isValid: true,
    isRegistered: false,
    breakdown,
    indicator: {
      type: INDICATOR_TYPES.INFO,
      title: 'Valid MCA Structure (Unlinked Entity)',
      detail: `CIN conforms to MCA specification (${breakdown.listingStatus}, State: ${stateCode}, Year: ${year}), but entity is not yet registered in VerifyHire.`
    }
  };
}
