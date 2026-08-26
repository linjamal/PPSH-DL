import React, { useState } from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { 
  ShieldAlert, 
  CheckSquare, 
  Calendar, 
  Award, 
  AlertTriangle, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  FileCheck,
  Zap,
  Edit2,
  Check
} from 'lucide-react';
import { RiskItem, DirectorDecisionD, CoreSOP, DecisionGatewayItem } from '../../types/ppsh';

export const GovernanceRiskDecisions: React.FC = () => {
  const { 
    directorDecisions, 
    updateDirectorDecision, 
    coreSOPs, 
    decisionGates, 
    risks, 
    updateRisk,
    roles 
  } = usePPSH();

  const [activeSection, setActiveSection] = useState<'90days' | 'd1d6' | 'sops' | 'gates' | 'risks'>('90days');

  // Edit risk state
  const [editingRiskCode, setEditingRiskCode] = useState<string | null>(null);
  const [riskStatusInput, setRiskStatusInput] = useState<'Aktif' | 'Terkawal' | 'Selesai'>('Aktif');
  const [residualInput, setResidualInput] = useState<'Tinggi' | 'Sederhana' | 'Rendah'>('Sederhana');

  const saveRiskEdit = (code: string) => {
    updateRisk(code, {
      status: riskStatusInput,
      residualRisk: residualInput,
    });
    setEditingRiskCode(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner - Frosted Glass */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-2.5 backdrop-blur-md">
              <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" />
              <span>TADBIR URUS, GERBANG KEPUTUSAN & PENGURUSAN RISIKO</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-sm">
              Pelan 90 Hari, 6 Keputusan Pengarah & Daftar Risiko (R1-R8)
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed mt-1">
              "Mengurangkan risiko tahun pertama, memastikan setiap penawaran mempunyai pemilik akademik, model kos, dan mekanisme jaminan kualiti."
            </p>
          </div>
        </div>

        {/* Section Switcher Tabs */}
        <div className="flex space-x-2 mt-6 pt-4 border-t border-white/10 overflow-x-auto relative z-10">
          {[
            { id: '90days', label: 'Pelan 90 Hari Pertama', icon: Calendar },
            { id: 'd1d6', label: 'Keputusan 30 Hari Pengarah (D1-D6)', icon: CheckSquare },
            { id: 'sops', label: '6 SOP Teras Pusat', icon: BookOpen },
            { id: 'gates', label: 'Gerbang Keputusan (Scale/Fix/Stop)', icon: Award },
            { id: 'risks', label: 'Daftar Risiko Strategik (R1-R8)', icon: AlertTriangle },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 border border-emerald-400/30 font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: 90-Day Immediate Plan (Halaman 11) */}
      {activeSection === '90days' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white">
              Pelan 90 Hari Pertama Pelaksanaan (Halaman 11)
            </h2>
            <p className="text-xs text-slate-400">
              Garis masa tindakan kritikal bagi mengukuhkan mandat, memilih quick wins dan memulakan tadbir urus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Days 1-30 */}
            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  HARI 1 - 30
                </span>
                <span className="text-emerald-400 font-bold text-xs">✓ Selesai</span>
              </div>
              <h3 className="font-bold text-xs text-white">Sahkan Mandat & Audit Kesiapsiagaan</h3>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>Sahkan mandat & struktur kerja (Piagam Pusat & Kalendar Q1-Q8).</li>
                <li>Audit portfolio & pematuhan sedia ada (Jurang ODL/WBL/APEL).</li>
                <li>Lantik Data Owner & Deputy bagi setiap seksyen.</li>
              </ul>
              <div className="pt-3 border-t border-white/10 text-[11px] text-slate-400">
                Pemilik: Pengarah + 2 Ketua + 6 Penyelaras
              </div>
            </div>

            {/* Days 31-60 */}
            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  HARI 31 - 60
                </span>
                <span className="text-blue-400 font-bold text-xs">● Aktif</span>
              </div>
              <h3 className="font-bold text-xs text-white">Pilih Quick Wins & Bina Governance</h3>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>1 Quick Win setiap seksyen: skop, peserta, jadual & bukti siap.</li>
                <li>6 SOP teras draf, Risk register & Decision log.</li>
                <li>Pengaktifan Dashboard Versi 1.</li>
              </ul>
              <div className="pt-3 border-t border-white/10 text-[11px] text-slate-400">
                Pemilik: Pengarah + 2 Ketua Bahagian
              </div>
            </div>

            {/* Days 61-90 */}
            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  HARI 61 - 90
                </span>
                <span className="text-purple-400 font-bold text-xs">○ Sedia</span>
              </div>
              <h3 className="font-bold text-xs text-white">Aktifkan Rakan, Fakulti & Q1 Review</h3>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>Pemilik akademik; 3-5 rakan sasaran; sesi clinic reka bentuk.</li>
                <li>Q1 Strategic Review: Status RAG, penyelesaian isu merah.</li>
                <li>Pelarasan sasaran & kelulusan pelan Q2.</li>
              </ul>
              <div className="pt-3 border-t border-white/10 text-[11px] text-slate-400">
                Pemilik: Pengarah + Penyelaras
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SECTION 2: D1 - D6 Director Decisions (Halaman 11-12) */}
      {activeSection === 'd1d6' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-4">
          <div>
            <h2 className="text-base font-bold text-white">
              Keputusan yang Perlu Dibuat oleh Pengarah dalam 30 Hari (D1 - D6)
            </h2>
            <p className="text-xs text-slate-400">
              6 ketetapan dasar mandatori Pengarah Pusat Pembelajaran Sepanjang Hayat UPNM.
            </p>
          </div>

          <div className="divide-y divide-white/10 text-xs">
            {directorDecisions.map((d) => (
              <div key={d.code} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-3">
                  <span className="px-2.5 py-1 rounded-full font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs shrink-0 mt-0.5">
                    {d.code}
                  </span>
                  <div>
                    <h3 className="font-bold text-white text-xs">{d.title}</h3>
                    <p className="text-slate-300 mt-0.5">{d.description}</p>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-1">
                      Output Dokumen: {d.outputDoc}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <select
                    value={d.status}
                    onChange={(e) => updateDirectorDecision(d.code, { status: e.target.value as any })}
                    className="p-2 rounded-xl text-xs border border-white/15 bg-white/5 text-white font-semibold backdrop-blur-md"
                  >
                    <option value="Disahkan" className="bg-slate-900 text-white">Disahkan</option>
                    <option value="Dalam Tindakan" className="bg-slate-900 text-white">Dalam Tindakan</option>
                    <option value="Menunggu Input" className="bg-slate-900 text-white">Menunggu Input</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: 6 Core SOPs (Halaman 11) */}
      {activeSection === 'sops' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-4">
          <div>
            <h2 className="text-base font-bold text-white">
              Enam SOP Teras Pusat Pembelajaran Sepanjang Hayat (Q2 Pelaksanaan)
            </h2>
            <p className="text-xs text-slate-400">
              Manual prosedur operasi standard bagi memastikan keseragaman, tadbir urus dan pematuhan MQA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {coreSOPs.map((sop) => (
              <div key={sop.id} className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-2">
                <div className="flex justify-between items-start">
                  <span className="font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/10">
                    {sop.code} · v{sop.version}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                    sop.status === 'Diluluskan' 
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                  }`}>
                    {sop.status}
                  </span>
                </div>

                <h3 className="font-bold text-white text-xs">{sop.title}</h3>
                <p className="text-slate-300 text-[11px] leading-relaxed">{sop.summary}</p>

                <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Pemilik: {roles[sop.ownerRoleId]?.badge}</span>
                  {sop.approvedDate && <span>Tarikh Lulus: {sop.approvedDate}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: Decision Gates (Scale / Fix / Stop) */}
      {activeSection === 'gates' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-4">
          <div>
            <h2 className="text-base font-bold text-white">
              Gerbang Keputusan Akhir Tahun 1 & Fasa Skala (Scale / Fix / Stop)
            </h2>
            <p className="text-xs text-slate-400">
              Kriteria wajib bagi pelepasan sumber dan kenaikan skala inisiatif pada Tahun 2.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            {decisionGates.map((g) => (
              <div key={g.id} className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono font-bold text-[10px] text-emerald-400 uppercase tracking-wider">{g.quarter} · {g.category} GATE</span>
                    <h3 className="font-bold text-white text-sm mt-0.5">{g.title}</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-xs">
                    {g.status}
                  </span>
                </div>

                <p className="text-slate-300">{g.description}</p>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-semibold text-white block">Kriteria Wajib Melepasi Gerbang:</span>
                  <span className="text-slate-300 mt-1 block">{g.mandatoryCriteria}</span>
                </div>

                <div className="pt-2 flex justify-between items-center text-[11px] text-slate-400">
                  <span>Pelan Tindakan: {g.actionPlan}</span>
                  <span>Diputuskan oleh: {g.decisionBy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: Risk Register (R1 - R8) (Halaman 11) */}
      {activeSection === 'risks' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl overflow-hidden space-y-4 p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>Daftar Risiko Utama & Pelan Mitigasi (R1 - R8)</span>
              </h2>
              <p className="text-xs text-slate-400">
                Pemantauan risiko operasi, kelewatan akreditasi MQA, kekangan kapasiti dan mitigasi terancang.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-300 bg-white/5 px-3 py-1 rounded-lg border border-white/10">8 Risiko Didaftarkan</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-slate-300 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">Kod</th>
                  <th className="px-4 py-3.5">Risiko Yang Dikenal Pasti</th>
                  <th className="px-4 py-3.5">Tahap Inherent</th>
                  <th className="px-4 py-3.5">Tindakan Mitigasi & Kawalan</th>
                  <th className="px-4 py-3.5">Pemilik</th>
                  <th className="px-4 py-3.5">Risiko Residual</th>
                  <th className="px-4 py-3.5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {risks.map((r) => {
                  const isEditing = editingRiskCode === r.code;
                  return (
                    <tr key={r.code} className="hover:bg-white/5 transition-colors">
                      
                      <td className="px-4 py-3.5 whitespace-nowrap font-mono font-bold text-amber-400">
                        {r.code}
                      </td>

                      <td className="px-4 py-3.5 max-w-xs">
                        <span className="font-bold text-white block">{r.description}</span>
                        <span className="text-[10px] text-slate-400">Semakan: {r.lastReviewed}</span>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          r.level === 'Tinggi' 
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        }`}>
                          {r.level}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 max-w-sm text-[11px] text-slate-300">
                        {r.mitigation}
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="font-semibold text-white text-xs">
                          {roles[r.ownerRoleId]?.badge || 'Pengarah'}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {!isEditing ? (
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            r.residualRisk === 'Rendah' 
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                              : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          }`}>
                            {r.residualRisk}
                          </span>
                        ) : (
                          <select
                            value={residualInput}
                            onChange={(e) => setResidualInput(e.target.value as any)}
                            className="p-1.5 text-xs rounded-xl border border-white/15 bg-slate-900 text-white"
                          >
                            <option value="Rendah">Rendah</option>
                            <option value="Sederhana">Sederhana</option>
                            <option value="Tinggi">Tinggi</option>
                          </select>
                        )}
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap text-right">
                        {!isEditing ? (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingRiskCode(r.code);
                              setRiskStatusInput(r.status);
                              setResidualInput(r.residualRisk);
                            }}
                            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10"
                            title="Semak Risiko"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => saveRiskEdit(r.code)}
                            className="p-1.5 bg-emerald-600 text-white rounded-lg shadow"
                            title="Simpan"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
