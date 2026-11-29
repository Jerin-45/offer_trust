// Input Sanitization and Security Validation Service for OfferTrust
// Prevents XSS, script injection, and invalid payload data

/**
 * Sanitizes input string to prevent XSS and script injection attacks
 * @param {string} input 
 * @returns {string}
 */
export function sanitizeString(input) {
  if (typeof input !== 'string') return input;
  return input
    .replace(/<[^>]*>/g, '') // Strip complete HTML & script tags
    .replace(/[<>]/g, '') // Remove residual angle brackets
    .replace(/javascript:/gi, '') // Strip javascript pseudo-protocol
    .replace(/on\w+=/gi, '') // Strip inline event handlers like onerror=, onload=
    .trim();
}

/**
 * Recursively sanitizes all string properties in an object payload
 * @param {any} data 
 * @returns {any}
 */
export function sanitizePayload(data) {
  if (!data) return data;
  if (typeof data === 'string') return sanitizeString(data);
  if (Array.isArray(data)) return data.map(item => sanitizePayload(item));
  if (typeof data === 'object') {
    const sanitized = {};
    for (const [key, value] of Object.entries(data)) {
      sanitized[key] = sanitizePayload(value);
    }
    return sanitized;
  }
  return data;
}

/**
 * Validates file upload security (allowed types and maximum file size)
 * @param {File|object} file 
 * @param {object} options
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateFileUpload(file, options = {}) {
  const maxSize = options.maxSize || 15 * 1024 * 1024; // 15MB default
  const allowedMimeTypes = options.allowedTypes || [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'text/plain'
  ];

  if (!file) {
    return { valid: false, error: 'No file provided.' };
  }

  if (file.size && file.size > maxSize) {
    return {
      valid: false,
      error: `File size exceeds the allowed limit of ${Math.round(maxSize / (1024 * 1024))}MB.`
    };
  }

  // Check file type / extension
  const fileName = (file.name || '').toLowerCase();
  const fileType = (file.type || '').toLowerCase();

  const hasValidExt = ['.pdf', '.png', '.jpg', '.jpeg', '.webp', '.txt'].some(ext => fileName.endsWith(ext));
  const hasValidMime = allowedMimeTypes.includes(fileType) || fileType === '';

  if (!hasValidExt && !hasValidMime) {
    return {
      valid: false,
      error: 'Unsupported file type. Only PDF, JPG, PNG, and TXT files are permitted.'
    };
  }

  return { valid: true };
}
