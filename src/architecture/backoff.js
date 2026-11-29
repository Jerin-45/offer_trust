// Exponential Backoff and Jitter Calculator (Concept 13)
// Generates randomized delays to avoid overwhelming recovering services ("thundering herd")

/**
 * Calculates exponential backoff with full jitter
 * @param {number} attempt - Current attempt number (0-indexed: 0, 1, 2)
 * @param {object} options
 * @returns {number} Delay in milliseconds
 */
export function calculateBackoffWithJitter(attempt, options = {}) {
  const baseDelayMs = options.baseDelayMs || 1000; // 1 second base
  const maxDelayMs = options.maxDelayMs || 10000; // 10 second cap
  const jitterFactor = options.jitterFactor !== undefined ? options.jitterFactor : 0.3; // 30% random jitter

  // Exponential scale: 1s -> 2s -> 4s
  const exponentialDelay = baseDelayMs * Math.pow(2, attempt);
  const cappedDelay = Math.min(exponentialDelay, maxDelayMs);

  // Apply random jitter: +/- jitterFactor
  const jitterRange = cappedDelay * jitterFactor;
  const jitter = (Math.random() * 2 - 1) * jitterRange;

  return Math.max(100, Math.round(cappedDelay + jitter));
}
