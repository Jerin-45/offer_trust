// Production Retry Handler with Transient Error Detection (Concept 12: Retries)
// Safely retries only transient failures while immediately rejecting permanent client errors

import { calculateBackoffWithJitter } from './backoff.js';

/**
 * Checks if an error is transient and safe to retry
 * @param {Error|object} error 
 * @returns {boolean}
 */
export function isTransientError(error) {
  if (!error) return false;

  // Network drops / connection failures
  const message = (error.message || '').toLowerCase();
  if (
    message.includes('network') ||
    message.includes('fetch failed') ||
    message.includes('econnreset') ||
    message.includes('timeouterror') ||
    message.includes('timeout')
  ) {
    return true;
  }

  // Check HTTP status code
  const status = error.statusCode || error.status || (error.response && error.response.status);
  if (status) {
    // 503 Service Unavailable, 504 Gateway Timeout, 408 Request Timeout, 502 Bad Gateway
    if ([408, 502, 503, 504].includes(Number(status))) {
      return true;
    }

    // Explicitly non-retryable: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 422 Unprocessable
    if ([400, 401, 403, 404, 422].includes(Number(status))) {
      return false;
    }
  }

  return false;
}

/**
 * Executes an async task with safe exponential retries
 * @param {function} operationFn - Async function to execute
 * @param {object} options - { maxRetries: 3, baseDelayMs: 1000, operationName: 'Task' }
 * @returns {Promise<any>}
 */
export async function executeWithRetry(operationFn, options = {}) {
  const maxRetries = options.maxRetries || 3;
  const operationName = options.operationName || 'Operation';
  let lastError;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await operationFn(attempt);
    } catch (err) {
      lastError = err;

      // Check if attempt can be retried
      const isRetryable = isTransientError(err);

      if (!isRetryable || attempt >= maxRetries) {
        if (!isRetryable) {
          console.warn(`[RetryHandler: ${operationName}] Error is non-transient (${err.message}). Aborting retries immediately.`);
        } else {
          console.error(`[RetryHandler: ${operationName}] Exceeded maximum retry count (${maxRetries}).`);
        }
        throw err;
      }

      // Calculate backoff delay with jitter
      const delay = calculateBackoffWithJitter(attempt, options);
      console.info(`[RetryHandler: ${operationName}] Attempt ${attempt + 1}/${maxRetries} failed with transient error. Retrying in ${delay}ms...`);
      await new Promise(r => setTimeout(r, delay));
    }
  }

  throw lastError;
}
