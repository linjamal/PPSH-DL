import React, { useState } from 'react';
import { usePPSH } from '../../context/PPSHContext';
import { 
  Layers, 
  BookOpen, 
  Briefcase, 
  Boxes, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  Plus, 
  FileText, 
  Sparkles,
  DollarSign,
  Download
} from 'lucide-react';
import { StackableModule, ActivePartner } from '../../types/ppsh';

export const BPFPortfolioManager: React.FC = () => {
  const { 
    stackableModules, 
    partners, 
    addModule, 
    addPartner, 
  } = usePPSH();

  const [activeSubTab, setActiveSubTab] = useState<'catalogue' | 'funnel' | 'partners' | 'designkit'>('catalogue');

  // Modal new module
  const [showAddModuleModal, setShowAddModuleModal] = useState(false);
  const [newModCode, setNewModCode] = useState('');
  const [newModName, setNewModName] = useState('');
  const [newModPathway, setNewModPathway] = useState('');
  const [newModPrice, setNewModPrice] = useState(1200);

  // Modal new partner
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false);
  const [newPartnerName, setNewPartnerName] = useState('');
  const [newPartnerSector, setNewPartnerSector] = useState('');
  const [newPartnerType, setNewPartnerType] = useState<'WBL' | 'Stackable' | 'ODL' | 'APEL'>('WBL');

  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (newModCode && newModName) {
      addModule({
        moduleCode: newModCode,
        moduleName: newModName,
        pathwayName: newModPathway || 'Laluan Strategik UPNM',
        enrollmentCount: 0,
        completionRate: 0,
        status: 'Rintis',
        priceMYR: Number(newModPrice),
        costCovered: true,
      });
      setShowAddModuleModal(false);
      setNewModCode('');
      setNewModName('');
      setNewModPathway('');
    }
  };

  const handleAddPartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPartnerName && newPartnerSector) {
      addPartner({
        partnerName: newPartnerName,
        sector: newPartnerSector,
        type: newPartnerType,
        mouDate: new Date().toISOString().split('T')[0],
        hasActiveEngagement: true,
        activitiesIn12Months: ['Pembangunan kurikulum dan penempatan rintis'],
        contactPerson: 'Pegawai Penghubung Industri',
        status: 'Aktif',
        studentsCount: 0,
      });
      setShowAddPartnerModal(false);
      setNewPartnerName('');
      setNewPartnerSector('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner - Frosted Glass */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-2.5 backdrop-blur-md">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span>BAHAGIAN PEMBELAJARAN FLEKSIBEL (BPF) · INTEGRATED PORTFOLIO</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-sm">
              Katalog Penawaran, WBL Industri & Micro-credentials
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed mt-1">
              "Modul stackable sebagai pintu masuk; WBL membina relevansi industri; ODL menyediakan akses dan skala."
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowAddModuleModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600/90 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/25 border border-blue-400/30 backdrop-blur-md flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Modul</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddPartnerModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-500/25 border border-emerald-400/30 backdrop-blur-md flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Daftar Rakan</span>
            </button>
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="flex space-x-2 mt-6 pt-4 border-t border-white/10 overflow-x-auto relative z-10">
          {[
            { id: 'catalogue', label: 'BPF-01 Katalog Penawaran', icon: BookOpen },
            { id: 'funnel', label: 'BPF-03 Funnel Peserta', icon: TrendingUp },
            { id: 'partners', label: 'Rakan Industri & WBL', icon: Briefcase },
            { id: 'designkit', label: 'BPF-02 Flexible Design Kit', icon: FileText },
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
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/30'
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

      {/* TAB 1: BPF-01 Portfolio Catalogue */}
      {activeSubTab === 'catalogue' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl overflow-hidden space-y-4 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-base font-bold text-white">
                BPF-01 Portfolio Catalogue (Tahun 1: Asas Penawaran)
              </h2>
              <p className="text-xs text-slate-400">
                Katalog rasmi penawaran modul stackable, status kelulusan, sasaran pasaran dan kos-pulih.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-blue-400 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
              {stackableModules.length} Modul Aktif / Rintis
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-slate-300 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">Kod Modul</th>
                  <th className="px-4 py-3.5">Nama Kursus & Laluan</th>
                  <th className="px-4 py-3.5">Enrolmen Semasa</th>
                  <th className="px-4 py-3.5">Kadar Tamat</th>
                  <th className="px-4 py-3.5">Yuran (MYR)</th>
                  <th className="px-4 py-3.5">Status Kos-Pulih</th>
                  <th className="px-4 py-3.5">Status Penawaran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {stackableModules.map((mod) => (
                  <tr key={mod.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3.5 whitespace-nowrap font-mono font-bold text-blue-400">
                      {mod.moduleCode}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-white block">{mod.moduleName}</span>
                      <span className="text-[11px] text-slate-400">{mod.pathwayName}</span>
                    </td>
                    <td className="px-4 py-3.5 font-mono font-bold text-slate-200">
                      {mod.enrollmentCount} Peserta
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${mod.completionRate}%` }}></div>
                        </div>
                        <span className="font-mono text-[11px] text-slate-300">{mod.completionRate}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-mono font-bold text-white">
                      RM {mod.priceMYR}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        ✓ Kos Tertampung
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        mod.status === 'Aktif'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : mod.status === 'Rintis'
                          ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      }`}>
                        {mod.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: BPF-03 Participant Funnel */}
      {activeSubTab === 'funnel' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white">
              BPF-03 Funnel Peserta: Prospek → Permohonan → Enrolmen → Tamat
            </h2>
            <p className="text-xs text-slate-400">
              Analisis corong penukaran bagi memastikan permintaan sebenar dan kemampanan kewangan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="text-xs text-slate-400 uppercase font-semibold">1. Prospek Pasaran</span>
              <p className="text-3xl font-bold font-mono text-white mt-2">145</p>
              <span className="text-[10px] text-slate-400">Prapendaftaran Kempen</span>
            </div>

            <div className="p-5 rounded-2xl bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
              <span className="text-xs text-blue-300 uppercase font-semibold">2. Permohonan Rasmi</span>
              <p className="text-3xl font-bold font-mono text-blue-400 mt-2">68</p>
              <span className="text-[10px] text-blue-300/80">Kadar Penukaran 46.8%</span>
            </div>

            <div className="p-5 rounded-2xl bg-purple-500/10 border border-purple-500/20 backdrop-blur-md">
              <span className="text-xs text-purple-300 uppercase font-semibold">3. Enrolmen Berbayar</span>
              <p className="text-3xl font-bold font-mono text-purple-400 mt-2">46</p>
              <span className="text-[10px] text-purple-300/80">67.6% daripada Permohonan</span>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md">
              <span className="text-xs text-emerald-300 uppercase font-semibold">4. Tamat & Bersijil</span>
              <p className="text-3xl font-bold font-mono text-emerald-400 mt-2">38</p>
              <span className="text-[10px] text-emerald-300/80">Kadar Tamat 82.6% (≥80%)</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Active Partners & WBL */}
      {activeSubTab === 'partners' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h2 className="text-base font-bold text-white">
                Daftar Rakan Industri Aktif (Syarat Aktiviti Nyata 12 Bulan)
              </h2>
              <p className="text-xs text-slate-400">
                Pusat hanya mengiktiraf rakan yang mempunyai aktiviti sebenar kurikulum, penempatan atau tajaan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddPartnerModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-500/25"
            >
              + Daftar Rakan Baharu
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partners.map((p) => (
              <div key={p.id} className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-xs">{p.partnerName}</h3>
                    <span className="text-[11px] text-slate-400">{p.sector} · Inisiatif {p.type}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                    p.hasActiveEngagement 
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                  }`}>
                    {p.status}
                  </span>
                </div>

                <div className="text-xs text-slate-300 pt-1">
                  <span className="font-semibold block text-[11px] text-slate-400">Aktiviti 12 Bulan Terkini:</span>
                  {p.activitiesIn12Months.length > 0 ? (
                    <ul className="list-disc list-inside space-y-1 text-[11px] mt-1 text-slate-300">
                      {p.activitiesIn12Months.map((act, idx) => (
                        <li key={idx}>{act}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[11px] text-rose-400 italic mt-1">Tiada aktiviti direkodkan (Tertakluk kepada dasar penutupan selepas 12 bulan).</p>
                  )}
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between text-[11px] text-slate-400">
                  <span>Hubungan: {p.contactPerson}</span>
                  <span className="font-bold text-emerald-400">{p.studentsCount} Pelajar Ditempatkan</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: BPF-02 Flexible Learning Design Kit */}
      {activeSubTab === 'designkit' && (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white">
              BPF-02 Flexible Learning Design Kit
            </h2>
            <p className="text-xs text-slate-400">
              Templat standard yang wajib digunakan oleh semua inisiatif baharu sebelum pembinaan modul.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">TEMPLATE 1</span>
              <h3 className="font-bold text-xs text-white">Market Validation & Needs Analysis</h3>
              <p className="text-[11px] text-slate-300">Instrumen tinjauan industri, sasaran calon berpotensi & analisis persaingan.</p>
              <button type="button" className="text-xs text-blue-400 font-bold hover:underline">Muat Turun Format .docx</button>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">TEMPLATE 2</span>
              <h3 className="font-bold text-xs text-white">Business Case & Model Kos-Pulih</h3>
              <p className="text-[11px] text-slate-300">Kalkulator unjuran yuran, saiz kohort minimum dan peruntukan kos pengajaran.</p>
              <button type="button" className="text-xs text-emerald-400 font-bold hover:underline">Muat Turun Format .xlsx</button>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">TEMPLATE 3</span>
              <h3 className="font-bold text-xs text-white">Reka Bentuk Instruksional & LMS</h3>
              <p className="text-[11px] text-slate-300">Struktur modular, rubrik penilaian autentik dan pemetaan hasil pembelajaran.</p>
              <button type="button" className="text-xs text-indigo-400 font-bold hover:underline">Muat Turun Format .docx</button>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-3">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">TEMPLATE 4</span>
              <h3 className="font-bold text-xs text-white">Post-Implementation Review</h3>
              <p className="text-[11px] text-slate-300">Laporan pascarintis untuk keputusan gerbang Scale / Fix / Stop.</p>
              <button type="button" className="text-xs text-purple-400 font-bold hover:underline">Muat Turun Format .docx</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Add Module */}
      {showAddModuleModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-slate-900/90 rounded-2xl border border-white/15 p-6 max-w-md w-full space-y-4 backdrop-blur-2xl text-slate-100 shadow-2xl">
            <h3 className="text-base font-bold text-white">Daftar Modul Stackable Baharu</h3>
            <form onSubmit={handleAddModule} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Kod Modul</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: MC-SEC202"
                  value={newModCode}
                  onChange={(e) => setNewModCode(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Nama Modul</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Analisis Ancaman Perisikan Siber"
                  value={newModName}
                  onChange={(e) => setNewModName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Laluan Pembelajaran (Pathway)</label>
                <input
                  type="text"
                  placeholder="Contoh: Laluan Keselamatan Siber Strategik"
                  value={newModPathway}
                  onChange={(e) => setNewModPathway(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Yuran Kursus (MYR)</label>
                <input
                  type="number"
                  value={newModPrice}
                  onChange={(e) => setNewModPrice(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModuleModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-500/25"
                >
                  Simpan Modul
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Add Partner */}
      {showAddPartnerModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-slate-900/90 rounded-2xl border border-white/15 p-6 max-w-md w-full space-y-4 backdrop-blur-2xl text-slate-100 shadow-2xl">
            <h3 className="text-base font-bold text-white">Daftar Rakan Industri Baharu</h3>
            <form onSubmit={handleAddPartner} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Nama Organisasi / Syarikat</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Sapura Secured Technologies"
                  value={newPartnerName}
                  onChange={(e) => setNewPartnerName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Sektor / Industri</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Komunikasi Taktikal & Pertahanan"
                  value={newPartnerSector}
                  onChange={(e) => setNewPartnerSector(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-slate-300">Jenis Inisiatif</label>
                <select
                  value={newPartnerType}
                  onChange={(e) => setNewPartnerType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md"
                >
                  <option value="WBL" className="bg-slate-900 text-white">WBL (Work-based Learning)</option>
                  <option value="Stackable" className="bg-slate-900 text-white">Stackable Micro-credentials</option>
                  <option value="ODL" className="bg-slate-900 text-white">ODL</option>
                  <option value="APEL" className="bg-slate-900 text-white">APEL Clinic</option>
                </select>
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddPartnerModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-500/25"
                >
                  Daftar Rakan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
