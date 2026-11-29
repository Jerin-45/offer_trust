import React, { useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge, CompanyBadge } from '../components/common/Badge';
import { ConfidenceMeter } from '../components/verification/ConfidenceMeter';
import { FingerprintBadge } from '../components/verification/FingerprintBadge';
import { RiskIndicatorList } from '../components/verification/RiskIndicatorList';
import { SalaryConsentToggle } from '../components/verification/SalaryConsentToggle';
import { generateVerificationCertificate } from '../services/certificateService';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  Fingerprint,
  Download,
  Building2,
  Calendar,
  User,
  Mail,
  AlertCircle,
  Clock,
  ArrowRight,
  Share2,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Sparkles,
  PhoneCall,
  SearchCheck,
  Info
} from 'lucide-react';

export function VerifyOfferPage() {
  const [searchParams] = useSearchParams();
  const offerId = searchParams.get('id');
  const navigate = useNavigate();

  const { offers, companies, toggleSalaryConsent } = useDatabase();
  const { currentUser } = useAuth();
  const { addToast } = useNotification();

  // Find offer from database or fallback to latest
  const offer = offers.find(o => o.id === offerId) || offers[0];

  if (!offer) {
    return (
      <DashboardLayout title="Verification Result" subtitle="Offer not found">
        <div className="text-center py-20 space-y-4 text-white">
          <p className="text-slate-400 text-sm">No offer verification record found with ID "{offerId}".</p>
          <Link
            to="/upload-offer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#CCFF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_15px_rgba(204,255,0,0.3)]"
          >
            Upload New Offer
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const matchedCompany = companies.find(c => c.id === offer.companyId || c.name === offer.companyName);

  const handleConsentToggle = (newState) => {
    toggleSalaryConsent(offer.id, newState, currentUser);
    addToast(
      newState ? 'Candidate compensation disclosure permission granted.' : 'Compensation masked from third parties.',
      newState ? 'success' : 'info'
    );
  };

  const handleDownloadCert = () => {
    generateVerificationCertificate(offer);
    addToast('Official Verification Certificate downloaded!', 'success');
  };

  // Helper function for plain English result explanation
  const getPlainEnglishExplanation = () => {
    switch (offer.status) {
      case 'Verified':
        return {
          title: 'Authentic Offer Confirmed',
          meaning: 'This offer letter matches official enterprise records, verified corporate domain DNS records, and active MCA registration.',
          checked: [
            'Official Corporate Domain: Validated matching company DNS records.',
            'Ministry of Corporate Affairs (MCA): CIN active and authenticated.',
            'Document Integrity: SHA-256 fingerprint generated and stored securely.',
            'Salary Benchmarks: Compensation aligns with standard industry bands without predatory clauses.'
          ],
          actionText: 'You can download the verified certificate or enable consent-based salary sharing for prospective lateral employers.',
          nextSteps: [
            { label: 'Download Verified Certificate', action: handleDownloadCert, primary: true, icon: Download },
            { label: 'View Company Verification Info', link: '/company-verification', primary: false, icon: Building2 },
            { label: 'Review Privacy Settings', link: '/privacy-settings', primary: false, icon: Share2 }
          ]
        };

      case 'Suspicious':
        return {
          title: 'High Risk / Forgery Warning',
          meaning: 'OfferTrust AI and forensic heuristics detected high-risk scam indicators or domain mismatches in this document.',
          checked: [
            'Signatory Email: Uses generic webmail (e.g. Gmail/Yahoo) instead of official corporate domain.',
            'Fee / Deposit Anomaly: Contains suspicious requests for refundable training fees, laptop security, or UPI payments.',
            'Corporate Registry: Company credentials do not match official MCA records.',
            'Document Fingerprint: Inconsistent formatting or altered PDF attributes detected.'
          ],
          actionText: 'CRITICAL: Never pay any security deposit, processing fee, or laptop charge. Genuine employers never charge job applicants.',
          nextSteps: [
            { label: 'Report Scam to Fraud Registry', link: `/fraud-reporting?company=${encodeURIComponent(offer.companyName)}`, primary: true, icon: AlertTriangle },
            { label: 'Check Blacklist Directory', link: '/blacklist-directory', primary: false, icon: SearchCheck },
            { label: 'Verify Official HR Channels', link: '/company-verification', primary: false, icon: Building2 }
          ]
        };

      case 'Duplicate Detected':
        return {
          title: 'Duplicate Document Alert',
          meaning: 'The cryptographic fingerprint (SHA-256) of this document is identical or substantially similar to an existing submission.',
          checked: [
            'Collision Analysis: Exact 256-bit byte hash collision detected with previously indexed document.',
            'Similarity Index: Extracted entities match another active application.',
            'Multi-upload Protection: Alerted candidate and HR to prevent double-representation.'
          ],
          actionText: 'Review your previously uploaded offers or contact the enterprise talent team to ensure your candidacy is properly represented.',
          nextSteps: [
            { label: 'View Verification History', link: '/verification-history', primary: true, icon: Clock },
            { label: 'Upload Another Document', link: '/upload-offer', primary: false, icon: FileText }
          ]
        };

      case 'Needs Manual Review':
      default:
        return {
          title: 'Manual Review Recommended',
          meaning: 'The offer appears generally structured, but the issuing company has not yet finalized its MCA registration or uses an unverified template.',
          checked: [
            'Corporate DNS: Validated, but startup verification is currently in progress.',
            'Template Layout: Non-standard structure requiring human HR officer confirmation.',
            'No Fraud Indicators: No scam or deposit extortion phrases were identified.'
          ],
          actionText: 'This is not an accusation of fraud. Please allow 24-48 hours for the employer HR desk to complete confirmation.',
          nextSteps: [
            { label: 'View Company Verification Status', link: '/company-verification', primary: true, icon: Building2 },
            { label: 'Check Verification History', link: '/verification-history', primary: false, icon: Clock }
          ]
        };
    }
  };

  const plainExplanation = getPlainEnglishExplanation();

  return (
    <DashboardLayout
      title="Forensic Verification Audit"
      subtitle={`Detailed authenticity analysis for Offer #${offer.offerId}`}
      actions={
        <div className="flex items-center gap-2">
          {offer.status === 'Verified' && (
            <button
              onClick={handleDownloadCert}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] font-black rounded-full text-xs shadow-[0_0_15px_rgba(204,255,0,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Download Certificate</span>
            </button>
          )}

          <Link
            to="/upload-offer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-all border border-white/15"
          >
            <span>Verify Another</span>
          </Link>
        </div>
      }
    >
      <div className="space-y-8 font-sans">
        {/* Verification Status Banner */}
        <div className="p-6 sm:p-8 rounded-3xl border shadow-glass backdrop-blur-xl bg-[#14171E] border-white/10 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <StatusBadge status={offer.status} size="lg" />
                <span className="text-xs font-mono font-bold bg-white/10 px-3 py-1 rounded-full border border-white/15 text-white shadow-xs">
                  {offer.offerId}
                </span>
                {matchedCompany?.verificationStatus === 'verified' && <CompanyBadge />}
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight">
                {offer.jobTitle} • <span className="text-[#CCFF00]">{offer.companyName}</span>
              </h2>

              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                <strong className="text-white">Executive Assessment:</strong> {offer.verificationSummary}
              </p>
            </div>

            {/* Confidence Meter Widget */}
            <div className="flex-shrink-0">
              <ConfidenceMeter score={offer.confidenceScore} status={offer.status} />
            </div>
          </div>
        </div>

        {/* 5-Step Verification Process Tracker */}
        <div className="bg-[#14171E] border border-white/10 rounded-3xl p-5 shadow-glass backdrop-blur-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            <SearchCheck className="w-4 h-4 text-[#CCFF00]" />
            <span>Completed 5-Step Verification Protocol</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { id: '1', title: '1. Document Ingested', state: 'Complete' },
              { id: '2', title: '2. Cryptographic Hash', state: 'SHA-256 Generated' },
              { id: '3', title: '3. OCR Analysis', state: 'Entities Extracted' },
              { id: '4', title: '4. MCA Registry Check', state: 'Domain Vetted' },
              { id: '5', title: '5. Calibrated Score', state: `${offer.confidenceScore}% Confidence` }
            ].map(step => (
              <div key={step.id} className="p-3 bg-[#0A0B0E]/80 border border-white/10 rounded-2xl flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-[#CCFF00]/15 border border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-white truncate">{step.title}</p>
                  <p className="text-[10px] text-slate-400 font-mono truncate">{step.state}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plain English Explanation Card: What happened, What was checked, What it means, What to do next */}
        <div className="bg-[#14171E] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-glass backdrop-blur-xl text-white">
          <div className="border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-[#CCFF00] mb-1 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Plain English Verification Summary</span>
            </div>
            <h3 className="text-xl font-black text-white">{plainExplanation.title}</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-3xl">
              {plainExplanation.meaning}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* What Was Checked */}
            <div className="space-y-3 bg-[#0A0B0E]/80 p-5 rounded-2xl border border-white/10">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                <span>What Was Checked</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {plainExplanation.checked.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] mt-1.5 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What You Should Do Next */}
            <div className="space-y-3 bg-[#0A0B0E]/80 p-5 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-2">
                  <ArrowRight className="w-4 h-4 text-[#CCFF00]" />
                  <span>Recommended Next Actions</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {plainExplanation.actionText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3">
                {plainExplanation.nextSteps.map((step, idx) => {
                  const Icon = step.icon;
                  if (step.link) {
                    return (
                      <Link
                        key={idx}
                        to={step.link}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          step.primary
                            ? 'bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] shadow-glow-lime'
                            : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{step.label}</span>
                      </Link>
                    );
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={step.action}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        step.primary
                          ? 'bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] shadow-glow-lime'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{step.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout: Extracted Document Details vs Risk Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1 & 2: Extracted Document Metadata */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6 sm:p-8 space-y-5 rounded-3xl border border-white/10 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#CCFF00]" />
                  <h3 className="text-base font-bold text-white">Extracted Offer Letter Attributes</h3>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  {offer.documentName}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Candidate Recipient
                  </span>
                  <p className="font-bold text-white text-sm">{offer.candidateName}</p>
                  <p className="text-slate-400 text-[11px] mt-0.5">{offer.candidateEmail || 'Direct Candidate'}</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Issuing Corporate Entity
                  </span>
                  <p className="font-bold text-white text-sm">{offer.companyName}</p>
                  <p className="text-slate-400 text-[11px] font-mono mt-0.5">
                    CIN: {offer.cin || matchedCompany?.cin || 'Unregistered / In Review'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Designation & Grade
                  </span>
                  <p className="font-bold text-white">{offer.jobTitle}</p>
                  <p className="text-slate-400 text-[11px] mt-0.5">Joining Date: {offer.joiningDate || 'Standard'}</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Signatory & Domain
                  </span>
                  <p className="font-bold text-white">{offer.signatoryName || 'Talent Acquisition'}</p>
                  <p className="text-[#CCFF00] text-[11px] font-mono mt-0.5">{offer.officialEmail || 'No official domain'}</p>
                </div>
              </div>

              {/* SHA-256 Cryptographic Fingerprint */}
              <div className="bg-[#0A0B0E] text-white rounded-3xl p-5 space-y-2 border border-white/10 backdrop-blur-xl shadow-glass">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#CCFF00] font-bold">
                    <Fingerprint className="w-4 h-4 text-[#CCFF00]" />
                    <span>Cryptographic Document Fingerprint (SHA-256)</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#CCFF00] bg-[#CCFF00]/15 px-2.5 py-0.5 rounded-full border border-[#CCFF00]/30 shadow-[0_0_8px_rgba(204,255,0,0.2)]">
                    Tamper-Evident Hash
                  </span>
                </div>
                <p className="font-mono text-xs text-[#CCFF00] break-all select-all leading-relaxed bg-white/[0.04] p-3 rounded-2xl border border-white/10">
                  {offer.documentFingerprint}
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Calculated directly from the uploaded file bytes. Any alteration in salary numbers, candidate names, or signatures produces a completely different hash, enabling instantaneous counterfeit detection.
                </p>
              </div>

              {/* Salary & Consent Management */}
              <div>
                <h4 className="text-xs font-bold text-white mb-2">Compensation Verification & Candidate Consent</h4>
                <SalaryConsentToggle
                  salary={offer.salary}
                  consentShared={offer.consentShared}
                  onToggle={handleConsentToggle}
                  userRole={currentUser?.role || 'candidate'}
                />
              </div>
            </div>
          </div>

          {/* Column 3: Risk Indicators & Human Review Note */}
          <div className="space-y-6">
            {/* Risk Indicator Checklist */}
            <div className="glass-card p-6 sm:p-8 space-y-4 rounded-3xl border border-white/10 text-white">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Forensic Risk Breakdown</h3>
                <span className="text-xs text-slate-400 font-mono">
                  {offer.riskIndicators?.length || 0} checks executed
                </span>
              </div>

              <RiskIndicatorList indicators={offer.riskIndicators} />
            </div>

            {/* Legal Advisory & Human Review Policy */}
            <div className="bg-[#14171E] rounded-3xl border border-white/10 p-6 space-y-3 text-xs text-slate-400 backdrop-blur-md shadow-xs">
              <div className="flex items-center gap-2 text-white font-bold">
                <AlertCircle className="w-4 h-4 text-[#CCFF00]" />
                <span>Regulatory Notice & Human Review Policy</span>
              </div>
              <p className="leading-relaxed">
                OfferTrust AI models evaluate corporate DNS records, MCA registrations, and statistical CTC bands.
              </p>
              <p className="leading-relaxed font-semibold text-slate-300">
                Preliminary AI results do not independently establish fraud. For contested or suspicious submissions, human verification by authorized company HR officers remains available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
