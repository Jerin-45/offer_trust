import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  LayoutDashboard,
  UploadCloud,
  FileSearch,
  History,
  ShieldAlert,
  Building2,
  FileCheck2,
  Users,
  Lock,
  AlertTriangle,
  UserCheck,
  FileText,
  Cpu,
  ChevronRight,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Sun,
  Moon
} from 'lucide-react';

export function Sidebar({ mobileOpen, onClose, collapsed = false, onToggleCollapse }) {
  const { currentUser } = useAuth();
  const { isNightMode, setDayMode, setNightMode, toggleTheme } = useTheme();
  const location = useLocation();

  const role = currentUser?.role || 'candidate';

  const candidateLinks = [
    { label: 'Candidate Dashboard', path: '/candidate-dashboard', icon: LayoutDashboard },
    { label: 'Upload Offer Letter', path: '/upload-offer', icon: UploadCloud },
    { label: 'Instant Verify Tool', path: '/verify-offer', icon: FileSearch },
    { label: 'Verification History', path: '/verification-history', icon: History },
    { label: 'Salary Consent & Privacy', path: '/privacy-settings', icon: Lock },
    { label: 'Report a Problem / Scam', path: '/fraud-reporting', icon: AlertTriangle },
    { label: 'My Fraud Reports', path: '/my-reports', icon: FileText },
    { label: 'Blacklist Directory', path: '/blacklist-directory', icon: ShieldAlert },
    { label: 'My Candidate Profile', path: '/user-profile', icon: Users }
  ];

  const hrLinks = [
    { label: 'HR / Company Overview', path: '/hr-dashboard', icon: LayoutDashboard },
    { label: 'Verify Candidate Offers', path: '/verify-offer', icon: FileCheck2 },
    { label: 'Register / Verify Company', path: '/company-verification', icon: Building2 },
    { label: 'Upload Official Offer', path: '/upload-offer', icon: UploadCloud },
    { label: 'Verification History', path: '/verification-history', icon: History },
    { label: 'Blacklist Registry', path: '/blacklist-directory', icon: ShieldAlert },
    { label: 'Fraud Alerts & Responses', path: '/hr-dashboard#fraud-responses', icon: AlertTriangle },
    { label: 'Company Profile & Team', path: '/user-profile', icon: UserCheck }
  ];

  const adminLinks = [
    { label: 'Admin Trust Console', path: '/admin-dashboard', icon: LayoutDashboard },
    { label: 'Report Management & Triage', path: '/admin-reports', icon: ShieldAlert },
    { label: 'Company Verifications', path: '/company-verification', icon: Building2 },
    { label: 'All Submissions & History', path: '/verification-history', icon: FileText },
    { label: 'Manage Blacklist & Appeals', path: '/blacklist-directory', icon: ShieldAlert },
    { label: 'Submit Fraud Report', path: '/fraud-reporting', icon: AlertTriangle },
    { label: 'Audit Trail & Logs', path: '/verification-history', icon: History },
    { label: 'Platform Users & Roles', path: '/user-profile', icon: Users },
    { label: '20 System Concepts', path: '/system-architecture', icon: Cpu }
  ];

  const links = role === 'admin' ? adminLinks : (role === 'hr' ? hrLinks : candidateLinks);

  const getWorkspaceTitle = () => {
    if (role === 'admin') return 'Admin Trust Bureau';
    if (role === 'hr') return 'Enterprise Talent Desk';
    return 'Candidate Workspace';
  };

  const getRoleBadge = () => {
    if (role === 'admin') {
      return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-50 text-[#2B2BFF] border border-blue-200">Admin Console</span>;
    }
    if (role === 'hr') {
      return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-[#15803D] border border-emerald-200">HR Verified</span>;
    }
    return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#39FF14]/20 text-[#15803D] border border-[#39FF14]/40">Candidate</span>;
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        ></div>
      )}

      <aside
        id="dashboard-sidebar"
        aria-label="Sidebar Navigation"
        className={`fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] bg-white/95 dark:bg-[#0A1128]/95 backdrop-blur-2xl border-r border-slate-200/90 dark:border-white/10 shadow-sm transition-all duration-300 ease-in-out shrink-0 overflow-y-auto flex flex-col justify-between ${
          mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        <div className="p-3 sm:p-4 space-y-4">
          {/* Header Controls: Collapse Toggle on Desktop, Close Button on Mobile */}
          <div className="flex items-center justify-between gap-2 px-1">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 transition-opacity ${collapsed ? 'hidden' : 'block'}`}>
              Navigation
            </span>

            {/* Desktop Collapse / Expand Toggle */}
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden lg:flex items-center justify-center p-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors ml-auto cursor-pointer"
              title={collapsed ? 'Expand Sidebar (Show full labels)' : 'Collapse Sidebar (More screen space)'}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
              ) : (
                <PanelLeftClose className="w-4 h-4 text-slate-500 dark:text-slate-400 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]" />
              )}
            </button>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors ml-auto cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Card */}
          <div className={`bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 rounded-2xl p-2.5 shadow-xs transition-all ${collapsed ? 'text-center' : ''}`}>
            <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
              <div className="relative flex-shrink-0">
                <img
                  src={currentUser?.avatar}
                  alt={currentUser?.name || 'User Avatar'}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-[#2B2BFF]/30 dark:ring-[#39FF14]/30"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#39FF14] border-2 border-white dark:border-[#0A1128] shadow-xs"></span>
              </div>

              {!collapsed && (
                <div className="overflow-hidden flex-1 min-w-0">
                  <h4 className="text-xs font-heading font-bold text-[#0A1128] dark:text-white truncate">{getWorkspaceTitle()}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate font-medium">
                    {currentUser?.name || 'Verified User'}
                  </p>
                  <div className="mt-1">
                    {getRoleBadge()}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Links in Pill Format */}
          <nav className="space-y-1" aria-label="Dashboard Workspace Links">
            {links.map((item, idx) => {
              const active = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  to={item.path}
                  onClick={onClose}
                  title={item.label}
                  aria-label={item.label}
                  aria-current={active ? 'page' : undefined}
                  className={`group flex items-center ${
                    collapsed ? 'justify-center p-2.5' : 'justify-between px-3.5 py-2.5'
                  } rounded-full text-xs transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#2B2BFF] text-white font-mono font-bold shadow-[0_4px_15px_rgba(43,43,255,0.35)]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110 ${active ? 'text-[#39FF14]' : 'text-slate-400 dark:text-slate-400 group-hover:text-[#2B2BFF] dark:group-hover:text-[#39FF14]'}`} />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && active && (
                    <ChevronRight className="w-3.5 h-3.5 text-white flex-shrink-0 stroke-[2.5]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Day / Night Theme Switcher in Sidebar Footer */}
        {!collapsed ? (
          <div className="p-3 sm:p-4 pt-0">
            <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                  Theme
                </span>
                <span className="text-[10px] font-mono font-bold text-[#0A1128] dark:text-[#39FF14]">
                  {isNightMode ? '🌙 Night Active' : '☀️ Day Active'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={setDayMode}
                  title="Switch to Day Mode (Light)"
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl text-[11px] font-mono font-bold transition-all cursor-pointer border ${
                    !isNightMode
                      ? 'bg-white text-[#0A1128] border-slate-300 shadow-2xs font-black'
                      : 'bg-transparent text-slate-500 border-transparent hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Sun className={`w-3.5 h-3.5 ${!isNightMode ? 'text-amber-500' : ''}`} />
                  <span>Day</span>
                </button>
                <button
                  type="button"
                  onClick={setNightMode}
                  title="Switch to Night Mode (Dark)"
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl text-[11px] font-mono font-bold transition-all cursor-pointer border ${
                    isNightMode
                      ? 'bg-[#0A1128] text-[#39FF14] border-[#39FF14]/50 shadow-[0_0_10px_rgba(57,255,20,0.3)] font-black'
                      : 'bg-transparent text-slate-500 border-transparent hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Moon className={`w-3.5 h-3.5 ${isNightMode ? 'text-[#39FF14]' : ''}`} />
                  <span>Night</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-2 flex justify-center">
            <button
              type="button"
              onClick={toggleTheme}
              title={isNightMode ? 'Switch to Day Mode (Alt+T)' : 'Switch to Night Mode (Alt+T)'}
              aria-label={isNightMode ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isNightMode
                  ? 'bg-[#0A1128] text-[#39FF14] border-[#39FF14]/40 shadow-[0_0_10px_rgba(57,255,20,0.3)]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 shadow-2xs'
              }`}
            >
              {isNightMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2B2BFF]" />}
            </button>
          </div>
        )}

        {/* Bottom Assurance Banner */}
        {!collapsed && (
          <div className="p-4 pt-0">
            <div className="bg-slate-50 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 rounded-2xl p-3.5 text-xs space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 text-[#2B2BFF] dark:text-[#39FF14] font-heading font-bold text-[11px]">
                <ShieldCheck className="w-4 h-4 text-[#39FF14]" />
                <span>Cryptographic Trust</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Every offer is hashed with SHA-256 for instant tamper & duplicate detection.
              </p>
              <Link
                to="/system-architecture"
                className="inline-flex items-center gap-1 text-[11px] text-[#2B2BFF] dark:text-[#39FF14] hover:underline font-mono font-bold pt-0.5"
              >
                <span>Architecture Telemetry</span>
                <ChevronRight className="w-3 h-3 text-[#39FF14]" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
