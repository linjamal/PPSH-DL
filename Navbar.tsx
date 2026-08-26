import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  BarChart3, 
  Layers, 
  GraduationCap, 
  ShieldAlert, 
  FileText,
  Compass,
  Users
} from 'lucide-react';
import { usePPSH } from '../../context/PPSHContext';

export type TabType = 
  | 'overview' 
  | 'psh-info'
  | 'roles-hub'
  | 'tasks' 
  | 'analytics' 
  | 'fleksibel' 
  | 'apel' 
  | 'governance' 
  | 'reports';

export type TabId = TabType;

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const { currentRoleId, currentUser } = usePPSH();

  const getOverviewLabel = () => {
    if (currentRoleId === 'pengarah') return 'Halaman Pengarah';
    if (currentRoleId === 'ketua_bpf') return 'Halaman Ketua BPF';
    if (currentRoleId === 'ketua_apel') return 'Halaman Ketua APEL';
    if (currentRoleId === 'penyelaras_odl') return 'Halaman Penyelaras ODL';
    if (currentRoleId === 'penyelaras_wbl') return 'Halaman Penyelaras WBL';
    if (currentRoleId === 'penyelaras_stackable') return 'Halaman Penyelaras Stackable';
    if (currentRoleId === 'penyelaras_apel_a') return 'Halaman Penyelaras APEL.A';
    if (currentRoleId === 'penyelaras_apel_c') return 'Halaman Penyelaras APEL.C';
    if (currentRoleId === 'penyelaras_apel_q') return 'Halaman Penyelaras APEL.Q';
    return 'Halaman Peranan Semasa';
  };

  const navItems: { id: TabType; label: string; icon: React.FC<{ className?: string }>; highlight?: boolean }[] = [
    {
      id: 'overview',
      label: getOverviewLabel(),
      icon: LayoutDashboard,
    },
    {
      id: 'psh-info',
      label: 'Info Pembelajaran Sepanjang Hayat',
      icon: Compass,
      highlight: true,
    },
    {
      id: 'roles-hub',
      label: 'Direktori 9 Peranan',
      icon: Users,
    },
    {
      id: 'tasks',
      label: 'Pemantauan Tugas & Garis Masa',
      icon: CheckSquare,
    },
    {
      id: 'fleksibel',
      label: 'Pembelajaran Fleksibel (BPF)',
      icon: Layers,
    },
    {
      id: 'apel',
      label: 'Pengiktirafan APEL',
      icon: GraduationCap,
    },
    {
      id: 'governance',
      label: 'Tadbir Urus & Risiko',
      icon: ShieldAlert,
    },
    {
      id: 'reports',
      label: 'Jana Laporan',
      icon: FileText,
    },
    {
      id: 'analytics',
      label: 'Analitik & KPI',
      icon: BarChart3,
    },
  ];

  return (
    <nav className="bg-slate-950/40 backdrop-blur-xl border-b border-white/10 sticky top-16 z-30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1.5 overflow-x-auto py-2.5 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs rounded-xl whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-white/15 text-white shadow-lg border border-white/20 font-semibold backdrop-blur-md ring-1 ring-white/20'
                    : item.highlight
                    ? 'text-blue-300 hover:text-white hover:bg-blue-600/20 border border-blue-500/20 bg-blue-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]' : 'bg-transparent border border-slate-500'}`}></div>
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-300' : item.highlight ? 'text-blue-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
