import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from '../common/Navbar';
import { Menu, ChevronRight, PanelLeftOpen, PanelLeftClose } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function DashboardLayout({ title, subtitle, children, actions }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('offertrust_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const { currentUser } = useAuth();

  const handleToggleCollapse = () => {
    setCollapsed(prev => {
      const next = !prev;
      try {
        localStorage.setItem('offertrust_sidebar_collapsed', String(next));
      } catch {}
      return next;
    });
  };

  // Keyboard shortcut Ctrl+B or Cmd+B to toggle sidebar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        handleToggleCollapse();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0B0E] flex flex-col font-sans text-white selection:bg-[#CCFF00]/30 selection:text-[#CCFF00]">
      {/* Skip to Main Content Link for Keyboard & Screen Reader Accessibility */}
      <a
        href="#main-dashboard-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#CCFF00] focus:text-[#0A0B0E] focus:font-black focus:rounded-full focus:shadow-glow-lime focus:outline-none transition-all"
      >
        Skip to main content
      </a>

      <Navbar />

      <div className="flex-1 flex pt-0 relative">
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
          collapsed={collapsed}
          onToggleCollapse={handleToggleCollapse}
        />

        <div
          className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
            collapsed ? 'lg:pl-20' : 'lg:pl-64'
          }`}
        >
          {/* Dashboard Header */}
          <header className="bg-[#0A0B0E]/85 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] sticky top-16 z-30">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {/* Mobile Hamburger Button */}
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Open mobile navigation"
                >
                  <Menu className="w-5 h-5" />
                </button>

                {/* Desktop Collapse / Expand Toggle Button in Header */}
                <button
                  type="button"
                  onClick={handleToggleCollapse}
                  className="hidden lg:flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-[#CCFF00] hover:bg-white/10 transition-colors cursor-pointer"
                  title={collapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
                  aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                  {collapsed ? <PanelLeftOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
                </button>

                <div>
                  {/* Accessible Breadcrumbs */}
                  <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Link to="/" className="hover:text-[#CCFF00] transition-colors focus-visible:outline-none focus-visible:underline">
                      Home
                    </Link>
                    <ChevronRight className="w-3 h-3 text-slate-600" aria-hidden="true" />
                    <span className="capitalize font-medium text-slate-400">
                      {currentUser?.role === 'admin' ? 'Admin Bureau' : (currentUser?.role === 'hr' ? 'Enterprise' : 'Candidate')}
                    </span>
                    <ChevronRight className="w-3 h-3 text-slate-600" aria-hidden="true" />
                    <span className="text-[#CCFF00] font-semibold truncate" aria-current="page">
                      {title}
                    </span>
                  </nav>
                  <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">{title}</h1>
                  {subtitle && <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{subtitle}</p>}
                </div>
              </div>

              {actions && (
                <div className="flex items-center gap-2 flex-wrap">
                  {actions}
                </div>
              )}
            </div>
          </header>

          {/* Main Content Area */}
          <main
            id="main-dashboard-content"
            tabIndex="-1"
            className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full focus:outline-none"
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
