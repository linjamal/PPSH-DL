import React, { useState } from 'react';
import { PPSHProvider, usePPSH } from './context/PPSHContext';
import { Header } from './components/layout/Header';
import { Navbar, TabType } from './components/layout/Navbar';
import { DirectorOverview } from './components/dashboard/DirectorOverview';
import { KetuaBPFPage } from './components/roles/KetuaBPFPage';
import { KetuaAPELPage } from './components/roles/KetuaAPELPage';
import { PenyelarasODLPage } from './components/roles/PenyelarasODLPage';
import { PenyelarasWBLPage } from './components/roles/PenyelarasWBLPage';
import { PenyelarasStackablePage } from './components/roles/PenyelarasStackablePage';
import { PenyelarasAPELAPage } from './components/roles/PenyelarasAPELAPage';
import { PenyelarasAPELCPage } from './components/roles/PenyelarasAPELCPage';
import { PenyelarasAPELQPage } from './components/roles/PenyelarasAPELQPage';
import { RolePagesHub } from './components/roles/RolePagesHub';
import { PSHInformationHub } from './components/psh/PSHInformationHub';
import { TaskMonitoringHub } from './components/tasks/TaskMonitoringHub';
import { PerformanceAnalytics } from './components/analytics/PerformanceAnalytics';
import { BPFPortfolioManager } from './components/fleksibel/BPFPortfolioManager';
import { APELManagement } from './components/apel/APELManagement';
import { GovernanceRiskDecisions } from './components/governance/GovernanceRiskDecisions';
import { ReportGenerator } from './components/reports/ReportGenerator';
import { QuickAddTaskModal } from './components/tasks/QuickAddTaskModal';
import { UserProfileModal } from './components/profile/UserProfileModal';

const MainAppContent: React.FC = () => {
  const { currentRoleId } = usePPSH();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  // Render dedicated workspace page for each of the 9 roles
  const renderRoleSpecificPage = () => {
    switch (currentRoleId) {
      case 'pengarah':
        return <DirectorOverview onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'ketua_bpf':
        return <KetuaBPFPage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'ketua_apel':
        return <KetuaAPELPage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'penyelaras_odl':
        return <PenyelarasODLPage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'penyelaras_wbl':
        return <PenyelarasWBLPage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'penyelaras_stackable':
        return <PenyelarasStackablePage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'penyelaras_apel_a':
        return <PenyelarasAPELAPage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'penyelaras_apel_c':
        return <PenyelarasAPELCPage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      case 'penyelaras_apel_q':
        return <PenyelarasAPELQPage onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
      default:
        return <DirectorOverview onNavigateTab={setActiveTab} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 flex flex-col font-sans relative selection:bg-blue-500/30 selection:text-white">
      {/* Subtle Background Glow Spheres for Glass Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Top Header */}
      <Header onOpenNotifications={() => {}} onOpenQuickAdd={() => setIsQuickAddOpen(true)} />

      {/* Main Navigation Bar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6 relative z-10">
        {/* Dynamic View Switcher */}
        {activeTab === 'overview' && renderRoleSpecificPage()}
        {activeTab === 'psh-info' && <PSHInformationHub />}
        {activeTab === 'roles-hub' && <RolePagesHub onSelectRole={() => setActiveTab('overview')} />}
        {activeTab === 'tasks' && <TaskMonitoringHub onOpenQuickAdd={() => setIsQuickAddOpen(true)} />}
        {activeTab === 'analytics' && <PerformanceAnalytics />}
        {activeTab === 'fleksibel' && <BPFPortfolioManager />}
        {activeTab === 'apel' && <APELManagement />}
        {activeTab === 'governance' && <GovernanceRiskDecisions />}
        {activeTab === 'reports' && <ReportGenerator />}
      </main>

      {/* Footer */}
      <footer className="print:hidden border-t border-white/10 py-6 text-center text-xs text-slate-400 bg-slate-950/40 backdrop-blur-xl relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span>Pusat Pembelajaran Sepanjang Hayat (PPSH) · Universiti Pertahanan Nasional Malaysia</span>
          </div>
          <span className="font-mono text-[11px] text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
            Sistem Pemantauan Prestasi & Tugas v2.5 (2026-2028)
          </span>
        </div>
      </footer>

      {/* Quick Add Task Modal */}
      <QuickAddTaskModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
      />

      {/* Profile & Name Customizer Modal */}
      <UserProfileModal />
    </div>
  );
};

export default function App() {
  return (
    <PPSHProvider>
      <MainAppContent />
    </PPSHProvider>
  );
}
