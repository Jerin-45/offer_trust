import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export function RiskIndicatorList({ indicators = [] }) {
  if (!indicators || indicators.length === 0) {
    return (
      <div className="text-xs text-slate-400 italic p-3.5 bg-white/[0.04] border border-white/10 rounded-2xl backdrop-blur-md">
        No anomalous risk factors detected in document evaluation.
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {indicators.map((ind, idx) => {
        let badgeBg = 'bg-[#CCFF00]/10 border-[#CCFF00]/30';
        let Icon = CheckCircle2;
        let iconColor = 'text-[#CCFF00]';

        if (ind.type === 'CRITICAL') {
          badgeBg = 'bg-[#FF3B30]/15 border-[#FF3B30]/30';
          Icon = AlertCircle;
          iconColor = 'text-[#FF453A]';
        } else if (ind.type === 'WARNING') {
          badgeBg = 'bg-[#FF9500]/15 border-[#FF9500]/30';
          Icon = AlertTriangle;
          iconColor = 'text-[#FFAA33]';
        } else if (ind.type === 'INFO') {
          badgeBg = 'bg-white/10 border-white/20';
          Icon = Info;
          iconColor = 'text-white';
        }

        return (
          <div
            key={idx}
            className={`flex items-start gap-3 p-3.5 rounded-2xl border text-xs leading-relaxed transition-all backdrop-blur-md ${badgeBg}`}
          >
            <Icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${iconColor}`} />
            <div>
              <p className="font-bold text-white mb-0.5">{ind.title}</p>
              <p className="text-slate-300 font-medium">{ind.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
