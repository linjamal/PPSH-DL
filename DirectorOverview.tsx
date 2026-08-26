import React from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { 
  TrendingUp, 
  Award, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  Briefcase, 
  Users, 
  Zap, 
  Layers, 
  FileCheck,
  ChevronRight
} from 'lucide-react';

interface DirectorOverviewProps {
  onNavigateTab: (tab: any) => void;
  onOpenQuickAdd?: () => void;
}

export const DirectorOverview: React.FC<DirectorOverviewProps> = ({ onNavigateTab }) => {
  const { 
    directorWeightedScore, 
    overallTaskCompletionRate, 
    divisionMetrics, 
    kpis, 
    tasks, 
    directorDecisions,
    decisionGates,
    risks,
    setCurrentRoleId 
  } = usePPSH();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed' || t.progress === 100).length;
  const inProgressTasks = tasks.filter((t) => t.status === 'green' || t.status === 'amber').length;
  const redTasks = tasks.filter((t) => t.status === 'red' || t.isEscalated).length;

  const quickWins = tasks.filter((t) => t.isQuickWin);
  const quickWinsCompleted = quickWins.filter((t) => t.status === 'completed' || t.progress >= 90).length;

  const decisionsConfirmed = directorDecisions.filter((d) => d.status === 'Disahkan').length;

  return (
    <div className="space-y-6">
      
      {/* North Star & Strategic Banner - Frosted Glass Theme */}
      <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 shadow-2xl text-slate-100">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold backdrop-blur-md">
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              <span>NORTH STAR 2026 - 2028 · PELAN PELAKSANAAN 24 BULAN</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight drop-shadow-sm">
              Pusat Rujukan Pembelajaran Fleksibel & Pengiktirafan APEL UPNM
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              "Kecil tetapi siap, ukur setiap suku tahun, dan skala hanya selepas bukti rintis." Beroperasi sebagai satu portfolio bersepadu: penawaran fleksibel berpermintaan tinggi, laluan APEL patuh kualiti, dan model kewangan mampan menampung kos langsung.
            </p>
          </div>

          {/* Director Executive Score Gauge - Glowing Frosted Pill */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 flex flex-col items-center justify-center min-w-[210px] shrink-0 text-center shadow-xl">
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest">
              Indeks Kad Skor Pengarah
            </span>
            <div className="text-4xl font-extrabold text-blue-300 my-1 font-mono tracking-tight drop-shadow-[0_0_12px_rgba(147,197,253,0.5)]">
              {directorWeightedScore}%
            </div>
            <span className="text-[10px] font-semibold text-blue-200 px-2.5 py-0.5 bg-blue-500/30 rounded-full border border-blue-400/40">
              Wajaran 5 Dimensi Strategik
            </span>
          </div>
        </div>

        {/* Phase Timeline Trackers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                <span className="text-xs font-bold text-slate-100 uppercase tracking-wide">Fasa 1: Asas & Rintis (Q1-Q4)</span>
              </div>
              <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                Ogos 2026 - Julai 2027 · AKTIF
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Baseline, dasar & 6 SOP, latihan staf, pemetaan program, rintis berskala kecil, dan dashboard versi 1.
            </p>
          </div>

          <div className="bg-white/[0.02] backdrop-blur-sm rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500"></span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Fasa 2: Skala & Institusi (Q5-Q8)</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
                Ogos 2027 - Julai 2028 · PERANCANGAN
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Pengemukaan rasmi Senat/MQA, peluasan program, automasi aliran kerja, dan penjanaan pendapatan mampan.
            </p>
          </div>
        </div>
      </div>

      {/* Top 4 Core Metrics Card Row - Frosted Glass Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-lg hover:bg-white/[0.07] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kemajuan Tugas</span>
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/30">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">{overallTaskCompletionRate}%</span>
            <span className="text-xs text-slate-400">({completedTasks}/{totalTasks} siap)</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: `${overallTaskCompletionRate}%` }}></div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-lg hover:bg-white/[0.07] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">10 KPI Pusat</span>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">
              {kpis.filter((k) => k.status === 'green').length}/10
            </span>
            <span className="text-xs text-emerald-400 font-semibold">On-Track</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            1 Sederhana (APEL.Q), 0 Merah
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-lg hover:bg-white/[0.07] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kejayaan Pantas (Q1)</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">
              {quickWinsCompleted}/{quickWins.length}
            </span>
            <span className="text-xs text-amber-300 font-semibold">Quick Wins Sedia</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            1 Quick Win per Penyelaras Q1
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-lg hover:bg-white/[0.07] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Keputusan Pengarah</span>
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">
              {decisionsConfirmed}/6
            </span>
            <span className="text-xs text-purple-300 font-semibold">Telah Disahkan</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            Pelan Tindakan 30 Hari Pertama
          </p>
        </div>

      </div>

      {/* 2 Primary Divisions Overview: BPF vs APEL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Division 1: Bahagian Pembelajaran Fleksibel (BPF) */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 text-blue-300 flex items-center justify-center font-bold text-sm">
                BPF
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">
                  Bahagian Pembelajaran Fleksibel
                </h2>
                <p className="text-xs text-slate-400">
                  Ketua Bahagian: Dr. Ahmad Faizal · 3 Seksyen (ODL, WBL, Stackable)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentRoleId('ketua_bpf');
                onNavigateTab('overview');
              }}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 transition-all"
            >
              <span>Lihat Bahagian</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-5 space-y-4 flex-1">
            {/* 3 Subordinate Section mini badges */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Seksyen ODL</span>
                <span className="text-xs font-bold text-emerald-400">Audit 3 Program</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Seksyen WBL</span>
                <span className="text-xs font-bold text-emerald-400">3 Rakan Aktif</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Stackable</span>
                <span className="text-xs font-bold text-emerald-400">4 Modul Sedia</span>
              </div>
            </div>

            {/* Shared Deliverables Check */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-bold text-blue-300 uppercase tracking-widest">
                Deliverable Bersama BPF
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="font-medium text-slate-200">BPF-01 Portfolio Catalogue</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">85% Siap</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="font-medium text-slate-200">BPF-02 Flexible Learning Design Kit</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">60% Siap</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="font-medium text-slate-200">BPF-03 Participant Funnel Tracker</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-slate-300 border border-white/10">Q3 Sasaran</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 py-3.5 bg-white/5 border-t border-white/10 flex justify-between items-center text-xs">
            <span className="text-slate-400">Kadar Siap Tugas BPF:</span>
            <span className="font-mono font-bold text-blue-400">{divisionMetrics.bpf.completionRate}%</span>
          </div>
        </div>

        {/* Division 2: Bahagian APEL */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center font-bold text-sm">
                APEL
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">
                  Bahagian APEL & Pengiktirafan
                </h2>
                <p className="text-xs text-slate-400">
                  Ketua Bahagian: Dr. Siti Nurhaliza · 3 Seksyen (APEL.A/M, APEL.C, APEL.Q)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentRoleId('ketua_apel');
                onNavigateTab('overview');
              }}
              className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 transition-all"
            >
              <span>Lihat Bahagian</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-5 space-y-4 flex-1">
            {/* 3 Subordinate Section mini badges */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">APEL.A & M</span>
                <span className="text-xs font-bold text-emerald-400">28 Calon Klinik</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">APEL.C</span>
                <span className="text-xs font-bold text-emerald-400">11 Kes (100% SLA)</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">APEL.Q</span>
                <span className="text-xs font-bold text-amber-400">1 Program Dipilih</span>
              </div>
            </div>

            {/* Quality Controls Checklist (QA-01 - QA-06) */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-bold text-purple-300 uppercase tracking-widest">
                Kawalan Kualiti Wajib APEL (MQA Compliance)
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="font-medium text-slate-200">QA-01 Daftar Versi SOP & Borang</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Telah Disahkan</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="font-medium text-slate-200">QA-02 Pemisahan Fungsi Penasihat vs Penilai</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Dikuatkuasakan</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="font-medium text-slate-200">QA-04 Audit Sampel Fail Suku Tahunan</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">SLA 100% Patuh</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 py-3.5 bg-white/5 border-t border-white/10 flex justify-between items-center text-xs">
            <span className="text-slate-400">Kadar Pematuhan SLA APEL:</span>
            <span className="font-mono font-bold text-purple-400">96.4%</span>
          </div>
        </div>

      </div>

      {/* Kad Skor Pengarah (Weighted Score Breakdown Halaman 9) */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-7 border border-white/10 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">
              Kad Skor Pengarah: Matriks 5 Dimensi Wajaran
            </h2>
            <p className="text-xs text-slate-400">
              Pengiraan rasmi indeks pencapaian Pusat Pembelajaran Sepanjang Hayat UPNM
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('analytics')}
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1"
          >
            <span>Lihat Analitik Terperinci</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Wajaran 40%</span>
              <span className="text-xs font-mono font-bold text-white">82.5%</span>
            </div>
            <p className="text-xs font-semibold text-slate-100">Hasil Portfolio</p>
            <p className="text-[11px] text-slate-400 mt-1">ODL, WBL, Stackable, APEL</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Wajaran 20%</span>
              <span className="text-xs font-mono font-bold text-white">92.0%</span>
            </div>
            <p className="text-xs font-semibold text-slate-100">Kualiti & Pematuhan</p>
            <p className="text-[11px] text-slate-400 mt-1">SOP & Tiada Ketidakpatuhan</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Wajaran 15%</span>
              <span className="text-xs font-mono font-bold text-white">88.5%</span>
            </div>
            <p className="text-xs font-semibold text-slate-100">Pengalaman Calon</p>
            <p className="text-[11px] text-slate-400 mt-1">SLA, Kepuasan & Tamat</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] font-bold text-pink-400 uppercase tracking-wider">Wajaran 15%</span>
              <span className="text-xs font-mono font-bold text-white">85.0%</span>
            </div>
            <p className="text-xs font-semibold text-slate-100">Rakan & Kemampanan</p>
            <p className="text-[11px] text-slate-400 mt-1">Rakan Aktif & Kos-Pulih</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Wajaran 10%</span>
              <span className="text-xs font-mono font-bold text-white">80.0%</span>
            </div>
            <p className="text-xs font-semibold text-slate-100">Keupayaan Pasukan</p>
            <p className="text-[11px] text-slate-400 mt-1">Latihan, Pelapis & Dokumen</p>
          </div>
        </div>
      </div>

      {/* Strategic Decision Gateway (SCALE / FIX / STOP) Preview */}
      <div className="bg-white/5 backdrop-blur-xl text-slate-100 rounded-2xl p-6 sm:p-7 border border-white/10 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-white">
              Gerbang Keputusan Strategik (Product Gate Review)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('governance')}
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline"
          >
            Semua Gerbang & SOP →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-300 text-sm">SCALE</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">Lulus Fasa 2</span>
            </div>
            <p className="text-slate-300">Permintaan terbukti, KPI kualiti tercapai, pemilik akademik jelas, kos terkawal.</p>
            <span className="text-[10px] text-emerald-400 font-semibold block pt-1">Tindakan: Sediakan pelan skala Tahun 2 dan bajet.</span>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300 text-sm">FIX</span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">Pelan Pemulihan</span>
            </div>
            <p className="text-slate-300">Nilai strategik tinggi tetapi 1-2 KPI belum tercapai dan boleh dipulihkan.</p>
            <span className="text-[10px] text-amber-400 font-semibold block pt-1">Tindakan: Pelan pemulihan 90 hari dengan tarikh akhir.</span>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-300 text-sm">STOP / PAUSE</span>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-200 text-[10px] font-bold border border-rose-500/30">Alih Sumber</span>
            </div>
            <p className="text-slate-300">Tiada permintaan, risiko pematuhan tinggi, tiada pemilik akademik atau kos tidak munasabah.</p>
            <span className="text-[10px] text-rose-400 font-semibold block pt-1">Tindakan: Tutup/pause, dokumentasi pengajaran, alih sumber.</span>
          </div>
        </div>
      </div>

    </div>
  );
};
