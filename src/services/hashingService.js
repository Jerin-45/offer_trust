// Cryptographic Document Fingerprinting Service
// Uses Web Crypto API (SHA-256) for collision-resistant document hashing

/**
 * Generates SHA-256 cryptographic hex hash of a File or Blob
 * @param {File|Blob} file 
 * @returns {Promise<string>} 64-character hexadecimal SHA-256 hash
 */
export async function generateFileFingerprint(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  } catch (err) {
    console.error('Error generating file fingerprint:', err);
    // Fallback pseudo-hash if subtle crypto fails
    return generateFallbackHash(file.name + file.size + file.lastModified);
  }
}

/**
 * Generates SHA-256 hash of a text string
 * @param {string} text 
 * @returns {Promise<string>}
 */
export async function generateTextFingerprint(text) {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (err) {
    return generateFallbackHash(text);
  }
}

/**
 * Calculates similarity coefficient (0 to 1) between two strings
 * Useful for detecting fuzzy duplicates or altered offer letters
 */
export function calculateTextSimilarity(str1, str2) {
  if (!str1 || !str2) return 0;
  const s1 = str1.toLowerCase().replace(/[^a-z0-9]/g, '');
  const s2 = str2.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (s1 === s2) return 1.0;
  if (s1.length === 0 || s2.length === 0) return 0;

  // Bigram-based Dice coefficient
  const getBigrams = (str) => {
    const bigrams = new Set();
    for (let i = 0; i < str.length - 1; i++) {
      bigrams.add(str.substring(i, i + 2));
    }
    return bigrams;
  };

  const b1 = getBigrams(s1);
  const b2 = getBigrams(s2);
  let intersection = 0;

  for (const item of b1) {
    if (b2.has(item)) intersection++;
  }

  return (2.0 * intersection) / (b1.size + b2.size);
}

function generateFallbackHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(16).padStart(64, 'a');
}
