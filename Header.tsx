import React, { useState } from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { RoleId } from '../../types/ppsh';
import { 
  Bell, 
  ChevronDown, 
  AlertTriangle,
  Layers,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface HeaderProps {
  onOpenNotifications: () => void;
  onOpenQuickAdd: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenNotifications, onOpenQuickAdd }) => {
  const { 
    currentRoleId, 
    setCurrentRoleId, 
    roles, 
    currentUser, 
    unreadAlertsCount, 
    saveStatus, 
    urgentDeadlinesCount,
    setIsProfileModalOpen,
  } = usePPSH();

  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-slate-950/60 backdrop-blur-2xl border-b border-white/10 text-white shadow-2xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Zone 1: Brand & Identity */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20 text-lg tracking-wider border border-white/20">
            PPSH
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-100 text-base tracking-tight drop-shadow-sm">
                UPNM · Pusat Pembelajaran Sepanjang Hayat
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur-md">
                2026–2028
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Sistem Pemantauan Tugas, KPI & Analitik Prestasi
            </p>
          </div>
        </div>

        {/* Zone 2: Status & Quick Info */}
        <div className="hidden md:flex items-center gap-3 text-xs">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-slate-300 shadow-inner">
            <span className={`w-2 h-2 rounded-full ${saveStatus === 'saved' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-amber-400'}`}></span>
            <span className="font-mono text-[11px]">{saveStatus === 'saved' ? 'Cloud Backend: Synced' : 'Menyimpan...'}</span>
          </div>

          {urgentDeadlinesCount > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/20 backdrop-blur-md border border-rose-500/30 text-rose-200">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span className="font-semibold">{urgentDeadlinesCount} Tarikh Akhir Kritikal Q1</span>
            </div>
          )}
        </div>

        {/* Zone 3: Actions & Role Persona Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Quick Action: Push Alert Bell */}
          <button
            type="button"
            onClick={onOpenNotifications}
            className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 backdrop-blur-md transition-all duration-200 hover:border-white/20"
            title="Pusat Notifikasi & Amaran Deadline"
            aria-label="Notifikasi"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center border-2 border-slate-900 shadow-md">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {/* Role Persona Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-md text-left transition-all duration-200 shadow-sm hover:border-white/25"
              aria-expanded={isRoleDropdownOpen}
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 border border-white/20 flex items-center justify-center text-sm shadow-sm">
                {currentUser.avatar}
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-semibold text-slate-100 truncate max-w-[140px]">
                  {currentUser.name}
                </div>
                <div className="text-[10px] text-blue-300 font-mono leading-none">
                  {currentUser.title}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
            </button>

            {isRoleDropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-84 rounded-2xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl py-2 z-50 divide-y divide-white/10 text-slate-100"
                onMouseLeave={() => setIsRoleDropdownOpen(false)}
              >
                <div className="px-4 py-3 bg-white/5 backdrop-blur-sm flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">
                      Pilih Peranan Pengguna
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      9 Halaman Peranan Khusus
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsRoleDropdownOpen(false);
                      setIsProfileModalOpen(true);
                    }}
                    className="text-[10px] px-2 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 font-semibold"
                  >
                    ✏️ Ubah Nama
                  </button>
                </div>

                {/* Director */}
                <div className="py-1.5">
                  <div className="px-4 py-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                    Pengurusan Tertinggi
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentRoleId('pengarah');
                      setIsRoleDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left flex items-start gap-2.5 hover:bg-white/10 transition-colors ${
                      currentRoleId === 'pengarah' ? 'bg-emerald-500/20 border-l-2 border-emerald-400 text-white' : 'text-slate-300'
                    }`}
                  >
                    <span className="text-base">{roles.pengarah.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">{roles.pengarah.name}</p>
                      <p className="text-[11px] text-emerald-400 font-medium">{roles.pengarah.title}</p>
                    </div>
                  </button>
                </div>

                {/* Ketua Bahagian */}
                <div className="py-1.5">
                  <div className="px-4 py-1 text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                    2 Ketua Bahagian
                  </div>
                  {['ketua_bpf', 'ketua_apel'].map((rId) => {
                    const r = roles[rId as RoleId];
                    return (
                      <button
                        key={rId}
                        type="button"
                        onClick={() => {
                          setCurrentRoleId(rId as RoleId);
                          setIsRoleDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left flex items-start gap-2.5 hover:bg-white/10 transition-colors ${
                          currentRoleId === rId ? 'bg-blue-500/20 border-l-2 border-blue-400 text-white' : 'text-slate-300'
                        }`}
                      >
                        <span className="text-base">{r.avatar}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold truncate">{r.name}</p>
                          <p className="text-[11px] text-blue-300 font-medium">{r.badge}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* 6 Penyelaras */}
                <div className="py-1.5 max-h-56 overflow-y-auto">
                  <div className="px-4 py-1 text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                    6 Penyelaras Seksyen
                  </div>
                  {[
                    'penyelaras_odl',
                    'penyelaras_wbl',
                    'penyelaras_stackable',
                    'penyelaras_apel_a',
                    'penyelaras_apel_c',
                    'penyelaras_apel_q',
                  ].map((rId) => {
                    const r = roles[rId as RoleId];
                    return (
                      <button
                        key={rId}
                        type="button"
                        onClick={() => {
                          setCurrentRoleId(rId as RoleId);
                          setIsRoleDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-1.5 text-left flex items-start gap-2 hover:bg-white/10 transition-colors ${
                          currentRoleId === rId ? 'bg-purple-500/20 border-l-2 border-purple-400 text-white' : 'text-slate-300'
                        }`}
                      >
                        <span className="text-sm">{r.avatar}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate">{r.name}</p>
                          <p className="text-[10px] text-purple-300 truncate">{r.title}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-3 bg-white/5 backdrop-blur-sm flex justify-between items-center text-[10px] text-slate-400">
                  <button
                    type="button"
                    onClick={() => {
                      setIsRoleDropdownOpen(false);
                      setIsProfileModalOpen(true);
                    }}
                    className="text-blue-300 hover:text-white font-semibold underline"
                  >
                    Sesuaikan Profil & Nama
                  </button>
                  <span>{currentUser.email}</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Task Add Button */}
          <button
            type="button"
            onClick={onOpenQuickAdd}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600/90 hover:bg-blue-500 text-white text-xs font-semibold border border-blue-400/40 shadow-lg shadow-blue-600/25 backdrop-blur-md transition-all duration-200 shrink-0"
          >
            <span>+ Tambah Tugas</span>
          </button>

        </div>

      </div>
    </header>
  );
};
