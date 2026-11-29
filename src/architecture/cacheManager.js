// Production Caching Service with TTL and Namespace Invalidation (Concept 2: Caching)
// Improves query performance while strictly forbidding caching of sensitive private records

export const CACHE_NAMESPACES = {
  COMPANIES: 'ns_companies',
  DASHBOARD_STATS: 'ns_stats',
  BLACKLIST_SUMMARY: 'ns_blacklist',
  PUBLIC_DIRECTORY: 'ns_directory'
};

class CacheManager {
  constructor() {
    this.memoryCache = new Map();
    this.hits = 0;
    this.misses = 0;
  }

  /**
   * Sets a value in cache with a TTL
   * @param {string} namespace 
   * @param {string} key 
   * @param {any} value 
   * @param {number} ttlMs - Time to live in milliseconds (default 5 minutes)
   */
  set(namespace, key, value, ttlMs = 5 * 60 * 1000) {
    // SECURITY GUARD: Never cache private candidate data or unconsented offers
    if (key.includes('private') || (value && value.consentShared === false)) {
      console.warn('[Cache Guard] Refused to cache sensitive unconsented candidate record');
      return false;
    }

    const fullKey = `${namespace}:${key}`;
    const expiresAt = Date.now() + ttlMs;

    this.memoryCache.set(fullKey, {
      value,
      expiresAt,
      namespace,
      createdAt: Date.now()
    });

    return true;
  }

  /**
   * Retrieves a cached value if valid and not expired
   * @param {string} namespace 
   * @param {string} key 
   * @returns {any|null}
   */
  get(namespace, key) {
    const fullKey = `${namespace}:${key}`;
    const item = this.memoryCache.get(fullKey);

    if (!item) {
      this.misses++;
      return null;
    }

    if (Date.now() > item.expiresAt) {
      this.memoryCache.delete(fullKey);
      this.misses++;
      return null;
    }

    this.hits++;
    return item.value;
  }

  /**
   * Invalidates all entries within a namespace (e.g. after database updates)
   * @param {string} namespace 
   */
  invalidateNamespace(namespace) {
    let purgedCount = 0;
    for (const [key, item] of this.memoryCache.entries()) {
      if (item.namespace === namespace) {
        this.memoryCache.delete(key);
        purgedCount++;
      }
    }
    return purgedCount;
  }

  /**
   * Invalidates a specific key
   */
  invalidateKey(namespace, key) {
    const fullKey = `${namespace}:${key}`;
    return this.memoryCache.delete(fullKey);
  }

  /**
   * Prunes all expired cache entries (Used by background maintenance cron)
   */
  pruneExpired() {
    const now = Date.now();
    let pruned = 0;
    for (const [key, item] of this.memoryCache.entries()) {
      if (now > item.expiresAt) {
        this.memoryCache.delete(key);
        pruned++;
      }
    }
    return pruned;
  }

  /**
   * Clears the entire cache
   */
  clear() {
    this.memoryCache.clear();
    this.hits = 0;
    this.misses = 0;
  }

  /**
   * Returns cache metrics for the Admin Architecture & Health Dashboard
   */
  getMetrics() {
    const totalRequests = this.hits + this.misses;
    const hitRatio = totalRequests > 0 ? ((this.hits / totalRequests) * 100).toFixed(1) : 0;
    return {
      status: 'ACTIVE',
      totalItems: this.memoryCache.size,
      hits: this.hits,
      misses: this.misses,
      hitRatio: `${hitRatio}%`
    };
  }
}

export const cacheManager = new CacheManager();
