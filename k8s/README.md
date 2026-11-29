# Kubernetes Architecture Evaluation (Concept 8: Kubernetes)

## Architectural Recommendation
For the current **OfferTrust** platform:
- **Hackathon / MVP / High-Growth Stage**: **Managed Hosting (Firebase Hosting / Cloud Functions / Cloud Run)** is the strongly recommended architecture. It provides automatic zero-management scaling, built-in global SSL, zero cold-start edge caching, and significantly lower operational overhead and cost compared to maintaining an active Kubernetes control plane.
- **Enterprise Stage (Multi-Service / On-Premise Government Registry)**: If OfferTrust is integrated directly into a private Government MCA data center or dedicated multi-cloud cluster, the provided Kubernetes manifests (`deployment.yaml`, `service.yaml`, `ingress.yaml`, `hpa.yaml`) provide production-ready deployment with:
  - 3-replica baseline with auto-scaling to 10 pods via Horizontal Pod Autoscaler (HPA) when CPU > 70%.
  - Zero-downtime rolling update strategy (`maxUnavailable: 0`).
  - Liveness and readiness health checks pointing to `/api/health`.
  - Non-root container security context (`runAsUser: 1001`).
  - Automated Let's Encrypt TLS ingress.
