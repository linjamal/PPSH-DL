import React, { useState } from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { 
  GraduationCap, 
  Clock, 
  ShieldCheck, 
  UserCheck, 
  FileCheck2, 
  AlertTriangle, 
  Plus, 
  CheckCircle,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { APELCandidate } from '../../types/ppsh';

export const APELManagement: React.FC = () => {
  const { 
    apelCandidates, 
    addCandidate, 
    updateCandidate, 
  } = usePPSH();

  const [activeSubTab, setActiveSubTab] = useState<'candidates' | 'qa' | 'mqa_ref'>('candidates');
  const [filterType, setFilterType] = useState<string>('all');

  // Modal new candidate
  const [showAddModal, setShowAddModal] = useState(false);
  const [candName, setCandName] = useState('');
  const [candIc, setCandIc] = useState('');
  const [candType, setCandType] = useState<'APEL.A' | 'APEL.C' | 'APEL.Q' | 'APEL.M'>('APEL.C');
  const [candProgram, setCandProgram] = useState('');
  const [candAssessor, setCandAssessor] = useState('');

  const filteredCandidates = apelCandidates.filter((c) => filterType === 'all' || c.type === filterType);

  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (candName && candProgram) {
      const maxSLA = candType === 'APEL.Q' ? 30 : candType === 'APEL.C' ? 21 : 14;
      addCandidate({
        candidateName: candName,
        icNo: candIc || '900000-00-0000',
        type: candType,
        programApplied: candProgram,
        submissionDate: new Date().toISOString().split('T')[0],
        stage: 'Saringan Awal',
        daysInProcess: 1,
        slaMaxDays: maxSLA,
        slaStatus: 'Dalam SLA',
        assessor: candAssessor || 'Panel Bertauliah APEL UPNM',
        result: 'Dalam Proses',
        notes: 'Pendaftaran baharu diterima melalui portal.',
      });
      setShowAddModal(false);
      setCandName('');
      setCandIc('');
      setCandProgram('');
      setCandAssessor('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner - Frosted Glass */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2.5 backdrop-blur-md">
              <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
              <span>BAHAGIAN APEL · PENGURUSAN KUALITI & PEMATUHAN MQA</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-sm">
              Ekosistem APEL.A, APEL.C, APEL.Q & APEL.M UPNM
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed mt-1">
              "APEL.Q bagi penganugerahan kelayakan akademik; APEL.C bagi penganugerahan kredit kursus; APEL.A bagi akses kemasukan; dan APEL.M bagi laluan micro-credentials."
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-xl bg-purple-600/90 hover:bg-purple-500 text-white text-xs font-semibold shadow-lg shadow-purple-500/25 border border-purple-400/30 backdrop-blur-md flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Daftar Calon / Kes</span>
            </button>
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="flex space-x-2 mt-6 pt-4 border-t border-white/10 overflow-x-auto relative z-10">
          {[
            { id: 'candidates', label: 'Pemantauan Calon & SLA Kes', icon: Clock },
            { id: 'qa', label: 'Kawalan Kualiti Wajib (QA-01 - QA-06)', icon: ShieldCheck },
            { id: 'mqa_ref', label: 'Nota Dasar & Rujukan Rasmi MQA', icon: BookOpen },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25 border border-purple-400/30'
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

      {/* SUBTAB 1: Candidate Monitoring & SLA Clock */}
      {activeSubTab === 'candidates' && (
        <div className="space-y-4">
          <div className="bg-white/5 backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-white/10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-300">Tapis Jenis Laluan:</span>
              <div className="flex flex-wrap gap-1.5">
                {['all', 'APEL.A', 'APEL.C', 'APEL.Q', 'APEL.M'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilterType(t)}
                    className={`px-3 py-1 rounded-xl text-xs font-medium transition-all ${
                      filterType === t
                        ? 'bg-purple-600 text-white font-bold shadow-md'
                        : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {t === 'all' ? 'Semua Kes' : t}
                  </button>
                ))}
              </div>
            </div>

            <span className="text-xs font-mono font-bold text-slate-300 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
              {filteredCandidates.length} Kes Ditemui
            </span>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-slate-300 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">ID / Calon</th>
                  <th className="px-4 py-3.5">Jenis Laluan</th>
                  <th className="px-4 py-3.5">Program Dipohon</th>
                  <th className="px-4 py-3.5">Peringkat Semasa</th>
                  <th className="px-4 py-3.5">Hari dlm Proses / SLA</th>
                  <th className="px-4 py-3.5">Penilai & Status</th>
                  <th className="px-4 py-3.5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {filteredCandidates.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-bold text-white">{c.candidateName}</div>
                      <span className="text-[10px] font-mono text-slate-400">{c.id} · {c.icNo}</span>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {c.type}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 max-w-xs">
                      <span className="font-medium text-slate-200 block">{c.programApplied}</span>
                      <span className="text-[10px] text-slate-400">Tarikh Hantar: {c.submissionDate}</span>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap font-medium">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[11px] border border-white/10">
                        {c.stage}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-mono font-bold text-xs text-white">
                        {c.daysInProcess} / {c.slaMaxDays} Hari
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-block mt-1 border ${
                        c.slaStatus === 'Dalam SLA'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      }`}>
                        {c.slaStatus}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 max-w-xs">
                      <span className="font-medium text-slate-200 block text-[11px] truncate">{c.assessor}</span>
                      <span className="text-[10px] text-emerald-400 font-semibold">{c.result}</span>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap text-right space-x-1">
                      <button
                        type="button"
                        onClick={() => {
                          const nextStage = 
                            c.stage === 'Saringan Awal' ? 'Portfolio Diterima' :
                            c.stage === 'Portfolio Diterima' ? 'Penilaian Panel' :
                            c.stage === 'Penilaian Panel' ? 'Semakan Senat' : 'Selesai';
                          updateCandidate(c.id, { stage: nextStage, result: nextStage === 'Selesai' ? 'Lulus' : 'Dalam Proses' });
                        }}
                        className="px-3 py-1 text-[11px] rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold hover:bg-purple-500/30 transition-all"
                      >
                        Fasa Seterusnya →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: Mandatory Quality Controls QA-01 to QA-06 */}
      {activeSubTab === 'qa' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-purple-400" />
              <span>Kawalan Kualiti Wajib Bahagian APEL (Halaman 8)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Prinsip pematuhan jaminan kualiti MQA yang wajib dipenuhi oleh semua laluan APEL UPNM.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            
            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">QA-01</span>
                <span className="text-emerald-400 font-bold">✓ Patuh (v1.2)</span>
              </div>
              <h3 className="font-bold text-white">Daftar Versi Terkawal</h3>
              <p className="text-slate-300">Satu daftar versi bagi dasar, SOP, borang, instrumen dan rubrik pemarkahan.</p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">QA-02</span>
                <span className="text-emerald-400 font-bold">✓ Dikuatkuasakan</span>
              </div>
              <h3 className="font-bold text-white">Pemisahan Fungsi Integriti</h3>
              <p className="text-slate-300">Pemisahan fungsi ketat antara penasihat calon, penilai bebas dan pengesah keputusan.</p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">QA-03</span>
                <span className="text-emerald-400 font-bold">✓ 18 Penilai Dilatih</span>
              </div>
              <h3 className="font-bold text-white">Latihan & Kalibrasi Panel</h3>
              <p className="text-slate-300">Latihan dan bengkel kalibrasi panel sekurang-kurangnya sekali setahun sebelum kohort baharu.</p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">QA-04</span>
                <span className="text-emerald-400 font-bold">✓ 100% SLA Patuh</span>
              </div>
              <h3 className="font-bold text-white">Audit Sampel Fail Suku Tahunan</h3>
              <p className="text-slate-300">Audit sampel fail setiap suku tahun: kelengkapan bukti, rasional keputusan dan rekod SLA.</p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">QA-05</span>
                <span className="text-emerald-400 font-bold">✓ Aktif</span>
              </div>
              <h3 className="font-bold text-white">Mekanisme Rayuan & Kerahsiaan</h3>
              <p className="text-slate-300">Pengurusan aduan, konflik kepentingan (COI), kerahsiaan dan penyimpanan rekod PDPA.</p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">QA-06</span>
                <span className="text-emerald-400 font-bold">✓ Selaras MQA 2026</span>
              </div>
              <h3 className="font-bold text-white">Semakan Pekeliling MQA Terkini</h3>
              <p className="text-slate-300">Semakan tahunan terhadap dasar dan garis panduan terkini MQA sebelum pengemukaan intake.</p>
            </div>

          </div>
        </div>
      )}

      {/* SUBTAB 3: MQA Official Guidelines & Reference (Halaman 13) */}
      {activeSubTab === 'mqa_ref' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-400" />
              <span>Nota Dasar & Sumber Rujukan Rasmi MQA (Halaman 13)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Semua SOP, instrumen dan pengemukaan hendaklah disemak terhadap garis panduan rasmi Malaysian Qualifications Agency.
            </p>
          </div>

          <div className="divide-y divide-white/10 text-xs space-y-3">
            <div className="pt-2">
              <span className="font-bold text-white block">1. Guidelines to Good Practices: APEL for Award of Academic Qualifications (GGP: APEL.Q)</span>
              <p className="text-slate-400 mt-0.5">First Edition, December 2020 · Malaysian Qualifications Agency</p>
              <a href="https://www2.mqa.gov.my/apel/APEL_Q/dokumen/APELQ_GGP.pdf" target="_blank" rel="noreferrer" className="text-purple-400 font-semibold hover:underline inline-flex items-center gap-1 mt-1">
                <span>Buka Dokumen Rasmi MQA</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="pt-3">
              <span className="font-bold text-white block">2. Guidelines to Good Practices: APEL for Credit Award (APEL.C)</span>
              <p className="text-slate-400 mt-0.5">Garis Panduan Penganugerahan Kredit Pembelajaran Berasaskan Pengalaman Terdahulu</p>
              <a href="https://www2.mqa.gov.my/QAD/garispanduan/2017/GGP%20APEL%20Credit%20Award%2019092016_upload%20website%2013.10.17.pdf" target="_blank" rel="noreferrer" className="text-purple-400 font-semibold hover:underline inline-flex items-center gap-1 mt-1">
                <span>Buka Dokumen Rasmi MQA</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="pt-3">
              <span className="font-bold text-white block">3. Portal Rasmi APEL.A - Akses Kemasukan</span>
              <p className="text-slate-400 mt-0.5">Frequently Asked Questions, Kriteria Kelayakan Umur & Pengalaman</p>
              <a href="https://www2.mqa.gov.my/portalapela/en/faq.cfm" target="_blank" rel="noreferrer" className="text-purple-400 font-semibold hover:underline inline-flex items-center gap-1 mt-1">
                <span>Layari Portal APEL.A MQA</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="pt-3">
              <span className="font-bold text-white block">4. Portal APEL.M - Laluan Melalui Micro-credentials</span>
              <p className="text-slate-400 mt-0.5">Polisi dan penerangan laluan pengumpulan kredit micro-credentials ke peringkat ijazah</p>
              <a href="https://www2.mqa.gov.my/portalapelm/polisi.cfm" target="_blank" rel="noreferrer" className="text-purple-400 font-semibold hover:underline inline-flex items-center gap-1 mt-1">
                <span>Layari Portal APEL.M MQA</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Modal Add Candidate */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-slate-900/90 rounded-2xl border border-white/15 p-6 max-w-md w-full space-y-4 backdrop-blur-2xl text-slate-100 shadow-2xl">
            <h3 className="text-base font-bold text-white">Daftar Calon / Kes APEL Baharu</h3>
            <form onSubmit={handleAddCandidate} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Nama Penuh Calon</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Mejar Ahmad Albab"
                  value={candName}
                  onChange={(e) => setCandName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1 text-slate-300">No. Kad Pengenalan</label>
                  <input
                    type="text"
                    placeholder="850101-14-1234"
                    value={candIc}
                    onChange={(e) => setCandIc(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-300">Jenis Laluan</label>
                  <select
                    value={candType}
                    onChange={(e) => setCandType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                  >
                    <option value="APEL.A" className="bg-slate-900 text-white">APEL.A (Akses)</option>
                    <option value="APEL.C" className="bg-slate-900 text-white">APEL.C (Kredit Kursus)</option>
                    <option value="APEL.Q" className="bg-slate-900 text-white">APEL.Q (Kelayakan Penuh)</option>
                    <option value="APEL.M" className="bg-slate-900 text-white">APEL.M (Micro-credentials)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Program Sasaran / Fakulti</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Sarjana Pengurusan Pertahanan"
                  value={candProgram}
                  onChange={(e) => setCandProgram(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Penilai / Fakulti Bertanggungjawab</label>
                <input
                  type="text"
                  placeholder="Contoh: Panel Fakulti Pengajian Pertahanan"
                  value={candAssessor}
                  onChange={(e) => setCandAssessor(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold shadow-lg shadow-purple-500/25"
                >
                  Daftar Calon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
