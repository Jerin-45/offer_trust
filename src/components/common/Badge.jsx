import React from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle, Copy, HelpCircle, CheckCircle, Clock } from 'lucide-react';

/**
 * 60-30-10 Status Badges
 * Verified: Electric Lime (#CCFF00) with glowing pulse
 * Pending: Pure White (#FFFFFF)
 * Review: Alert Orange (#FF9500)
 * Suspicious: Destructive Red (#FF3B30)
 * Duplicate: High-Contrast Pure White (#FFFFFF)
 */
export function StatusBadge({ status, size = 'md' }) {
  const s = status?.toLowerCase() || '';

  let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';
  let dotColor = 'bg-slate-400';
  let Icon = HelpCircle;

  if (s.includes('verified') && !s.includes('unable') && !s.includes('unverified')) {
    // Verified: Neon Green / Emerald
    badgeStyle = 'bg-[#39FF14]/20 text-[#15803D] border-[#39FF14]/50 shadow-[0_0_12px_rgba(57,255,20,0.3)]';
    dotColor = 'bg-[#15803D]';
    Icon = ShieldCheck;
  } else if (s.includes('suspicious') || s.includes('rejected') || s.includes('fake') || s.includes('fraud')) {
    // Suspicious: Red
    badgeStyle = 'bg-red-50 text-red-600 border-red-200 shadow-xs';
    dotColor = 'bg-red-500';
    Icon = AlertCircle;
  } else if (s.includes('duplicate')) {
    // Duplicate: Royal Blue
    badgeStyle = 'bg-blue-50 text-[#2B2BFF] border-blue-200 shadow-xs';
    dotColor = 'bg-[#2B2BFF]';
    Icon = Copy;
  } else if (s.includes('review') || s.includes('manual') || s.includes('appeal')) {
    // Manual Review: Orange
    badgeStyle = 'bg-amber-50 text-amber-700 border-amber-200 shadow-xs';
    dotColor = 'bg-amber-500';
    Icon = AlertTriangle;
  } else if (s.includes('pending')) {
    // Pending: Slate Light
    badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200 shadow-xs';
    dotColor = 'bg-slate-400';
    Icon = Clock;
  }

  const sizeClasses = size === 'sm'
    ? 'px-2.5 py-0.5 text-[10px] font-mono'
    : (size === 'lg' ? 'px-3.5 py-1 text-xs font-mono font-bold' : 'px-3 py-0.5 text-[11px] font-mono font-bold');

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border select-none transition-all duration-200 ${sizeClasses} ${badgeStyle}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor} ${s.includes('verified') ? 'animate-pulse shadow-[0_0_6px_#39FF14]' : ''}`}></span>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{status}</span>
    </span>
  );
}

export function CompanyBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#39FF14]/20 text-[#15803D] border border-[#39FF14]/50 shadow-[0_0_10px_rgba(57,255,20,0.25)]">
      <CheckCircle className="w-3.5 h-3.5 text-[#15803D]" />
      <span>Verified Enterprise</span>
    </span>
  );
}
