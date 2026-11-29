import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge } from '../components/common/Badge';
import { REPORT_CATEGORIES, REPORT_STATUSES, REPORT_PRIORITIES } from '../data/initialDatabase';
import {
  ShieldAlert,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  UserCheck,
  Send,
  Lock,
  Plus,
  BarChart3,
  FileSpreadsheet,
  Building2,
  Calendar,
  X,
  FileText,
  Paperclip,
  ShieldCheck,
  Cpu,
  TrendingUp,
  MessageSquare,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

export function AdminReportsPage() {
  const { currentUser } = useAuth();
  const {
    reports,
    fraudReports,
    updateReportStatus,
    assignReportAdmin,
    updateReportPriority,
    addReportInternalNote,
    sendCandidateResponse,
    escalateReportToBlacklist
  } = useDatabase();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const allReports = useMemo(() => reports || fraudReports || [], [reports, fraudReports]);

  // Tab: 'management' | 'analytics'
  const [activeTab, setActiveTab] = useState('management');

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  // Modal / Detailed Investigation View
  const [selectedReport, setSelectedReport] = useState(null);
  const [newInternalNote, setNewInternalNote] = useState('');
  const [newCandidateMessage, setNewCandidateMessage] = useState('');
  const [resolutionReason, setResolutionReason] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showBlacklistModal, setShowBlacklistModal] = useState(false);
  const [blacklistRationale, setBlacklistRationale] = useState('');

  // Statistics calculation
  const stats = useMemo(() => {
    return {
      total: allReports.length,
      newReports: allReports.filter(r => r.status === 'Submitted').length,
      underInvestigation: allReports.filter(r => r.status === 'Under Review' || r.status === 'Investigation in Progress').length,
      actionRequired: allReports.filter(r => r.status === 'Additional Information Required').length,
      resolved: allReports.filter(r => r.status === 'Resolved').length,
      rejected: allReports.filter(r => r.status === 'Rejected').length,
      critical: allReports.filter(r => r.priority === 'Critical').length
    };
  }, [allReports]);

  // Filtered reports
  const filteredReports = useMemo(() => {
    return allReports.filter(r => {
      const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
      const matchesCategory = categoryFilter === 'ALL' || r.category === categoryFilter;
      const matchesPriority = priorityFilter === 'ALL' || r.priority === priorityFilter;
      const q = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm ||
        (r.title && r.title.toLowerCase().includes(q)) ||
        (r.companyName && r.companyName.toLowerCase().includes(q)) ||
        (r.targetEntity && r.targetEntity.toLowerCase().includes(q)) ||
        (r.reportedBy && r.reportedBy.toLowerCase().includes(q)) ||
        (r.reporterEmail && r.reporterEmail.toLowerCase().includes(q)) ||
        (r.reportTrackingId && r.reportTrackingId.toLowerCase().includes(q));

      return matchesStatus && matchesCategory && matchesPriority && matchesSearch;
    });
  }, [allReports, statusFilter, categoryFilter, priorityFilter, searchTerm]);

  // Export to CSV
  const handleExportCSV = () => {
    const headers = ['Report ID', 'Title', 'Category', 'Company', 'Reporter', 'Reporter Email', 'Incident Date', 'Priority', 'Status', 'Assigned Admin', 'Created At'];
    const rows = filteredReports.map(r => [
      r.reportTrackingId || r.id,
      `"${(r.title || '').replace(/"/g, '""')}"`,
      `"${r.category}"`,
      `"${r.companyName || r.targetEntity}"`,
      `"${r.reportedBy}"`,
      r.reporterEmail,
      r.incidentDate,
      r.priority,
      r.status,
      r.assignedAdminName || 'Unassigned',
      new Date(r.createdAt).toISOString()
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `OfferTrust_Fraud_Reports_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast(`Exported ${filteredReports.length} reports to CSV!`, 'success');
  };

  // Actions
  const handleAssignToMe = (reportId) => {
    assignReportAdmin(reportId, currentUser?.id || 'admin-1', currentUser?.name || 'Evelyn Reed', currentUser);
    addToast('Assigned report to you for investigation.', 'success');
    if (selectedReport) {
      setSelectedReport(prev => ({
        ...prev,
        assignedAdminId: currentUser?.id,
        assignedAdminName: currentUser?.name || 'Evelyn Reed',
        status: prev.status === 'Submitted' ? 'Under Review' : prev.status
      }));
    }
  };

  const handlePriorityChange = (reportId, newPriority) => {
    updateReportPriority(reportId, newPriority, currentUser);
    addToast(`Priority level updated to ${newPriority}.`, 'info');
    if (selectedReport) {
      setSelectedReport(prev => ({ ...prev, priority: newPriority }));
    }
  };

  const handleStatusChange = (reportId, newStatus) => {
    updateReportStatus(reportId, newStatus, null, currentUser);
    addToast(`Status updated to ${newStatus}.`, 'info');
    if (selectedReport) {
      setSelectedReport(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleAddInternalNote = (e) => {
    e.preventDefault();
    if (!newInternalNote.trim() || !selectedReport) return;

    addReportInternalNote(selectedReport.id || selectedReport.reportTrackingId, newInternalNote, currentUser);
    addToast('Private investigation note recorded.', 'success');

    setSelectedReport(prev => ({
      ...prev,
      internalNotes: [
        ...(prev.internalNotes || []),
        {
          noteId: 'in-' + Date.now(),
          adminName: currentUser?.name || 'Admin',
          note: newInternalNote,
          createdAt: new Date().toISOString()
        }
      ]
    }));
    setNewInternalNote('');
  };

  const handleSendCandidateMessage = (e) => {
    e.preventDefault();
    if (!newCandidateMessage.trim() || !selectedReport) return;

    sendCandidateResponse(selectedReport.id || selectedReport.reportTrackingId, newCandidateMessage, currentUser);
    addToast('Message sent to candidate.', 'success');

    setSelectedReport(prev => ({
      ...prev,
      candidateResponses: [
        ...(prev.candidateResponses || []),
        {
          responseId: 'resp-' + Date.now(),
          senderName: `${currentUser?.name || 'Compliance Admin'} (ADMIN)`,
          senderRole: 'admin',
          message: newCandidateMessage,
          createdAt: new Date().toISOString()
        }
      ]
    }));
    setNewCandidateMessage('');
  };

  const handleConfirmResolve = () => {
    if (!selectedReport || !resolutionReason.trim()) {
      addToast('Please provide a resolution summary reason.', 'warning');
      return;
    }
    updateReportStatus(selectedReport.id || selectedReport.reportTrackingId, 'Resolved', resolutionReason, currentUser);
    addToast('Report marked as Resolved.', 'success');
    setShowResolveModal(false);
    setSelectedReport(prev => ({ ...prev, status: 'Resolved', resolutionReason }));
    setResolutionReason('');
  };

  const handleConfirmReject = () => {
    if (!selectedReport || !rejectionReason.trim()) {
      addToast('Please provide a rejection reason.', 'warning');
      return;
    }
    updateReportStatus(selectedReport.id || selectedReport.reportTrackingId, 'Rejected', rejectionReason, currentUser);
    addToast('Report rejected after investigation.', 'info');
    setShowRejectModal(false);
    setSelectedReport(prev => ({ ...prev, status: 'Rejected', resolutionReason: rejectionReason }));
    setRejectionReason('');
  };

  const handleConfirmBlacklist = () => {
    if (!selectedReport) return;
    const bl = escalateReportToBlacklist(selectedReport.id || selectedReport.reportTrackingId, {
      entityName: selectedReport.companyName || selectedReport.targetEntity,
      category: 'Recruitment Fraud Syndicate'
    }, currentUser);

    addToast(`Perpetrator escalated to OfferTrust Public Blacklist (Entry #${bl.id})!`, 'success');
    setShowBlacklistModal(false);
    setSelectedReport(prev => ({ ...prev, status: 'Resolved', blacklistedEntryId: bl.id }));
  };

  // Analytics aggregations
  const analytics = useMemo(() => {
    const categoryCounts = {};
    const statusCounts = {};
    const companyCounts = {};

    allReports.forEach(r => {
      categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
      statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
      const comp = r.companyName || r.targetEntity || 'Unknown';
      companyCounts[comp] = (companyCounts[comp] || 0) + 1;
    });

    const topCompanies = Object.entries(companyCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return { categoryCounts, statusCounts, topCompanies };
  }, [allReports]);

  return (
    <DashboardLayout
      title="Admin Report Management & Fraud Triage"
      subtitle="Investigate reported scams, examine cryptographic evidence, coordinate candidate queries, and escalate confirmed fraud to the public blacklist."
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 transition-all cursor-pointer"
            title="Download CSV report of current records"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <Link
            to="/blacklist-directory"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-bold shadow-[0_0_15px_rgba(255,59,48,0.3)] transition-all cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Blacklist Registry</span>
          </Link>
        </div>
      }
    >
      <div className="space-y-6 font-sans">
        {/* KPI Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatCard
            title="Total Complaints"
            value={stats.total}
            subtitle="Indexed in bureau"
            icon={FileText}
            color="lime"
          />
          <StatCard
            title="New Submissions"
            value={stats.newReports}
            subtitle="Needs triage"
            icon={AlertTriangle}
            color="amber"
          />
          <StatCard
            title="Under Review"
            value={stats.underInvestigation}
            subtitle="Active inquiry"
            icon={Clock}
            color="lime"
          />
          <StatCard
            title="Action Required"
            value={stats.actionRequired}
            subtitle="Awaiting evidence"
            icon={HelpCircle}
            color="rose"
          />
          <StatCard
            title="Resolved (Scams)"
            value={stats.resolved}
            subtitle="Decisions filed"
            icon={CheckCircle2}
            color="lime"
          />
          <StatCard
            title="Critical Priority"
            value={stats.critical}
            subtitle="Extortion / wire fraud"
            icon={ShieldAlert}
            color="rose"
          />
        </div>

        {/* View Mode Toggle: Management vs Analytics */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveTab('management')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'management'
                ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-glow-lime'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Investigation Registry ({filteredReports.length})
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'analytics'
                ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-glow-lime'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Fraud Analytics & Trends
          </button>
        </div>

        {/* VIEW 1: REPORT MANAGEMENT TABLE & TRIAGE */}
        {activeTab === 'management' && (
          <div className="space-y-4">
            {/* Search and Multi-Filters */}
            <div className="glass-card p-4 sm:p-5 rounded-3xl border border-white/10 text-white space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by ID, company, perpetrator, reporter..."
                    className="w-full text-xs pl-10 pr-4 py-2 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]"
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="absolute right-3 top-2.5 text-slate-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Category Filter */}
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

                  {/* Priority Filter */}
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="text-xs py-1.5 px-3 rounded-xl bg-[#0A0B0E] border border-white/15 text-white focus:outline-none"
                  >
                    <option value="ALL">All Priorities</option>
                    {REPORT_PRIORITIES.map(p => (
                      <option key={p} value={p}>{p} Priority</option>
                    ))}
                  </select>

                  {/* Status Filter */}
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-xs py-1.5 px-3 rounded-xl bg-[#0A0B0E] border border-white/15 text-white focus:outline-none"
                  >
                    <option value="ALL">All Statuses</option>
                    {REPORT_STATUSES.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Reports Table */}
            <div className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 px-4">Report ID</th>
                      <th className="py-3.5 px-4">Reporter</th>
                      <th className="py-3.5 px-4">Target Company</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Priority</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Assigned To</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredReports.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-400">
                          No matching fraud reports found for your filter criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredReports.map(report => (
                        <tr key={report.id || report.reportTrackingId} className="hover:bg-white/[0.03] transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-[#CCFF00]">
                            {report.reportTrackingId || report.id}
                            <span className="block text-[10px] text-slate-500 font-sans">
                              {new Date(report.createdAt).toLocaleDateString()}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="font-bold text-white block">{report.reportedBy}</span>
                            <span className="text-[10px] text-slate-400 truncate block max-w-[140px]">{report.reporterEmail}</span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="font-bold text-white block truncate max-w-[160px]">
                              {report.companyName || report.targetEntity}
                            </span>
                            <span className="text-[10px] text-slate-400 block">{report.jobRole}</span>
                          </td>

                          <td className="py-3.5 px-4 text-slate-300">
                            <span className="truncate block max-w-[150px]">{report.category}</span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              report.priority === 'Critical'
                                ? 'bg-[#FF3B30]/15 text-[#FF453A] border-[#FF3B30]/30'
                                : report.priority === 'High'
                                ? 'bg-[#FF9500]/15 text-[#FFAA33] border-[#FF9500]/30'
                                : 'bg-white/10 text-white border-white/20'
                            }`}>
                              {report.priority}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <StatusBadge status={report.status} size="sm" />
                          </td>

                          <td className="py-3.5 px-4">
                            {report.assignedAdminName ? (
                              <span className="text-white font-medium flex items-center gap-1">
                                <UserCheck className="w-3.5 h-3.5 text-[#CCFF00]" />
                                {report.assignedAdminName}
                              </span>
                            ) : (
                              <button
                                onClick={() => handleAssignToMe(report.id || report.reportTrackingId)}
                                className="text-[10px] font-bold text-[#CCFF00] hover:underline"
                              >
                                + Assign to Me
                              </button>
                            )}
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => setSelectedReport(report)}
                              className="inline-flex items-center gap-1 px-3 py-1 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] font-black rounded-full text-xs shadow-glow-lime cursor-pointer transition-all hover:scale-105 active:scale-95"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Inspect</span>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: FRAUD ANALYTICS & TRENDS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Reports by Category */}
              <div className="glass-card p-6 rounded-3xl border border-white/10 text-white space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#CCFF00]" />
                    <span>Complaints by Fraud Category</span>
                  </h4>
                  <span className="text-xs font-mono text-slate-400">{allReports.length} Total</span>
                </div>

                <div className="space-y-3">
                  {Object.entries(analytics.categoryCounts).map(([cat, count]) => {
                    const pct = Math.round((count / allReports.length) * 100);
                    return (
                      <div key={cat} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-300 font-medium truncate max-w-[240px]">{cat}</span>
                          <span className="text-white font-mono font-bold">{count} ({pct}%)</span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#CCFF00] to-[#84CC16] rounded-full"
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reports by Status Distribution */}
              <div className="glass-card p-6 rounded-3xl border border-white/10 text-white space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#CCFF00]" />
                    <span>Resolution & Triage Status Distribution</span>
                  </h4>
                </div>

                <div className="space-y-3">
                  {Object.entries(analytics.statusCounts).map(([st, count]) => {
                    const pct = Math.round((count / allReports.length) * 100);
                    return (
                      <div key={st} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-300 font-medium">{st}</span>
                          <span className="text-white font-mono font-bold">{count} ({pct}%)</span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-white rounded-full"
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Top Reported Impersonated Companies */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 text-white space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
                <Building2 className="w-4 h-4 text-[#CCFF00]" />
                <span>Top Impersonated / Target Corporate Entities</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {analytics.topCompanies.map(([comp, count], i) => (
                  <div key={comp} className="p-4 bg-[#0A0B0E] border border-white/10 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] font-bold text-[#CCFF00] uppercase tracking-wider">#{i + 1} Target</span>
                    <h5 className="text-sm font-bold text-white truncate">{comp}</h5>
                    <p className="text-xs text-slate-400 font-mono">{count} Incident Reports</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DETAILED INVESTIGATION MODAL */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150 overflow-y-auto">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 sm:p-8 max-w-4xl w-full my-8 space-y-6 shadow-glass-lg text-white max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="font-mono text-sm font-black text-[#CCFF00] bg-[#CCFF00]/15 px-3 py-0.5 rounded-full border border-[#CCFF00]/30">
                    {selectedReport.reportTrackingId || selectedReport.id}
                  </span>
                  <StatusBadge status={selectedReport.status} size="md" />
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                    selectedReport.priority === 'Critical' ? 'bg-[#FF3B30]/15 text-[#FF453A] border-[#FF3B30]/30' : 'bg-white/10 text-white border-white/20'
                  }`}>
                    {selectedReport.priority} Priority
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{selectedReport.title || selectedReport.category}</h3>
                <p className="text-xs text-slate-400">
                  Target: <strong className="text-white">{selectedReport.companyName || selectedReport.targetEntity}</strong> • Reported by: <strong className="text-slate-200">{selectedReport.reportedBy}</strong> ({selectedReport.reporterEmail})
                </p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Admin Triage Control Ribbon */}
            <div className="bg-[#0A0B0E] p-4 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Assigned Investigator</span>
                  <span className="font-bold text-[#CCFF00]">{selectedReport.assignedAdminName || 'None (Unassigned)'}</span>
                </div>
                {!selectedReport.assignedAdminName && (
                  <button
                    onClick={() => handleAssignToMe(selectedReport.id || selectedReport.reportTrackingId)}
                    className="px-3 py-1 bg-[#CCFF00] text-[#0A0B0E] font-black rounded-full text-[11px]"
                  >
                    Take Ownership
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Change Status:</span>
                <select
                  value={selectedReport.status}
                  onChange={(e) => handleStatusChange(selectedReport.id || selectedReport.reportTrackingId, e.target.value)}
                  className="py-1 px-2.5 rounded-lg bg-[#14171E] border border-white/20 text-white font-bold"
                >
                  {REPORT_STATUSES.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>

                <span className="text-[10px] text-slate-400 font-bold uppercase ml-2">Priority:</span>
                <select
                  value={selectedReport.priority}
                  onChange={(e) => handlePriorityChange(selectedReport.id || selectedReport.reportTrackingId, e.target.value)}
                  className="py-1 px-2.5 rounded-lg bg-[#14171E] border border-white/20 text-white font-bold"
                >
                  {REPORT_PRIORITIES.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid: Incident Description & Evidence */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#0A0B0E] p-4.5 rounded-2xl border border-white/10 space-y-2 text-xs">
                <span className="text-[10px] font-bold text-[#CCFF00] uppercase tracking-wider block">Incident Description</span>
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{selectedReport.description}</p>
                <div className="pt-2 border-t border-white/10 text-slate-400 space-y-0.5 text-[11px]">
                  <p>Recruiter: <strong className="text-white">{selectedReport.recruiterName || 'N/A'}</strong></p>
                  <p>Contact / Email: <span className="font-mono text-slate-200">{selectedReport.recruiterEmail || selectedReport.targetEmailOrContact || 'N/A'}</span></p>
                  <p>Offer ID: <span className="font-mono text-white">{selectedReport.offerId || 'N/A'}</span></p>
                </div>
              </div>

              {/* Evidence Files */}
              <div className="bg-[#0A0B0E] p-4.5 rounded-2xl border border-white/10 space-y-2 text-xs">
                <span className="text-[10px] font-bold text-[#CCFF00] uppercase tracking-wider block">
                  Attached Evidence Files ({selectedReport.evidenceFiles?.length || 0})
                </span>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {(selectedReport.evidenceFiles || []).map((file, i) => (
                    <div key={file.evidenceId || i} className="p-2.5 bg-white/[0.04] rounded-xl border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2 truncate">
                        <FileText className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
                        <span className="font-medium text-white truncate">{file.fileName}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono flex-shrink-0">{file.fileSize || '1.1 MB'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Private Internal Notes (Admin-Only) */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#CCFF00]" />
                  <span>Confidential Internal Investigation Notes (Admin-Only)</span>
                </h4>
                <span className="text-[10px] text-slate-500">Not visible to candidate or company</span>
              </div>

              <div className="space-y-2 max-h-36 overflow-y-auto bg-[#0A0B0E] p-3 rounded-2xl border border-white/10">
                {(!selectedReport.internalNotes || selectedReport.internalNotes.length === 0) ? (
                  <p className="text-xs text-slate-500 italic">No internal notes logged yet.</p>
                ) : (
                  selectedReport.internalNotes.map((note, i) => (
                    <div key={note.noteId || i} className="p-2.5 bg-white/[0.04] rounded-xl text-xs space-y-0.5">
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold text-[#CCFF00]">{note.adminName}</span>
                        <span className="text-slate-500 font-mono">{new Date(note.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{note.note}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleAddInternalNote} className="flex gap-2">
                <input
                  type="text"
                  value={newInternalNote}
                  onChange={(e) => setNewInternalNote(e.target.value)}
                  placeholder="Add private note (e.g. Domain registrant IP flagged in WHOIS)..."
                  className="flex-1 text-xs px-4 py-2.5 rounded-full bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]"
                />
                <button
                  type="submit"
                  disabled={!newInternalNote.trim()}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-all cursor-pointer"
                >
                  Record Note
                </button>
              </form>
            </div>

            {/* Candidate Interaction / Information Request */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#CCFF00]" />
                <span>Candidate Inquiries & Responses</span>
              </h4>

              <div className="space-y-2 max-h-36 overflow-y-auto bg-[#0A0B0E] p-3 rounded-2xl border border-white/10">
                {(!selectedReport.candidateResponses || selectedReport.candidateResponses.length === 0) ? (
                  <p className="text-xs text-slate-500 italic">No inquiries dispatched to candidate yet.</p>
                ) : (
                  selectedReport.candidateResponses.map((msg, i) => (
                    <div key={msg.responseId || i} className="p-2.5 bg-white/[0.04] rounded-xl text-xs space-y-0.5">
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold text-white">{msg.senderName}</span>
                        <span className="text-slate-500 font-mono">{new Date(msg.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{msg.message}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSendCandidateMessage} className="flex gap-2">
                <input
                  type="text"
                  value={newCandidateMessage}
                  onChange={(e) => setNewCandidateMessage(e.target.value)}
                  placeholder="Request additional evidence or give update to candidate..."
                  className="flex-1 text-xs px-4 py-2.5 rounded-full bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]"
                />
                <button
                  type="submit"
                  disabled={!newCandidateMessage.trim()}
                  className="px-5 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-glow-lime cursor-pointer"
                >
                  Send to Candidate
                </button>
              </form>
            </div>

            {/* Timeline */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#CCFF00]" />
                <span>Full Audit Investigation Timeline</span>
              </h4>
              <div className="space-y-2 border-l-2 border-white/15 pl-4 ml-2 max-h-36 overflow-y-auto text-xs">
                {(selectedReport.timeline || []).map((tl, i) => (
                  <div key={i} className="relative space-y-0.5">
                    <div className="absolute -left-[23px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#CCFF00] border-2 border-[#0A0B0E]"></div>
                    <p className="font-bold text-white">{tl.action}</p>
                    <p className="text-slate-300 text-[11px]">{tl.publicMessage}</p>
                    <span className="text-slate-500 font-mono text-[10px] block">
                      {new Date(tl.timestamp).toLocaleString()} • {tl.performedBy}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Master Action Buttons: Resolve, Reject, Escalate to Blacklist */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setShowResolveModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-glow-lime cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark as Resolved</span>
                </button>

                <button
                  onClick={() => setShowRejectModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 cursor-pointer"
                >
                  <XCircle className="w-3.5 h-3.5 text-[#FF453A]" />
                  <span>Reject Complaint</span>
                </button>

                <button
                  onClick={() => setShowBlacklistModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-bold shadow-[0_0_12px_rgba(255,59,48,0.3)] cursor-pointer"
                  title="Escalate to OfferTrust Public Blacklist Registry"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Escalate to Blacklist Registry</span>
                </button>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESOLUTION MODAL */}
      {showResolveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-glass-lg text-white">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#CCFF00]" />
              <span>Resolve Complaint</span>
            </h4>
            <p className="text-xs text-slate-400">
              Provide formal investigation resolution findings. This will be published to the candidate and audit ledger.
            </p>
            <textarea
              rows={3}
              value={resolutionReason}
              onChange={(e) => setResolutionReason(e.target.value)}
              placeholder="e.g. Confirmed extortion syndicate. Scam offer neutralized and reported to authorities..."
              className="w-full text-xs p-3 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowResolveModal(false)}
                className="px-4 py-2 bg-white/10 rounded-full text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmResolve}
                className="px-5 py-2 bg-[#CCFF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-glow-lime cursor-pointer"
              >
                Confirm Resolution
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REJECTION MODAL */}
      {showRejectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
          <div className="bg-[#14171E] border border-white/15 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-glass-lg text-white">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <XCircle className="w-5 h-5 text-[#FF453A]" />
              <span>Reject Complaint</span>
            </h4>
            <p className="text-xs text-slate-400">
              Provide specific justification for rejecting this report (e.g. Uncorroborated claim, authentic company offer confirmed).
            </p>
            <textarea
              rows={3}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g. Investigation confirmed company offer is genuine and no extortion occurred..."
              className="w-full text-xs p-3 rounded-xl bg-[#0A0B0E] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#FF3B30]"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowRejectModal(false)}
                className="px-4 py-2 bg-white/10 rounded-full text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-5 py-2 bg-[#FF3B30] text-white rounded-full text-xs font-bold shadow-[0_0_12px_rgba(255,59,48,0.3)] cursor-pointer"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BLACKLIST ESCALATION MODAL */}
      {showBlacklistModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
          <div className="bg-[#14171E] border border-[#FF3B30]/30 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-glass-lg text-white">
            <div className="flex items-center gap-2.5 text-[#FF453A]">
              <ShieldAlert className="w-6 h-6" />
              <h4 className="text-base font-bold">Escalate Entity to Public Blacklist</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              This action will publish <strong className="text-white">"{selectedReport?.companyName || selectedReport?.targetEntity}"</strong> to the evidence-backed OfferTrust Public Blacklist. This protects all candidates across the platform.
            </p>
            <div className="bg-[#0A0B0E] p-3.5 rounded-xl border border-white/10 text-xs space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Evidence Summary</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Report #{selectedReport?.reportTrackingId}: {selectedReport?.title}
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowBlacklistModal(false)}
                className="px-4 py-2 bg-white/10 rounded-full text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmBlacklist}
                className="px-5 py-2 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-black shadow-[0_0_15px_rgba(255,59,48,0.4)] cursor-pointer"
              >
                Approve & Add to Blacklist
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
