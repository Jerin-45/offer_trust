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

  let badgeStyle = 'bg-white/10 text-slate-300 border-white/20';
  let dotColor = 'bg-slate-400';
  let Icon = HelpCircle;

  if (s.includes('verified') && !s.includes('unable') && !s.includes('unverified')) {
    // Verified: Electric Lime
    badgeStyle = 'bg-[#CCFF00]/15 text-[#CCFF00] border-[#CCFF00]/35 shadow-[0_0_12px_rgba(204,255,0,0.25)]';
    dotColor = 'bg-[#CCFF00]';
    Icon = ShieldCheck;
  } else if (s.includes('suspicious') || s.includes('rejected') || s.includes('fake') || s.includes('fraud')) {
    // Suspicious: Red
    badgeStyle = 'bg-[#FF3B30]/15 text-[#FF453A] border-[#FF3B30]/35 shadow-[0_0_12px_rgba(255,59,48,0.2)]';
    dotColor = 'bg-[#FF3B30]';
    Icon = AlertCircle;
  } else if (s.includes('duplicate')) {
    // Duplicate: Pure White
    badgeStyle = 'bg-white/15 text-white border-white/35 shadow-[0_0_10px_rgba(255,255,255,0.2)]';
    dotColor = 'bg-white';
    Icon = Copy;
  } else if (s.includes('review') || s.includes('manual') || s.includes('appeal')) {
    // Manual Review: Orange
    badgeStyle = 'bg-[#FF9500]/15 text-[#FFAA33] border-[#FF9500]/35 shadow-[0_0_10px_rgba(255,149,0,0.2)]';
    dotColor = 'bg-[#FF9500]';
    Icon = AlertTriangle;
  } else if (s.includes('pending')) {
    // Pending: Pure White Light
    badgeStyle = 'bg-white/10 text-white border-white/25 shadow-xs';
    dotColor = 'bg-white';
    Icon = Clock;
  }

  const sizeClasses = size === 'sm'
    ? 'px-2.5 py-0.5 text-[10px]'
    : (size === 'lg' ? 'px-3.5 py-1 text-xs font-bold' : 'px-3 py-0.5 text-[11px] font-bold');

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-md font-sans select-none transition-all duration-200 ${sizeClasses} ${badgeStyle}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor} ${s.includes('verified') ? 'animate-pulse shadow-[0_0_6px_#CCFF00]' : ''}`}></span>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{status}</span>
    </span>
  );
}

export function CompanyBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30 backdrop-blur-md shadow-[0_0_10px_rgba(204,255,0,0.2)]">
      <CheckCircle className="w-3.5 h-3.5 text-[#CCFF00]" />
      <span>Verified Enterprise</span>
    </span>
  );
}
