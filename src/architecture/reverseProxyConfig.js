// Reverse Proxy & Security Headers Configuration (Concept 4: Reverse Proxy & Concept 3: Load Balancing)

export const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://apis.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: blob:; connect-src 'self' https://*.firebaseio.com https://*.googleapis.com wss://*.firebaseio.com; frame-ancestors 'none';",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()'
};

export const STATIC_CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=31536000, immutable'
};

export const REVERSE_PROXY_UPSTREAMS = [
  { host: 'app-node-01.internal.offertrust.org', port: 8080, weight: 3, maxFails: 2, failTimeout: '10s' },
  { host: 'app-node-02.internal.offertrust.org', port: 8080, weight: 3, maxFails: 2, failTimeout: '10s' },
  { host: 'app-node-backup.internal.offertrust.org', port: 8080, weight: 1, backup: true }
];
