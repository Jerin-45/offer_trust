// Audit Logging Service for OfferTrust Platform Compliance

export function createAuditLogEntry({
  actorName = 'System',
  actorEmail = 'system@offertrust.org',
  actorRole = 'system',
  action,
  target,
  details,
  severity = 'LOW'
}) {
  return {
    id: 'audit-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    timestamp: new Date().toISOString(),
    actorName,
    actorEmail,
    actorRole,
    action,
    target,
    details,
    severity
  };
}
