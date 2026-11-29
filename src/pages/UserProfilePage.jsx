import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge } from '../components/common/Badge';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  Shield,
  Key,
  CheckCircle2,
  Save,
  Lock,
  Sparkles
} from 'lucide-react';

export function UserProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useNotification();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    title: currentUser?.title || '',
    phone: currentUser?.phone || '+91 98765 43210',
    location: currentUser?.location || 'Bengaluru, India',
    companyName: currentUser?.companyName || ''
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    addToast('Profile updated successfully!', 'success');
  };

  return (
    <DashboardLayout
      title="User Profile & Credentials"
      subtitle="Manage your identity credentials, authorized roles, and platform contact info."
    >
      <div className="max-w-4xl mx-auto space-y-6 font-sans">
        {/* Profile Card Header */}
        <div className="bg-[#14171E]/80 border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-3xl backdrop-blur-xl shadow-glass">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-20 h-20 rounded-2xl object-cover ring-2 ring-[#CCFF00]/40 shadow-glow-lime"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#CCFF00] border-2 border-[#0A0B0E] flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-[#0A0B0E] stroke-[3]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-xl font-black text-white">{currentUser?.name}</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  currentUser?.role === 'admin'
                    ? 'bg-white text-[#0A0B0E]'
                    : currentUser?.role === 'hr'
                    ? 'bg-[#CCFF00] text-[#0A0B0E]'
                    : 'bg-[#CCFF00] text-[#0A0B0E]'
                }`}>
                  {currentUser?.role?.toUpperCase()} ACCOUNT
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 font-medium">{currentUser?.title}</p>
              <p className="text-xs text-slate-400 font-mono mt-0.5">{currentUser?.email}</p>
            </div>
          </div>

          <div className="bg-[#0A0B0E]/80 border border-white/10 p-4 rounded-2xl text-xs space-y-1.5 backdrop-blur-md">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Account ID</span>
            <p className="font-mono text-white font-bold">{currentUser?.id}</p>
            <div className="inline-flex items-center gap-1.5 text-[#CCFF00] font-bold text-[11px] pt-1">
              <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse"></span>
              Role Authenticated
            </div>
          </div>
        </div>

        {/* Edit Profile Form */}
        <div className="bg-[#14171E]/80 border border-white/10 p-6 sm:p-8 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-base font-black text-white">Personal & Professional Credentials</h3>
            <span className="text-[11px] text-slate-400">Encrypted in Local Vault</span>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-white block mb-1">Full Legal Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-xs px-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-white block mb-1">Email Address</label>
                <input
                  type="email"
                  disabled
                  value={formData.email}
                  className="w-full text-xs px-4 py-3 rounded-xl border border-white/10 bg-[#0A0B0E]/50 text-slate-500 font-mono cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-white block mb-1">Designation / Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full text-xs px-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-white block mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full text-xs px-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white transition-all"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-white block mb-1">Location / Headquarters</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full text-xs px-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white transition-all"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-glow-lime transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Save className="w-4 h-4 stroke-[2.5]" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
