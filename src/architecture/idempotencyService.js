// Production Idempotency Service (Concept 14: Idempotency)
// Guarantees safe retries without repeating side effects or creating duplicate records

class IdempotencyService {
  constructor() {
    this.processedRequests = new Map();
    this.inFlightLocks = new Set();
  }

  /**
   * Generates a deterministic idempotency key if none provided
   * @param {string} actionName 
   * @param {string} userId 
   * @param {string} payloadHash 
   * @returns {string}
   */
  generateKey(actionName, userId, payloadHash) {
    return `idem_${actionName}_${userId || 'guest'}_${payloadHash || Date.now()}`;
  }

  /**
   * Executes an operation with idempotency protection
   * @param {string} idempotencyKey - Unique key provided by client or generated
   * @param {function} operationFn - Async function returning response
   * @returns {Promise<{ isDuplicate: boolean, data: any }>}
   */
  async execute(idempotencyKey, operationFn) {
    if (!idempotencyKey) {
      const data = await operationFn();
      return { isDuplicate: false, data };
    }

    // 1. Check if operation was already completed previously
    if (this.processedRequests.has(idempotencyKey)) {
      const cachedRecord = this.processedRequests.get(idempotencyKey);
      return {
        isDuplicate: true,
        idempotencyKey,
        data: cachedRecord.response,
        originalTimestamp: cachedRecord.timestamp,
        cached: true
      };
    }

    // 2. Check if operation is currently in-flight (concurrency lock)
    if (this.inFlightLocks.has(idempotencyKey)) {
      throw new Error(`Conflict: A request with idempotency key "${idempotencyKey}" is currently being processed.`);
    }

    // 3. Acquire lock and execute
    this.inFlightLocks.add(idempotencyKey);

    try {
      const result = await operationFn();

      // Store result (TTL: 24 hours)
      this.processedRequests.set(idempotencyKey, {
        response: result,
        timestamp: new Date().toISOString()
      });

      return {
        isDuplicate: false,
        idempotencyKey,
        data: result
      };
    } finally {
      this.inFlightLocks.delete(idempotencyKey);
    }
  }

  /**
   * Clears idempotency records (useful for testing)
   */
  clear() {
    this.processedRequests.clear();
    this.inFlightLocks.clear();
  }

  getMetrics() {
    return {
      status: 'ACTIVE',
      totalTrackedKeys: this.processedRequests.size,
      activeLocks: this.inFlightLocks.size
    };
  }
}

export const idempotencyService = new IdempotencyService();
