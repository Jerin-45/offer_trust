// Production API Gateway (Concept 5: API Gateway)
// Centralized entry point enforcing Authentication, RBAC, Rate Limiting, Sanitization & Idempotency

import { rateLimiter } from './rateLimiter.js';
import { sanitizePayload } from './sanitizer.js';
import { idempotencyService } from './idempotencyService.js';

export const USER_ROLES = {
  CANDIDATE: 'candidate',
  HR: 'hr',
  ADMIN: 'admin'
};

// Route registry defining access policies
export const ROUTE_POLICIES = {
  // Public Routes
  'POST /auth/login': { rateLimitBucket: 'auth', requiredRole: null },
  'POST /auth/register': { rateLimitBucket: 'auth', requiredRole: null },
  'GET /public/blacklist': { rateLimitBucket: 'general', requiredRole: null },
  'GET /public/companies': { rateLimitBucket: 'general', requiredRole: null },

  // Candidate Authorized Routes
  'POST /candidate/offer/upload': { rateLimitBucket: 'upload', requiredRole: USER_ROLES.CANDIDATE },
  'POST /candidate/offer/verify': { rateLimitBucket: 'verify', requiredRole: USER_ROLES.CANDIDATE },
  'POST /candidate/consent/toggle': { rateLimitBucket: 'general', requiredRole: USER_ROLES.CANDIDATE },
  'POST /candidate/fraud/report': { rateLimitBucket: 'fraud_report', requiredRole: USER_ROLES.CANDIDATE },

  // HR / Enterprise Authorized Routes
  'POST /hr/offer/register-template': { rateLimitBucket: 'upload', requiredRole: USER_ROLES.HR },
  'POST /hr/fraud/respond': { rateLimitBucket: 'fraud_report', requiredRole: USER_ROLES.HR },
  'POST /hr/candidate/query-offer': { rateLimitBucket: 'verify', requiredRole: USER_ROLES.HR },

  // Admin Master Routes
  'POST /admin/company/approve': { rateLimitBucket: 'general', requiredRole: USER_ROLES.ADMIN },
  'POST /admin/company/reject': { rateLimitBucket: 'general', requiredRole: USER_ROLES.ADMIN },
  'POST /admin/blacklist/add': { rateLimitBucket: 'general', requiredRole: USER_ROLES.ADMIN },
  'POST /admin/blacklist/resolve-appeal': { rateLimitBucket: 'general', requiredRole: USER_ROLES.ADMIN },
  'GET /admin/audit-logs': { rateLimitBucket: 'general', requiredRole: USER_ROLES.ADMIN },
  'GET /admin/system-health': { rateLimitBucket: 'general', requiredRole: USER_ROLES.ADMIN }
};

class ApiGateway {
  constructor() {
    this.routes = new Map();
    this.totalHandledRequests = 0;
    this.totalUnauthorizedBlocks = 0;
  }

  /**
   * Registers an endpoint handler
   */
  register(routeKey, handlerFn) {
    this.routes.set(routeKey, handlerFn);
  }

