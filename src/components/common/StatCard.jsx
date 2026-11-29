import React from 'react';

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'lime',
  trend,
  className = ''
}) {
  const colorMap = {
    lime: {
      bg: 'bg-[#39FF14]/15 dark:bg-[#39FF14]/20',
      text: 'text-[#15803D] dark:text-[#39FF14]',
      border: 'border-[#39FF14]/40 dark:border-[#39FF14]/50',
      glow: 'shadow-[0_0_15px_rgba(57,255,20,0.3)]'
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/40',
      text: 'text-[#2B2BFF] dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-800/50',
      glow: 'shadow-xs'
    },
    emerald: {
      bg: 'bg-[#39FF14]/15 dark:bg-[#39FF14]/20',
      text: 'text-[#15803D] dark:text-[#39FF14]',
      border: 'border-[#39FF14]/40 dark:border-[#39FF14]/50',
      glow: 'shadow-[0_0_15px_rgba(57,255,20,0.3)]'
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-200 dark:border-amber-800/50',
      glow: 'shadow-xs'
    },
    rose: {
      bg: 'bg-red-50 dark:bg-red-950/40',
      text: 'text-red-600 dark:text-red-400',
      border: 'border-red-200 dark:border-red-800/50',
      glow: 'shadow-xs'
    },
    purple: {
      bg: 'bg-blue-50 dark:bg-blue-950/40',
      text: 'text-[#2B2BFF] dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-800/50',
      glow: 'shadow-xs'
    }
  };

  const scheme = colorMap[color] || colorMap.blue;

  return (
    <div className={`bg-white dark:bg-[#0A1128] rounded-2xl p-5 border border-slate-200/90 dark:border-white/10 hover:border-[#39FF14] dark:hover:border-[#39FF14] transition-all duration-300 shadow-[0_4px_20px_rgba(10,17,40,0.04)] hover:shadow-[0_12px_30px_rgba(57,255,20,0.2)] hover:-translate-y-1 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight">{value}</h3>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1.5 font-medium">
              {trend && (
                <span className="text-[#15803D] dark:text-[#39FF14] font-mono font-bold bg-[#39FF14]/20 border border-[#39FF14]/40 px-2 py-0.5 rounded-full text-[10px]">
                  +{trend}%
                </span>
              )}
              <span>{subtitle}</span>
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-2xl ${scheme.bg} ${scheme.text} border ${scheme.border} ${scheme.glow} transition-transform duration-300 hover:scale-110`}>
            <Icon className="w-5 h-5 stroke-[2.4]" />
          </div>
        )}
      </div>
    </div>
  );
}
