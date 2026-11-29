// Service Discovery and Endpoint Registry (Concept 9: Service Discovery)
// Dynamically resolves service URLs across environments without hardcoding volatile IP addresses

const DEFAULT_ENDPOINTS = {
  AI_VERIFICATION_SERVICE: 'https://ai-engine.internal.offertrust.org/v1/verify',
  OCR_SERVICE: 'https://ocr.internal.offertrust.org/v1/extract',
  MCA_REGISTRY_API: 'https://mca-sync.gov.in/api/v2/company',
  NOTIFICATION_SERVICE: 'https://notifications.internal.offertrust.org/v1/dispatch'
};

class ServiceDiscovery {
  constructor() {
    this.registry = new Map(Object.entries(DEFAULT_ENDPOINTS));
  }

  /**
   * Resolves the active endpoint URL for a given service
   * Checks Vite environment variables first, then dynamic registry, then default
   * @param {string} serviceName 
   * @returns {string}
   */
  resolve(serviceName) {
    // 1. Check environment variable override
    const envKey = `VITE_${serviceName}_URL`;
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[envKey]) {
      return import.meta.env[envKey];
    }

    // 2. Check dynamic registry
    if (this.registry.has(serviceName)) {
      return this.registry.get(serviceName);
    }

    throw new Error(`ServiceDiscoveryError: Service "${serviceName}" could not be resolved.`);
  }

  /**
   * Registers or updates a service endpoint (e.g. on container start)
   */
  register(serviceName, url) {
    this.registry.set(serviceName, url);
  }

  getAllServices() {
    return Object.fromEntries(this.registry.entries());
  }
}

export const serviceDiscovery = new ServiceDiscovery();
