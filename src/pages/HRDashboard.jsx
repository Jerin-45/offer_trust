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
  Building2,
  FileCheck2,
  AlertTriangle,
  Copy,
  Users,
  ShieldCheck,
  Send,
  PlusCircle,
  FileText,
  Search,
  CheckCircle2,
  Eye,
  ExternalLink,
  MessageSquare,
  Paperclip,
  Lock,
  Clock,
  UploadCloud,
  X
} from 'lucide-react';

export function HRDashboard() {
  const { currentUser } = useAuth();
  const {
    companies,
    offers,
    fraudReports,
    updateFraudReport,
    sendCompanyResponse,
    updateReportPriority
  } = useDatabase();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  // Find company associated with this HR user or default to TCS for demo
  const userCompany = companies.find(c => c.id === currentUser?.companyId || c.name === currentUser?.companyName) || companies[2];

  // Offers related to this company or candidate submissions
  const companyOffers = offers.filter(o =>
    o.companyId === userCompany?.id ||
    o.companyName?.toLowerCase().includes(userCompany?.name?.toLowerCase().slice(0, 5))
  );

  // Fraud reports targeting or impersonating this company
  const companyFraudReports = fraudReports.filter(r =>
    r.claimedCompany?.toLowerCase().includes(userCompany?.name?.toLowerCase().slice(0, 4)) ||
    r.targetEntity?.toLowerCase().includes(userCompany?.name?.toLowerCase().slice(0, 4)) ||
    (r.companyName && r.companyName.toLowerCase().includes(userCompany?.name?.toLowerCase().slice(0, 4)))
  );

  const duplicateOffers = companyOffers.filter(o => o.status === 'Duplicate Detected');
  const suspiciousOffers = companyOffers.filter(o => o.status === 'Suspicious');

  // Response modal / state
  const [activeReportToRespond, setActiveReportToRespond] = useState(null);
  const [officialResponseText, setOfficialResponseText] = useState('');
  const [recruiterAffiliation, setRecruiterAffiliation] = useState('imposter'); // 'imposter' | 'unauthorized_employee' | 'authorized_clarification'
  const [expeditedReview, setExpeditedReview] = useState(false);
  const [selectedAttachments, setSelectedAttachments] = useState(['Official_Company_Disclaimer.pdf']);
  const [customAttachmentInput, setCustomAttachmentInput] = useState('');

  const handleAddAttachment = (fileName) => {
    if (!fileName) return;
    if (!selectedAttachments.includes(fileName)) {
      setSelectedAttachments(prev => [...prev, fileName]);
    }
  };

  const handleRemoveAttachment = (fileName) => {
    setSelectedAttachments(prev => prev.filter(f => f !== fileName));
  };

  const handleSendResponse = (reportId) => {
    if (!officialResponseText.trim()) {
      addToast('Please enter an official response statement.', 'warning');
      return;
    }

    const affiliationLabels = {
      imposter: 'IMPOSTER ALERT: The reported individual is an unauthorized external scammer completely unaffiliated with our company.',
      unauthorized_employee: 'INTERNAL NOTICE: Reported individual is an employee who acted outside authorized recruitment protocol.',
      authorized_clarification: 'VERIFIED RECRUITMENT: Clarification provided on legitimate corporate hiring process.'
    };

    const header = `[AFFILIATION STATUS: ${affiliationLabels[recruiterAffiliation]}]`;
    const expeditedNotice = expeditedReview ? '\n\n[ENTERPRISE ACTION: Corporate HR requested expedited priority review]' : '';
    const fullStatement = `${header}\n\n${officialResponseText.trim()}${expeditedNotice}`;

    if (sendCompanyResponse) {
      sendCompanyResponse(reportId, fullStatement, selectedAttachments, currentUser);
    } else {
      updateFraudReport(reportId, {
        companyResponse: fullStatement,
        adminNotes: 'Official HR corporate statement recorded.'
      }, currentUser);
    }

    if (expeditedReview && updateReportPriority) {
      updateReportPriority(reportId, 'High', currentUser);
    }

    addToast('Official corporate response and rebuttal documents published.', 'success');
    setActiveReportToRespond(null);
    setOfficialResponseText('');
    setExpeditedReview(false);
    setSelectedAttachments(['Official_Company_Disclaimer.pdf']);
  };

  return (
    <DashboardLayout
      title="HR & Enterprise Verification Desk"
      subtitle={`Enterprise Portal for ${userCompany?.name || 'Tata Consultancy Services'}. Oversee authorized offer issuance, verify lateral applicants, and combat brand spoofing.`}
      actions={
        <div className="flex items-center gap-2">
          <Link
            to="/upload-offer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2B2BFF] hover:bg-[#1A1AFF] dark:bg-[#39FF14] dark:hover:bg-[#32E612] text-white dark:text-[#0A1128] rounded-full text-xs font-heading font-black shadow-[0_0_20px_rgba(43,43,255,0.35)] dark:shadow-[0_0_20px_rgba(57,255,20,0.35)] transition-all hover:scale-105 active:scale-95"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            <span>Upload Official Offer Template</span>
          </Link>
          <Link
            to="/company-verification"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-[#0A1128] dark:text-white border border-slate-200 dark:border-white/15 rounded-full text-xs font-bold transition-all hover:scale-105 active:scale-95"
          >
            <Building2 className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
            <span>Manage Company Registry</span>
          </Link>
        </div>
      }
    >
      <div className="space-y-8 font-sans">
        {/* Enterprise Profile Ribbon - Midnight Glass Card */}
        <div className="glass-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl border border-white/10 text-white">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#14171E] border border-white/15 flex items-center justify-center text-[#CCFF00] font-black text-xl overflow-hidden shadow-xs backdrop-blur-md">
              {userCompany?.logo ? (
                <img src={userCompany.logo} alt="" className="w-full h-full object-cover" />
              ) : (
                userCompany?.name?.slice(0, 2).toUpperCase()
              )}
            </div>

            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-xl font-black text-white tracking-tight">{userCompany?.name}</h3>
                <StatusBadge status={userCompany?.verificationStatus} size="sm" />
                <CompanyBadge />
              </div>

              <p className="text-xs text-slate-400 mt-1">
                Corporate Identification Number (CIN): <span className="font-mono font-bold text-white">{userCompany?.cin}</span> • Official Domain: <span className="font-mono text-[#CCFF00] font-semibold">@{userCompany?.domain}</span>
              </p>

              <div className="flex items-center gap-4 mt-2 text-xs text-slate-400 flex-wrap">
                <span>Trust Score: <strong className="text-[#CCFF00] font-bold">{userCompany?.trustScore}/100</strong></span>
                <span>•</span>
                <span>Offer ID Prefix: <strong className="font-mono text-white">{userCompany?.offerIdPrefix}*</strong></span>
                <span>•</span>
                <span>Authorized Signatory: <strong className="text-white">{currentUser?.name}</strong></span>
              </div>
            </div>
          </div>

          <div className="bg-[#14171E] p-4 rounded-2xl border border-white/10 text-xs space-y-1 backdrop-blur-md">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Enterprise Verification Status</span>
            <div className="flex items-center gap-1.5 text-[#CCFF00] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#CCFF00]" />
              Government & MCA Verified
            </div>
            <p className="text-slate-400 text-[11px]">Protected by OfferTrust Real-Time Impersonation Defense</p>
          </div>
        </div>

        {/* HR Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Company Offers Tracked"
            value={companyOffers.length}
            subtitle="In national registry"
            icon={FileText}
            color="lime"
          />
          <StatCard
            title="Verified Genuine"
            value={companyOffers.filter(o => o.status === 'Verified').length}
            subtitle="Validated corporate offers"
            icon={ShieldCheck}
            color="lime"
          />
          <StatCard
            title="Impersonation Scams Blocked"
            value={suspiciousOffers.length}
            subtitle="Brand spoofing prevented"
            icon={AlertTriangle}
            color="rose"
          />
          <StatCard
            title="Duplicate Submissions"
            value={duplicateOffers.length}
            subtitle="SHA-256 collisions detected"
            icon={Copy}
            color="amber"
          />
        </div>

        {/* Brand Impersonation & Scam Alerts Targeting This Company */}
        <div id="fraud-responses" className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white scroll-mt-24">
          <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-[#FF3B30]/15 border border-[#FF3B30]/30 flex items-center justify-center text-[#FF3B30]">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Brand Impersonation & Counterfeit Offer Alerts</h3>
                <p className="text-xs text-slate-400">
                  Direct incident complaints filed by candidates regarding unauthorized recruiters or fake offers mentioning {userCompany?.name}.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/fraud-reporting"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all"
              >
                <span>Report Incident</span>
              </Link>
              <Link
                to="/blacklist-directory"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#CCFF00]/15 hover:bg-[#CCFF00]/25 text-[#CCFF00] border border-[#CCFF00]/30 transition-all"
              >
                <span>Blacklist Registry</span>
              </Link>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {companyFraudReports.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                <CheckCircle2 className="w-8 h-8 text-[#CCFF00] mx-auto mb-2 opacity-80" />
                <p className="font-semibold text-white">No active counterfeit alerts filed against your organization.</p>
                <p className="text-slate-400 mt-1">OfferTrust AI and domain verification are actively protecting your brand.</p>
              </div>
            ) : (
              companyFraudReports.map(rep => (
                <div key={rep.id} className="p-6 space-y-4 hover:bg-white/[0.03] transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-white/10 px-2.5 py-0.5 rounded-full text-white border border-white/15">
                        {rep.reportTrackingId || rep.reportId}
                      </span>
                      <StatusBadge status={rep.status} size="sm" />
                      <span className="text-xs text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        Reported {new Date(rep.createdAt).toLocaleDateString()}
                      </span>
                      <span className="text-xs text-[#CCFF00] flex items-center gap-1 font-semibold">
                        <Lock className="w-3 h-3 text-[#CCFF00]" />
                        Reporter Protected (Anonymous)
                      </span>
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF3B30]/15 text-[#FF453A] border border-[#FF3B30]/30">
                      {rep.category}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Report Title: <span className="text-white font-semibold">{rep.title || 'Counterfeit Offer / Extortion Demand'}</span>
                    </h4>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      {rep.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-400">
                      {rep.recruiterName && (
                        <span>Claimed Recruiter: <strong className="text-white">{rep.recruiterName}</strong></span>
                      )}
                      {(rep.recruiterEmail || rep.targetEmailOrContact) && (
                        <span>Contact: <strong className="font-mono text-white">{rep.recruiterEmail || rep.targetEmailOrContact}</strong></span>
                      )}
                      {rep.jobRole && (
                        <span>Role: <strong className="text-white">{rep.jobRole}</strong></span>
                      )}
                    </div>
                  </div>

                  {/* Company Official Response Display */}
                  {rep.companyResponse || (rep.companyResponses && rep.companyResponses.length > 0) ? (
                    <div className="bg-[#CCFF00]/10 border border-[#CCFF00]/25 rounded-2xl p-4 text-xs space-y-2 backdrop-blur-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 font-bold text-white">
                          <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                          <span>Official Corporate Statement (Recorded by {userCompany?.name} HR)</span>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-[#CCFF00] bg-[#CCFF00]/15 px-2 py-0.5 rounded-full border border-[#CCFF00]/30">
                          Corporate Clarification Published
                        </span>
                      </div>
                      <p className="leading-relaxed text-slate-200 whitespace-pre-line">
                        {rep.companyResponse || rep.companyResponses?.[rep.companyResponses.length - 1]?.message}
                      </p>

                      {/* Display attached documents */}
                      {rep.companyResponses?.[rep.companyResponses.length - 1]?.attachments && (
                        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/10">
                          <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                            <Paperclip className="w-3 h-3 text-[#CCFF00]" />
                            Official Corporate Attachments:
                          </span>
                          {rep.companyResponses[rep.companyResponses.length - 1].attachments.map((att, i) => (
                            <span key={i} className="px-2 py-0.5 rounded-md bg-white/10 text-white font-mono text-[10px] border border-white/15">
                              {att}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : null}

                  {/* Response Form or Action Button */}
                  <div>
                    {activeReportToRespond === (rep.id || rep.reportTrackingId) ? (
                      <div className="bg-white/[0.04] p-5 rounded-2xl border border-white/15 space-y-4 backdrop-blur-md mt-2">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-white flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-[#CCFF00]" />
                            Submit Official Corporate Explanation for Incident {rep.reportTrackingId || rep.reportId}
                          </h5>
                          <button
                            type="button"
                            onClick={() => setActiveReportToRespond(null)}
                            className="text-slate-400 hover:text-white cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Recruiter Affiliation Classification */}
                        <div>
                          <label className="text-xs font-bold text-slate-300 block mb-2">
                            Recruiter Affiliation Status:
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <button
                              type="button"
                              onClick={() => setRecruiterAffiliation('imposter')}
                              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                                recruiterAffiliation === 'imposter'
                                  ? 'bg-[#FF3B30]/15 border-[#FF3B30] text-white shadow-xs'
                                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[11px] font-bold text-[#FF453A]">Imposter / Scammer</span>
                                <AlertTriangle className="w-3.5 h-3.5 text-[#FF453A]" />
                              </div>
                              <p className="text-[10px] leading-tight text-slate-400">External fraud syndicate impersonating company</p>
                            </button>

                            <button
                              type="button"
                              onClick={() => setRecruiterAffiliation('unauthorized_employee')}
                              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                                recruiterAffiliation === 'unauthorized_employee'
                                  ? 'bg-[#FFAA33]/15 border-[#FFAA33] text-white shadow-xs'
                                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[11px] font-bold text-[#FFAA33]">Unauthorized Action</span>
                                <Building2 className="w-3.5 h-3.5 text-[#FFAA33]" />
                              </div>
                              <p className="text-[10px] leading-tight text-slate-400">Employee acted outside company delegation rules</p>
                            </button>

                            <button
                              type="button"
                              onClick={() => setRecruiterAffiliation('authorized_clarification')}
                              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                                recruiterAffiliation === 'authorized_clarification'
                                  ? 'bg-[#CCFF00]/15 border-[#CCFF00] text-white shadow-xs'
                                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[11px] font-bold text-[#CCFF00]">Authorized Offer</span>
                                <ShieldCheck className="w-3.5 h-3.5 text-[#CCFF00]" />
                              </div>
                              <p className="text-[10px] leading-tight text-slate-400">Legitimate recruitment offer clarification</p>
                            </button>
                          </div>
                        </div>

                        {/* Official Statement Textarea */}
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-xs font-bold text-slate-300">
                              Official Company Explanation:
                            </label>
                            <button
                              type="button"
                              onClick={() => {
                                setOfficialResponseText(`${userCompany?.name} officially confirms that no such recruitment offer was authorized or issued. Our corporate talent acquisition team exclusively contacts candidates via our verified domain @${userCompany?.domain} and strictly never solicits any placement charges, caution deposits, or training fees.`);
                              }}
                              className="text-[10px] text-[#CCFF00] hover:underline font-semibold cursor-pointer"
                            >
                              Load Corporate Template
                            </button>
                          </div>
                          <textarea
                            rows={4}
                            value={officialResponseText}
                            onChange={(e) => setOfficialResponseText(e.target.value)}
                            placeholder="Provide a detailed official corporate explanation, disclaimers, or steps taken (e.g., cyber cell complaints, verified domain notices)..."
                            className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/40 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 leading-relaxed"
                          />
                        </div>

                        {/* Evidence & Supporting Documents */}
                        <div>
                          <label className="text-xs font-bold text-slate-300 block mb-1.5">
                            Attach Supporting Documents & Evidence:
                          </label>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {[
                              'Official_Company_Disclaimer.pdf',
                              'Sample_Genuine_Offer_Letter.pdf',
                              'Cyber_Crime_FIR_Complaint_Copy.pdf',
                              'MCA_Authorized_Signatory_Notice.pdf'
                            ].map((docName) => (
                              <button
                                key={docName}
                                type="button"
                                onClick={() => {
                                  if (selectedAttachments.includes(docName)) {
                                    handleRemoveAttachment(docName);
                                  } else {
                                    handleAddAttachment(docName);
                                  }
                                }}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                                  selectedAttachments.includes(docName)
                                    ? 'bg-[#CCFF00]/20 border-[#CCFF00] text-[#CCFF00] font-bold'
                                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                                }`}
                              >
                                <Paperclip className="w-3 h-3" />
                                <span>{docName}</span>
                                {selectedAttachments.includes(docName) && <CheckCircle2 className="w-3 h-3 text-[#CCFF00]" />}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={customAttachmentInput}
                              onChange={(e) => setCustomAttachmentInput(e.target.value)}
                              placeholder="Or add custom file (e.g. Legal_Notice_Dated_2026.pdf)..."
                              className="text-xs px-3 py-1.5 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 flex-1 focus:outline-none focus:border-[#CCFF00]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (customAttachmentInput.trim()) {
                                  handleAddAttachment(customAttachmentInput.trim());
                                  setCustomAttachmentInput('');
                                }
                              }}
                              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/15 cursor-pointer"
                            >
                              Add File
                            </button>
                          </div>
                        </div>

                        {/* Expedited Review Checkbox */}
                        <div className="flex items-center gap-2 pt-1">
                          <input
                            type="checkbox"
                            id={`expedite-${rep.id}`}
                            checked={expeditedReview}
                            onChange={(e) => setExpeditedReview(e.target.checked)}
                            className="w-4 h-4 rounded bg-[#0A0B0E] border-white/20 text-[#CCFF00] focus:ring-[#CCFF00] cursor-pointer"
                          />
                          <label htmlFor={`expedite-${rep.id}`} className="text-xs text-slate-300 font-medium cursor-pointer">
                            Request expedited priority review by OfferTrust Compliance Officers (High Priority Escalation)
                          </label>
                        </div>

                        {/* Submit Actions */}
                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => setActiveReportToRespond(null)}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSendResponse(rep.id || rep.reportTrackingId)}
                            className="px-5 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] text-xs font-black rounded-full shadow-[0_0_15px_rgba(204,255,0,0.35)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
                          >
                            Submit Official Response
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveReportToRespond(rep.id || rep.reportTrackingId);
                          setOfficialResponseText(`${userCompany?.name} officially confirms that no such offer was authorized. Our talent acquisition team strictly operates via @${userCompany?.domain} and never solicits training or security deposits.`);
                          setRecruiterAffiliation('imposter');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-all border border-white/15 cursor-pointer hover:border-[#CCFF00]/50"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#CCFF00]" />
                        <span>{rep.companyResponse ? 'Update Corporate Statement' : 'Respond as Authorized HR'}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Company Offers Registry - Midnight Glass Table */}
        <div className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white">
          <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white">Corporate Offer Verification Registry</h3>
              <p className="text-xs text-slate-400">
                All offer letters registered or cross-examined under {userCompany?.name}.
              </p>
            </div>

            <Link
              to="/verify-offer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#CCFF00]/15 hover:bg-[#CCFF00]/25 text-[#CCFF00] font-bold rounded-full text-xs border border-[#CCFF00]/30 transition-all hover:scale-105"
            >
              <FileCheck2 className="w-4 h-4 text-[#CCFF00]" />
              <span>Verify Candidate Offer Letter</span>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-6">Offer ID & Candidate</th>
                  <th className="py-3 px-6">Designation</th>
                  <th className="py-3 px-6">Compensation (CTC)</th>
                  <th className="py-3 px-6">SHA-256 Fingerprint</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs">
                {companyOffers.map(o => (
                  <tr key={o.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 px-6">
                      <p className="font-mono font-bold text-white">{o.offerId}</p>
                      <p className="text-slate-400">{o.candidateName}</p>
                    </td>

                    <td className="py-4 px-6 font-semibold text-white">
                      {o.jobTitle}
                    </td>

                    <td className="py-4 px-6">
                      {o.consentShared ? (
                        <span className="font-mono font-bold text-white">{o.salary}</span>
                      ) : (
                        <span className="lozenge lozenge-warning text-[10px]">
                          Candidate Masked (Private)
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <FingerprintBadge hash={o.documentFingerprint} />
                    </td>

                    <td className="py-4 px-6">
                      <StatusBadge status={o.status} size="sm" />
                    </td>

                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => navigate(`/verify-offer?id=${o.id}`)}
                        className="p-1.5 hover:bg-white/10 text-slate-400 hover:text-[#CCFF00] rounded-full transition-colors"
                        title="View Full Verification Audit"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Authorized HR Signatory Accounts */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Authorized HR Signatory Directory</h3>
              <p className="text-xs text-slate-400">
                Corporate delegates authorized to upload genuine offer templates and confirm recruitments.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl border border-[#CCFF00]/30 bg-[#CCFF00]/10 flex items-center gap-3 backdrop-blur-md">
              <img src={currentUser?.avatar} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-[#CCFF00]/40" />
              <div>
                <p className="text-xs font-bold text-white">{currentUser?.name} (You)</p>
                <p className="text-[11px] text-slate-400">{currentUser?.title}</p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/30">
                  Primary HR Signatory
                </span>
              </div>
            </div>

            {(userCompany?.authorizedSignatories || []).map((sig, idx) => (
              <div key={idx} className="p-4 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center gap-3 backdrop-blur-md">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-xs">
                  {sig.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{sig.name}</p>
                  <p className="text-[11px] text-slate-400">{sig.designation}</p>
                  <p className="text-[10px] font-mono text-slate-400">{sig.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
