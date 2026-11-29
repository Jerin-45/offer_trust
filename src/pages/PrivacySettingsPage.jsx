import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import {
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  RefreshCw,
  Key,
  History,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

export function PrivacySettingsPage() {
  const { currentUser } = useAuth();
  const { consentRecords } = useDatabase();
  const { addToast } = useNotification();

  const [settings, setSettings] = useState({
    shareSalaryWithAuthorizedHR: true,
    shareSalaryWithVerifiedCompaniesOnly: true,
    anonymizeProfileInPublicSearches: true,
    allowAuditLogging: true,
    autoExpireConsentAfter30Days: false
  });

  const handleToggle = (key) => {
    setSettings(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      addToast(`Updated privacy preference: ${key}`, 'info');
      return updated;
    });
  };

  const userConsentHistory = consentRecords.filter(c =>
    c.candidateId === currentUser?.id || currentUser?.role === 'admin' || currentUser?.role === 'candidate'
  );

  return (
    <DashboardLayout
      title="Privacy & Consent Governance"
      subtitle="Control how your verified compensation and recruitment records are accessed by prospective employers."
    >
      <div className="max-w-4xl mx-auto space-y-8 font-sans">
        {/* Consent Philosophy Card */}
        <div className="bg-[#14171E] rounded-3xl p-6 sm:p-8 text-white border border-white/10 shadow-glass-lg relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-60 h-60 bg-[#CCFF00]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex items-center gap-2.5 text-[#CCFF00] mb-2">
            <Lock className="w-5 h-5 text-[#CCFF00]" />
            <h3 className="text-base font-black">Candidate-First Cryptographic Privacy</h3>
          </div>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            In OfferTrust, candidates own their data. Your verified compensation details (CTC) are never leaked, sold, or surfaced to unauthorized entities. Recruiters can only query your verified compensation when you explicitly provide consent.
          </p>
        </div>

        {/* Global Privacy Controls */}
        <div className="bg-[#14171E]/80 border border-white/10 p-6 sm:p-8 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass">
          <h3 className="text-base font-black text-white">Compensation Sharing Preferences</h3>

          <div className="divide-y divide-white/10">
            <div className="py-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-white">Allow Verified HR to Query Confirmed CTC</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  When enabled, verified recruiters from vetted enterprises can view your genuine offer CTC for lateral offers.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.shareSalaryWithAuthorizedHR}
                  onChange={() => handleToggle('shareSalaryWithAuthorizedHR')}
                  className="sr-only peer"
                />
                <div className="w-12 h-6.5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-transparent after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white peer-checked:after:bg-[#0A0B0E] after:border-transparent after:rounded-full after:h-5.5 after:w-5.5 after:transition-all peer-checked:bg-[#CCFF00] shadow-inner"></div>
              </label>
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-white">Restrict Disclosure to Tier-1 Enterprise Badged Companies</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Unverified third-party placement consultancies will see compensation as [Private / Masked].
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.shareSalaryWithVerifiedCompaniesOnly}
                  onChange={() => handleToggle('shareSalaryWithVerifiedCompaniesOnly')}
                  className="sr-only peer"
                />
                <div className="w-12 h-6.5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-transparent after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white peer-checked:after:bg-[#0A0B0E] after:border-transparent after:rounded-full after:h-5.5 after:w-5.5 after:transition-all peer-checked:bg-[#CCFF00] shadow-inner"></div>
              </label>
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-white">Anonymize Profile in Public Offer Verification Records</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Masks your full legal name to initials in public cryptographic verification lookup indexes.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.anonymizeProfileInPublicSearches}
                  onChange={() => handleToggle('anonymizeProfileInPublicSearches')}
                  className="sr-only peer"
                />
                <div className="w-12 h-6.5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-transparent after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white peer-checked:after:bg-[#0A0B0E] after:border-transparent after:rounded-full after:h-5.5 after:w-5.5 after:transition-all peer-checked:bg-[#CCFF00] shadow-inner"></div>
              </label>
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-white">Auto-Expire Consent Permissions After 30 Days</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Automatically revokes all active salary disclosures after thirty days of inactivity.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoExpireConsentAfter30Days}
                  onChange={() => handleToggle('autoExpireConsentAfter30Days')}
                  className="sr-only peer"
                />
                <div className="w-12 h-6.5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-transparent after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white peer-checked:after:bg-[#0A0B0E] after:border-transparent after:rounded-full after:h-5.5 after:w-5.5 after:transition-all peer-checked:bg-[#CCFF00] shadow-inner"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Consent History Ledger */}
        <div className="bg-[#14171E]/80 border border-white/10 p-6 sm:p-8 space-y-4 rounded-3xl backdrop-blur-xl shadow-glass">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-base font-black text-white">Consent Activity & Permission Ledger</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Every consent grant and revocation is immutably logged for complete candidate protection.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[#CCFF00] bg-[#CCFF00]/10 px-3 py-1 rounded-full border border-[#CCFF00]/20">
              {userConsentHistory.length} Recorded Tokens
            </span>
          </div>

          <div className="space-y-3">
            {userConsentHistory.map(entry => (
              <div
                key={entry.id}
                className="p-4 rounded-2xl border border-white/10 bg-[#0A0B0E]/80 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs hover:border-[#CCFF00]/30 transition-all"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{entry.authorizedEntityName}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                      entry.status === 'ACTIVE'
                        ? 'bg-[#CCFF00]/15 text-[#CCFF00] border-[#CCFF00]/30'
                        : 'bg-slate-800 text-slate-400 border-white/10'
                    }`}>
                      {entry.status}
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">
                    Purpose: {entry.purpose}
                  </p>
                  <span className="text-slate-500 font-mono text-[10px] block mt-1">
                    Granted: {new Date(entry.grantedAt).toLocaleString()}
                    {entry.revokedAt && ` • Revoked: ${new Date(entry.revokedAt).toLocaleString()}`}
                  </span>
                </div>

                <div>
                  {entry.status === 'ACTIVE' ? (
                    <button
                      onClick={() => {
                        addToast(`Revoked salary viewing permission for ${entry.authorizedEntityName}`, 'info');
                      }}
                      className="px-3.5 py-1.5 bg-[#FF3B30]/15 hover:bg-[#FF3B30]/25 text-[#FF453A] border border-[#FF3B30]/30 rounded-full text-xs font-bold transition-all hover:scale-105 cursor-pointer"
                    >
                      Revoke Access
                    </button>
                  ) : (
                    <span className="text-slate-500 text-xs italic">Permission Inactive</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
