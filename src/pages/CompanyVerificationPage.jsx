import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge, CompanyBadge } from '../components/common/Badge';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Search,
  UploadCloud,
  Check,
  XCircle,
  ExternalLink,
  PlusCircle,
  Clock,
  Sparkles,
  X
} from 'lucide-react';

export function CompanyVerificationPage() {
  const { currentUser } = useAuth();
  const { companies, submitCompanyVerification, approveCompanyVerification, rejectCompanyVerification } = useDatabase();
  const { addToast } = useNotification();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'verified', 'pending'

  // Form State for new company registration
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    legalName: '',
    cin: '',
    domain: '',
    authorizedEmail: '',
    industry: 'Technology Services & IT',
    headquarters: '',
    website: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.cin || !formData.domain || !formData.authorizedEmail) {
      addToast('Please fill out all mandatory company verification fields.', 'warning');
      return;
    }

    submitCompanyVerification({
      ...formData,
      documentsSubmitted: ['Certificate of Incorporation', 'GST Registration', 'Board Resolution for HR Signatory']
    }, currentUser);

    addToast(`Verification request submitted for ${formData.name}. Admin compliance review initiated!`, 'success');
    setShowRegisterForm(false);
    setFormData({
      name: '',
      legalName: '',
      cin: '',
      domain: '',
      authorizedEmail: '',
      industry: 'Technology Services & IT',
      headquarters: '',
      website: ''
    });
  };

  const filteredCompanies = companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.cin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.domain.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterStatus === 'all') return matchesSearch;
    return matchesSearch && c.verificationStatus === filterStatus;
  });

  return (
    <DashboardLayout
      title="Enterprise Verification & Registry"
      subtitle="Government MCA registration validation, authorized corporate domains, and verified recruitment credentials."
      actions={
        <button
          onClick={() => setShowRegisterForm(!showRegisterForm)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_20px_rgba(204,255,0,0.35)] transition-all hover:scale-105 active:scale-95"
        >
          {showRegisterForm ? (
            <>
              <X className="w-4 h-4 stroke-[2.5]" />
              <span>Close Form</span>
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Register & Verify Company</span>
            </>
          )}
        </button>
      }
    >
      <div className="space-y-8 font-sans">
        {/* Registration Form Accordion - Midnight Glass Form */}
        {showRegisterForm && (
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10 animate-in fade-in duration-200 shadow-glass-lg text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#CCFF00]/15 flex items-center justify-center text-[#CCFF00] border border-[#CCFF00]/30 shadow-[0_0_12px_rgba(204,255,0,0.2)]">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">Enterprise Verification Onboarding</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Submit corporate registration and domain credentials verified against Ministry of Corporate Affairs (MCA) records.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRegisterForm(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Company Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Acme Tech Global"
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Legal Registered Entity Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.legalName}
                    onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                    placeholder="e.g. Acme Technologies India Private Limited"
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Corporate Identification Number (CIN) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cin}
                    onChange={(e) => setFormData({ ...formData, cin: e.target.value.toUpperCase() })}
                    placeholder="e.g. U72900KA2021PTC123456"
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 font-mono focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Primary Corporate Domain *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.domain}
                    onChange={(e) => setFormData({ ...formData, domain: e.target.value.toLowerCase() })}
                    placeholder="e.g. acmetech.com (without @)"
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 font-mono focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Authorized HR Verification Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.authorizedEmail}
                    onChange={(e) => setFormData({ ...formData, authorizedEmail: e.target.value })}
                    placeholder="e.g. hr-verification@acmetech.com"
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Headquarters City & State
                  </label>
                  <input
                    type="text"
                    value={formData.headquarters}
                    onChange={(e) => setFormData({ ...formData, headquarters: e.target.value })}
                    placeholder="e.g. Bengaluru, Karnataka, India"
                    className="w-full text-xs p-3 rounded-2xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white"
                  />
                </div>
              </div>

              {/* Document upload simulation */}
              <div className="bg-[#14171E] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-2">
                <span className="text-xs font-semibold text-white block">
                  Mandatory Compliance Attachments
                </span>
                <p className="text-[11px] text-slate-400">
                  Upload Certificate of Incorporation, GSTIN Certificate, and Official Board Resolution for authorized signatories.
                </p>
                <div className="flex items-center gap-3 pt-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/[0.05] border border-white/10 rounded-full text-xs font-medium text-white shadow-xs">
                    <FileText className="w-3.5 h-3.5 text-[#CCFF00]" />
                    MCA_Certificate_Upload.pdf
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/[0.05] border border-white/10 rounded-full text-xs font-medium text-white shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00]" />
                    GST_Filing_2024.pdf
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRegisterForm(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white rounded-full"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_20px_rgba(204,255,0,0.35)] transition-all hover:scale-105 active:scale-95"
                >
                  Submit For Verification
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search & Filter Bar - Midnight Glass Bar */}
        <div className="glass-card rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search companies by name, CIN, or official domain..."
              className="w-full text-xs pl-11 pr-4 py-3 rounded-full border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder:text-slate-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            {['all', 'verified', 'pending'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilterStatus(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all ${
                  filterStatus === tab
                    ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-[0_0_15px_rgba(204,255,0,0.35)]'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white border border-white/10'
                }`}
              >
                {tab === 'all' ? 'All Companies' : `${tab} Only`}
              </button>
            ))}
          </div>
        </div>

        {/* Corporate Directory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map(comp => (
            <div
              key={comp.id}
              className="glass-card rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between border border-white/10 hover:border-[#CCFF00]/40 transition-all text-white"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#14171E] border border-white/15 shadow-xs flex items-center justify-center text-[#CCFF00] font-black overflow-hidden text-base">
                    {comp.logo ? (
                      <img src={comp.logo} alt="" className="w-full h-full object-cover" />
                    ) : (
                      comp.name.slice(0, 2).toUpperCase()
                    )}
                  </div>
                  <StatusBadge status={comp.verificationStatus} size="sm" />
                </div>

                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h4 className="text-base font-bold text-white tracking-tight">{comp.name}</h4>
                    {comp.verificationStatus === 'verified' && <CompanyBadge />}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{comp.industry}</p>
                </div>

                <div className="space-y-1.5 text-xs pt-2.5 border-t border-white/10">
                  <div className="flex justify-between text-slate-400">
                    <span>CIN:</span>
                    <strong className="font-mono text-white">{comp.cin}</strong>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Authorized Domain:</span>
                    <strong className="font-mono text-[#CCFF00]">@{comp.domain}</strong>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Headquarters:</span>
                    <span className="truncate max-w-[160px] text-slate-300">{comp.headquarters}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Trust Score:</span>
                    <strong className="text-[#CCFF00] font-mono">{comp.trustScore}/100</strong>
                  </div>
                </div>
              </div>

              {/* Admin Actions if logged in as Admin */}
              {currentUser?.role === 'admin' && comp.verificationStatus === 'pending' && (
                <div className="pt-3.5 border-t border-white/10 flex items-center gap-2">
                  <button
                    onClick={() => {
                      approveCompanyVerification(comp.id, currentUser);
                      addToast(`Approved ${comp.name} enterprise verification!`, 'success');
                    }}
                    className="flex-1 py-2 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_12px_rgba(204,255,0,0.3)] transition-all hover:scale-105 active:scale-95"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => {
                      rejectCompanyVerification(comp.id, 'Documentation unverified with MCA', currentUser);
                      addToast(`Rejected ${comp.name}.`, 'info');
                    }}
                    className="px-4 py-2 bg-[#FF3B30]/15 hover:bg-[#FF3B30]/25 text-[#FF453A] rounded-full text-xs font-bold border border-[#FF3B30]/30 transition-colors"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
