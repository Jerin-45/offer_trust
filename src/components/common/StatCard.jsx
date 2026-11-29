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
      bg: 'bg-[#CCFF00]/15',
      text: 'text-[#CCFF00]',
      border: 'border-[#CCFF00]/30',
      glow: 'shadow-[0_0_15px_rgba(204,255,0,0.25)]'
    },
    blue: {
      bg: 'bg-[#CCFF00]/15',
      text: 'text-[#CCFF00]',
      border: 'border-[#CCFF00]/30',
      glow: 'shadow-[0_0_15px_rgba(204,255,0,0.25)]'
    },
    emerald: {
      bg: 'bg-[#CCFF00]/15',
      text: 'text-[#CCFF00]',
      border: 'border-[#CCFF00]/30',
      glow: 'shadow-[0_0_15px_rgba(204,255,0,0.25)]'
    },
    amber: {
      bg: 'bg-[#FF9500]/15',
      text: 'text-[#FFAA33]',
      border: 'border-[#FF9500]/30',
      glow: 'shadow-[0_0_15px_rgba(255,149,0,0.2)]'
    },
    rose: {
      bg: 'bg-[#FF3B30]/15',
      text: 'text-[#FF453A]',
      border: 'border-[#FF3B30]/30',
      glow: 'shadow-[0_0_15px_rgba(255,59,48,0.2)]'
    },
    purple: {
      bg: 'bg-white/15',
      text: 'text-white',
      border: 'border-white/30',
      glow: 'shadow-[0_0_15px_rgba(255,255,255,0.2)]'
    }
  };

  const scheme = colorMap[color] || colorMap.lime;

  return (
    <div className={`bg-[#14171E]/85 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-[#CCFF00]/45 transition-all duration-300 shadow-glass-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(204,255,0,0.15)] hover:-translate-y-1 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">{value}</h3>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5 font-medium">
              {trend && (
                <span className="text-[#CCFF00] font-bold bg-[#CCFF00]/15 border border-[#CCFF00]/30 px-2 py-0.5 rounded-full text-[10px] shadow-[0_0_8px_rgba(204,255,0,0.2)]">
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
