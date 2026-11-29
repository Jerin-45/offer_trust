import React from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle } from 'lucide-react';

export function ConfidenceMeter({ score = 95, status = 'Verified' }) {
  let strokeColor = '#CCFF00'; // Electric Lime
  let badgeStyle = 'bg-[#CCFF00]/15 text-[#CCFF00] border-[#CCFF00]/30 shadow-[0_0_12px_rgba(204,255,0,0.25)]';
  let label = 'High Authenticity';
  let Icon = ShieldCheck;

  if (score < 50 || status === 'Suspicious') {
    strokeColor = '#FF3B30'; // Coral Red
    badgeStyle = 'bg-[#FF3B30]/15 text-[#FF453A] border-[#FF3B30]/30 shadow-[0_0_12px_rgba(255,59,48,0.2)]';
    label = 'High Risk / Suspicious';
    Icon = AlertCircle;
  } else if (score < 85 || status === 'Needs Manual Review' || status === 'Duplicate Detected') {
    strokeColor = '#FF9500'; // Alert Orange
    badgeStyle = 'bg-[#FF9500]/15 text-[#FFAA33] border-[#FF9500]/30 shadow-[0_0_12px_rgba(255,149,0,0.2)]';
    label = status === 'Duplicate Detected' ? 'Duplicate Collision' : 'Moderate / Review Advised';
    Icon = AlertTriangle;
  }

  // Calculate circle stroke
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center gap-4 bg-[#14171E]/85 backdrop-blur-xl p-4.5 rounded-2xl border border-white/10 shadow-glass-sm">
      <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
        <svg className="w-20 h-20 transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            className="stroke-white/10"
            strokeWidth="6"
            fill="transparent"
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke={strokeColor}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
            style={{ filter: strokeColor === '#CCFF00' ? 'drop-shadow(0 0 6px #CCFF00)' : 'none' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl font-black text-white leading-none">{score}%</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Score</span>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-1.5 mb-1">
          <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold border ${badgeStyle} backdrop-blur-md`}>
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed mt-1">
          Confidence index calculated from cryptographic fingerprinting, corporate domain DNS, and MCA verification.
        </p>
      </div>
    </div>
  );
}
