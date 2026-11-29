import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge, CompanyBadge } from '../components/common/Badge';
import { FingerprintBadge } from '../components/verification/FingerprintBadge';
import {
  ShieldAlert,
  Building2,
  AlertTriangle,
  FileCheck2,
  CheckCircle2,
  XCircle,
  Users,
  Search,
  History,
  Lock,
  Eye,
  Plus,
  RefreshCw,
  Scale,
  ShieldCheck,
  Cpu
} from 'lucide-react';

export function AdminDashboard() {
  const { currentUser } = useAuth();
  const {
    companies,
    approveCompany,
    rejectCompany,
    offers,
    fraudReports,
    updateFraudReport,
    blacklist,
    updateBlacklistEntry,
    auditLogs
  } = useDatabase();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [adminSearchTerm, setAdminSearchTerm] = useState('');
  
  // In-App Accessible Modal States (replaces browser prompts)
  const [companyToReject, setCompanyToReject] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [reportForNote, setReportForNote] = useState(null);
  const [adminNoteText, setAdminNoteText] = useState('');

  const pendingCompanies = companies.filter(c => c.verificationStatus === 'pending');
  const verifiedCompanies = companies.filter(c => c.verificationStatus === 'verified');
  const suspiciousOffers = offers.filter(o => o.status === 'Suspicious');
  const pendingReports = fraudReports.filter(r => r.status === 'Under Investigation');
  const activeBlacklist = blacklist.filter(b => b.status === 'Blacklisted');
  const appealsPending = blacklist.filter(b => b.appealStatus === 'Under Appeal');

  const handleApproveCompany = (companyId) => {
    approveCompany(companyId, currentUser);
    addToast('Company credentials approved and verified badge issued.', 'success');
  };

  const handleOpenRejectModal = (company) => {
    setCompanyToReject(company);
    setRejectReason('Insufficient MCA corporate credentials or unverifiable business domain.');
  };

  const handleConfirmReject = () => {
    if (!companyToReject) return;
    if (!rejectReason.trim()) {
      addToast('Please provide a specific rejection reason.', 'warning');
      return;
    }
    rejectCompany(companyToReject.id || companyToReject, rejectReason, currentUser);
    addToast(`Corporate registration rejected: ${rejectReason}`, 'info');
    setCompanyToReject(null);
    setRejectReason('');
  };

  const handleOpenNoteModal = (report) => {
    setReportForNote(report);
    setAdminNoteText('');
  };

  const handleConfirmNote = () => {
    if (!reportForNote) return;
    if (!adminNoteText.trim()) {
      addToast('Please enter an investigation note.', 'warning');
      return;
    }
    updateFraudReport(reportForNote.id, { adminNotes: adminNoteText }, currentUser);
    addToast('Administrative investigation note recorded.', 'success');
    setReportForNote(null);
    setAdminNoteText('');
  };

  const handleVerifyFraudReport = (reportId) => {
    updateFraudReport(reportId, {
      status: 'Verified',
      adminNotes: 'Confirmed recruitment scam with corroborated evidence.'
    }, currentUser);
    addToast('Fraud incident verified and marked for public alert.', 'success');
  };

  const handleAppealDecision = (blacklistId, decision) => {
    if (decision === 'REVOKE_LISTING') {
      updateBlacklistEntry(blacklistId, {
        status: 'Delisted',
        appealStatus: 'Approved'
      }, currentUser);
      addToast('Blacklist appeal approved. Entity delisted after review.', 'info');
    } else {
      updateBlacklistEntry(blacklistId, {
        appealStatus: 'Rejected'
      }, currentUser);
      addToast('Appeal rejected. Blacklist listing upheld.', 'warning');
    }
  };

  return (
    <DashboardLayout
      title="Admin Governance & Trust Bureau"
      subtitle="Master control panel for recruitment offer security, corporate vetting, scam triage, and immutable audit logs."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin-reports"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2B2BFF] hover:bg-[#1A1AFF] dark:bg-[#39FF14] dark:hover:bg-[#32E612] text-white dark:text-[#0A1128] font-heading font-black rounded-full text-xs shadow-[0_0_20px_rgba(43,43,255,0.35)] dark:shadow-[0_0_20px_rgba(57,255,20,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4 stroke-[2.5]" />
            <span>Report Triage & Investigation</span>
          </Link>
          <Link
            to="/system-architecture"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-[#2B2BFF] dark:bg-[#39FF14]/15 dark:hover:bg-[#39FF14]/25 dark:text-[#39FF14] border border-blue-200 dark:border-[#39FF14]/30 rounded-full text-xs font-bold backdrop-blur-md transition-all hover:scale-105"
          >
            <Cpu className="w-3.5 h-3.5 text-[#2B2BFF] dark:text-[#39FF14]" />
            <span>20 Concepts Architecture</span>
          </Link>
          <Link
            to="/company-verification"
            className="inline-flex items-center gap-2 px-5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-[#0A1128] dark:text-white font-bold rounded-full text-xs border border-slate-200 dark:border-white/15 transition-all hover:scale-105"
          >
            <Building2 className="w-4 h-4" />
            <span>Onboard Enterprise</span>
          </Link>
        </div>
      }
    >
      <div className="space-y-8 font-sans">
        {/* Metric Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Pending Companies"
            value={pendingCompanies.length}
            subtitle={`${verifiedCompanies.length} fully verified`}
            icon={Building2}
            color="amber"
          />
          <StatCard
            title="Suspicious Offers"
            value={suspiciousOffers.length}
            subtitle="Flagged by AI heuristics"
            icon={AlertTriangle}
            color="rose"
          />
          <StatCard
            title="Fraud Reports Filed"
            value={fraudReports.length}
            subtitle={`${pendingReports.length} requiring investigation`}
            icon={AlertTriangle}
            color="rose"
          />
          <StatCard
            title="Confirmed Blacklisted"
            value={activeBlacklist.length}
            subtitle={`${appealsPending.length} appeals under review`}
            icon={ShieldAlert}
            color="lime"
          />
        </div>

        {/* Administrative Navigation Tabs - Midnight Glass Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: 'Overview & Triage' },
            { id: 'companies', label: `Company Verifications (${pendingCompanies.length})` },
            { id: 'suspicious', label: `Suspicious Offers (${suspiciousOffers.length})` },
            { id: 'reports', label: `Fraud Investigations (${pendingReports.length})` },
            { id: 'blacklist', label: `Blacklist & Appeals (${appealsPending.length})` },
            { id: 'audit', label: 'Tamper-Evident Audit Trail' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#CCFF00] text-[#0A0B0E] font-black shadow-[0_0_15px_rgba(204,255,0,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10 font-medium'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW & TRIAGE */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Urgent Review Queue */}
            <div className="lg:col-span-2 space-y-6">
              {/* Pending Company Verifications Card */}
              <div className="glass-card p-6 sm:p-8 space-y-4 rounded-3xl border border-white/10 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#CCFF00]" />
                    <h3 className="text-base font-bold text-white">Pending Corporate Verifications</h3>
                  </div>
                  <span className="text-xs font-bold text-[#FFAA33] bg-[#FF9500]/15 border border-[#FF9500]/30 px-3 py-0.5 rounded-full">
                    {pendingCompanies.length} In Review
                  </span>
                </div>

                {pendingCompanies.length === 0 ? (
                  <p className="text-xs text-slate-400 italic py-4">All corporate registration applications processed.</p>
                ) : (
                  <div className="space-y-3">
                    {pendingCompanies.map(c => (
                      <div key={c.id} className="p-4 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-white">{c.name}</h4>
                            <span className="text-[10px] font-mono text-slate-300 bg-white/10 px-2 py-0.5 rounded-full border border-white/15">
                              CIN: {c.cin}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">
                            Domain: <strong className="text-[#CCFF00]">@{c.domain}</strong> • Email: {c.authorizedEmail} • Industry: {c.industry}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Documents: {(c.documentsSubmitted || []).join(', ')}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleApproveCompany(c.id)}
                            className="px-3.5 py-1.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] text-xs font-extrabold rounded-full shadow-[0_0_10px_rgba(204,255,0,0.3)] flex items-center gap-1 transition-all hover:scale-105 active:scale-95"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => handleOpenRejectModal(c)}
                            className="px-3.5 py-1.5 bg-[#FF3B30]/15 hover:bg-[#FF3B30]/25 text-[#FF453A] border border-[#FF3B30]/30 text-xs font-bold rounded-full transition-all cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Suspicious Offers Flagged by AI */}
              <div className="glass-card p-6 sm:p-8 space-y-4 rounded-3xl border border-white/10 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-[#FF3B30]" />
                    <h3 className="text-base font-bold text-white">Anomalous / Suspicious Offers Queue</h3>
                  </div>
                  <span className="text-xs font-bold text-[#FF453A] bg-[#FF3B30]/15 border border-[#FF3B30]/30 px-3 py-0.5 rounded-full">
                    {suspiciousOffers.length} High Risk
                  </span>
                </div>

                <div className="space-y-3">
                  {suspiciousOffers.map(o => (
                    <div key={o.id} className="p-4 rounded-2xl border border-[#FF3B30]/25 bg-[#FF3B30]/10 space-y-2 backdrop-blur-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <StatusBadge status="Suspicious" size="sm" />
                          <span className="font-mono font-bold text-xs text-white">{o.offerId}</span>
                          <span className="text-xs text-slate-400">claiming to be {o.companyName}</span>
                        </div>
                        <span className="text-xs font-black text-[#FF453A]">{o.confidenceScore}% Confidence</span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-medium">
                        {o.verificationSummary}
                      </p>

                      <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/10">
                        <span>Target Candidate: <strong className="text-white">{o.candidateName}</strong></span>
                        <div className="flex items-center gap-2">
                          <FingerprintBadge hash={o.documentFingerprint} />
                          <button
                            onClick={() => navigate(`/verify-offer?id=${o.id}`)}
                            className="px-3.5 py-1 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold shadow-xs transition-all"
                          >
                            Inspect Forensic Audit
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions & Live Platform Feed */}
            <div className="space-y-6">
              {/* Security Health Card */}
              <div className="bg-[#14171E] rounded-3xl p-6 text-white border border-white/10 shadow-glass-lg relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#CCFF00]/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="flex items-center gap-2 text-[#CCFF00] mb-2 font-bold">
                  <ShieldCheck className="w-5 h-5 text-[#CCFF00]" />
                  <span className="text-xs uppercase tracking-wider">System Trust Status</span>
                </div>
                <h4 className="text-lg font-black text-white">All Security Engines Active</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Real-time SHA-256 fingerprint collision prevention, OCR text parsing, and MCA CIN verification operating nominally.
                </p>

                <div className="mt-4 pt-4 border-t border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Active Blacklist Records:</span>
                    <strong className="text-white">{blacklist.length} entities</strong>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Audit Events Logged:</span>
                    <strong className="text-white">{auditLogs.length} events</strong>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Consent Sharing Active:</span>
                    <strong className="text-[#CCFF00]">92% Compliance</strong>
                  </div>
                </div>
              </div>

              {/* Recent Audit Stream */}
              <div className="glass-card p-6 rounded-3xl space-y-3 border border-white/10 text-white">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <History className="w-4 h-4 text-[#CCFF00]" />
                  Recent Audit Actions
                </h3>

                <div className="space-y-3">
                  {auditLogs.slice(0, 5).map(log => (
                    <div key={log.id} className="text-xs border-b border-white/10 pb-2.5 last:border-none">
                      <div className="flex items-center justify-between text-slate-400 text-[10px]">
                        <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                        <span className={`font-bold uppercase ${
                          log.severity === 'CRITICAL' ? 'text-[#FF453A]' : (log.severity === 'HIGH' ? 'text-[#FFAA33]' : 'text-[#CCFF00]')
                        }`}>{log.severity}</span>
                      </div>
                      <p className="font-bold text-white mt-0.5">{log.action}</p>
                      <p className="text-slate-400 text-[11px] leading-tight">{log.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMPANY VERIFICATIONS */}
        {activeTab === 'companies' && (
          <div className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Corporate Enterprise Directory</h3>
                <p className="text-xs text-slate-400">Official company registry with CIN numbers, verified domains, and authorized signers.</p>
              </div>
              <Link
                to="/company-verification"
                className="px-4 py-2 bg-[#CCFF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:bg-[#D4FF00] transition-all hover:scale-105 active:scale-95"
              >
                Submit New Enterprise
              </Link>
            </div>

            <div className="divide-y divide-white/10">
              {companies.map(c => (
                <div key={c.id} className="p-6 hover:bg-white/[0.03] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <h4 className="text-sm font-bold text-white">{c.name}</h4>
                      <StatusBadge status={c.verificationStatus} size="sm" />
                      {c.verificationStatus === 'verified' && <CompanyBadge />}
                    </div>
                    <p className="text-xs text-slate-400 font-mono">
                      CIN: {c.cin} • Domain: @{c.domain} • Official Email: {c.authorizedEmail}
                    </p>
                    <p className="text-xs text-slate-400">
                      Headquarters: {c.headquarters} • Industry: {c.industry} • Offer Prefix: <span className="font-mono text-white">{c.offerIdPrefix}*</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {c.verificationStatus === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApproveCompany(c.id)}
                          className="px-3.5 py-1.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] text-xs font-black rounded-full shadow-[0_0_12px_rgba(204,255,0,0.3)] transition-all hover:scale-105"
                        >
                          Approve Verification
                        </button>
                        <button
                          onClick={() => handleOpenRejectModal(c)}
                          className="px-3.5 py-1.5 bg-[#FF3B30]/15 hover:bg-[#FF3B30]/25 text-[#FF453A] border border-[#FF3B30]/30 text-xs font-bold rounded-full transition-all cursor-pointer"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {c.verificationStatus === 'verified' && (
                      <span className="text-xs font-bold text-[#CCFF00] bg-[#CCFF00]/15 px-3.5 py-1 rounded-full border border-[#CCFF00]/30 shadow-[0_0_10px_rgba(204,255,0,0.2)]">
                        Active Verified Badging
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SUSPICIOUS OFFERS */}
        {activeTab === 'suspicious' && (
          <div className="glass-card p-6 sm:p-8 space-y-4 rounded-3xl border border-white/10 text-white">
            <h3 className="text-base font-bold text-white">Suspicious Offer Submissions & Risk Analysis</h3>
            <div className="space-y-4">
              {suspiciousOffers.map(o => (
                <div key={o.id} className="p-5 rounded-2xl border border-[#FF3B30]/30 bg-[#FF3B30]/10 space-y-3 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{o.jobTitle} • {o.companyName}</h4>
                      <p className="text-xs text-slate-400 font-mono">Offer ID: {o.offerId} • Candidate: {o.candidateName}</p>
                    </div>
                    <span className="text-sm font-black text-[#FF453A]">{o.confidenceScore}% Authenticity</span>
                  </div>

                  <div className="bg-[#0A0B0E]/80 p-3 rounded-xl border border-white/10 text-xs text-slate-300">
                    <strong className="text-white">Flagged Reason:</strong> {o.verificationSummary}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <FingerprintBadge hash={o.documentFingerprint} />
                    <button
                      onClick={() => navigate(`/verify-offer?id=${o.id}`)}
                      className="px-3.5 py-1.5 bg-white text-[#0A0B0E] hover:bg-slate-100 text-xs font-bold rounded-full shadow-md transition-all"
                    >
                      View Forensic Report
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FRAUD INVESTIGATIONS */}
        {activeTab === 'reports' && (
          <div className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Fraud Investigations & Evidence Dossiers</h3>
                <p className="text-xs text-slate-400">Citizen and HR reports of scam recruiting syndicates and extortion demands.</p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to="/admin-reports"
                  className="px-4 py-2 bg-[#CCFF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:bg-[#D4FF00] transition-all hover:scale-105 cursor-pointer"
                >
                  Open Full Triage Hub
                </Link>
                <Link
                  to="/fraud-reporting"
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 transition-all hover:scale-105 cursor-pointer"
                >
                  File Incident
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white/10">
              {fraudReports.map(r => (
                <div key={r.id} className="p-6 space-y-3 hover:bg-white/[0.03]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-white/10 px-2.5 py-0.5 rounded-full text-white border border-white/15">
                        {r.reportTrackingId}
                      </span>
                      <StatusBadge status={r.status} size="sm" />
                      <span className="text-xs text-slate-400 font-semibold">{r.category}</span>
                    </div>

                    <span className="text-xs text-slate-500">
                      Filed by {r.reportedBy} ({r.reporterEmail})
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Reported Entity: <span className="text-[#FF453A]">{r.targetEntity}</span> (Claimed Company: {r.claimedCompany})
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {r.description}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 font-mono">
                      Contact: {r.targetEmailOrContact}
                    </p>
                  </div>

                  {r.adminNotes && (
                    <div className="bg-[#0A0B0E]/80 p-3 rounded-2xl border border-white/10 text-xs text-slate-300">
                      <strong className="text-white">Admin Notes:</strong> {r.adminNotes}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2">
                    {r.status !== 'Verified' && (
                      <button
                        onClick={() => handleVerifyFraudReport(r.id)}
                        className="px-3.5 py-1.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] text-xs font-black rounded-full shadow-[0_0_12px_rgba(204,255,0,0.3)] transition-all hover:scale-105"
                      >
                        Verify & Confirm Fraud
                      </button>
                    )}

                    <button
                      onClick={() => handleOpenNoteModal(r)}
                      className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-full border border-white/15 cursor-pointer"
                    >
                      Append Note
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: BLACKLIST & APPEALS */}
        {activeTab === 'blacklist' && (
          <div className="glass-card p-6 sm:p-8 space-y-6 rounded-3xl border border-white/10 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Evidence-Backed Blacklist Directory & Appeals</h3>
                <p className="text-xs text-slate-400">Every entry requires corroborated evidence. Appeals undergo rigorous legal review.</p>
              </div>
              <Link
                to="/blacklist-directory"
                className="px-4 py-2 bg-[#CCFF00] text-[#0A0B0E] font-black text-xs rounded-full shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:bg-[#D4FF00] transition-all hover:scale-105"
              >
                Go to Public Directory
              </Link>
            </div>

            <div className="space-y-4">
              {blacklist.map(b => (
                <div key={b.id} className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] space-y-3 backdrop-blur-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#FF453A]">{b.entityName}</span>
                      <StatusBadge status={b.status} size="sm" />
                      {b.appealStatus !== 'None' && (
                        <span className="text-xs font-bold bg-[#FF9500]/15 text-[#FFAA33] border border-[#FF9500]/30 px-2.5 py-0.5 rounded-full">
                          {b.appealStatus}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-400 font-mono">
                      Confirmed Victims: <strong className="text-white">{b.confirmedVictimsCount}</strong>
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-white">Evidence Summary:</strong> {b.evidenceSummary}
                  </p>

                  <div className="text-xs text-slate-400 space-y-1">
                    <span className="font-semibold text-white">Evidentiary Documentation:</span>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                      {(b.evidenceDocuments || []).map((doc, idx) => (
                        <li key={idx}>{doc}</li>
                      ))}
                    </ul>
                  </div>

                  {b.appealStatus === 'Under Appeal' && (
                    <div className="bg-[#FF9500]/10 p-4 rounded-2xl border border-[#FF9500]/25 space-y-2 backdrop-blur-md">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#FFAA33]">
                        <AlertTriangle className="w-4 h-4 text-[#FF9500]" />
                        Formal Appeal Submitted by Entity
                      </div>
                      <p className="text-xs text-slate-300 italic">{b.appealNotes}</p>

                      <div className="flex items-center gap-2 pt-2">
                        <button
                          onClick={() => handleAppealDecision(b.id, 'REVOKE_LISTING')}
                          className="px-3.5 py-1.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] text-xs font-black rounded-full shadow-[0_0_12px_rgba(204,255,0,0.3)] transition-all hover:scale-105"
                        >
                          Grant Appeal (Revoke Listing)
                        </button>
                        <button
                          onClick={() => handleAppealDecision(b.id, 'UPHOLD_BLACKLIST')}
                          className="px-3.5 py-1.5 bg-[#FF3B30] hover:bg-[#E0352B] text-white text-xs font-bold rounded-full shadow-xs transition-all hover:scale-105"
                        >
                          Reject Appeal (Uphold Blacklist)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: AUDIT TRAIL */}
        {activeTab === 'audit' && (
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 text-white">
            <h3 className="text-base font-bold text-white mb-1">Immutable Governance & Verification Audit Log</h3>
            <p className="text-xs text-slate-400 mb-4">Complete cryptographically timestamped trail of all platform decisions.</p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-bold uppercase text-slate-400">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Actor</th>
                    <th className="py-3 px-4">Action</th>
                    <th className="py-3 px-4">Target Entity</th>
                    <th className="py-3 px-4">Severity</th>
                    <th className="py-3 px-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-white/[0.03]">
                      <td className="py-3 px-4 font-mono text-slate-400 whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-bold text-white block">{log.actorName}</span>
                        <span className="text-[10px] text-slate-400 capitalize">{log.actorRole}</span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-[#CCFF00]">
                        {log.action}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-300">
                        {log.target}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                          log.severity === 'CRITICAL' ? 'bg-[#FF3B30]/15 text-[#FF453A] border-[#FF3B30]/30' : (log.severity === 'HIGH' ? 'bg-[#FF9500]/15 text-[#FFAA33] border-[#FF9500]/30' : 'bg-[#CCFF00]/15 text-[#CCFF00] border-[#CCFF00]/30')
                        }`}>
                          {log.severity}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-300 max-w-xs truncate" title={log.details}>
                        {log.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Accessible Rejection Modal */}
      {companyToReject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-glass-lg text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FF3B30]/15 flex items-center justify-center text-[#FF453A]">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Reject Corporate Registration</h4>
                <p className="text-xs text-slate-400">{companyToReject.name || 'Company Verification'}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white block">Rejection Justification *</label>
              <textarea
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Specify regulatory or documentation reason for rejection..."
                className="w-full text-xs p-3.5 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#FF3B30] focus:border-[#FF3B30]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCompanyToReject(null)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReject}
                className="px-5 py-2 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-bold transition-all shadow-[0_0_12px_rgba(255,59,48,0.3)] cursor-pointer"
              >
                Confirm Corporate Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accessible Investigation Note Modal */}
      {reportForNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-glass-lg text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#CCFF00]/15 flex items-center justify-center text-[#CCFF00]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Append Investigation Note</h4>
                <p className="text-xs text-slate-400">Report Tracking ID: {reportForNote.trackingId || reportForNote.id}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white block">Administrative Investigation Findings *</label>
              <textarea
                rows={3}
                value={adminNoteText}
                onChange={(e) => setAdminNoteText(e.target.value)}
                placeholder="Enter evidence, police FIR status, or verified corporate statements..."
                className="w-full text-xs p-3.5 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReportForNote(null)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmNote}
                className="px-5 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-bold transition-all shadow-[0_0_12px_rgba(204,255,0,0.3)] cursor-pointer"
              >
                Save Investigation Note
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
