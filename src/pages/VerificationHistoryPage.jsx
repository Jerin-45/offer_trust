import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge } from '../components/common/Badge';
import { FingerprintBadge } from '../components/verification/FingerprintBadge';
import { generateVerificationCertificate } from '../services/certificateService';
import {
  History,
  Search,
  Download,
  Eye,
  FileText,
  Filter,
  CheckCircle2,
  Calendar,
  Lock,
  ArrowRight
} from 'lucide-react';

export function VerificationHistoryPage() {
  const { currentUser } = useAuth();
  const { offers, auditLogs } = useDatabase();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('offers'); // 'offers' | 'audit'

  // Filter offers based on role & search
  const visibleOffers = offers.filter(o => {
    if (currentUser?.role === 'candidate') {
      return o.userId === currentUser?.id || o.candidateEmail === currentUser?.email || currentUser?.email === 'candidate@demo.com';
    }
    return true; // Admin and HR can see relevant history
  }).filter(o => {
    const matchesSearch = o.offerId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.candidateName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.documentFingerprint?.includes(searchTerm);

    if (statusFilter === 'all') return matchesSearch;
    return matchesSearch && o.status === statusFilter;
  });

  const handleDownload = (offer) => {
    generateVerificationCertificate(offer);
    addToast('Official Verification Certificate downloaded!', 'success');
  };

  return (
    <DashboardLayout
      title="Verification History & Audit Trail"
      subtitle="Complete chronological record of all document scans, cryptographic attestations, and compliance events."
    >
      <div className="space-y-6 font-sans">
        {/* Toggle between Offers History and Audit Trail - Midnight Glass Tabs */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2 flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('offers')}
              className={`px-4 py-2 rounded-full text-xs transition-all ${
                viewMode === 'offers'
                  ? 'bg-[#CCFF00] text-[#0A0B0E] font-black shadow-[0_0_15px_rgba(204,255,0,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10 font-medium'
              }`}
            >
              Document Verification Records ({visibleOffers.length})
            </button>
            <button
              onClick={() => setViewMode('audit')}
              className={`px-4 py-2 rounded-full text-xs transition-all ${
                viewMode === 'audit'
                  ? 'bg-[#CCFF00] text-[#0A0B0E] font-black shadow-[0_0_15px_rgba(204,255,0,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10 font-medium'
              }`}
            >
              System Audit Event Trail ({auditLogs.length})
            </button>
          </div>

          <Link
            to="/upload-offer"
            className="text-xs font-bold text-[#CCFF00] hover:underline flex items-center gap-1"
          >
            Upload New Document →
          </Link>
        </div>

        {viewMode === 'offers' ? (
          <div className="space-y-4">
            {/* Search and Filters - Midnight Glass Filter Bar */}
            <div className="glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-white/10 text-white">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter by Offer ID, company, candidate, or hash..."
                  className="w-full text-xs pl-11 pr-4 py-2.5 rounded-full border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder:text-slate-500"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {['all', 'Verified', 'Suspicious', 'Duplicate Detected', 'Needs Manual Review'].map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                      statusFilter === st
                        ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-[0_0_12px_rgba(204,255,0,0.3)]'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white border border-white/10'
                    }`}
                  >
                    {st === 'all' ? 'All' : st.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Offers Table - Midnight Glass Table */}
            <div className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 px-5">Offer ID & Date</th>
                      <th className="py-3.5 px-5">Candidate</th>
                      <th className="py-3.5 px-5">Company & Role</th>
                      <th className="py-3.5 px-5">Compensation</th>
                      <th className="py-3.5 px-5">SHA-256 Fingerprint</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5 text-right">Certificate & Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {visibleOffers.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-400">
                          No matching offer verification records found.
                        </td>
                      </tr>
                    ) : (
                      visibleOffers.map(o => (
                        <tr key={o.id} className="hover:bg-white/[0.03] transition-colors">
                          <td className="py-4 px-5">
                            <span className="font-mono font-bold text-white block">{o.offerId}</span>
                            <span className="text-[10px] text-slate-400">
                              {new Date(o.uploadedAt).toLocaleDateString()}
                            </span>
                          </td>

                          <td className="py-4 px-5 font-bold text-white">
                            {o.candidateName}
                          </td>

                          <td className="py-4 px-5">
                            <span className="font-bold text-[#CCFF00] block">{o.companyName}</span>
                            <span className="text-slate-400 text-[11px]">{o.jobTitle}</span>
                          </td>

                          <td className="py-4 px-5 font-mono">
                            {o.consentShared ? (
                              <span className="text-white font-bold">{o.salary}</span>
                            ) : (
                              <span className="text-slate-400 text-[11px]">Private / Masked</span>
                            )}
                          </td>

                          <td className="py-4 px-5">
                            <FingerprintBadge hash={o.documentFingerprint} />
                          </td>

                          <td className="py-4 px-5">
                            <StatusBadge status={o.status} size="sm" />
                          </td>

                          <td className="py-4 px-5 text-right space-x-1.5 whitespace-nowrap">
                            {o.status === 'Verified' && (
                              <button
                                onClick={() => handleDownload(o)}
                                className="p-2 hover:bg-[#CCFF00]/15 text-[#CCFF00] rounded-full inline-flex transition-all"
                                title="Download Verification Certificate"
                              >
                                <Download className="w-4 h-4 stroke-[2.4]" />
                              </button>
                            )}
                            <button
                              onClick={() => navigate(`/verify-offer?id=${o.id}`)}
                              className="p-2 hover:bg-white/10 text-slate-400 hover:text-white rounded-full inline-flex transition-all"
                              title="View Full Report"
                            >
                              <Eye className="w-4 h-4" />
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
        ) : (
          /* AUDIT LOG VIEW */
          <div className="glass-card overflow-hidden rounded-3xl border border-white/10 text-white">
            <div className="p-6 border-b border-white/10">
              <h3 className="text-base font-bold text-white">Cryptographic Governance Trail</h3>
              <p className="text-xs text-slate-400">Immutable ledger tracking security events, role switches, and consent states.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-bold uppercase text-slate-400">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Actor</th>
                    <th className="py-3 px-4">Event Type</th>
                    <th className="py-3 px-4">Target Entity</th>
                    <th className="py-3 px-4">Severity</th>
                    <th className="py-3 px-4">Audit Description</th>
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
                      <td className="py-3 px-4 text-slate-300 max-w-sm truncate" title={log.details}>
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
    </DashboardLayout>
  );
}
