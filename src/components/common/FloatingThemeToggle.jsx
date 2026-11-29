import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function FloatingThemeToggle() {
  const { isNightMode, setDayMode, setNightMode, toggleTheme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="fixed bottom-5 left-5 z-40 select-none print:hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex items-center">
        {/* Floating Segmented Pill */}
        <div
          className={`flex items-center gap-1 p-1 rounded-full backdrop-blur-xl border transition-all duration-300 shadow-lg ${
            isNightMode
              ? 'bg-[#0A1128]/95 border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.7)]'
              : 'bg-white/95 border-slate-200/90 shadow-[0_10px_30px_rgba(10,17,40,0.12)]'
          }`}
        >
          {/* Day Mode Button */}
          <button
            type="button"
            onClick={setDayMode}
            aria-label="Switch to Day Mode"
            title="Switch to Day Mode (Light) [Alt+T]"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
              !isNightMode
                ? 'bg-[#2B2BFF] text-white shadow-[0_2px_12px_rgba(43,43,255,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <Sun className={`w-3.5 h-3.5 ${!isNightMode ? 'text-amber-300 animate-spin-slow' : ''}`} />
            <span className="text-[11px] font-mono">Day</span>
          </button>

          {/* Night Mode Button */}
          <button
            type="button"
            onClick={setNightMode}
            aria-label="Switch to Night Mode"
            title="Switch to Night Mode (Dark) [Alt+T]"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
              isNightMode
                ? 'bg-[#39FF14] text-[#0A1128] shadow-[0_0_15px_rgba(57,255,20,0.5)]'
                : 'text-slate-600 hover:text-[#0A1128] hover:bg-slate-100'
            }`}
          >
            <Moon className={`w-3.5 h-3.5 ${isNightMode ? 'text-[#0A1128]' : ''}`} />
            <span className="text-[11px] font-mono">Night</span>
          </button>
        </div>

        {/* Hover Shortcut Tooltip */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className={`absolute bottom-full left-0 mb-2 px-3 py-1.5 rounded-xl border text-[11px] font-mono font-medium shadow-md whitespace-nowrap pointer-events-none flex items-center gap-2 ${
                isNightMode
                  ? 'bg-[#070B19] border-white/15 text-slate-300'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              <span>{isNightMode ? 'Night Mode Active' : 'Day Mode Active'}</span>
              <kbd className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10 text-[10px] font-bold border border-black/10 dark:border-white/10">
                Alt+T
              </kbd>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
