import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge } from '../components/common/Badge';
import { REPORT_CATEGORIES, REPORT_STATUSES } from '../data/initialDatabase';
import {
  FileText,
  AlertTriangle,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  Paperclip,
  UploadCloud,
  Send,
  Eye,
  RefreshCw,
  MessageSquare,
  Lock,
  ChevronRight,
  ShieldCheck,
  Building2,
  Calendar,
  X,
  Plus
} from 'lucide-react';

export function MyReportsPage() {
  const { currentUser } = useAuth();
  const {
    reports,
    fraudReports,
    addReportEvidence,
    sendCandidateResponse,
    reopenReport
  } = useDatabase();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  // Search, filter, and sorting states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest'

  // Selected report for inspection / interaction modal
  const [selectedReport, setSelectedReport] = useState(null);

  // Additional evidence and reply state
  const [newEvidenceFile, setNewEvidenceFile] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [reopenReason, setReopenReason] = useState('');
  const [showReopenModal, setShowReopenModal] = useState(false);

  // Candidate only views their own reports (or demo candidate@demo.com)
  const candidateReports = useMemo(() => {
    const all = reports || fraudReports || [];
    return all.filter(r =>
      r.reporterId === currentUser?.id ||
      r.reporterEmail === currentUser?.email ||
      currentUser?.email === 'candidate@demo.com' ||
      r.reportedBy === currentUser?.name
    );
  }, [reports, fraudReports, currentUser]);

  // Filtered and sorted reports
  const filteredReports = useMemo(() => {
    return candidateReports.filter(r => {
      const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
      const matchesCategory = categoryFilter === 'ALL' || r.category === categoryFilter;
      const q = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm ||
        (r.title && r.title.toLowerCase().includes(q)) ||
        (r.companyName && r.companyName.toLowerCase().includes(q)) ||
        (r.reportTrackingId && r.reportTrackingId.toLowerCase().includes(q)) ||
        (r.category && r.category.toLowerCase().includes(q));

      return matchesStatus && matchesCategory && matchesSearch;
    }).sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [candidateReports, statusFilter, categoryFilter, searchTerm, sortBy]);

  // Upload additional evidence handler
  const handleUploadAdditionalEvidence = (e) => {
    const file = e.target.files?.[0];
    if (!file || !selectedReport) return;

    if (file.size > 10 * 1024 * 1024) {
      addToast('File exceeds 10 MB limit.', 'error');
      return;
    }

    addReportEvidence(selectedReport.id || selectedReport.reportTrackingId, file, currentUser);
    addToast(`Uploaded additional evidence "${file.name}"!`, 'success');

    // Update local modal view
    setSelectedReport(prev => ({
      ...prev,
      evidenceFiles: [
        ...(prev.evidenceFiles || []),
        {
          evidenceId: 'ev-' + Date.now(),
          fileName: file.name,
          fileSize: `${(file.size / 1024).toFixed(1)} KB`,
          fileType: file.type || 'application/pdf',
          uploadedBy: currentUser?.name || 'Candidate',
          uploadedAt: new Date().toISOString()
        }
      ]
    }));
  };

  // Reply to admin inquiry
  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyMessage.trim() || !selectedReport) return;

    sendCandidateResponse(selectedReport.id || selectedReport.reportTrackingId, replyMessage, currentUser);
    addToast('Response dispatched to compliance investigator.', 'success');

    setSelectedReport(prev => ({
      ...prev,
      candidateResponses: [
        ...(prev.candidateResponses || []),
        {
          responseId: 'resp-' + Date.now(),
          senderName: `${currentUser?.name || 'Candidate'} (Candidate)`,
          senderRole: 'candidate',
          message: replyMessage,
          createdAt: new Date().toISOString()
        }
      ]
    }));

    setReplyMessage('');
  };

  // Reopen report
  const handleConfirmReopen = () => {
    if (!selectedReport || !reopenReason.trim()) {
      addToast('Please provide a reason to reopen this complaint.', 'warning');
      return;
    }

    reopenReport(selectedReport.id || selectedReport.reportTrackingId, reopenReason, currentUser);
    addToast('Report reopened and returned to investigation triage.', 'info');
    setShowReopenModal(false);
    setSelectedReport(prev => ({ ...prev, status: 'Under Review' }));
    setReopenReason('');
  };

  return (
    <DashboardLayout
      title="My Reports & Complaint Tracking"
      subtitle="Track your filed recruitment fraud reports, provide additional evidence, and review official investigator decisions."
      actions={
        <Link
          to="/fraud-reporting"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-black shadow-[0_0_20px_rgba(255,59,48,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Report New Incident</span>
        </Link>
      }
    >
      <div className="space-y-6 font-sans">
        {/* Search, Filter & Sort Controls */}
        <div className="glass-card p-5 rounded-3xl border border-white/10 text-white space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by Report ID, title, company..."
                className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category and Sort Controls */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-400 text-[11px] font-semibold">Category:</span>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="text-xs py-1.5 px-3 rounded-xl bg-[#0A0B0E] border border-white/15 text-white focus:outline-none"
                >
                  <option value="ALL">All Categories</option>
                  {REPORT_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-400 text-[11px] font-semibold">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs py-1.5 px-3 rounded-xl bg-[#0A0B0E] border border-white/15 text-white focus:outline-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Status Filter Badges */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-white/10">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === 'ALL'
                  ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-glow-lime'
                  : 'bg-white/10 text-slate-300 hover:text-white'
              }`}
            >
              All Statuses ({candidateReports.length})
            </button>
            {REPORT_STATUSES.map(st => {
              const count = candidateReports.filter(r => r.status === st).length;
              return (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-glow-lime'
                      : 'bg-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {st} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Reports List */}
        <div className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white">
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Your Submitted Complaints</h3>
            <span className="text-xs font-mono text-slate-400">
              Showing {filteredReports.length} of {candidateReports.length} complaints
            </span>
          </div>

          <div className="divide-y divide-white/10">
            {filteredReports.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <AlertTriangle className="w-12 h-12 text-slate-500 mx-auto" />
                <h4 className="text-sm font-bold text-white">No Complaints Found</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                  {searchTerm || statusFilter !== 'ALL' || categoryFilter !== 'ALL'
                    ? 'No reports match your selected filters. Try resetting search criteria.'
                    : 'You have not submitted any recruitment fraud complaints yet. If you received a suspicious offer letter or fee demand, file a report to protect yourself and the community.'}
                </p>
                <div className="pt-2">
                  {searchTerm || statusFilter !== 'ALL' || categoryFilter !== 'ALL' ? (
                    <button
                      onClick={() => { setSearchTerm(''); setStatusFilter('ALL'); setCategoryFilter('ALL'); }}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-full transition-all"
                    >
                      Reset All Filters
                    </button>
                  ) : (
                    <Link
                      to="/fraud-reporting"
                      className="px-5 py-2.5 bg-[#FF3B30] hover:bg-[#E0352B] text-white text-xs font-black rounded-full shadow-[0_0_15px_rgba(255,59,48,0.35)] transition-all"
                    >
                      Report Fraud Incident Now
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              filteredReports.map(report => (
                <div key={report.id || report.reportTrackingId} className="p-5 sm:p-6 hover:bg-white/[0.03] transition-colors space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono font-black text-[#CCFF00] bg-[#CCFF00]/15 px-2.5 py-0.5 rounded-full border border-[#CCFF00]/30 shadow-xs">
                          {report.reportTrackingId || report.id}
                        </span>
                        <StatusBadge status={report.status} size="sm" />
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-white/10 text-slate-300 px-2 py-0.5 rounded-full border border-white/10">
                          {report.category}
                        </span>
                        <span className="text-xs text-slate-500">
                          Submitted {new Date(report.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-white tracking-tight truncate">
                        {report.title || report.category}
                      </h4>

                      <p className="text-xs text-slate-400">
                        Target Company: <strong className="text-white">{report.companyName || report.targetEntity}</strong> • Recruiter: <span className="text-slate-300">{report.recruiterName || 'Unspecified'}</span> ({report.recruiterEmail || report.targetEmailOrContact || 'No contact provided'})
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => setSelectedReport(report)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] text-xs font-black rounded-full shadow-glow-lime transition-all hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Details & Timeline</span>
                      </button>
                    </div>
                  </div>

                  {/* Investigation Snapshot */}
                  {report.status === 'Additional Information Required' && (
                    <div className="bg-[#FF9500]/15 border border-[#FF9500]/30 rounded-2xl p-3.5 text-xs text-[#FFAA33] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#FFAA33] flex-shrink-0" />
                        <span>Action Required: The compliance investigator requested supplementary evidence or clarification.</span>
                      </div>
                      <button
                        onClick={() => setSelectedReport(report)}
                        className="px-3 py-1 bg-[#FFAA33] text-[#0A0B0E] rounded-full text-[11px] font-bold whitespace-nowrap"
                      >
                        Upload Evidence
                      </button>
                    </div>
                  )}

                  {report.resolutionReason && (
                    <div className="bg-[#0A0B0E] p-3.5 rounded-2xl border border-white/10 text-xs text-slate-300">
                      <strong className="text-white">Investigator Resolution:</strong> {report.resolutionReason}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* DETAILED REPORT INVESTIGATION MODAL */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150 overflow-y-auto">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 sm:p-8 max-w-3xl w-full my-8 space-y-6 shadow-glass-lg text-white max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="font-mono text-sm font-black text-[#CCFF00] bg-[#CCFF00]/15 px-3 py-0.5 rounded-full border border-[#CCFF00]/30">
                    {selectedReport.reportTrackingId || selectedReport.id}
                  </span>
                  <StatusBadge status={selectedReport.status} size="md" />
                  <span className="text-xs font-bold text-slate-400 bg-white/10 px-2.5 py-0.5 rounded-full">
                    {selectedReport.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{selectedReport.title || selectedReport.category}</h3>
                <p className="text-xs text-slate-400">
                  Target Company: <strong className="text-white">{selectedReport.companyName || selectedReport.targetEntity}</strong> • Filed on {new Date(selectedReport.createdAt).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Incident Description */}
            <div className="bg-[#0A0B0E] p-4.5 rounded-2xl border border-white/10 space-y-1.5 text-xs">
              <span className="text-[10px] font-bold text-[#CCFF00] uppercase tracking-wider block">Incident Narrative</span>
              <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{selectedReport.description}</p>
            </div>

            {/* Evidence Files List + Additional Upload */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Paperclip className="w-4 h-4 text-[#CCFF00]" />
                  <span>Submitted Evidence Documents ({selectedReport.evidenceFiles?.length || 0})</span>
                </h4>

                <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 cursor-pointer transition-all">
                  <UploadCloud className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>Upload More Evidence</span>
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={handleUploadAdditionalEvidence}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(selectedReport.evidenceFiles || []).map((file, i) => (
                  <div key={file.evidenceId || i} className="p-3 bg-[#0A0B0E] rounded-xl border border-white/10 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
                      <span className="font-medium text-white truncate">{file.fileName}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono flex-shrink-0">{file.fileSize || '1.1 MB'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Investigation Timeline */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#CCFF00]" />
                <span>Investigation Progress & Timeline</span>
              </h4>

              <div className="space-y-3 border-l-2 border-white/15 pl-4 ml-2">
                {(selectedReport.timeline || [
                  {
                    action: 'Report Submitted',
                    performedBy: selectedReport.reportedBy,
                    timestamp: selectedReport.createdAt,
                    publicMessage: 'Report registered for investigation.'
                  }
                ]).map((tl, i) => (
                  <div key={i} className="relative space-y-0.5 text-xs">
                    <div className="absolute -left-[23px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#CCFF00] border-2 border-[#0A0B0E]"></div>
                    <p className="font-bold text-white">{tl.action}</p>
                    <p className="text-slate-300 text-[11px] leading-relaxed">{tl.publicMessage}</p>
                    <span className="text-slate-500 font-mono text-[10px] block">
                      {new Date(tl.timestamp).toLocaleString()} • {tl.performedBy}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Messages / Investigator Queries */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#CCFF00]" />
                <span>Communication with Investigator</span>
              </h4>

              {/* Message History */}
              <div className="space-y-2 max-h-48 overflow-y-auto bg-[#0A0B0E] p-3.5 rounded-2xl border border-white/10">
                {(!selectedReport.candidateResponses || selectedReport.candidateResponses.length === 0) ? (
                  <p className="text-xs text-slate-500 italic">No queries or messages exchanged yet.</p>
                ) : (
                  selectedReport.candidateResponses.map((msg, i) => (
                    <div
                      key={msg.responseId || i}
                      className={`p-3 rounded-xl text-xs space-y-1 ${
                        msg.senderRole === 'admin'
                          ? 'bg-white/10 border border-white/15 ml-4'
                          : 'bg-[#CCFF00]/15 border border-[#CCFF00]/30 mr-4'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <strong className={msg.senderRole === 'admin' ? 'text-white' : 'text-[#CCFF00]'}>
                          {msg.senderName}
                        </strong>
                        <span className="text-slate-400 font-mono">{new Date(msg.createdAt).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-slate-200 leading-relaxed">{msg.message}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Reply Form */}
              <form onSubmit={handleSendReply} className="flex gap-2">
                <input
                  type="text"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type response or provide details to investigator..."
                  className="flex-1 text-xs px-4 py-2.5 rounded-full bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]"
                />
                <button
                  type="submit"
                  disabled={!replyMessage.trim()}
                  className="px-5 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] disabled:opacity-40 text-[#0A0B0E] text-xs font-black rounded-full shadow-glow-lime transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 flex-wrap gap-2">
              {(selectedReport.status === 'Resolved' || selectedReport.status === 'Rejected' || selectedReport.status === 'Closed') ? (
                <button
                  onClick={() => setShowReopenModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>Reopen Complaint</span>
                </button>
              ) : (
                <span className="text-xs text-slate-500 italic">Investigation actively governed by OfferTrust Bureau</span>
              )}

              <button
                onClick={() => setSelectedReport(null)}
                className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-all cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reopen Modal */}
      {showReopenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-glass-lg text-white">
            <h4 className="text-base font-bold text-white">Reopen Fraud Complaint</h4>
            <p className="text-xs text-slate-400">
              Please explain why you wish to reopen Report #{selectedReport?.reportTrackingId}. An investigator will review your rebuttal.
            </p>

            <textarea
              rows={3}
              value={reopenReason}
              onChange={(e) => setReopenReason(e.target.value)}
              placeholder="Provide new context or contest the previous decision..."
              className="w-full text-xs p-3 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowReopenModal(false)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReopen}
                className="px-5 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-glow-lime cursor-pointer"
              >
                Confirm & Reopen
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
