import React, { useState } from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { 
  CheckSquare, 
  TrendingUp, 
  Award, 
  UploadCloud, 
  Clock, 
  AlertTriangle, 
  FileText, 
  CheckCircle,
  ExternalLink,
  Plus,
  Send,
  Zap
} from 'lucide-react';
import { TaskItem, RAGStatus } from '../../types/ppsh';

interface PenyelarasViewProps {
  onNavigateTab: (tab: any) => void;
  onOpenQuickAdd: () => void;
}

export const PenyelarasView: React.FC<PenyelarasViewProps> = ({ onNavigateTab, onOpenQuickAdd }) => {
  const { 
    currentUser, 
    tasks, 
    kpis, 
    updateTask, 
  } = usePPSH();

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [evidenceInput, setEvidenceInput] = useState('');
  const [progressInput, setProgressInput] = useState<number>(0);
  const [statusInput, setStatusInput] = useState<RAGStatus>('green');

  // Filter items specifically owned by this coordinator
  const myTasks = tasks.filter((t) => t.ownerRoleId === currentUser.id);
  const myKpis = kpis.filter((k) => k.ownerRoleId === currentUser.id || currentUser.kpiCodes.includes(k.code));
  const primaryKPI = myKpis[0] || kpis[0];

  const completedCount = myTasks.filter((t) => t.status === 'completed' || t.progress === 100).length;
  const totalCount = myTasks.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const quickWinTask = myTasks.find((t) => t.isQuickWin);

  const openTaskEdit = (task: TaskItem) => {
    setEditingTaskId(task.id);
    setEvidenceInput(task.evidenceSubmitted || '');
    setProgressInput(task.progress);
    setStatusInput(task.status);
  };

  const saveTaskEdit = (taskId: string) => {
    updateTask(taskId, {
      evidenceSubmitted: evidenceInput,
      progress: progressInput,
      status: progressInput === 100 ? 'completed' : statusInput,
    });
    setEditingTaskId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Coordinator Persona Header - Frosted Glass */}
      <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 text-slate-100 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
              <span className="text-base">{currentUser.avatar}</span>
              <span>PAPAN PEMUKA PENYELARAS SEKSYEN · {currentUser.badge}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight drop-shadow-sm">
              {currentUser.title}: {currentUser.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Pemilik hasil, integriti data KPI, kawalan risiko dan bukti dokumen rasmi bagi seksyen. Menghasilkan laporan satu halaman bulanan kepada Ketua Bahagian & Pengarah.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateTab('reports')}
              className="px-4 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 border border-indigo-500/30 text-xs font-semibold shadow-lg backdrop-blur-md flex items-center gap-2 transition-all duration-200"
            >
              <FileText className="w-4 h-4 text-indigo-400" />
              <span>Jana Laporan 1 Halaman</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuickAdd}
              className="px-4 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-500/20 border border-emerald-400/30 backdrop-blur-md flex items-center gap-2 transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Tugasan</span>
            </button>
          </div>
        </div>

        {/* Responsibilities list */}
        <div className="mt-6 pt-6 border-t border-white/10 relative z-10">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest block mb-2.5">
            Tanggungjawab Utama Seksyen:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-300">
            {currentUser.responsibilities.map((resp, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1 shrink-0 shadow-[0_0_6px_rgba(52,211,153,0.8)]"></span>
                <span className="leading-snug">{resp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPI & Quick Win Spotlight Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Primary KPI Card */}
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold font-mono">
                KPI [{primaryKPI.code}]
              </span>
              <h2 className="text-base font-bold text-white">
                {primaryKPI.title}
              </h2>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
              primaryKPI.status === 'green' 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
            }`}>
              {primaryKPI.status === 'green' ? 'Prestasi On-Track' : 'Perlu Pemantauan'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-white/5 border border-white/5 text-xs">
            <div>
              <span className="text-slate-400 block font-semibold">Sasaran Tahun 1 (Asas/Rintis)</span>
              <p className="font-bold text-slate-100 mt-1">{primaryKPI.targetYear1}</p>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Sasaran Tahun 2 (Skala)</span>
              <p className="font-bold text-slate-100 mt-1">{primaryKPI.targetYear2}</p>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Pencapaian Semasa (Aktif)</span>
              <p className="font-bold text-emerald-400 mt-1 font-mono text-sm">{primaryKPI.currentActual}</p>
            </div>
          </div>

          <div className="text-xs space-y-1.5">
            <span className="font-semibold text-slate-300">Bukti / Dokumen Mandatori:</span>
            <p className="text-slate-300 bg-white/5 p-3 rounded-xl border border-white/5">
              {primaryKPI.evidenceProof}
            </p>
          </div>
        </div>

        {/* Quick Win Q1 Highlight */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-7 border border-white/10 shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 font-bold">
                <Zap className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                Quick Win Q1 Seksyen
              </span>
            </div>
            {quickWinTask ? (
              <>
                <h3 className="text-sm font-bold text-white leading-snug">
                  {quickWinTask.title}
                </h3>
                <p className="text-xs text-slate-300">
                  {quickWinTask.description}
                </p>
                <div className="pt-2">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Kemajuan:</span>
                    <span className="font-mono font-bold text-amber-300">{quickWinTask.progress}%</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full shadow-[0_0_8px_rgba(251,191,36,0.6)]" style={{ width: `${quickWinTask.progress}%` }}></div>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-400">Tiada quick win ditetapkan.</p>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-xs relative z-10">
            <span className="text-slate-400">Tarikh Akhir:</span>
            <span className="font-mono font-bold text-slate-200">{quickWinTask?.targetDate || 'Q1 2026'}</span>
          </div>
        </div>

      </div>

      {/* Task Execution Checklist & Evidence Upload */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-400" />
              <span>Senarai Tugas & Bukti Pencapaian ({myTasks.length} Tugasan)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Sila kemaskini peratus kemajuan dan catatan bukti dokumen bagi setiap gerbang suku tahun.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-slate-200 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
            {completedCount}/{totalCount} Siap ({completionPercentage}%)
          </span>
        </div>

        <div className="divide-y divide-white/10">
          {myTasks.map((task) => {
            const isEditing = editingTaskId === task.id;
            return (
              <div key={task.id} className="py-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-white/10 text-slate-200 border border-white/10">
                      {task.quarter}
                    </span>
                    <div>
                      <h3 className="text-xs font-bold text-white">{task.title}</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">{task.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      task.status === 'completed' 
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : task.status === 'green'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                        : task.status === 'amber'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                    }`}>
                      {task.status === 'completed' ? 'Selesai' : `${task.progress}% Siap`}
                    </span>
                    
                    {!isEditing ? (
                      <button
                        type="button"
                        onClick={() => openTaskEdit(task)}
                        className="px-3 py-1 text-xs rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-medium border border-white/10 transition-all"
                      >
                        Kemaskini Bukti
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => saveTaskEdit(task.id)}
                        className="px-3 py-1 text-xs rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium shadow"
                      >
                        Simpan
                      </button>
                    )}
                  </div>
                </div>

                {/* Evidence Proof Box */}
                <div className="text-xs pl-0 sm:pl-8">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-2">
                    <div className="flex justify-between items-center text-[11px] text-slate-400">
                      <span>Syarat Bukti: {task.evidenceRequired}</span>
                      <span>Tarikh Sasaran: {task.targetDate}</span>
                    </div>

                    {!isEditing ? (
                      <div className="text-slate-300 flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          {task.evidenceSubmitted || <span className="italic text-slate-500">Belum ada catatan bukti dihantar. Klik Kemaskini Bukti untuk menambah rekod.</span>}
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2.5 pt-1">
                        <textarea
                          value={evidenceInput}
                          onChange={(e) => setEvidenceInput(e.target.value)}
                          placeholder="Catatkan status pelaksanaan dan rujukan fail dokumen bukti di sini..."
                          rows={2}
                          className="w-full p-2.5 text-xs rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                        />
                        <div className="flex flex-wrap items-center gap-4">
                          <div className="flex items-center gap-2">
                            <label className="text-[11px] font-semibold text-slate-300">Kemajuan (%):</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={progressInput}
                              onChange={(e) => setProgressInput(Number(e.target.value))}
                              className="w-16 p-1.5 text-xs rounded-xl border border-white/15 bg-white/5 text-white text-center font-mono font-bold"
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            <label className="text-[11px] font-semibold text-slate-300">Status RAG:</label>
                            <select
                              value={statusInput}
                              onChange={(e) => setStatusInput(e.target.value as RAGStatus)}
                              className="p-1.5 text-xs rounded-xl border border-white/15 bg-white/5 text-white"
                            >
                              <option value="green" className="bg-slate-900 text-white">Hijau (On-Track)</option>
                              <option value="amber" className="bg-slate-900 text-white">Kuning (Berisiko)</option>
                              <option value="red" className="bg-slate-900 text-white">Merah (Disekat)</option>
                              <option value="completed" className="bg-slate-900 text-white">Selesai (100%)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
