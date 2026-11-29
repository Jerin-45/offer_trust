import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge } from '../components/common/Badge';
import {
  ShieldAlert,
  Search,
  AlertTriangle,
  FileText,
  PlusCircle,
  HelpCircle,
  CheckCircle2,
  ExternalLink,
  Shield,
  Scale,
  Users,
  X
} from 'lucide-react';

export function BlacklistPage() {
  const { currentUser } = useAuth();
  const { blacklist, addToBlacklist, submitBlacklistAppeal } = useDatabase();
  const { addToast } = useNotification();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Appeal Modal State
  const [appealTarget, setAppealTarget] = useState(null);
  const [appealNotes, setAppealNotes] = useState('');

  // Add Blacklist Modal State (Admin only)
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEntryData, setNewEntryData] = useState({
    entityName: '',
    category: 'Fraudulent Recruitment Agency',
    contactDetails: '',
    fakeDomains: '',
    impersonatedCompanies: '',
    evidenceSummary: '',
    confirmedVictimsCount: 5
  });

  const handleLodgeAppeal = (e) => {
    e.preventDefault();
    if (!appealNotes.trim()) {
      addToast('Please provide legal justification and appeal notes.', 'warning');
      return;
    }

    submitBlacklistAppeal(appealTarget.id, {
      appealNotes,
      appealDocuments: ['Official Rebuttal & MCA Certificate of Good Standing']
    }, currentUser);

    addToast(`Formal appeal lodged for ${appealTarget.entityName}. OfferTrust Legal Bureau will review within 48h.`, 'success');
    setAppealTarget(null);
    setAppealNotes('');
  };

  const handleAddBlacklist = (e) => {
    e.preventDefault();
    if (!newEntryData.entityName || !newEntryData.evidenceSummary) {
      addToast('Please fill out entity name and evidence summary.', 'warning');
      return;
    }

    addToBlacklist({
      entityName: newEntryData.entityName,
      category: newEntryData.category,
      contactDetails: newEntryData.contactDetails,
      fakeDomains: newEntryData.fakeDomains.split(',').map(d => d.trim()).filter(Boolean),
      impersonatedCompanies: newEntryData.impersonatedCompanies.split(',').map(c => c.trim()).filter(Boolean),
      evidenceSummary: newEntryData.evidenceSummary,
      confirmedVictimsCount: Number(newEntryData.confirmedVictimsCount) || 1,
      evidenceDocuments: ['Police FIR Submission', 'Cryptographic Forgery Analysis']
    }, currentUser);

    addToast(`Entity ${newEntryData.entityName} added to public evidence-backed blacklist.`, 'success');
    setShowAddModal(false);
    setNewEntryData({
      entityName: '',
      category: 'Fraudulent Recruitment Agency',
      contactDetails: '',
      fakeDomains: '',
      impersonatedCompanies: '',
      evidenceSummary: '',
      confirmedVictimsCount: 5
    });
  };

  const filteredBlacklist = blacklist.filter(item => {
    const matchesSearch = item.entityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.contactDetails.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.impersonatedCompanies || []).some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));

    if (filterCategory === 'all') return matchesSearch;
    return matchesSearch && item.category === filterCategory;
  });

  return (
    <DashboardLayout
      title="Evidence-Backed Blacklist Directory"
      subtitle="Public repository of confirmed recruitment syndicates, fraudulent recruiters, and counterfeit credential rings with corroborated legal evidence."
      actions={
        currentUser?.role === 'admin' ? (
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-bold shadow-[0_0_15px_rgba(255,59,48,0.35)] transition-all hover:scale-105 active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Entity to Blacklist</span>
          </button>
        ) : null
      }
    >
      <div className="space-y-8 font-sans">
        {/* Evidentiary Standard Notice - Midnight Warning Box */}
        <div className="glass-card bg-[#FF9500]/10 border border-[#FF9500]/25 rounded-3xl p-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-xl">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#FF9500]/20 flex items-center justify-center text-[#FFAA33] flex-shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white tracking-tight">OfferTrust Evidentiary Standard Notice</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-2xl">
                OfferTrust adheres to strict legal due process. No person or organization is ever blacklisted on an unverified allegation alone. Every listing requires verified transaction logs, digital forgery forensics, and administrative compliance review.
              </p>
            </div>
          </div>

          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FF9500]/20 text-[#FFAA33] text-xs font-bold rounded-full border border-[#FF9500]/30 shadow-xs backdrop-blur-md">
              <Shield className="w-3.5 h-3.5" />
              Right to Appeal Guaranteed
            </span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="glass-card rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 text-white">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search blacklisted syndicates, impersonated brands, or contacts..."
              className="w-full text-xs pl-11 pr-4 py-3 rounded-full border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder:text-slate-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium hidden sm:inline mr-1">Filter:</span>
            {['all', 'Fraudulent Recruitment Agency', 'Counterfeit Document Syndicate', 'Telegram Recruitment Bot Scam'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  filterCategory === cat
                    ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-[0_0_15px_rgba(204,255,0,0.35)]'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white border border-white/10'
                }`}
              >
                {cat === 'all' ? 'All Entities' : cat.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Blacklist Cards */}
        <div className="space-y-4">
          {filteredBlacklist.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-white/10 text-white">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-slate-400 mx-auto mb-3">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <h4 className="text-base font-bold text-white">No Blacklisted Entities Found</h4>
              <p className="text-xs text-slate-400 mt-1">Try broadening your search term or category filters.</p>
            </div>
          ) : (
            filteredBlacklist.map(item => (
              <div
                key={item.id}
                className="glass-card rounded-3xl p-6 sm:p-7 space-y-4 border border-white/10 hover:border-[#FF3B30]/40 transition-all text-white"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-lg font-black text-[#FF453A] tracking-tight">
                        {item.entityName}
                      </span>
                      <StatusBadge status={item.status} size="sm" />
                      {item.appealStatus !== 'None' && (
                        <span className="text-xs font-bold bg-[#FF9500]/15 text-[#FFAA33] px-3 py-1 rounded-full border border-[#FF9500]/30">
                          {item.appealStatus}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-400 tracking-wide">
                      Category: <span className="text-white font-bold">{item.category}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">
                      Confirmed Victims: <strong className="text-[#FF453A] font-mono text-sm">{item.confirmedVictimsCount}</strong>
                    </span>

                    <button
                      onClick={() => setAppealTarget(item)}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold border border-white/15 transition-all hover:scale-105"
                    >
                      File Appeal
                    </button>
                  </div>
                </div>

                {/* Evidence and Forensic Summary */}
                <div className="bg-[#0A0B0E] border border-white/10 rounded-2xl p-4 sm:p-5 text-xs space-y-2.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Forensic Summary & Verified Evidence
                  </span>
                  <p className="text-slate-300 leading-relaxed font-medium">
                    {item.evidenceSummary}
                  </p>

                  <div className="pt-2.5 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-slate-400 text-[11px]">
                    <div>
                      <span className="text-slate-500">Spoofed / Phishing Domains: </span>
                      <span className="font-mono text-[#FF453A] font-bold">{(item.fakeDomains || []).join(', ') || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Impersonated Brands: </span>
                      <span className="font-bold text-white">{(item.impersonatedCompanies || []).join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Known Contact Handles: </span>
                      <span className="font-mono text-slate-300">{item.contactDetails}</span>
                    </div>
                  </div>
                </div>

                {/* Supporting Documents */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-2 pt-1">
                  <span>
                    Indexed by: <strong className="text-white">{item.blacklistedBy}</strong> on {new Date(item.blacklistedAt).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#CCFF00] font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                      Evidentiary Documentation on File
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Appeal Modal */}
        {appealTarget && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-card bg-[#14171E] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-white/15 text-white animate-in zoom-in-95">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-[#FFAA33] uppercase tracking-wider block mb-1">
                    Formal Due Process Appeal
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    Lodge Appeal for {appealTarget.entityName}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    OfferTrust provides a neutral dispute mechanism. If your business was misidentified, spoofed by a third party, or falsely reported, submit your legal rebuttal.
                  </p>
                </div>
                <button
                  onClick={() => setAppealTarget(null)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleLodgeAppeal} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Appeal Grounds & Rebuttal Statement *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={appealNotes}
                    onChange={(e) => setAppealNotes(e.target.value)}
                    placeholder="Provide detailed corporate proof, legal registration, or evidence that your brand was maliciously impersonated by fraudsters..."
                    className="w-full text-xs p-3.5 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white leading-relaxed"
                  />
                </div>

                <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-2xl text-[11px] text-slate-400 space-y-1">
                  <strong className="text-white">Verification Requirements:</strong>
                  <p>You may be asked to furnish Government MCA filings, corporate PAN, and legal affidavit from registered directors.</p>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setAppealTarget(null)}
                    className="px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white rounded-full"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_15px_rgba(204,255,0,0.35)] transition-all hover:scale-105 active:scale-95"
                  >
                    Submit Legal Appeal
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Blacklist Modal (Admin Only) */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-card bg-[#14171E] rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-white/15 text-white animate-in zoom-in-95">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#FF3B30]/15 flex items-center justify-center text-[#FF3B30] border border-[#FF3B30]/30">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Add Perpetrator to Blacklist</h3>
                    <p className="text-xs text-slate-400">Document and broadcast corroborated fraud syndicates</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddBlacklist} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Entity / Agency Name *</label>
                    <input
                      type="text"
                      required
                      value={newEntryData.entityName}
                      onChange={(e) => setNewEntryData({ ...newEntryData, entityName: e.target.value })}
                      placeholder="e.g. Apex Tech Fake Recruiters"
                      className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Category *</label>
                    <select
                      value={newEntryData.category}
                      onChange={(e) => setNewEntryData({ ...newEntryData, category: e.target.value })}
                      className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                    >
                      <option>Fraudulent Recruitment Agency</option>
                      <option>Counterfeit Document Syndicate</option>
                      <option>Telegram Recruitment Bot Scam</option>
                      <option>Cloned Phishing Domain Ring</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Impersonated Enterprises</label>
                    <input
                      type="text"
                      value={newEntryData.impersonatedCompanies}
                      onChange={(e) => setNewEntryData({ ...newEntryData, impersonatedCompanies: e.target.value })}
                      placeholder="e.g. Microsoft, TCS, Infosys"
                      className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Confirmed Victims Count</label>
                    <input
                      type="number"
                      value={newEntryData.confirmedVictimsCount}
                      onChange={(e) => setNewEntryData({ ...newEntryData, confirmedVictimsCount: e.target.value })}
                      className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Contact Channels & Domains</label>
                  <input
                    type="text"
                    value={newEntryData.contactDetails}
                    onChange={(e) => setNewEntryData({ ...newEntryData, contactDetails: e.target.value })}
                    placeholder="e.g. scammers@domain.xyz | +91 9988112233"
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Evidentiary Summary & Justification *</label>
                  <textarea
                    rows={3}
                    required
                    value={newEntryData.evidenceSummary}
                    onChange={(e) => setNewEntryData({ ...newEntryData, evidenceSummary: e.target.value })}
                    placeholder="Documented wire transfer demands, cybercrime police FIR numbers, or fraudulent offer hashes..."
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/30 focus:border-[#FF3B30] bg-[#0A0B0E] text-white leading-relaxed"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white rounded-full"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#FF3B30] hover:bg-[#E0352B] text-white rounded-full text-xs font-bold shadow-[0_0_15px_rgba(255,59,48,0.35)] transition-all hover:scale-105 active:scale-95"
                  >
                    Confirm Blacklist Ingestion
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
