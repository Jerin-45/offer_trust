// Production Event-Driven Architecture & Pub/Sub Engine (Concepts 16 & 17)
// Provides decoupled asynchronous domain event dispatching with CloudEvents correlation tracing

export const DOMAIN_EVENTS = {
  OFFER_UPLOADED: 'OfferUploaded',
  OFFER_VERIFICATION_COMPLETED: 'OfferVerificationCompleted',
  OFFER_SUSPICIOUS_FLAGGED: 'OfferSuspiciousFlagged',
  COMPANY_VERIFIED: 'CompanyVerified',
  FRAUD_REPORT_SUBMITTED: 'FraudReportSubmitted',
  FRAUD_REPORT_REVIEWED: 'FraudReportReviewed',
  COMPENSATION_CONSENT_GRANTED: 'CompensationConsentGranted',
  COMPENSATION_CONSENT_REVOKED: 'CompensationConsentRevoked'
};

class EventBus {
  constructor() {
    this.subscribers = new Map();
    this.eventHistory = [];
    this.maxHistorySize = 100;
  }

  /**
   * Subscribes a listener to a domain event topic
   * @param {string} eventName - DOMAIN_EVENTS
   * @param {function} handlerFn - Callback receiving event envelope
   * @returns {function} Unsubscribe function
   */
  subscribe(eventName, handlerFn) {
    if (!this.subscribers.has(eventName)) {
      this.subscribers.set(eventName, new Set());
    }

    this.subscribers.get(eventName).add(handlerFn);

    return () => {
      this.subscribers.get(eventName)?.delete(handlerFn);
    };
  }

  /**
   * Publishes a domain event with a standardized event envelope
   * @param {string} eventName - Event name in past tense
   * @param {object} payload - Domain payload data
   * @param {object} metadata - { actor, correlationId }
   */
  async publish(eventName, payload, metadata = {}) {
    const envelope = {
      eventId: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      eventName,
      timestamp: new Date().toISOString(),
      correlationId: metadata.correlationId || `corr_${Date.now()}`,
      actor: metadata.actor || { id: 'system', role: 'system' },
      payload
    };

    // Store in audit event history
    this.eventHistory.unshift(envelope);
    if (this.eventHistory.length > this.maxHistorySize) {
      this.eventHistory.pop();
    }

    console.info(`[EventBus: PubSub] Published ${envelope.eventName} (${envelope.eventId}) with Correlation ID: ${envelope.correlationId}`);

    const listeners = this.subscribers.get(eventName);
    if (listeners && listeners.size > 0) {
      for (const handler of listeners) {
        try {
          await handler(envelope);
        } catch (err) {
          console.error(`[EventBus] Subscriber failed on ${eventName}:`, err);
        }
      }
    }

    return envelope;
  }

  getRecentEvents(limit = 20) {
    return this.eventHistory.slice(0, limit);
  }

  getMetrics() {
    return {
      status: 'ACTIVE',
      totalDispatchedEvents: this.eventHistory.length,
      activeTopics: this.subscribers.size,
      recentEvents: this.getRecentEvents(5)
    };
  }
}

export const eventBus = new EventBus();
