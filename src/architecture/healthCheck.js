// System Health Check Service (Concept 3: Load Balancing & Health Checks)
// Provides health telemetry for load balancers, Kubernetes probes, and admin monitoring

import { circuitBreakers } from './circuitBreaker.js';
import { rateLimiter } from './rateLimiter.js';
import { cacheManager } from './cacheManager.js';

export function getSystemHealthReport() {
  const now = new Date().toISOString();

  // Evaluate Circuit Breakers
  const breakerStatuses = {};
  let anyCircuitOpen = false;

  for (const [key, cb] of Object.entries(circuitBreakers)) {
    const status = cb.getStatus();
    breakerStatuses[key] = status;
    if (status.state === 'OPEN') {
      anyCircuitOpen = true;
    }
  }

  // Evaluate Overall Health Status
  const systemStatus = anyCircuitOpen ? 'DEGRADED' : 'HEALTHY';

  return {
    status: systemStatus,
    timestamp: now,
    uptimeSeconds: Math.floor(performance.now() / 1000),
    environment: 'production',
    version: '1.0.0',
    services: {
      apiGateway: { status: 'HEALTHY' },
      database: { status: 'HEALTHY', provider: 'Firestore / Synchronized Storage' },
      cacheManager: cacheManager.getMetrics(),
      rateLimiter: rateLimiter.getMetrics(),
      circuitBreakers: breakerStatuses
    }
  };
}