  /**
   * Dispatches a request through the full API Gateway middleware pipeline
   * @param {object} req - { method, path, user, payload, headers }
   * @returns {Promise<object>} Standardized API Gateway JSON response
   */
  async handleRequest(req) {
    this.totalHandledRequests++;
    const method = (req.method || 'GET').toUpperCase();
    const path = req.path || '/';
    const routeKey = `${method} ${path}`;
    const policy = ROUTE_POLICIES[routeKey];
    const user = req.user || null;
    const clientIp = req.headers?.['x-forwarded-for'] || req.ip || '127.0.0.1';
    const idempotencyKey = req.headers?.['x-idempotency-key'] || req.idempotencyKey;

    // 1. Check Rate Limiting
    const bucket = policy?.rateLimitBucket || 'general';
    const rateCheck = rateLimiter.checkLimit(bucket, user?.id || clientIp);

    if (!rateCheck.allowed) {
      return {
        success: false,
        statusCode: 429,
        error: rateCheck.error,
        retryAfter: rateCheck.retryAfterSeconds,
        timestamp: new Date().toISOString()
      };
    }

    // 2. Authentication & Role-Based Access Control (RBAC)
    if (policy?.requiredRole) {
      if (!user) {
        this.totalUnauthorizedBlocks++;
        return {
          success: false,
          statusCode: 401,
          error: 'HTTP 401: Unauthorized. Authentication required to access this endpoint.',
          timestamp: new Date().toISOString()
        };
      }

      // Check role authorization
      const hasPermission = this._checkRolePermission(user.role, policy.requiredRole);
      if (!hasPermission) {
        this.totalUnauthorizedBlocks++;
        return {
          success: false,
          statusCode: 403,
          error: `HTTP 403: Forbidden. Role "${user.role}" does not have authorization to invoke "${routeKey}". Required: "${policy.requiredRole}".`,
          timestamp: new Date().toISOString()
        };
      }
    }

    // 3. Request Input Sanitization
    const sanitizedPayload = sanitizePayload(req.payload);

    // 4. Handler Execution (with Idempotency if provided)
    const handler = this.routes.get(routeKey);

    if (!handler) {
      return {
        success: false,
        statusCode: 404,
        error: `HTTP 404: Endpoint "${routeKey}" not found in API Gateway route registry.`,
        timestamp: new Date().toISOString()
      };
    }

    try {
      if (idempotencyKey && method !== 'GET') {
        const idemResult = await idempotencyService.execute(idempotencyKey, async () => {
          return await handler({ ...req, payload: sanitizedPayload });
        });

        return {
          success: true,
          statusCode: idemResult.isDuplicate ? 200 : 201,
          idempotent: true,
          cachedReplay: idemResult.isDuplicate,
          data: idemResult.data,
          timestamp: new Date().toISOString()
        };
      }

      const result = await handler({ ...req, payload: sanitizedPayload });
      return {
        success: true,
        statusCode: 200,
        data: result,
        timestamp: new Date().toISOString()
      };

    } catch (err) {
      console.error(`[API Gateway Error: ${routeKey}]:`, err);
      return {
        success: false,
        statusCode: err.statusCode || 500,
        error: err.message || 'Internal Server Error encountered in API Gateway pipeline.',
        timestamp: new Date().toISOString()
      };
    }
  }

  _checkRolePermission(userRole, requiredRole) {
    if (userRole === USER_ROLES.ADMIN) return true; // Admin has superuser clearance
    if (userRole === requiredRole) return true;
    return false;
  }

  getMetrics() {
    return {
      status: 'ACTIVE',
      totalHandledRequests: this.totalHandledRequests,
      totalUnauthorizedBlocks: this.totalUnauthorizedBlocks,
      registeredRoutes: this.routes.size
    };
  }
}

export const apiGateway = new ApiGateway();

// Initialize standard Route Handlers
apiGateway.register('GET /admin/system-health', async () => {
  const { getSystemHealthReport } = await import('./healthCheck');
  return getSystemHealthReport();
});

apiGateway.register('GET /public/companies', async () => {
  const { INITIAL_COMPANIES } = await import('../data/initialDatabase');
  return INITIAL_COMPANIES;
});

apiGateway.register('GET /public/blacklist', async () => {
  const { INITIAL_BLACKLIST } = await import('../data/initialDatabase');
  return INITIAL_BLACKLIST;
});

apiGateway.register('POST /candidate/consent/toggle', async (req) => {
  return { success: true, offerId: req.payload?.offerId, consentShared: req.payload?.consentShared };
});

apiGateway.register('POST /candidate/fraud/report', async (_req) => {
  return { success: true, trackingId: `FR-${Math.floor(10000 + Math.random() * 90000)}`, status: 'Pending' };
});

apiGateway.register('POST /hr/fraud/respond', async (req) => {
  return { success: true, reportId: req.payload?.reportId, response: req.payload?.response };
});

apiGateway.register('POST /admin/company/approve', async (req) => {
  return { success: true, companyId: req.payload?.companyId, status: 'verified' };
});
