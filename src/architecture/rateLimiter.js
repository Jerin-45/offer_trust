// Production Rate Limiting Engine (Concept 1: Rate Limiting)
// Uses Sliding Window Counter algorithm to protect APIs against abuse

export const RATE_LIMIT_CONFIGS = {
  auth: { limit: 5, windowMs: 60 * 1000, description: 'Authentication & Account Creation' },
  upload: { limit: 10, windowMs: 60 * 1000, description: 'Offer Document Ingestion' },
  verify: { limit: 20, windowMs: 60 * 1000, description: 'Forensic Verification Processing' },
  fraud_report: { limit: 5, windowMs: 60 * 1000, description: 'Scam & Impersonation Reporting' },
  general: { limit: 60, windowMs: 60 * 1000, description: 'Standard Read/Query Endpoints' }
};

class RateLimiter {
  constructor() {
    this.storage = new Map();
    this.totalBlockedRequests = 0;
  }

  /**
   * Generates a bucket key
   */
  _getKey(bucket, identifier) {
    return `${bucket}:${identifier || 'anonymous_client'}`;
  }

  /**
   * Evaluates if a request should be allowed or throttled
   * @param {string} bucket - 'auth' | 'upload' | 'verify' | 'fraud_report' | 'general'
   * @param {string} identifier - User ID or Client IP address
   * @returns {{ allowed: boolean, statusCode: number, remaining: number, resetMs: number, retryAfterSeconds: number, error?: string }}
   */
  checkLimit(bucket = 'general', identifier = 'guest') {
    const config = RATE_LIMIT_CONFIGS[bucket] || RATE_LIMIT_CONFIGS.general;
    const now = Date.now();
    const key = this._getKey(bucket, identifier);

    if (!this.storage.has(key)) {
      this.storage.set(key, []);
    }

    const timestamps = this.storage.get(key);

    // Prune timestamps outside current sliding window
    const windowStart = now - config.windowMs;
    const activeTimestamps = timestamps.filter(ts => ts > windowStart);
    this.storage.set(key, activeTimestamps);

    if (activeTimestamps.length >= config.limit) {
      this.totalBlockedRequests++;
      const oldestActive = activeTimestamps[0];
      const resetMs = oldestActive + config.windowMs - now;
      const retryAfterSeconds = Math.ceil(resetMs / 1000);

      return {
        allowed: false,
        statusCode: 429,
        limit: config.limit,
        remaining: 0,
        resetMs,
        retryAfterSeconds,
        error: `HTTP 429: Too Many Requests. Rate limit exceeded for ${config.description}. Please retry after ${retryAfterSeconds} seconds.`
      };
    }

    // Record this request
    activeTimestamps.push(now);
    const remaining = config.limit - activeTimestamps.length;

    return {
      allowed: true,
      statusCode: 200,
      limit: config.limit,
      remaining,
      resetMs: config.windowMs,
      retryAfterSeconds: 0
    };
  }

  /**
   * Resets rate limits for a specific identifier or globally (useful for testing)
   */
  reset(bucket, identifier) {
    if (bucket && identifier) {
      this.storage.delete(this._getKey(bucket, identifier));
    } else {
      this.storage.clear();
      this.totalBlockedRequests = 0;
    }
  }

  /**
   * Retrieves current metrics for monitoring dashboard
   */
  getMetrics() {
    const totalTrackedClients = this.storage.size;
    return {
      status: 'ACTIVE',
      totalTrackedBuckets: totalTrackedClients,
      totalBlockedRequests: this.totalBlockedRequests,
      configs: RATE_LIMIT_CONFIGS
    };
  }
}

export const rateLimiter = new RateLimiter();
