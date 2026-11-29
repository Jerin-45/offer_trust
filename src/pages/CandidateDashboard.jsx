import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge, CompanyBadge } from '../components/common/Badge';
import { FingerprintBadge } from '../components/verification/FingerprintBadge';
import { SalaryConsentToggle } from '../components/verification/SalaryConsentToggle';
import { generateVerificationCertificate } from '../services/certificateService';
import { PRESET_SAMPLE_OFFERS } from '../data/presetSampleOffers';
import {
  UploadCloud,
  FileCheck2,
  AlertTriangle,
  Copy,
  Download,
  Eye,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Shield,
  Trash2,
  Lock,
  Search,
  Filter,
  HelpCircle,
  Clock,
  Building2,
  FileSearch,
  FileText,
  ChevronRight,
  X
} from 'lucide-react';

export function CandidateDashboard() {
  const { currentUser } = useAuth();
  const { offers, toggleSalaryConsent, deleteOffer, companies } = useDatabase();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'Verified' | 'Suspicious' | 'Duplicate Detected' | 'Needs Manual Review'
  const [offerToDelete, setOfferToDelete] = useState(null);

  // Filter offers belonging to candidate or general demo
  const userOffers = useMemo(() => {
    return offers.filter(o => 
      o.userId === currentUser?.id || 
      o.candidateEmail === currentUser?.email || 
      currentUser?.email === 'candidate@demo.com'
    );
  }, [offers, currentUser]);

  const filteredOffers = useMemo(() => {
    return userOffers.filter(offer => {
      const matchesStatus = statusFilter === 'ALL' || offer.status === statusFilter;
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm || 
        (offer.companyName && offer.companyName.toLowerCase().includes(searchLower)) ||
        (offer.jobTitle && offer.jobTitle.toLowerCase().includes(searchLower)) ||
        (offer.offerId && offer.offerId.toLowerCase().includes(searchLower));
      return matchesStatus && matchesSearch;
    });
  }, [userOffers, statusFilter, searchTerm]);

  const verifiedCount = userOffers.filter(o => o.status === 'Verified').length;
  const suspiciousCount = userOffers.filter(o => o.status === 'Suspicious').length;
  const duplicateCount = userOffers.filter(o => o.status === 'Duplicate Detected').length;
  const reviewCount = userOffers.filter(o => o.status === 'Needs Manual Review').length;

  const handleConsentChange = (offerId, newState) => {
    toggleSalaryConsent(offerId, newState, currentUser);
    addToast(
      newState ? 'Candidate compensation disclosure permission activated.' : 'Compensation details masked from recruiters.',
      newState ? 'success' : 'info'
    );
  };

  const handleDownloadCert = (offer) => {
    generateVerificationCertificate(offer);
    addToast('Official Verification Certificate downloaded!', 'success');
  };

  const confirmDeleteOffer = () => {
    if (offerToDelete) {
      deleteOffer(offerToDelete.id, currentUser);
      addToast(`Offer #${offerToDelete.offerId} removed from your dashboard.`, 'info');
      setOfferToDelete(null);
    }
  };

  return (
    <DashboardLayout
      title="Candidate Verification Hub"
      subtitle={`Welcome back, ${currentUser?.name || 'Alex'}. Track, verify, and manage your recruitment offers.`}
      actions={
        <div className="flex items-center gap-2">
          <Link
            to="/my-reports"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-[#0A1128] dark:text-white border border-slate-200 dark:border-white/15 rounded-full text-xs font-bold transition-all hover:scale-105 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
            <span>My Reports</span>
          </Link>
          <Link
            to="/upload-offer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2B2BFF] hover:bg-[#1A1AFF] dark:bg-[#39FF14] dark:hover:bg-[#32E612] text-white dark:text-[#0A1128] rounded-full text-xs font-heading font-black shadow-[0_0_20px_rgba(43,43,255,0.35)] dark:shadow-[0_0_20px_rgba(57,255,20,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 stroke-[2.5]" />
            <span>Upload New Offer</span>
          </Link>
          <Link
            to="/fraud-reporting"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-50 dark:bg-[#FF3B30]/15 hover:bg-red-100 dark:hover:bg-[#FF3B30]/25 text-red-600 dark:text-[#FF453A] border border-red-200 dark:border-[#FF3B30]/30 rounded-full text-xs font-bold transition-all hover:scale-105 cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4 text-red-600 dark:text-[#FF453A]" />
            <span>Report Scam</span>
          </Link>
        </div>
      }
    >
      <div className="space-y-8 font-sans">
        {/* Metric Cards with Tooltips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div title="Total offer documents registered and scanned in your OfferTrust repository">
            <StatCard
              title="Total Offers Uploaded"
              value={userOffers.length}
              subtitle="Indexed in registry"
              icon={FileCheck2}
              color="lime"
            />
          </div>
          <div title="Offers cross-examined against verified corporate DNS and MCA records with high confidence">
            <StatCard
              title="Verified Genuine"
              value={verifiedCount}
              subtitle="Confirmed authenticity"
              icon={ShieldCheck}
              color="lime"
            />
          </div>
          <div title="Offers containing high-risk signals such as fee requests or spoofed email domains">
            <StatCard
              title="Suspicious / Flagged"
              value={suspiciousCount}
              subtitle="Anomalies detected"
              icon={AlertTriangle}
              color="rose"
            />
          </div>
          <div title="Identical document fingerprints (SHA-256 collisions) across platform records">
            <StatCard
              title="Duplicate Submissions"
              value={duplicateCount}
              subtitle="SHA-256 collisions"
              icon={Copy}
              color="amber"
            />
          </div>
        </div>

        {/* Quick Actions Shortcuts Ribbon */}
        <div className="bg-[#14171E] border border-white/10 rounded-3xl p-5 shadow-glass backdrop-blur-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CCFF00]">
              <Sparkles className="w-4 h-4 text-[#CCFF00]" />
              <span>Recommended Shortcuts</span>
            </div>
            <span className="text-xs text-slate-400">Fast access to key candidate actions</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link
              to="/upload-offer"
              className="p-3.5 bg-[#0A0B0E]/80 hover:bg-[#1E2330] rounded-2xl border border-white/10 hover:border-[#CCFF00]/40 transition-all text-left group"
            >
              <UploadCloud className="w-5 h-5 text-[#CCFF00] mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-bold text-white group-hover:text-[#CCFF00]">Upload Document</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Scan PDF, JPG or PNG</p>
            </Link>

            <Link
              to="/verify-offer"
              className="p-3.5 bg-[#0A0B0E]/80 hover:bg-[#1E2330] rounded-2xl border border-white/10 hover:border-[#CCFF00]/40 transition-all text-left group"
            >
              <FileSearch className="w-5 h-5 text-[#CCFF00] mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-bold text-white group-hover:text-[#CCFF00]">Instant Verify Tool</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Check offer authenticity</p>
            </Link>

            <Link
              to="/privacy-settings"
              className="p-3.5 bg-[#0A0B0E]/80 hover:bg-[#1E2330] rounded-2xl border border-white/10 hover:border-[#CCFF00]/40 transition-all text-left group"
            >
              <Lock className="w-5 h-5 text-[#CCFF00] mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-bold text-white group-hover:text-[#CCFF00]">Salary Privacy</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Control recruiter CTC queries</p>
            </Link>

            <Link
              to="/blacklist-directory"
              className="p-3.5 bg-[#0A0B0E]/80 hover:bg-[#1E2330] rounded-2xl border border-white/10 hover:border-[#CCFF00]/40 transition-all text-left group"
            >
              <AlertTriangle className="w-5 h-5 text-[#FF453A] mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-bold text-white group-hover:text-[#FF453A]">Blacklist Directory</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Check scam consultancies</p>
            </Link>
          </div>
        </div>

        {/* Quick Demo Testing Bar */}
        <div className="bg-[#14171E] rounded-3xl p-6 text-white shadow-glass border border-white/10 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 text-[#CCFF00] mb-1">
                <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                <span className="text-xs font-bold uppercase tracking-wider">Interactive Evaluation Sandbox</span>
              </div>
              <h3 className="text-lg font-bold text-white">Instantly Test Offer Verification Scenarios</h3>
              <p className="text-xs text-slate-400 max-w-xl mt-1 leading-relaxed">
                Click any preset sample below to experience real-time OCR extraction, cryptographic SHA-256 hashing, and rule-based anomaly detection.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => navigate('/upload-offer?preset=sample-genuine-google')}
                className="px-4 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-extrabold transition-all shadow-[0_0_12px_rgba(204,255,0,0.3)] hover:scale-105 active:scale-95 cursor-pointer"
              >
                Test Genuine Google Offer
              </button>
              <button
                onClick={() => navigate('/upload-offer?preset=sample-forged-tcs')}
                className="px-4 py-2 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-bold transition-all shadow-[0_0_12px_rgba(255,59,48,0.3)] hover:scale-105 active:scale-95 cursor-pointer"
              >
                Test Suspicious Forged Offer
              </button>
              <button
                onClick={() => navigate('/upload-offer?preset=sample-duplicate-check')}
                className="px-4 py-2 bg-white text-[#0A0B0E] hover:bg-slate-100 rounded-full text-xs font-bold transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer"
              >
                Test Duplicate Detection
              </button>
            </div>
          </div>
        </div>

        {/* Uploaded Offers List Container */}
        <div className="glass-card overflow-hidden rounded-3xl border border-white/10">
          <div className="p-5 sm:p-6 border-b border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white">Your Registered Offer Letters</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Showing {filteredOffers.length} of {userOffers.length} documents indexed in your vault.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to="/verification-history"
                  className="text-xs font-bold text-[#CCFF00] hover:underline flex items-center gap-1"
                >
                  Full Audit History <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              {/* Status Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {[
                  { key: 'ALL', label: 'All Offers' },
                  { key: 'Verified', label: 'Verified Genuine' },
                  { key: 'Suspicious', label: 'Suspicious / Flagged' },
                  { key: 'Duplicate Detected', label: 'Duplicate' },
                  { key: 'Needs Manual Review', label: 'Needs Review' }
                ].map(f => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setStatusFilter(f.key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      statusFilter === f.key
                        ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-glow-lime'
                        : 'bg-white/10 text-slate-300 hover:text-white hover:bg-white/20'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search offers or companies..."
                  className="w-full text-xs pl-9 pr-8 py-2 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {filteredOffers.length === 0 ? (
              <div className="p-12 text-center">
                <UploadCloud className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                <h4 className="text-sm font-bold text-white">No Offers Found</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4 leading-relaxed">
                  {searchTerm || statusFilter !== 'ALL'
                    ? 'No offer records match your search or filter. Try clearing your filters.'
                    : 'Upload an offer letter in PDF or image format to verify if it is genuine, suspicious, or duplicate.'}
                </p>
                {searchTerm || statusFilter !== 'ALL' ? (
                  <button
                    type="button"
                    onClick={() => { setSearchTerm(''); setStatusFilter('ALL'); }}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-full transition-all"
                  >
                    Reset Filters
                  </button>
                ) : (
                  <Link
                    to="/upload-offer"
                    className="px-5 py-2.5 bg-[#CCFF00] text-[#0A0B0E] text-xs font-black rounded-full shadow-[0_0_20px_rgba(204,255,0,0.35)]"
                  >
                    Upload Your First Offer
                  </Link>
                )}
              </div>
            ) : (
              filteredOffers.map(offer => {
                const matchedComp = companies.find(c => c.id === offer.companyId || c.name === offer.companyName);

                return (
                  <div key={offer.id} className="p-6 hover:bg-white/[0.04] transition-colors space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      {/* Offer Info */}
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge status={offer.status} size="md" />
                          <span className="text-xs font-mono font-bold text-white bg-white/10 px-2.5 py-0.5 rounded-full border border-white/15">
                            {offer.offerId}
                          </span>
                          {matchedComp?.verificationStatus === 'verified' && (
                            <CompanyBadge />
                          )}
                          <span className="text-xs text-slate-400">
                            Uploaded {new Date(offer.uploadedAt).toLocaleDateString()}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-white tracking-tight truncate">
                          {offer.jobTitle} • <span className="text-[#CCFF00]">{offer.companyName}</span>
                        </h4>

                        <p className="text-xs text-slate-400 leading-relaxed">
                          Signatory: <strong className="text-white">{offer.signatoryName || 'Corporate HR'}</strong> ({offer.officialEmail || 'Domain Verified'}) • Document: <span className="font-mono text-slate-300">{offer.documentName}</span>
                        </p>

                        {/* Fingerprint */}
                        <div className="pt-1 flex items-center gap-2 flex-wrap">
                          <span className="text-xs text-slate-400 font-medium">SHA-256 Fingerprint:</span>
                          <FingerprintBadge hash={offer.documentFingerprint} />
                        </div>
                      </div>

                      {/* Score and CTAs */}
                      <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
                        <div className="text-right">
                          <span className="text-xs text-slate-400 font-semibold block">Confidence Score</span>
                          <span className={`text-xl font-black ${
                            (offer.confidenceScore || 90) >= 85 ? 'text-[#CCFF00] drop-shadow-[0_0_8px_#CCFF00]' : ((offer.confidenceScore || 90) >= 55 ? 'text-[#FF9500]' : 'text-[#FF3B30]')
                          }`}>
                            {offer.confidenceScore || 90}%
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {offer.status === 'Verified' && (
                            <button
                              onClick={() => handleDownloadCert(offer)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#CCFF00]/15 hover:bg-[#CCFF00]/25 text-[#CCFF00] border border-[#CCFF00]/30 rounded-full text-xs font-bold transition-all hover:scale-105 shadow-[0_0_10px_rgba(204,255,0,0.2)] cursor-pointer"
                              title="Download official OfferTrust Certificate"
                            >
                              <Download className="w-3.5 h-3.5" />
                              Certificate
                            </button>
                          )}

                          <button
                            onClick={() => navigate(`/verify-offer?id=${offer.id}`)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-all border border-white/15 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Details
                          </button>

                          <button
                            onClick={() => setOfferToDelete(offer)}
                            className="p-1.5 text-slate-400 hover:text-[#FF3B30] rounded-full hover:bg-[#FF3B30]/10 transition-colors cursor-pointer"
                            title="Delete this record"
                            aria-label={`Delete offer ${offer.offerId}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Salary & Consent Control */}
                    <div className="mt-3">
                      <SalaryConsentToggle
                        salary={offer.salary}
                        consentShared={offer.consentShared}
                        onToggle={(newState) => handleConsentChange(offer.id, newState)}
                        userRole="candidate"
                      />
                    </div>

                    {/* Summary / Detected Explanation */}
                    {offer.verificationSummary && (
                      <div className={`p-3.5 rounded-2xl text-xs leading-relaxed border backdrop-blur-md ${
                        offer.status === 'Verified'
                          ? 'bg-[#CCFF00]/10 text-[#CCFF00] border-[#CCFF00]/25'
                          : (offer.status === 'Suspicious'
                            ? 'bg-[#FF3B30]/10 text-[#FF453A] border-[#FF3B30]/25'
                            : 'bg-[#FF9500]/10 text-[#FFAA33] border-[#FF9500]/25')
                      }`}>
                        <strong className="text-white">Assessment Summary:</strong> {offer.verificationSummary}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Company Verification Details Section */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Verified Corporate Directory Preview</h3>
              <p className="text-xs text-slate-400">
                Official corporate registry records used by OfferTrust to cross-examine incoming recruitment letters.
              </p>
            </div>
            <Link
              to="/company-verification"
              className="text-xs font-bold text-[#CCFF00] hover:underline flex items-center gap-1"
            >
              Enterprise Verification Desk →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {companies.slice(0, 4).map(c => (
              <div key={c.id} className="p-4 rounded-2xl border border-white/10 bg-white/[0.04] space-y-2 hover:border-[#CCFF00]/40 transition-all backdrop-blur-md shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white truncate">{c.name}</span>
                  <StatusBadge status={c.verificationStatus} size="sm" />
                </div>
                <p className="text-[11px] text-slate-400 truncate font-mono">CIN: {c.cin}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-2">
                  <span>Trust Score</span>
                  <strong className="text-[#CCFF00] font-bold">{c.trustScore}/100</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible In-App Delete Confirmation Modal */}
      {offerToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-glass-lg text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FF3B30]/15 flex items-center justify-center text-[#FF453A]">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Remove Offer Document?</h4>
                <p className="text-xs text-slate-400">Offer #{offerToDelete.offerId} ({offerToDelete.companyName})</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to delete this offer letter record from your verification vault? This action cannot be undone.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOfferToDelete(null)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteOffer}
                className="px-4 py-2 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-bold transition-all shadow-[0_0_12px_rgba(255,59,48,0.3)] cursor-pointer"
              >
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
