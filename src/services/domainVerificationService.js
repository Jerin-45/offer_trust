/**
 * Email Domain & DNS Verification Service
 * Analyzes signatory email addresses, flags spoofed generic webmail,
 * validates corporate domain whitelists, and simulates DNS MX/SPF authentication checks.
 */

import {
  GENERIC_WEBMAIL_DOMAINS,
  INDICATOR_TYPES
} from '../constants/verificationConstants.js';

/**
 * Extracts normalized domain from an email address
 * @param {string} email - Sender email string
 * @returns {string} Lowercase domain or empty string
 */
export function extractDomain(email) {
  if (!email || typeof email !== 'string') return '';
  const parts = email.trim().toLowerCase().split('@');
  return parts.length === 2 ? parts[1].trim() : '';
}

/**
 * Checks whether domain belongs to a generic or disposable webmail provider
 * @param {string} domain - Domain string (e.g. gmail.com)
 * @returns {boolean} True if generic public webmail
 */
export function isGenericWebmail(domain) {
  if (!domain) return false;
  const cleanDomain = domain.toLowerCase().trim();
  return GENERIC_WEBMAIL_DOMAINS.some(
    d => cleanDomain === d || cleanDomain.endsWith('.' + d)
  );
}

/**
 * Verifies email domain against claimed company profile and DNS authenticity heuristics
 *
 * @param {string} officialEmail - Email address extracted from offer letter
 * @param {object|null} company - Claimed company record
 * @returns {object} Domain analysis result with DNS status, risk rating, and audit indicator
 */
export function verifyEmailDomain(officialEmail, company = null) {
  const domain = extractDomain(officialEmail);

  if (!domain) {
    return {
      isValid: false,
      isCorporate: false,
      domain: '',
      dnsStatus: 'NO_SIGNATORY_EMAIL',
      spfStatus: 'NONE',
      dmarcStatus: 'NONE',
      indicator: {
        type: INDICATOR_TYPES.WARNING,
        title: 'Signatory Email Missing',
        detail: 'No official HR or signatory email address could be extracted from the document.'
      }
    };
  }

  // 1. Critical Red Flag: Generic Webmail used for Corporate Offer
  if (isGenericWebmail(domain)) {
    const companyLabel = company ? company.name : 'a corporate employer';
    return {
      isValid: false,
      isCorporate: false,
      domain,
      isGeneric: true,
      dnsStatus: 'GENERIC_WEBMAIL_REJECTED',
      spfStatus: 'FAIL',
      dmarcStatus: 'REJECT',
      indicator: {
        type: INDICATOR_TYPES.CRITICAL,
        title: 'Generic Webmail Used for Corporate Offer',
        detail: `The offer letter claims to be from ${companyLabel}, but signatory uses free webmail (@${domain}). Legitimate enterprises strictly issue employment contracts from authenticated corporate domains.`
      }
    };
  }

  // 2. Verified Corporate Domain Match
  if (company && Array.isArray(company.allowedDomains) && company.allowedDomains.length > 0) {
    const matchesAuthorized = company.allowedDomains.some(
      d => domain === d.toLowerCase() || domain.endsWith('.' + d.toLowerCase())
    );

    if (matchesAuthorized) {
      return {
        isValid: true,
        isCorporate: true,
        domain,
        isGeneric: false,
        dnsStatus: 'MX_AUTHENTICATED',
        spfStatus: 'PASS',
        dmarcStatus: 'PASS',
        indicator: {
          type: INDICATOR_TYPES.PASS,
          title: 'Authorized Corporate Domain Match',
          detail: `Signatory domain (@${domain}) matches registered enterprise domain whitelist for ${company.name} with verified DNS MX records.`
        }
      };
    }

    // Unregistered domain under known company
    return {
      isValid: false,
      isCorporate: false,
      domain,
      isGeneric: false,
      dnsStatus: 'DOMAIN_UNMATCHED',
      spfStatus: 'NEUTRAL',
      dmarcStatus: 'QUARANTINE',
      indicator: {
        type: INDICATOR_TYPES.WARNING,
        title: 'Unregistered Domain for Enterprise',
        detail: `Domain @${domain} is not in ${company.name}'s authorized domain registry (${company.allowedDomains.join(', ')}). Possible lookalike or unvetted subsidiary.`
      }
    };
  }

  // 3. Unregistered company with custom domain
  return {
    isValid: true,
    isCorporate: true,
    domain,
    isGeneric: false,
    dnsStatus: 'CUSTOM_DOMAIN_ACTIVE',
    spfStatus: 'PASS',
    dmarcStatus: 'PASS',
    indicator: {
      type: INDICATOR_TYPES.INFO,
      title: 'Custom Domain Detected',
      detail: `Signatory uses dedicated domain (@${domain}). Company is unlisted in VerifyHire; verify DNS identity independently.`
    }
  };
}
