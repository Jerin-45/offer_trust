// Production Circuit Breaker Service (Concept 10: Circuit Breaker)
// Prevents cascading failures when external AI, OCR, or third-party APIs experience downtime

export const CIRCUIT_STATES = {
  CLOSED: 'CLOSED', // Normal operation: requests pass through
  OPEN: 'OPEN', // Tripped: requests fail fast or return fallback
  HALF_OPEN: 'HALF_OPEN' // Testing recovery: limited trial requests
};

class CircuitBreaker {
  constructor(name, options = {}) {
    this.name = name;
    this.failureThreshold = options.failureThreshold || 3; // Consecutive failures before tripping
    this.cooldownPeriodMs = options.cooldownPeriodMs || 10000; // 10s cooldown before trying HALF_OPEN
    this.state = CIRCUIT_STATES.CLOSED;
    this.failureCount = 0;
    this.successCount = 0;
    this.lastFailureTime = null;
    this.totalTrippedCount = 0;
  }

  /**
   * Executes an async operation wrapped by the circuit breaker
   * @param {function} operationFn - Async function
   * @param {function} fallbackFn - Optional fallback returning alternative data
   */
  async execute(operationFn, fallbackFn = null) {
    const now = Date.now();

    // 1. Check if OPEN circuit should transition to HALF_OPEN
    if (this.state === CIRCUIT_STATES.OPEN) {
      if (now - this.lastFailureTime >= this.cooldownPeriodMs) {
        this.state = CIRCUIT_STATES.HALF_OPEN;
        console.info(`[Circuit Breaker: ${this.name}] Cooldown elapsed. Transitioning to HALF_OPEN trial mode.`);
      } else {
        // Fast-fail or execute fallback
        const waitTimeLeft = Math.ceil((this.cooldownPeriodMs - (now - this.lastFailureTime)) / 1000);
        if (fallbackFn) {
          return await fallbackFn({
            circuitState: CIRCUIT_STATES.OPEN,
            reason: `Service "${this.name}" temporarily unavailable (circuit open). Cooldown: ${waitTimeLeft}s remaining.`
          });
        }
        throw new Error(`CircuitBreakerOpen: Service "${this.name}" is temporarily offline. Cooldown: ${waitTimeLeft}s remaining.`);
      }
    }

    // 2. Attempt operation
    try {
      const result = await operationFn();

      // On success in HALF_OPEN, reset back to CLOSED
      if (this.state === CIRCUIT_STATES.HALF_OPEN) {
        this.reset();
        console.info(`[Circuit Breaker: ${this.name}] Downstream service recovered! Circuit reset to CLOSED.`);
      } else {
        this.failureCount = 0;
      }

      this.successCount++;
      return result;

    } catch (err) {
      this.failureCount++;
      this.lastFailureTime = Date.now();

      if (this.state === CIRCUIT_STATES.HALF_OPEN || this.failureCount >= this.failureThreshold) {
        this.state = CIRCUIT_STATES.OPEN;
        this.totalTrippedCount++;
        console.warn(`[Circuit Breaker: ${this.name}] Failure threshold reached (${this.failureCount} errors). Circuit TRIPPED to OPEN.`);
      }

      // If fallback provided, return it gracefully
      if (fallbackFn) {
        return await fallbackFn({
          circuitState: this.state,
          originalError: err,
          reason: `Operation failed on "${this.name}". Graceful fallback activated.`
        });
      }

      throw err;
    }
  }

  reset() {
    this.state = CIRCUIT_STATES.CLOSED;
    this.failureCount = 0;
  }

  trip() {
    this.state = CIRCUIT_STATES.OPEN;
    this.lastFailureTime = Date.now();
    this.totalTrippedCount++;
  }

  getStatus() {
    return {
      name: this.name,
      state: this.state,
      failureCount: this.failureCount,
      successCount: this.successCount,
      totalTrippedCount: this.totalTrippedCount,
      lastFailureTime: this.lastFailureTime ? new Date(this.lastFailureTime).toISOString() : null
    };
  }
}

// Registry of individual circuit breakers for external systems
export const circuitBreakers = {
  aiVerification: new CircuitBreaker('AI_VERIFICATION_SERVICE', { failureThreshold: 3, cooldownPeriodMs: 12000 }),
  ocrExtraction: new CircuitBreaker('OCR_EXTRACTION_SERVICE', { failureThreshold: 3, cooldownPeriodMs: 10000 }),
  mcaRegistry: new CircuitBreaker('MCA_CORPORATE_REGISTRY_API', { failureThreshold: 3, cooldownPeriodMs: 15000 }),
  emailNotification: new CircuitBreaker('EMAIL_NOTIFICATION_DISPATCH', { failureThreshold: 4, cooldownPeriodMs: 10000 })
};
