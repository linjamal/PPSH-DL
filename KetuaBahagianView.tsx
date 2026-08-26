import React, { useState } from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  ArrowUpRight, 
  Layers, 
  GraduationCap, 
  FileCheck,
  Send,
  Plus
} from 'lucide-react';
import { RoleId } from '../../types/ppsh';

interface KetuaBahagianViewProps {
  onNavigateTab: (tab: any) => void;
  onOpenQuickAdd: () => void;
}

export const KetuaBahagianView: React.FC<KetuaBahagianViewProps> = ({ onNavigateTab, onOpenQuickAdd }) => {
  const { 
    currentUser, 
    roles, 
    setCurrentRoleId, 
    tasks, 
    kpis, 
    apelCandidates, 
    partners, 
    escalateTask 
  } = usePPSH();

  const isBPF = currentUser.id === 'ketua_bpf';
  const divisionId = isBPF ? 'bpf' : 'apel';

  const [escalateModalOpen, setEscalateModalOpen] = useState(false);
  const [selectedTaskToEscalate, setSelectedTaskToEscalate] = useState('');
  const [escalateReason, setEscalateReason] = useState('');

  // Subordinate roles
  const subordinateRoleIds = currentUser.subordinateRoleIds || [];
  const subordinateRoles = subordinateRoleIds.map((id) => roles[id]).filter(Boolean);

  // Division tasks
  const divisionTasks = tasks.filter((t) => t.divisionId === divisionId || subordinateRoleIds.includes(t.ownerRoleId));
  const completedTasks = divisionTasks.filter((t) => t.status === 'completed' || t.progress === 100).length;
  const totalTasks = divisionTasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Division KPIs
  const divisionKPIs = kpis.filter((k) => k.divisionId === divisionId || subordinateRoleIds.includes(k.ownerRoleId));

  const handleEscalateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTaskToEscalate && escalateReason.trim()) {
      escalateTask(selectedTaskToEscalate, escalateReason.trim());
      setEscalateModalOpen(false);
      setEscalateReason('');
      setSelectedTaskToEscalate('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Department Header Banner - Frosted Glass */}
      <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 text-slate-100 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold backdrop-blur-md">
              {isBPF ? <Layers className="w-3.5 h-3.5 text-blue-400" /> : <GraduationCap className="w-3.5 h-3.5 text-purple-400" />}
              <span>PAPAN PEMUKA KETUA BAHAGIAN · {currentUser.department}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight drop-shadow-sm">
              {currentUser.title}: {currentUser.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              {isBPF 
                ? 'Menyatukan ODL, WBL dan Stackable dalam satu portfolio bersepadu. Mengurus validasi pasaran, kit reka bentuk, dan funnel pendaftaran peserta.'
                : 'Mengurus pematuhan jaminan kualiti MQA, latihan & kalibrasi panel penilai, pematuhan SLA permohonan calon, serta integriti audit bukti APEL.'}
            </p>
          </div>

          {/* Quick Actions & Escalation Button */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setEscalateModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/30 text-xs font-semibold shadow-lg backdrop-blur-md flex items-center gap-2 transition-all duration-200"
            >
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Eskalasi Isu Merah (5 Hari)</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuickAdd}
              className="px-4 py-2 rounded-xl bg-blue-600/90 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 border border-blue-400/30 backdrop-blur-md flex items-center gap-2 transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
              <span>Tugasan Bahagian</span>
            </button>
          </div>
        </div>

        {/* Division Core Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10 text-center relative z-10">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Kadar Siap Tugas</span>
            <p className="text-2xl font-bold text-white font-mono mt-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{completionRate}%</p>
            <span className="text-[10px] text-slate-400">{completedTasks}/{totalTasks} Selesai</span>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Penyelaras Seksyen</span>
            <p className="text-2xl font-bold text-blue-300 font-mono mt-1 drop-shadow-[0_0_10px_rgba(147,197,253,0.5)]">{subordinateRoles.length}</p>
            <span className="text-[10px] text-slate-400">3 Seksyen Teras</span>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">KPI On-Track</span>
            <p className="text-2xl font-bold text-emerald-300 font-mono mt-1 drop-shadow-[0_0_10px_rgba(110,231,183,0.5)]">
              {divisionKPIs.filter((k) => k.status === 'green').length}/{divisionKPIs.length}
            </p>
            <span className="text-[10px] text-slate-400">Status Hijau</span>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              {isBPF ? 'Rakan Industri Aktif' : 'Pematuhan SLA Kes'}
            </span>
            <p className="text-2xl font-bold text-purple-300 font-mono mt-1 drop-shadow-[0_0_10px_rgba(216,180,254,0.5)]">
              {isBPF ? partners.filter((p) => p.hasActiveEngagement).length : '96.4%'}
            </p>
            <span className="text-[10px] text-slate-400">{isBPF ? 'Aktiviti dlm 12 Bulan' : 'Dalam SLA'}</span>
          </div>
        </div>
      </div>

      {/* 3 Subordinate Section Coordinators Cards */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-400" />
            <span>Prestasi 3 Penyelaras Seksyen di bawah {currentUser.title}</span>
          </h2>
          <span className="text-xs text-slate-400">
            Klik penyelaras untuk bertukar ke paparan khusus
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subordinateRoles.map((role) => {
            const roleTasks = tasks.filter((t) => t.ownerRoleId === role.id);
            const roleCompleted = roleTasks.filter((t) => t.status === 'completed' || t.progress === 100).length;
            const roleKPI = kpis.find((k) => k.ownerRoleId === role.id);

            return (
              <div 
                key={role.id}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-xl flex flex-col justify-between hover:bg-white/[0.08] hover:border-white/20 transition-all cursor-pointer group"
                onClick={() => {
                  setCurrentRoleId(role.id as RoleId);
                  onNavigateTab('overview');
                }}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl p-2 rounded-xl bg-white/5 border border-white/10">{role.avatar}</span>
                      <div>
                        <h3 className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">{role.name}</h3>
                        <p className="text-[11px] text-blue-400 font-semibold">{role.badge}</p>
                      </div>
                    </div>
                    <span className="p-1.5 rounded-lg bg-white/5 text-slate-400 group-hover:text-white group-hover:bg-white/10 transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="mt-4 p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">KPI Utama:</span>
                      <span className="font-bold text-slate-200">[{roleKPI?.code}] {roleKPI?.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Pencapaian Semasa:</span>
                      <span className="font-mono font-bold text-emerald-400">{roleKPI?.currentActual}</span>
                    </div>
                  </div>

                  {/* Task progress bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400">Kemajuan Tugasan:</span>
                      <span className="font-mono font-bold text-slate-200">
                        {roleCompleted}/{roleTasks.length} ({roleTasks.length > 0 ? Math.round((roleCompleted / roleTasks.length) * 100) : 0}%)
                      </span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-blue-500 h-full rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" 
                        style={{ width: `${roleTasks.length > 0 ? (roleCompleted / roleTasks.length) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-[11px] text-slate-400">
                  <span>1 Quick Win Q1 Aktif</span>
                  <span className="text-blue-400 font-semibold group-hover:underline">
                    Buka Dashboard →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shared Deliverables / QA Matrix Section */}
      {isBPF ? (
        /* BPF Specific: BPF-01, BPF-02, BPF-03 & Course/Partner Highlights */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-blue-400" />
                <span>3 Deliverable Bersama Bahagian (BPF)</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('fleksibel')}
                className="text-xs text-blue-400 hover:underline font-semibold"
              >
                Urus Portfolio →
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white">BPF-01 Portfolio Catalogue</h3>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Katalog semua penawaran, status kelulusan, sasaran pasaran, harga dan pemilik.
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    85% Siap
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white">BPF-02 Flexible Learning Design Kit</h3>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Template market validation, business case, reka bentuk, penilaian & post-review.
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    60% Siap
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white">BPF-03 Funnel Peserta</h3>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Prospek → Permohonan → Enrolmen → Tamat dipantau bagi setiap penawaran.
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-slate-300 border border-white/10">
                    Q3 Integrasi
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Active Partners Box */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <span>Rakan Industri Aktif (Syarat Aktiviti Nyata 12 Bulan)</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('fleksibel')}
                className="text-xs text-emerald-400 hover:underline font-semibold"
              >
                Semua Rakan →
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {partners.slice(0, 3).map((p) => (
                <div key={p.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-white">{p.partnerName}</p>
                    <p className="text-[11px] text-slate-400">{p.sector} · {p.type}</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    p.hasActiveEngagement 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* APEL Specific: QA Controls QA-01 to QA-06 & Candidate SLA Pipeline */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-purple-400" />
                <span>Kawalan Kualiti Wajib APEL (QA-01 hingga QA-06)</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('apel')}
                className="text-xs text-purple-400 hover:underline font-semibold"
              >
                Pematuhan MQA →
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-medium text-slate-200">QA-01 Satu daftar versi dasar, SOP, borang & rubrik</span>
                <span className="text-[10px] font-bold text-emerald-400">Patuh (v1.2)</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-medium text-slate-200">QA-02 Pemisahan fungsi penasihat, penilai & pengesah</span>
                <span className="text-[10px] font-bold text-emerald-400">Berkuatkuasa</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-medium text-slate-200">QA-03 Latihan & kalibrasi panel penilai tahunan</span>
                <span className="text-[10px] font-bold text-emerald-400">18 Penilai Dilatih</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="font-medium text-slate-200">QA-04 Audit sampel fail: bukti, rasional keputusan & SLA</span>
                <span className="text-[10px] font-bold text-emerald-400">Selesai Q1</span>
              </div>
            </div>
          </div>

          {/* Candidate SLA Pipeline */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Pemantauan SLA Kes Calon APEL Semasa</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('apel')}
                className="text-xs text-amber-400 hover:underline font-semibold"
              >
                Log Semua Kes →
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {apelCandidates.slice(0, 3).map((c) => (
                <div key={c.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{c.candidateName}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/10 border border-white/10 font-mono text-slate-300">{c.type}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{c.stage} · {c.daysInProcess} hari dalam proses</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    c.slaStatus === 'Dalam SLA'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {c.slaStatus}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Escalation Modal - Frosted Glass */}
      {escalateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-slate-900/90 rounded-2xl border border-white/15 shadow-2xl max-w-lg w-full p-6 space-y-4 backdrop-blur-2xl text-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-400">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-base font-bold text-white">
                  Eskalasi Isu Merah / Sekatan (Red Flag 5 Hari)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEscalateModalOpen(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Mengikut tatacara operasi PPSH, sebarang sekatan kritikal atau kelewatan melebihi 5 hari bekerja hendaklah dieskalasikan kepada Pengarah / Ketua Bahagian untuk tindakan penyelesaian segera.
            </p>

            <form onSubmit={handleEscalateSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Pilih Tugasan Terlibat
                </label>
                <select
                  value={selectedTaskToEscalate}
                  onChange={(e) => setSelectedTaskToEscalate(e.target.value)}
                  required
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                >
                  <option value="" className="bg-slate-900 text-white">-- Pilih Tugasan Yang Disekat --</option>
                  {divisionTasks.map((t) => (
                    <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                      [{t.code || t.quarter}] {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Punca Sekatan & Bantuan Diperlukan (Justifikasi)
                </label>
                <textarea
                  value={escalateReason}
                  onChange={(e) => setEscalateReason(e.target.value)}
                  required
                  rows={3}
                  placeholder="Contoh: Menunggu kelulusan semakan dekan fakulti melebihi 7 hari bekerja. Perlu intervensi Pengarah."
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEscalateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold flex items-center gap-1.5 shadow-lg shadow-rose-600/30"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Hantar Eskalasi Segera</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
