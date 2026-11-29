// Production Timeout Wrapper (Concept 11: Timeouts)
// Prevents requests from hanging indefinitely by enforcing explicit SLA boundaries

export const TIMEOUT_DEFAULTS = {
  AI_ANALYSIS_MS: 8000,
  OCR_EXTRACTION_MS: 10000,
  EXTERNAL_API_MS: 5000,
  DATABASE_OP_MS: 3000,
  GENERAL_MS: 4000
};

export class TimeoutError extends Error {
  constructor(operationName, timeoutMs) {
    super(`TimeoutError: Operation "${operationName}" exceeded SLA deadline of ${timeoutMs}ms.`);
    this.name = 'TimeoutError';
    this.isTimeout = true;
    this.timeoutMs = timeoutMs;
  }
}

/**
 * Wraps any promise with an explicit timeout deadline
 * @param {Promise} promise 
 * @param {number} timeoutMs 
 * @param {string} operationName 
 * @returns {Promise<any>}
 */
export async function withTimeout(promise, timeoutMs = TIMEOUT_DEFAULTS.GENERAL_MS, operationName = 'Anonymous Operation') {
  let timerId;

  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => {
      reject(new TimeoutError(operationName, timeoutMs));
    }, timeoutMs);
  });

  try {
    const result = await Promise.race([promise, timeoutPromise]);
    clearTimeout(timerId);
    return result;
  } catch (err) {
    clearTimeout(timerId);
    throw err;
  }
}
