import React from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

export function SalaryConsentToggle({
  salary = '₹ 38,50,000 LPA',
  consentShared = true,
  onToggle = () => {},
  isEditable = true,
  userRole = 'candidate'
}) {
  // If user is HR and candidate did not share consent, salary is masked
  const isMasked = !consentShared && userRole === 'hr';

  return (
    <div className="bg-[#14171E]/85 backdrop-blur-xl border border-white/10 rounded-2xl p-4.5 shadow-glass-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Verified Compensation (CTC)
            </span>
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md ${
              consentShared
                ? 'bg-[#CCFF00]/15 text-[#CCFF00] border-[#CCFF00]/30 shadow-[0_0_10px_rgba(204,255,0,0.2)]'
                : 'bg-white/10 text-slate-300 border-white/20'
            }`}>
              {consentShared ? <Eye className="w-3 h-3 text-[#CCFF00]" /> : <EyeOff className="w-3 h-3 text-slate-400" />}
              {consentShared ? 'Consent Granted' : 'Confidential / Masked'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xl sm:text-2xl font-black text-white tracking-tight font-mono">
              {isMasked ? '₹ ••,••,••• LPA (Confidential)' : salary}
            </span>
            {isMasked && (
              <span className="text-xs font-bold text-[#FFAA33] bg-[#FF9500]/15 border border-[#FF9500]/30 px-2.5 py-0.5 rounded-full">
                Requires Candidate Consent
              </span>
            )}
          </div>
        </div>

        {isEditable && (
          <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={consentShared}
                onChange={(e) => onToggle(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-12 h-6.5 bg-white/15 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-[#0A0B0E] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5.5 after:w-5.5 after:shadow-sm after:transition-all peer-checked:bg-[#CCFF00] peer-checked:after:bg-[#0A0B0E] peer-checked:shadow-[0_0_15px_rgba(204,255,0,0.4)]"></div>
              <span className="ml-2.5 text-xs font-bold text-white select-none">
                {consentShared ? 'Sharing Active' : 'Private'}
              </span>
            </label>
          </div>
        )}
      </div>

      <p className="text-[11px] text-slate-400 mt-2 pt-2 border-t border-white/10 flex items-center gap-1.5">
        <Lock className="w-3.5 h-3.5 text-[#CCFF00] flex-shrink-0" />
        <span>Compensation privacy governed by DPDP Act 2023. Never revealed without candidate cryptographic signature.</span>
      </p>
    </div>
  );
}
