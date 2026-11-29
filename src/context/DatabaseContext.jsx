import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_COMPANIES,
  INITIAL_OFFERS,
  INITIAL_FRAUD_REPORTS,
  INITIAL_BLACKLIST,
  INITIAL_CONSENT_RECORDS,
  INITIAL_AUDIT_LOGS
} from '../data/initialDatabase';
import { createAuditLogEntry } from '../services/auditLogger';
import { cacheManager, CACHE_NAMESPACES } from '../architecture/cacheManager';
import { eventBus, DOMAIN_EVENTS } from '../architecture/eventBus';
import { idempotencyService } from '../architecture/idempotencyService';

const DatabaseContext = createContext(null);

const STORAGE_KEYS = {
  COMPANIES: 'offertrust_db_companies',
  OFFERS: 'offertrust_db_offers',
  FRAUD_REPORTS: 'offertrust_db_fraud_reports',
  BLACKLIST: 'offertrust_db_blacklist',
  CONSENT_RECORDS: 'offertrust_db_consent_records',
  AUDIT_LOGS: 'offertrust_db_audit_logs'
};

export function DatabaseProvider({ children }) {
  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMPANIES);
    return saved ? JSON.parse(saved) : INITIAL_COMPANIES;
  });

  const [offers, setOffers] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.OFFERS);
    return saved ? JSON.parse(saved) : INITIAL_OFFERS;
  });

  const [fraudReports, setFraudReports] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FRAUD_REPORTS);
    return saved ? JSON.parse(saved) : INITIAL_FRAUD_REPORTS;
  });

  const [blacklist, setBlacklist] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BLACKLIST);
    return saved ? JSON.parse(saved) : INITIAL_BLACKLIST;
  });

  const [consentRecords, setConsentRecords] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CONSENT_RECORDS);
    return saved ? JSON.parse(saved) : INITIAL_CONSENT_RECORDS;
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.OFFERS, JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FRAUD_REPORTS, JSON.stringify(fraudReports));
  }, [fraudReports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BLACKLIST, JSON.stringify(blacklist));
  }, [blacklist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONSENT_RECORDS, JSON.stringify(consentRecords));
  }, [consentRecords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Helper to add audit log
  const logAction = ({ actorName, actorEmail, actorRole, action, target, details, severity = 'LOW' }) => {
    const entry = createAuditLogEntry({
      actorName,
      actorEmail,
      actorRole,
      action,
      target,
      details,
      severity
    });
    setAuditLogs(prev => [entry, ...prev]);
  };

  // 1. ADD / VERIFY OFFER LETTER
  const addOffer = (newOfferData, currentUser) => {
    const id = 'off-' + Date.now();
    const offer = {
      id,
      userId: currentUser?.id || 'guest',
      candidateName: newOfferData.candidateName || currentUser?.name || 'Candidate',
      candidateEmail: currentUser?.email || 'candidate@example.com',
      uploadedAt: new Date().toISOString(),
      consentShared: newOfferData.consentShared !== undefined ? newOfferData.consentShared : true,
      ...newOfferData
    };

    setOffers(prev => [offer, ...prev]);

    // Concept 2: Cache Invalidation
    cacheManager.invalidateNamespace(CACHE_NAMESPACES.DASHBOARD_STATS);

    // Concept 16 & 17: Pub/Sub & Event-Driven Architecture Dispatch
    eventBus.publish(DOMAIN_EVENTS.OFFER_UPLOADED, {
      offerId: offer.id,
      companyName: offer.companyName,
      status: offer.status,
      confidenceScore: offer.confidenceScore
    }, {
      actor: { id: currentUser?.id, name: currentUser?.name, role: currentUser?.role || 'candidate' },
      correlationId: `corr_offer_${offer.id}`
    });

    if (offer.status === 'Verified') {
      eventBus.publish(DOMAIN_EVENTS.OFFER_VERIFICATION_COMPLETED, { offerId: offer.id }, { correlationId: `corr_offer_${offer.id}` });
    } else if (offer.status === 'Suspicious') {
      eventBus.publish(DOMAIN_EVENTS.OFFER_SUSPICIOUS_FLAGGED, { offerId: offer.id }, { correlationId: `corr_offer_${offer.id}` });
    }

    logAction({
      actorName: currentUser?.name || 'Candidate',
      actorEmail: currentUser?.email || 'user@demo.com',
      actorRole: currentUser?.role || 'candidate',
      action: 'OFFER_LETTER_SUBMITTED',
      target: `${offer.offerId} (${offer.companyName})`,
      details: `Offer uploaded and verified with status: ${offer.status} (Score: ${offer.confidenceScore}%).`,
      severity: offer.status === 'Suspicious' ? 'HIGH' : (offer.status === 'Duplicate Detected' ? 'MEDIUM' : 'LOW')
    });

    return offer;
  };

  // 2. TOGGLE SALARY CONSENT
  const toggleSalaryConsent = (offerId, newConsentState, currentUser) => {
    setOffers(prev => prev.map(o => {
      if (o.id === offerId) {
        return { ...o, consentShared: newConsentState };
      }
      return o;
    }));

    const targetOffer = offers.find(o => o.id === offerId);

    const consentEntry = {
      id: 'consent-' + Date.now(),
      candidateId: currentUser?.id || 'user-candidate-1',
      candidateName: currentUser?.name || 'Alex Morgan',
      offerId,
      authorizedEntityName: targetOffer?.companyName || 'Verified Corporate Partners',
      permission: 'VIEW_COMPENSATION',
      status: newConsentState ? 'ACTIVE' : 'REVOKED',
      grantedAt: new Date().toISOString(),
      revokedAt: newConsentState ? null : new Date().toISOString(),
      purpose: newConsentState 
        ? 'Explicit candidate authorization to share verified CTC with recruiters'
        : 'Permission revoked by candidate. CTC masked in all corporate queries.'
    };

    setConsentRecords(prev => [consentEntry, ...prev]);

    // Concept 16: Event Dispatch
    eventBus.publish(
      newConsentState ? DOMAIN_EVENTS.COMPENSATION_CONSENT_GRANTED : DOMAIN_EVENTS.COMPENSATION_CONSENT_REVOKED,
      { offerId, consentState: newConsentState },
      { actor: { id: currentUser?.id, role: 'candidate' } }
    );

    logAction({
      actorName: currentUser?.name || 'Candidate',
      actorEmail: currentUser?.email || 'candidate@demo.com',
      actorRole: 'candidate',
      action: newConsentState ? 'SALARY_CONSENT_GRANTED' : 'SALARY_CONSENT_REVOKED',
      target: `${targetOffer?.companyName || 'Offer'} (${offerId})`,
      details: newConsentState ? 'Candidate enabled compensation disclosure.' : 'Candidate masked compensation details.',
      severity: 'LOW'
    });
  };

  // 3. COMPANY REGISTRATION & VERIFICATION WORKFLOW
  const submitCompanyVerification = (companyData, currentUser) => {
    const id = 'comp-' + Date.now();
    const newCompany = {
      id,
      name: companyData.name,
      legalName: companyData.legalName || companyData.name,
      cin: companyData.cin,
      domain: companyData.domain,
      allowedDomains: [companyData.domain],
      authorizedEmail: companyData.authorizedEmail,
      industry: companyData.industry || 'Technology Services',
      headquarters: companyData.headquarters || 'India',
      verificationStatus: 'pending',
      verifiedAt: null,
      trustScore: 70,
      badge: 'Verification Pending Review',
      authorizedSignatories: [
        { name: currentUser?.name || 'HR Representative', designation: 'Talent Acquisition', email: currentUser?.email || companyData.authorizedEmail }
      ],
      offerIdPrefix: companyData.name.slice(0, 4).toUpperCase() + '-',
      website: companyData.website || `https://${companyData.domain}`,
      documentsSubmitted: companyData.documentsSubmitted || ['Certificate of Incorporation', 'GST Document', 'Official Board Resolution'],
      submittedAt: new Date().toISOString()
    };

    setCompanies(prev => [newCompany, ...prev]);

    logAction({
      actorName: currentUser?.name || 'HR Partner',
      actorEmail: currentUser?.email || 'hr@company.com',
      actorRole: 'hr',
      action: 'COMPANY_VERIFICATION_SUBMITTED',
      target: newCompany.name,
      details: `Company verification initiated for ${newCompany.name} (CIN: ${newCompany.cin}).`,
      severity: 'LOW'
    });

    return newCompany;
  };

  const approveCompanyVerification = (companyId, currentUser) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        return {
          ...c,
          verificationStatus: 'verified',
          verifiedAt: new Date().toISOString(),
          trustScore: 95,
          badge: 'Government & Corporate Verified'
        };
      }
      return c;
    }));

    // Invalidate company cache
    cacheManager.invalidateNamespace(CACHE_NAMESPACES.COMPANIES);
    cacheManager.invalidateNamespace(CACHE_NAMESPACES.DASHBOARD_STATS);

    const company = companies.find(c => c.id === companyId);

    // Event Publish
    eventBus.publish(DOMAIN_EVENTS.COMPANY_VERIFIED, {
      companyId,
      companyName: company?.name
    }, { actor: { id: currentUser?.id, role: 'admin' } });

    logAction({
      actorName: currentUser?.name || 'Admin',
      actorEmail: currentUser?.email || 'admin@offertrust.org',
      actorRole: 'admin',
      action: 'COMPANY_VERIFICATION_APPROVED',
      target: company?.name || companyId,
      details: `Official verified enterprise badge granted to ${company?.name}.`,
      severity: 'LOW'
    });
  };

  const rejectCompanyVerification = (companyId, reason, currentUser) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        return {
          ...c,
          verificationStatus: 'rejected',
          rejectionReason: reason,
          badge: 'Verification Rejected'
        };
      }
      return c;
    }));

    const company = companies.find(c => c.id === companyId);

    logAction({
      actorName: currentUser?.name || 'Admin',
      actorEmail: currentUser?.email || 'admin@offertrust.org',
      actorRole: 'admin',
      action: 'COMPANY_VERIFICATION_REJECTED',
      target: company?.name || companyId,
      details: `Verification rejected: ${reason}`,
      severity: 'MEDIUM'
    });
  };

  // 4. REPORT MANAGEMENT SYSTEM (Candidates, Admin Investigation, HR Response)
  const submitReport = (reportData, currentUser) => {
    const trackingId = 'REP-2026-' + Math.floor(10000 + Math.random() * 90000);
    const newReport = {
      id: trackingId,
      reportTrackingId: trackingId,
      reportId: trackingId,
      reporterId: currentUser?.id || 'guest-reporter',
      reportedBy: currentUser?.name || 'Concerned Candidate',
      reporterEmail: currentUser?.email || 'reporter@example.com',
      reporterRole: currentUser?.role || 'candidate',
      title: reportData.title || `${reportData.category || 'Recruitment Incident'} - ${reportData.companyName || reportData.targetEntity || 'Target Entity'}`,
      category: reportData.category || 'Fake offer letters',
      companyName: reportData.companyName || reportData.claimedCompany || reportData.targetEntity || 'Unspecified Entity',
      companyId: reportData.companyId || null,
      targetEntity: reportData.targetEntity || reportData.companyName || 'Reported Entity',
      claimedCompany: reportData.claimedCompany || reportData.companyName || 'Reported Company',
      recruiterName: reportData.recruiterName || '',
      recruiterEmail: reportData.recruiterEmail || reportData.targetEmailOrContact || '',
      targetEmailOrContact: reportData.targetEmailOrContact || reportData.recruiterEmail || '',
      jobRole: reportData.jobRole || 'Applicant',
      offerId: reportData.offerId || null,
      incidentDate: reportData.incidentDate || new Date().toISOString().split('T')[0],
      description: reportData.description,
      evidenceFiles: reportData.evidenceFiles && reportData.evidenceFiles.length > 0 ? reportData.evidenceFiles : [
        {
          evidenceId: 'ev-' + Date.now(),
          fileName: 'Incident_Evidence_Document.pdf',
          fileSize: '1.2 MB',
          fileType: 'application/pdf',
          uploadedBy: currentUser?.name || 'Candidate',
          uploadedAt: new Date().toISOString(),
          description: 'Initial evidence submitted with report'
        }
      ],
      status: 'Submitted', // 'Submitted' | 'Under Review' | 'Additional Information Required' | 'Investigation in Progress' | 'Resolved' | 'Rejected' | 'Closed'
      priority: reportData.priority || (reportData.category === 'Payment demands for recruitment' ? 'Critical' : 'High'),
      assignedAdminId: null,
      assignedAdminName: null,
      resolutionReason: null,
      adminNotes: 'Awaiting initial compliance triage.',
      companyResponse: null,
      internalNotes: [],
      candidateResponses: [],
      companyResponses: [],
      timeline: [
        {
          timelineId: 'tl-' + Date.now(),
          action: 'Report Submitted',
          performedBy: `${currentUser?.name || 'Candidate'} (${currentUser?.role || 'candidate'})`,
          timestamp: new Date().toISOString(),
          publicMessage: `Report filed under category "${reportData.category || 'Recruitment Fraud'}" with ${reportData.evidenceFiles?.length || 1} evidence file(s).`,
          visibility: 'public'
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setFraudReports(prev => [newReport, ...prev]);

    cacheManager.invalidateNamespace(CACHE_NAMESPACES.DASHBOARD_STATS);

    eventBus.publish(DOMAIN_EVENTS.FRAUD_REPORT_SUBMITTED, {
      reportTrackingId: trackingId,
      targetEntity: newReport.targetEntity,
      category: newReport.category
    }, { actor: { id: currentUser?.id, role: currentUser?.role } });

    logAction({
      actorName: currentUser?.name || 'Reporter',
      actorEmail: currentUser?.email || 'reporter@example.com',
      actorRole: currentUser?.role || 'candidate',
      action: 'REPORT_SUBMITTED',
      target: `${trackingId} (${newReport.companyName})`,
      details: `Report registered: "${newReport.title}" (${newReport.category}).`,
      severity: newReport.priority === 'Critical' ? 'HIGH' : 'MEDIUM'
    });

    return newReport;
  };

  const submitFraudReport = submitReport; // Alias for backward compatibility

  const updateReportStatus = (reportId, newStatus, resolutionReason = null, currentUser) => {
    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        const timelineItem = {
          timelineId: 'tl-' + Date.now(),
          action: `Status: ${newStatus}`,
          performedBy: `${currentUser?.name || 'Admin'} (${currentUser?.role || 'admin'})`,
          timestamp: new Date().toISOString(),
          publicMessage: resolutionReason ? `Status changed to ${newStatus}. Rationale: ${resolutionReason}` : `Investigation status updated to ${newStatus}.`,
          visibility: 'public'
        };

        return {
          ...r,
          status: newStatus,
          resolutionReason: resolutionReason || r.resolutionReason,
          adminNotes: resolutionReason ? `Resolution: ${resolutionReason}` : r.adminNotes,
          timeline: [...(r.timeline || []), timelineItem],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));

    logAction({
      actorName: currentUser?.name || 'Admin',
      actorEmail: currentUser?.email || 'admin@offertrust.org',
      actorRole: currentUser?.role || 'admin',
      action: 'REPORT_STATUS_UPDATED',
      target: reportId,
      details: `Report status set to ${newStatus}. Reason: ${resolutionReason || 'N/A'}`,
      severity: newStatus === 'Resolved' ? 'MEDIUM' : 'LOW'
    });
  };

  const assignReportAdmin = (reportId, adminId, adminName, currentUser) => {
    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        const timelineItem = {
          timelineId: 'tl-' + Date.now(),
          action: 'Investigator Assigned',
          performedBy: `${currentUser?.name || 'Admin'}`,
          timestamp: new Date().toISOString(),
          publicMessage: `Assigned to compliance investigator ${adminName}.`,
          visibility: 'public'
        };

        return {
          ...r,
          assignedAdminId: adminId,
          assignedAdminName: adminName,
          status: r.status === 'Submitted' ? 'Under Review' : r.status,
          timeline: [...(r.timeline || []), timelineItem],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));

    logAction({
      actorName: currentUser?.name || 'Admin',
      actorEmail: currentUser?.email || 'admin@offertrust.org',
      actorRole: 'admin',
      action: 'REPORT_ASSIGNED',
      target: `${reportId} -> ${adminName}`,
      details: `Report assigned to investigator ${adminName}.`,
      severity: 'LOW'
    });
  };

  const updateReportPriority = (reportId, priority, currentUser) => {
    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        const timelineItem = {
          timelineId: 'tl-' + Date.now(),
          action: `Priority: ${priority}`,
          performedBy: `${currentUser?.name || 'Admin'}`,
          timestamp: new Date().toISOString(),
          publicMessage: `Priority level adjusted to ${priority}.`,
          visibility: 'public'
        };

        return {
          ...r,
          priority,
          timeline: [...(r.timeline || []), timelineItem],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));
  };

  const addReportEvidence = (reportId, evidenceFile, currentUser) => {
    const newEvidence = {
      evidenceId: 'ev-' + Date.now(),
      fileName: evidenceFile.name || 'Additional_Evidence.pdf',
      fileSize: evidenceFile.size ? `${(evidenceFile.size / 1024).toFixed(1)} KB` : '1.0 MB',
      fileType: evidenceFile.type || 'application/pdf',
      uploadedBy: currentUser?.name || 'User',
      uploadedAt: new Date().toISOString(),
      description: evidenceFile.description || 'Supplementary evidence document'
    };

    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        const timelineItem = {
          timelineId: 'tl-' + Date.now(),
          action: 'Additional Evidence Uploaded',
          performedBy: `${currentUser?.name || 'User'}`,
          timestamp: new Date().toISOString(),
          publicMessage: `Supplementary document "${newEvidence.fileName}" uploaded.`,
          visibility: 'public'
        };

        return {
          ...r,
          evidenceFiles: [...(r.evidenceFiles || []), newEvidence],
          status: r.status === 'Additional Information Required' ? 'Investigation in Progress' : r.status,
          timeline: [...(r.timeline || []), timelineItem],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));

    logAction({
      actorName: currentUser?.name || 'User',
      actorEmail: currentUser?.email || 'user@demo.com',
      actorRole: currentUser?.role || 'candidate',
      action: 'REPORT_EVIDENCE_ADDED',
      target: reportId,
      details: `Evidence uploaded: ${newEvidence.fileName}.`,
      severity: 'LOW'
    });
  };

  const addReportInternalNote = (reportId, noteText, currentUser) => {
    const newNote = {
      noteId: 'in-' + Date.now(),
      adminId: currentUser?.id || 'admin-1',
      adminName: currentUser?.name || 'Compliance Admin',
      note: noteText,
      createdAt: new Date().toISOString()
    };

    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        return {
          ...r,
          internalNotes: [...(r.internalNotes || []), newNote],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));
  };

  const sendCandidateResponse = (reportId, messageText, currentUser) => {
    const newResp = {
      responseId: 'resp-' + Date.now(),
      senderId: currentUser?.id || 'user-admin-1',
      senderName: `${currentUser?.name || 'Compliance Admin'} (${currentUser?.role?.toUpperCase() || 'ADMIN'})`,
      senderRole: currentUser?.role || 'admin',
      message: messageText,
      createdAt: new Date().toISOString()
    };

    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        const timelineItem = {
          timelineId: 'tl-' + Date.now(),
          action: 'Investigator Message',
          performedBy: currentUser?.name || 'Admin',
          timestamp: new Date().toISOString(),
          publicMessage: `Message dispatched to candidate: "${messageText.slice(0, 80)}..."`,
          visibility: 'public'
        };

        return {
          ...r,
          candidateResponses: [...(r.candidateResponses || []), newResp],
          timeline: [...(r.timeline || []), timelineItem],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));
  };

  const sendCompanyResponse = (reportId, responseText, attachments = [], currentUser) => {
    const newCompanyResp = {
      responseId: 'cmpr-' + Date.now(),
      senderId: currentUser?.id || 'user-hr-1',
      senderName: `${currentUser?.name || 'HR Representative'} (${currentUser?.companyName || 'Enterprise'})`,
      senderRole: 'hr',
      companyName: currentUser?.companyName || 'Corporate Entity',
      message: responseText,
      attachments: attachments.length > 0 ? attachments : ['Official_Corporate_Statement.pdf'],
      createdAt: new Date().toISOString()
    };

    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        const timelineItem = {
          timelineId: 'tl-' + Date.now(),
          action: 'Official Corporate Statement',
          performedBy: currentUser?.name || 'HR Official',
          timestamp: new Date().toISOString(),
          publicMessage: `Official response recorded by ${currentUser?.companyName || 'Company'}.`,
          visibility: 'public'
        };

        return {
          ...r,
          companyResponse: responseText,
          companyResponses: [...(r.companyResponses || []), newCompanyResp],
          timeline: [...(r.timeline || []), timelineItem],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));

    logAction({
      actorName: currentUser?.name || 'HR',
      actorEmail: currentUser?.email || 'hr@company.com',
      actorRole: 'hr',
      action: 'COMPANY_REPORT_RESPONSE_SUBMITTED',
      target: reportId,
      details: `Official statement published by ${currentUser?.companyName}.`,
      severity: 'LOW'
    });
  };

  const reopenReport = (reportId, reason, currentUser) => {
    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        const timelineItem = {
          timelineId: 'tl-' + Date.now(),
          action: 'Report Reopened',
          performedBy: currentUser?.name || 'Candidate',
          timestamp: new Date().toISOString(),
          publicMessage: `Report reopened by candidate. Reason: ${reason || 'Contested outcome'}`,
          visibility: 'public'
        };

        return {
          ...r,
          status: 'Under Review',
          timeline: [...(r.timeline || []), timelineItem],
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));
  };

  const escalateReportToBlacklist = (reportId, blacklistData, currentUser) => {
    const targetReport = fraudReports.find(r => r.id === reportId || r.reportTrackingId === reportId);
    if (!targetReport) return null;

    const blEntry = addToBlacklist({
      entityName: blacklistData.entityName || targetReport.targetEntity || targetReport.companyName,
      category: blacklistData.category || 'Recruitment Extortion Syndicate',
      contactDetails: targetReport.targetEmailOrContact || targetReport.recruiterEmail || 'Multiple fraudulent channels',
      fakeDomains: blacklistData.fakeDomains || [targetReport.recruiterEmail?.split('@')[1] || 'fraudulent-domain.xyz'],
      impersonatedCompanies: [targetReport.companyName],
      evidenceSummary: `Corroborated by Report #${targetReport.reportTrackingId}: ${targetReport.description.slice(0, 180)}...`,
      confirmedVictimsCount: 1,
      evidenceDocuments: targetReport.evidenceFiles?.map(e => e.fileName) || ['Forensic submission verified by OfferTrust Admin']
    }, currentUser);

    updateReportStatus(reportId, 'Resolved', `Evidence corroborated fraud. Entity escalated to OfferTrust Public Blacklist (Entry #${blEntry.id}).`, currentUser);

    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        return {
          ...r,
          blacklistedEntryId: blEntry.id
        };
      }
      return r;
    }));

    return blEntry;
  };

  const updateFraudReport = (reportId, updates, currentUser) => {
    setFraudReports(prev => prev.map(r => {
      if (r.id === reportId || r.reportTrackingId === reportId) {
        return {
          ...r,
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    }));

    logAction({
      actorName: currentUser?.name || 'Admin',
      actorEmail: currentUser?.email || 'admin@offertrust.org',
      actorRole: currentUser?.role || 'admin',
      action: 'FRAUD_REPORT_UPDATED',
      target: reportId,
      details: `Report status updated to: ${updates.status || 'Updated'}. Notes: ${updates.adminNotes || 'Response added.'}`,
      severity: updates.status === 'Verified' ? 'HIGH' : 'LOW'
    });
  };

  // 5. EVIDENCE-BASED BLACKLIST & APPEAL SYSTEM
  const addToBlacklist = (entryData, currentUser) => {
    const id = 'bl-' + Date.now();
    const newEntry = {
      id,
      entityName: entryData.entityName,
      category: entryData.category || 'Fraudulent Entity',
      contactDetails: entryData.contactDetails || 'N/A',
      fakeDomains: entryData.fakeDomains || [],
      impersonatedCompanies: entryData.impersonatedCompanies || [],
      evidenceSummary: entryData.evidenceSummary,
      confirmedVictimsCount: entryData.confirmedVictimsCount || 1,
      blacklistedAt: new Date().toISOString(),
      blacklistedBy: `${currentUser?.name || 'Admin'} (${currentUser?.title || 'Trust Officer'})`,
      status: 'Active Blacklist',
      appealStatus: 'None',
      evidenceDocuments: entryData.evidenceDocuments || ['Forensic submission verified by OfferTrust Admin']
    };

    setBlacklist(prev => [newEntry, ...prev]);

    cacheManager.invalidateNamespace(CACHE_NAMESPACES.BLACKLIST_SUMMARY);

    logAction({
      actorName: currentUser?.name || 'Admin',
      actorEmail: currentUser?.email || 'admin@offertrust.org',
      actorRole: 'admin',
      action: 'BLACKLIST_ENTRY_ADDED',
      target: newEntry.entityName,
      details: `Entity added to public evidence-backed blacklist: ${newEntry.entityName}.`,
      severity: 'CRITICAL'
    });

    return newEntry;
  };

  const submitBlacklistAppeal = (blacklistId, appealData, currentUser) => {
    setBlacklist(prev => prev.map(b => {
      if (b.id === blacklistId) {
        return {
          ...b,
          status: 'Active Blacklist',
          appealStatus: 'Under Appeal',
          appealNotes: appealData.appealNotes,
          appealSubmittedAt: new Date().toISOString(),
          appealDocuments: appealData.appealDocuments || ['Official Legal Rebuttal & Certificate of Good Standing']
        };
      }
      return b;
    }));

    const entity = blacklist.find(b => b.id === blacklistId);

    logAction({
      actorName: currentUser?.name || 'Appealing Party',
      actorEmail: currentUser?.email || 'legal@appeal.org',
      actorRole: 'user',
      action: 'BLACKLIST_APPEAL_SUBMITTED',
      target: entity?.entityName || blacklistId,
      details: `Appeal submitted for blacklist listing: "${appealData.appealNotes.slice(0, 60)}..."`,
      severity: 'MEDIUM'
    });
  };

  const resolveBlacklistAppeal = (blacklistId, decision, resolutionNotes, currentUser) => {
    // decision: 'REVOKE_LISTING' or 'UPHOLD_BLACKLIST'
    setBlacklist(prev => prev.map(b => {
      if (b.id === blacklistId) {
        if (decision === 'REVOKE_LISTING') {
          return {
            ...b,
            status: 'Revoked',
            appealStatus: 'Appeal Granted',
            resolutionNotes,
            resolvedAt: new Date().toISOString()
          };
        } else {
          return {
            ...b,
            status: 'Active Blacklist',
            appealStatus: 'Appeal Rejected (Upheld)',
            resolutionNotes,
            resolvedAt: new Date().toISOString()
          };
        }
      }
      return b;
    }));

    const entity = blacklist.find(b => b.id === blacklistId);

    logAction({
      actorName: currentUser?.name || 'Admin',
      actorEmail: currentUser?.email || 'admin@offertrust.org',
      actorRole: 'admin',
      action: 'BLACKLIST_APPEAL_RESOLVED',
      target: entity?.entityName || blacklistId,
      details: `Appeal resolved with decision: ${decision}. Notes: ${resolutionNotes}`,
      severity: 'HIGH'
    });
  };

  const deleteOffer = (offerId, currentUser) => {
    setOffers(prev => prev.filter(o => o.id !== offerId));
    logAction({
      actorName: currentUser?.name || 'User',
      actorEmail: currentUser?.email || 'user@example.com',
      actorRole: currentUser?.role || 'candidate',
      action: 'OFFER_DELETED',
      target: offerId,
      details: `Offer record ${offerId} removed from candidate dashboard.`,
      severity: 'LOW'
    });
  };

  const resetDatabaseToDefaults = () => {
    localStorage.removeItem(STORAGE_KEYS.COMPANIES);
    localStorage.removeItem(STORAGE_KEYS.OFFERS);
    localStorage.removeItem(STORAGE_KEYS.FRAUD_REPORTS);
    localStorage.removeItem(STORAGE_KEYS.BLACKLIST);
    localStorage.removeItem(STORAGE_KEYS.CONSENT_RECORDS);
    localStorage.removeItem(STORAGE_KEYS.AUDIT_LOGS);

    setCompanies(INITIAL_COMPANIES);
    setOffers(INITIAL_OFFERS);
    setFraudReports(INITIAL_FRAUD_REPORTS);
    setBlacklist(INITIAL_BLACKLIST);
    setConsentRecords(INITIAL_CONSENT_RECORDS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
  };

  return (
    <DatabaseContext.Provider value={{
      companies,
      offers,
      fraudReports,
      reports: fraudReports,
      blacklist,
      consentRecords,
      auditLogs,
      addOffer,
      toggleSalaryConsent,
      submitCompanyVerification,
      approveCompanyVerification,
      rejectCompanyVerification,
      submitFraudReport,
      submitReport,
      updateReportStatus,
      assignReportAdmin,
      updateReportPriority,
      addReportEvidence,
      addReportInternalNote,
      sendCandidateResponse,
      sendCompanyResponse,
      reopenReport,
      escalateReportToBlacklist,
      updateFraudReport,
      addToBlacklist,
      submitBlacklistAppeal,
      resolveBlacklistAppeal,
      deleteOffer,
      resetDatabaseToDefaults
    }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
