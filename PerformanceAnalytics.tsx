import React, { useState } from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  PieChart, 
  Activity, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Edit3, 
  Layers, 
  Users, 
  Check, 
  X,
  Clock,
  Sparkles
} from 'lucide-react';
import { StrategicKPI, RAGStatus } from '../../types/ppsh';

export const PerformanceAnalytics: React.FC = () => {
  const { 
    kpis, 
    directorWeightedScore, 
    divisionMetrics, 
    roles, 
    partners, 
    apelCandidates,
    updateKPI 
  } = usePPSH();

  const [editingKpiCode, setEditingKpiCode] = useState<string | null>(null);
  const [actualInput, setActualInput] = useState('');
  const [statusInput, setStatusInput] = useState<RAGStatus>('green');
  const [evidenceInput, setEvidenceInput] = useState('');
  const [filterDivision, setFilterDivision] = useState<string>('all');

  const filteredKpis = kpis.filter((k) => filterDivision === 'all' || k.divisionId === filterDivision);

  const startEditKPI = (kpi: StrategicKPI) => {
    setEditingKpiCode(kpi.code);
    setActualInput(kpi.currentActual);
    setStatusInput(kpi.status);
    setEvidenceInput(kpi.evidenceProof);
  };

  const saveEditKPI = (code: string) => {
    updateKPI(code, {
      currentActual: actualInput,
      status: statusInput,
      evidenceProof: evidenceInput,
    });
    setEditingKpiCode(null);
  };

  // APEL SLA stats
  const totalCases = apelCandidates.length;
  const inSlaCases = apelCandidates.filter((c) => c.slaStatus === 'Dalam SLA' || c.slaStatus === 'Hampir Tamat').length;
  const slaPercentage = totalCases > 0 ? Math.round((inSlaCases / totalCases) * 100) : 100;

  // Active Partners stats
  const activePartnersCount = partners.filter((p) => p.hasActiveEngagement).length;
  const totalPartners = partners.length;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-500" />
            <span>Analitik Prestasi Masa Nyata & Kad Skor Pengarah</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Pemantauan 10 KPI teras organisasi mengikut wajaran kad skor rasmi (Halaman 4 & 9).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={filterDivision}
            onChange={(e) => setFilterDivision(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
          >
            <option value="all">Semua 10 KPI Pusat</option>
            <option value="pusat">Pusat / Tadbir Urus</option>
            <option value="bpf">Bahagian Pembelajaran Fleksibel (BPF)</option>
            <option value="apel">Bahagian APEL</option>
          </select>
        </div>
      </div>

      {/* Kad Skor Pengarah (Weighted Breakdown) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 shadow-xl text-white space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-400 text-xs font-bold font-mono uppercase mb-1">
              Kad Skor Pengarah UPNM
            </div>
            <h2 className="text-xl font-bold">Indeks Prestasi Keseluruhan Pusat</h2>
            <p className="text-xs text-slate-300">Pengiraan berwajaran mengikut 5 Dimensi Strategik Pengurusan</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-slate-400 font-semibold block">Skor Komposit Semasa</span>
              <span className="text-3xl font-extrabold text-emerald-400 font-mono">{directorWeightedScore}%</span>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center font-bold text-xs bg-emerald-950">
              G1-K1
            </div>
          </div>
        </div>

        {/* 5 Dimensions Meter Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
          
          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="flex justify-between font-semibold">
              <span className="text-emerald-400">Hasil Portfolio (40%)</span>
              <span className="font-mono">82.5%</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '82.5%' }}></div>
            </div>
            <p className="text-[11px] text-slate-400">Pencapaian ODL, WBL, Stackable & APEL mengikut scorecard.</p>
          </div>

          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="flex justify-between font-semibold">
              <span className="text-sky-400">Kualiti & Pematuhan (20%)</span>
              <span className="font-mono">92.0%</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-sky-500 h-full rounded-full" style={{ width: '92%' }}></div>
            </div>
            <p className="text-[11px] text-slate-400">Tiada ketidakpatuhan kritikal berulang; audit ditutup tepat masa.</p>
          </div>

          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="flex justify-between font-semibold">
              <span className="text-indigo-400">Pengalaman Peserta (15%)</span>
              <span className="font-mono">88.5%</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: '88.5%' }}></div>
            </div>
            <p className="text-[11px] text-slate-400">SLA, kepuasan calon, rekod aduan sifar tertunggak.</p>
          </div>

          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="flex justify-between font-semibold">
              <span className="text-purple-400">Rakan & Kemampanan (15%)</span>
              <span className="font-mono">85.0%</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-[11px] text-slate-400">Rakan aktif 12 bulan, business case & sasaran kos-pulih.</p>
          </div>

          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="flex justify-between font-semibold">
              <span className="text-amber-400">Keupayaan Pasukan (10%)</span>
              <span className="font-mono">80.0%</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '80%' }}></div>
            </div>
            <p className="text-[11px] text-slate-400">Latihan staf, pelapis, dokumentasi & silang kolaborasi.</p>
          </div>

        </div>
      </div>

      {/* 2 Special Gauges: Active Partners & SLA Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Active Partners Gauge */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-500" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                KPI M1: Definisi Rakan Industri Aktif
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {activePartnersCount}/{totalPartners} Rakan Aktif
            </span>
          </div>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700/30 border border-slate-200 dark:border-slate-600 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>Definisi Rasmi UPNM:</strong> Rakan yang melaksanakan sekurang-kurangnya satu aktiviti nyata dalam 12 bulan: pembangunan kurikulum, tempat WBL, kepakaran, penajaan, pengambilan peserta atau pengesahan industri. <em>MoU tanpa aktiviti tidak dikira.</em>
          </div>

          <div className="space-y-2 text-xs">
            {partners.map((partner) => (
              <div key={partner.id} className="flex items-center justify-between p-2 rounded bg-slate-50 dark:bg-slate-700/20">
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{partner.partnerName}</span>
                  <span className="text-[10px] text-slate-400 block">{partner.sector} · {partner.type}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  partner.hasActiveEngagement 
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' 
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}>
                  {partner.hasActiveEngagement ? '✓ Aktif 12 Bulan' : '✕ Tidak Aktif (MoU Sahaja)'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* SLA & Quality Gauge */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-500" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                KPI Q1 & A2: Pematuhan SLA Piagam Pelanggan
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
              {slaPercentage}% Patuh SLA
            </span>
          </div>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700/30 border border-slate-200 dark:border-slate-600 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>Standard SLA:</strong> Pemprosesan APEL.C had maksimum 21 hari bekerja; APEL.A saringan & bimbingan 14 hari; Maklum balas aduan ditutup dalam 10 hari bekerja.
          </div>

          <div className="space-y-2 text-xs">
            {apelCandidates.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-2 rounded bg-slate-50 dark:bg-slate-700/20">
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{c.candidateName}</span>
                  <span className="text-[10px] text-slate-400 block">{c.type} · {c.stage} ({c.daysInProcess}/{c.slaMaxDays} hari)</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  c.slaStatus === 'Dalam SLA'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                }`}>
                  {c.slaStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Complete 10 Strategic KPIs Matrix Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-500" />
            <span>Matriks 10 KPI Pusat (Sasaran Minimum Dua Tahun: 2026-2028)</span>
          </h2>
          <span className="text-xs text-slate-400">
            Baseline direkodkan Q1. Sasaran tidak boleh diturunkan tanpa keputusan semakan strategik.
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Kod KPI</th>
                <th className="px-4 py-3">Bidang / Pemilik</th>
                <th className="px-4 py-3">Sasaran Tahun 1 (Rintis)</th>
                <th className="px-4 py-3">Sasaran Tahun 2 (Skala)</th>
                <th className="px-4 py-3">Pencapaian Semasa</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
              {filteredKpis.map((kpi) => {
                const isEditing = editingKpiCode === kpi.code;
                const ownerRole = roles[kpi.ownerRoleId] || roles.pengarah;

                return (
                  <tr key={kpi.code} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="px-2 py-1 rounded font-mono font-bold bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs">
                        {kpi.code}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 max-w-xs">
                      <div className="font-bold text-slate-900 dark:text-white">{kpi.title}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <span>{ownerRole.avatar}</span>
                        <span>{ownerRole.badge}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 max-w-xs text-[11px] text-slate-600 dark:text-slate-300">
                      {kpi.targetYear1}
                    </td>

                    <td className="px-4 py-3.5 max-w-xs text-[11px] text-slate-600 dark:text-slate-300">
                      {kpi.targetYear2}
                    </td>

                    <td className="px-4 py-3.5 max-w-sm">
                      {!isEditing ? (
                        <div>
                          <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400 block text-xs">
                            {kpi.currentActual}
                          </span>
                          <span className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                            Bukti: {kpi.evidenceProof}
                          </span>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            value={actualInput}
                            onChange={(e) => setActualInput(e.target.value)}
                            className="w-full p-1.5 text-xs rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                          />
                          <input
                            type="text"
                            value={evidenceInput}
                            onChange={(e) => setEvidenceInput(e.target.value)}
                            placeholder="Catatan bukti dokumen..."
                            className="w-full p-1 text-[11px] rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                          />
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {!isEditing ? (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          kpi.status === 'green'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : kpi.status === 'amber'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}>
                          {kpi.status === 'green' && '● Hijau'}
                          {kpi.status === 'amber' && '▲ Kuning'}
                          {kpi.status === 'red' && '■ Merah'}
                        </span>
                      ) : (
                        <select
                          value={statusInput}
                          onChange={(e) => setStatusInput(e.target.value as RAGStatus)}
                          className="p-1 text-xs rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                        >
                          <option value="green">Hijau</option>
                          <option value="amber">Kuning</option>
                          <option value="red">Merah</option>
                        </select>
                      )}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap text-right">
                      {!isEditing ? (
                        <button
                          type="button"
                          onClick={() => startEditKPI(kpi)}
                          className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-white rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                          title="Kemaskini Pencapaian"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      ) : (
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => saveEditKPI(kpi.code)}
                            className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded shadow"
                            title="Simpan"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingKpiCode(null)}
                            className="p-1.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded"
                            title="Batal"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
