import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge } from '../components/common/Badge';
import { REPORT_CATEGORIES } from '../data/initialDatabase';
import {
  AlertTriangle,
  FileText,
  Search,
  UploadCloud,
  CheckCircle2,
  Clock,
  Shield,
  MessageSquare,
  Lock,
  ArrowRight,
  ShieldAlert,
  Paperclip,
  Trash2,
  Info,
  Calendar,
  Building2,
  User,
  Mail,
  Hash,
  Eye,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export function FraudReportingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { reports, submitReport, fraudReports } = useDatabase();
  const { addToast } = useNotification();

  const [activeTab, setActiveTab] = useState('report'); // 'report' | 'track' | 'list'
  const [trackingSearch, setTrackingSearch] = useState('');
  const [trackedReport, setTrackedReport] = useState(null);

  // Form State (10 required fields)
  const [formData, setFormData] = useState({
    title: '',
    category: 'Fake offer letters',
    companyName: searchParams.get('company') || searchParams.get('claimedCompany') || '',
    recruiterName: '',
    recruiterEmail: '',
    jobRole: '',
    offerId: searchParams.get('offerId') || '',
    incidentDate: new Date().toISOString().split('T')[0],
    description: '',
    evidenceFiles: []
  });

  const [isDragging, setIsDragging] = useState(false);
  const [submittedTrackingId, setSubmittedTrackingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if search param has tracking ID
  useEffect(() => {
    const tid = searchParams.get('tid');
    if (tid) {
      setTrackingSearch(tid);
      const found = (reports || fraudReports || []).find(r => 
        (r.reportTrackingId && r.reportTrackingId.toLowerCase() === tid.toLowerCase()) ||
        (r.id && r.id.toLowerCase() === tid.toLowerCase())
      );
      if (found) {
        setTrackedReport(found);
        setActiveTab('track');
      }
    }
  }, [searchParams, reports, fraudReports]);

  // Evidence upload handling
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  };

  const processFiles = (files) => {
    const MAX_SIZE_MB = 10;
    const allowedExtensions = ['.pdf', '.png', '.jpg', '.jpeg'];

    const newEvidenceItems = [];
    for (const file of files) {
      const fileName = file.name.toLowerCase();
      const hasValidExt = allowedExtensions.some(ext => fileName.endsWith(ext));

      if (!hasValidExt) {
        addToast(`"${file.name}" is not a supported file type. Please use PDF, JPG, or PNG.`, 'warning');
        continue;
      }

      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        addToast(`"${file.name}" exceeds the 10 MB limit.`, 'error');
        continue;
      }

      newEvidenceItems.push({
        evidenceId: 'ev-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        fileName: file.name,
        fileSize: `${(file.size / 1024).toFixed(1)} KB`,
        fileType: file.type || 'application/pdf',
        uploadedBy: currentUser?.name || 'Candidate',
        uploadedAt: new Date().toISOString(),
        description: 'Uploaded evidence document'
      });
    }

    if (newEvidenceItems.length > 0) {
      setFormData(prev => ({
        ...prev,
        evidenceFiles: [...prev.evidenceFiles, ...newEvidenceItems]
      }));
      addToast(`Attached ${newEvidenceItems.length} evidence file(s).`, 'success');
    }
  };

  const handleRemoveEvidence = (evidenceId) => {
    setFormData(prev => ({
      ...prev,
      evidenceFiles: prev.evidenceFiles.filter(e => e.evidenceId !== evidenceId)
    }));
    addToast('Evidence file removed.', 'info');
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.companyName.trim() || !formData.jobRole.trim() || !formData.description.trim()) {
      addToast('Please fill out all required fields marked with *.', 'warning');
      return;
    }

    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 600));

    const created = submitReport(formData, currentUser);
    setIsSubmitting(false);

    setSubmittedTrackingId(created.reportTrackingId || created.id);
    addToast(`Report submitted successfully! Tracking ID: ${created.reportTrackingId || created.id}`, 'success');
  };

  const handleTrackLookup = (e) => {
    e.preventDefault();
    const query = trackingSearch.trim().toLowerCase();
    const allReports = reports || fraudReports || [];
    const found = allReports.find(r =>
      (r.reportTrackingId && r.reportTrackingId.toLowerCase() === query) ||
      (r.id && r.id.toLowerCase() === query)
    );
    if (found) {
      setTrackedReport(found);
    } else {
      addToast('Tracking ID not found. Please verify the ID format (e.g. REP-2026-78219).', 'error');
      setTrackedReport(null);
    }
  };

  return (
    <DashboardLayout
      title="Report a Problem / Recruitment Fraud"
      subtitle="Report counterfeit offer letters, extortion demands, and brand impersonation with encrypted cryptographic evidence."
    >
      <div className="max-w-4xl mx-auto space-y-8 font-sans">
        {/* Navigation Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="glass-card p-1.5 rounded-full inline-flex items-center gap-1 border border-white/10 shadow-xs">
            <button
              onClick={() => setActiveTab('report')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'report'
                  ? 'bg-[#FF3B30] text-white shadow-[0_0_12px_rgba(255,59,48,0.3)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Submit New Report
            </button>
            <button
              onClick={() => setActiveTab('track')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'track'
                  ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-glow-lime'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Track by Report ID
            </button>
          </div>

          <Link
            to="/my-reports"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 transition-all"
          >
            <Clock className="w-3.5 h-3.5 text-[#CCFF00]" />
            <span>Go to My Reports Dashboard →</span>
          </Link>
        </div>

        {/* TAB 1: SUBMIT REPORT */}
        {activeTab === 'report' && (
          <div>
            {submittedTrackingId ? (
              <div className="glass-card bg-[#CCFF00]/10 border border-[#CCFF00]/30 rounded-3xl p-8 sm:p-10 text-center space-y-5 backdrop-blur-xl text-white">
                <div className="w-16 h-16 rounded-2xl bg-[#CCFF00]/20 flex items-center justify-center text-[#CCFF00] mx-auto shadow-glow-lime animate-float">
                  <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">Report Lodged for Investigation</h3>
                  <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto leading-relaxed">
                    OfferTrust Compliance & Trust Officers have received your complaint. Your evidence will be evaluated and cross-checked against our syndicate registry.
                  </p>
                </div>

                <div className="bg-[#0A0B0E] p-5 rounded-2xl border border-[#CCFF00]/30 inline-block text-left shadow-glass backdrop-blur-md">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Unique Report Tracking ID
                  </span>
                  <p className="text-2xl font-black text-[#CCFF00] font-mono tracking-tight select-all drop-shadow-[0_0_8px_#CCFF00]">
                    {submittedTrackingId}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-2 flex-wrap">
                  <button
                    onClick={() => {
                      setSubmittedTrackingId(null);
                      setFormData({
                        title: '',
                        category: 'Fake offer letters',
                        companyName: '',
                        recruiterName: '',
                        recruiterEmail: '',
                        jobRole: '',
                        offerId: '',
                        incidentDate: new Date().toISOString().split('T')[0],
                        description: '',
                        evidenceFiles: []
                      });
                    }}
                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 transition-all cursor-pointer"
                  >
                    File Another Report
                  </button>
                  <Link
                    to="/my-reports"
                    className="px-5 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-glow-lime transition-all hover:scale-105 active:scale-95"
                  >
                    View in My Reports
                  </Link>
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10 text-white">
                <div className="flex items-start justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#FF3B30]/15 flex items-center justify-center text-[#FF3B30] border border-[#FF3B30]/30">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight">Report Suspicious Recruitment Activity</h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Please provide specific details and upload supporting documents. Unverified claims remain strictly confidential.
                      </p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmitReport} className="space-y-6">
                  {/* Field 1: Report Title */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1">
                      1. Report Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g. Counterfeit TCS Senior Engineer Offer letter demanding ₹15,000 laptop deposit"
                      className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Field 2: Report Category */}
                    <div>
                      <label className="text-xs font-bold text-white block mb-1">
                        2. Incident Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                      >
                        {REPORT_CATEGORIES.map(cat => (
                          <option key={cat} value={cat} className="bg-[#14171E] text-white">{cat}</option>
                        ))}
                      </select>
                    </div>

                    {/* Field 3: Company Name */}
                    <div>
                      <label className="text-xs font-bold text-white block mb-1">
                        3. Target Company / Entity Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Tata Consultancy Services or Apex Careers"
                        className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                      />
                    </div>

                    {/* Field 4: Recruiter Name */}
                    <div>
                      <label className="text-xs font-bold text-white block mb-1">
                        4. Recruiter / Perpetrator Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.recruiterName}
                        onChange={(e) => setFormData({ ...formData, recruiterName: e.target.value })}
                        placeholder="e.g. Ramesh Sharma / Telegram @admin"
                        className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                      />
                    </div>

                    {/* Field 5: Recruiter Email / Contact */}
                    <div>
                      <label className="text-xs font-bold text-white block mb-1">
                        5. Recruiter Email or Contact Info (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.recruiterEmail}
                        onChange={(e) => setFormData({ ...formData, recruiterEmail: e.target.value })}
                        placeholder="e.g. hr.tcs.desk@gmail.com / +91 99881 12233"
                        className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white font-mono"
                      />
                    </div>

                    {/* Field 6: Job Role */}
                    <div>
                      <label className="text-xs font-bold text-white block mb-1">
                        6. Job Role / Designation Claimed *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.jobRole}
                        onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
                        placeholder="e.g. Senior Software Architect"
                        className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                      />
                    </div>

                    {/* Field 7: Offer ID */}
                    <div>
                      <label className="text-xs font-bold text-white block mb-1">
                        7. Offer ID on Document (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.offerId}
                        onChange={(e) => setFormData({ ...formData, offerId: e.target.value })}
                        placeholder="e.g. TCS-MUM-8921"
                        className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white font-mono uppercase"
                      />
                    </div>
                  </div>

                  {/* Field 8: Date of Incident */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-white block mb-1">
                        8. Date of Incident *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.incidentDate}
                        onChange={(e) => setFormData({ ...formData, incidentDate: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                      />
                    </div>
                  </div>

                  {/* Field 9: Incident Description */}
                  <div>
                    <label className="text-xs font-bold text-white block mb-1">
                      9. Detailed Description of Incident *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe what occurred in detail: payment demands, bank account/UPI requests, interview anomalies, fake interview platforms, threats..."
                      className="w-full text-xs p-3.5 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white leading-relaxed"
                    />
                  </div>

                  {/* Field 10: Evidence Upload */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-white block">
                      10. Upload Supporting Evidence (PDF, JPG, PNG, Screenshots)
                    </label>

                    <div
                      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        processFiles(Array.from(e.dataTransfer.files || []));
                      }}
                      className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                        isDragging ? 'border-[#CCFF00] bg-[#CCFF00]/10' : 'border-white/15 bg-[#0A0B0E]/80'
                      }`}
                    >
                      <input
                        type="file"
                        id="evidenceInput"
                        multiple
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <label htmlFor="evidenceInput" className="cursor-pointer space-y-2 block">
                        <UploadCloud className="w-8 h-8 text-[#CCFF00] mx-auto stroke-[2]" />
                        <p className="text-xs font-bold text-white">
                          Click to browse or drop evidence documents
                        </p>
                        <p className="text-[11px] text-slate-400">
                          PDF, JPG, or PNG files up to 10 MB per file
                        </p>
                      </label>
                    </div>

                    {/* Attached Evidence List */}
                    {formData.evidenceFiles.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Attached Evidence ({formData.evidenceFiles.length})
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {formData.evidenceFiles.map(file => (
                            <div
                              key={file.evidenceId}
                              className="p-3 bg-white/[0.04] border border-white/10 rounded-xl flex items-center justify-between text-xs"
                            >
                              <div className="flex items-center gap-2 overflow-hidden">
                                <Paperclip className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
                                <span className="font-medium text-white truncate">{file.fileName}</span>
                                <span className="text-[10px] text-slate-400 font-mono">({file.fileSize})</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveEvidence(file.evidenceId)}
                                className="p-1 text-slate-400 hover:text-[#FF453A] rounded transition-colors"
                                title="Remove file"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Privacy Notice Banner */}
                  <div className="bg-[#0A0B0E] p-4 rounded-2xl border border-white/10 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center gap-2 text-[#CCFF00] font-bold text-[11px]">
                      <Lock className="w-3.5 h-3.5 text-[#CCFF00]" />
                      <span>Privacy & Evidence Confidentiality Notice</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Your identity as the reporter is strictly confidential and protected by OfferTrust governance. Unverified allegations are never made public. Evidence is examined solely by authorized compliance investigators.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-7 py-3 bg-[#FF3B30] hover:bg-[#E0352B] disabled:opacity-50 text-white rounded-full text-xs font-black shadow-[0_0_20px_rgba(255,59,48,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <ShieldAlert className="w-4 h-4 stroke-[2.5]" />
                      <span>{isSubmitting ? 'Lodging Complaint...' : 'Submit Fraud Complaint'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TRACK REPORT STATUS */}
        {activeTab === 'track' && (
          <div className="space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 text-white space-y-4">
              <h3 className="text-base font-bold text-white">Track Your Complaint by Report ID</h3>
              <p className="text-xs text-slate-400">
                Enter your unique tracking code (e.g. REP-2026-78219) to check live investigation status, admin feedback, and company responses.
              </p>

              <form onSubmit={handleTrackLookup} className="flex gap-2 max-w-lg">
                <input
                  type="text"
                  required
                  value={trackingSearch}
                  onChange={(e) => setTrackingSearch(e.target.value)}
                  placeholder="e.g. REP-2026-78219"
                  className="flex-1 text-xs p-3 rounded-full bg-[#0A0B0E] border border-white/15 text-white font-mono focus:outline-none focus:ring-2 focus:ring-[#CCFF00]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-glow-lime transition-all cursor-pointer"
                >
                  Lookup
                </button>
              </form>
            </div>

            {trackedReport && (
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 text-white space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm font-black text-[#CCFF00] bg-[#CCFF00]/15 px-2.5 py-0.5 rounded-full border border-[#CCFF00]/30">
                        {trackedReport.reportTrackingId || trackedReport.id}
                      </span>
                      <StatusBadge status={trackedReport.status} size="md" />
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        trackedReport.priority === 'Critical' ? 'bg-[#FF3B30]/15 text-[#FF453A] border-[#FF3B30]/30' : 'bg-white/10 text-white border-white/20'
                      }`}>
                        {trackedReport.priority} Priority
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{trackedReport.title || trackedReport.category}</h3>
                    <p className="text-xs text-slate-400">Target Company: <strong className="text-white">{trackedReport.companyName || trackedReport.targetEntity}</strong></p>
                  </div>

                  <span className="text-xs text-slate-400 font-mono">
                    Filed: {new Date(trackedReport.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Timeline */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#CCFF00]">
                    Investigation Audit Timeline
                  </h4>
                  <div className="space-y-3 border-l-2 border-white/15 pl-4 ml-2">
                    {(trackedReport.timeline || [
                      {
                        action: 'Report Submitted',
                        performedBy: trackedReport.reportedBy,
                        timestamp: trackedReport.createdAt,
                        publicMessage: 'Report logged with evidence.'
                      }
                    ]).map((tl, i) => (
                      <div key={i} className="relative space-y-0.5 text-xs">
                        <div className="absolute -left-[23px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#CCFF00] border-2 border-[#0A0B0E]"></div>
                        <p className="font-bold text-white">{tl.action}</p>
                        <p className="text-slate-400 text-[11px]">{tl.publicMessage}</p>
                        <span className="text-slate-500 font-mono text-[10px] block">
                          {new Date(tl.timestamp).toLocaleString()} • {tl.performedBy}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Official Response */}
                {trackedReport.companyResponse && (
                  <div className="bg-[#0A0B0E] p-4 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-[10px] font-bold uppercase text-[#CCFF00]">Official Corporate Statement</span>
                    <p className="text-xs text-slate-300 leading-relaxed">{trackedReport.companyResponse}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
