import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import {
  RoleId,
  DivisionId,
  UserRole,
  StrategicKPI,
  TaskItem,
  RiskItem,
  DirectorDecisionD,
  CoreSOP,
  DecisionGatewayItem,
  APELCandidate,
  ActivePartner,
  StackableModule,
  PushAlert,
  AuditLogItem,
  RAGStatus,
} from '../types/ppsh';
import {
  USER_ROLES,
  INITIAL_KPIS,
  INITIAL_TASKS,
  INITIAL_RISKS,
  INITIAL_DIRECTOR_DECISIONS,
  INITIAL_CORE_SOPS,
  INITIAL_DECISION_GATES,
  INITIAL_APEL_CANDIDATES,
  INITIAL_PARTNERS,
  INITIAL_STACKABLE_MODULES,
  INITIAL_ALERTS,
} from '../data/initialData';

interface PPSHContextType {
  currentRoleId: RoleId;
  currentUser: UserRole;
  setCurrentRoleId: (roleId: RoleId) => void;
  roles: Record<string, UserRole>;
  updateUserProfile: (roleId: RoleId, updates: Partial<UserRole>) => void;
  resetUserProfile: (roleId?: RoleId) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  
  // Data entities
  kpis: StrategicKPI[];
  tasks: TaskItem[];
  risks: RiskItem[];
  directorDecisions: DirectorDecisionD[];
  coreSOPs: CoreSOP[];
  decisionGates: DecisionGatewayItem[];
  apelCandidates: APELCandidate[];
  partners: ActivePartner[];
  stackableModules: StackableModule[];
  alerts: PushAlert[];
  auditLogs: AuditLogItem[];

  // Mutators
  updateKPI: (code: string, updates: Partial<StrategicKPI>) => void;
  addTask: (task: Omit<TaskItem, 'id' | 'lastUpdated'>) => void;
  updateTask: (id: string, updates: Partial<TaskItem>) => void;
  deleteTask: (id: string) => void;
  escalateTask: (id: string, reason: string) => void;
  updateRisk: (code: string, updates: Partial<RiskItem>) => void;
  addRisk: (risk: RiskItem) => void;
  updateDirectorDecision: (code: string, updates: Partial<DirectorDecisionD>) => void;
  updateSOP: (id: string, updates: Partial<CoreSOP>) => void;
  updateDecisionGate: (id: string, updates: Partial<DecisionGatewayItem>) => void;
  addDecisionGate: (gate: Omit<DecisionGatewayItem, 'id'>) => void;
  
  // APEL & BPF
  addCandidate: (candidate: Omit<APELCandidate, 'id'>) => void;
  updateCandidate: (id: string, updates: Partial<APELCandidate>) => void;
  deleteCandidate: (id: string) => void;
  addPartner: (partner: Omit<ActivePartner, 'id'>) => void;
  updatePartner: (id: string, updates: Partial<ActivePartner>) => void;
  addModule: (module: Omit<StackableModule, 'id'>) => void;
  updateModule: (id: string, updates: Partial<StackableModule>) => void;

  // Alerts & Notifications
  unreadAlertsCount: number;
  markAlertAsRead: (id: string) => void;
  markAllAlertsAsRead: () => void;
  dismissAlert: (id: string) => void;
  sendAlert: (alert: Omit<PushAlert, 'id' | 'timestamp' | 'isRead'>) => void;
  requestBrowserNotifications: () => Promise<boolean>;

  // Analytics & Aggregates
  directorWeightedScore: number;
  overallTaskCompletionRate: number;
  divisionMetrics: {
    bpf: { completionRate: number; activeTasks: number; kpiAvg: number; greenKpis: number };
    apel: { completionRate: number; activeTasks: number; kpiAvg: number; greenKpis: number; slaCompliance: number };
  };
  urgentDeadlinesCount: number;

  // System & Export
  resetToDefault: () => void;
  exportDatabaseJSON: () => string;
  importDatabaseJSON: (jsonStr: string) => boolean;
  saveStatus: 'saved' | 'saving';
}

const STORAGE_KEY = 'upnm_ppsh_storage_v1';

const PPSHContext = createContext<PPSHContextType | undefined>(undefined);

export const PPSHProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentRoleId, setCurrentRoleId] = useState<RoleId>('pengarah');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Customizable User Roles with local storage hydration
  const [roles, setRoles] = useState<Record<string, UserRole>>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_custom_roles`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with USER_ROLES to guarantee all required fields and any new structure
        const merged: Record<string, UserRole> = { ...USER_ROLES };
        Object.keys(parsed).forEach((rKey) => {
          if (merged[rKey]) {
            merged[rKey] = { ...merged[rKey], ...parsed[rKey] };
          }
        });
        return merged;
      } catch (e) {
        console.error('Failed to parse saved roles', e);
      }
    }
    return USER_ROLES;
  });

  // Core state with local storage hydration
  const [kpis, setKpis] = useState<StrategicKPI[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_kpis`);
    return saved ? JSON.parse(saved) : INITIAL_KPIS;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_tasks`);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [risks, setRisks] = useState<RiskItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_risks`);
    return saved ? JSON.parse(saved) : INITIAL_RISKS;
  });

  const [directorDecisions, setDirectorDecisions] = useState<DirectorDecisionD[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_decisions`);
    return saved ? JSON.parse(saved) : INITIAL_DIRECTOR_DECISIONS;
  });

  const [coreSOPs, setCoreSOPs] = useState<CoreSOP[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_sops`);
    return saved ? JSON.parse(saved) : INITIAL_CORE_SOPS;
  });

  const [decisionGates, setDecisionGates] = useState<DecisionGatewayItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_gates`);
    return saved ? JSON.parse(saved) : INITIAL_DECISION_GATES;
  });

  const [apelCandidates, setApelCandidates] = useState<APELCandidate[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_candidates`);
    return saved ? JSON.parse(saved) : INITIAL_APEL_CANDIDATES;
  });

  const [partners, setPartners] = useState<ActivePartner[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_partners`);
    return saved ? JSON.parse(saved) : INITIAL_PARTNERS;
  });

  const [stackableModules, setStackableModules] = useState<StackableModule[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_modules`);
    return saved ? JSON.parse(saved) : INITIAL_STACKABLE_MODULES;
  });

  const [alerts, setAlerts] = useState<PushAlert[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_alerts`);
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_logs`);
    return saved ? JSON.parse(saved) : [
      {
        id: 'LOG-INIT',
        timestamp: new Date().toISOString(),
        userRoleId: 'pengarah',
        action: 'Sistem Diaktifkan',
        details: 'Sistem Pemantauan Prestasi PPSH dimulakan dengan baseline rasmi 2026-2028.',
        category: 'System',
      },
    ];
  });

  // Sync to local storage
  useEffect(() => {
    setSaveStatus('saving');
    localStorage.setItem(`${STORAGE_KEY}_custom_roles`, JSON.stringify(roles));
    localStorage.setItem(`${STORAGE_KEY}_kpis`, JSON.stringify(kpis));
    localStorage.setItem(`${STORAGE_KEY}_tasks`, JSON.stringify(tasks));
    localStorage.setItem(`${STORAGE_KEY}_risks`, JSON.stringify(risks));
    localStorage.setItem(`${STORAGE_KEY}_decisions`, JSON.stringify(directorDecisions));
    localStorage.setItem(`${STORAGE_KEY}_sops`, JSON.stringify(coreSOPs));
    localStorage.setItem(`${STORAGE_KEY}_gates`, JSON.stringify(decisionGates));
    localStorage.setItem(`${STORAGE_KEY}_candidates`, JSON.stringify(apelCandidates));
    localStorage.setItem(`${STORAGE_KEY}_partners`, JSON.stringify(partners));
    localStorage.setItem(`${STORAGE_KEY}_modules`, JSON.stringify(stackableModules));
    localStorage.setItem(`${STORAGE_KEY}_alerts`, JSON.stringify(alerts));
    localStorage.setItem(`${STORAGE_KEY}_logs`, JSON.stringify(auditLogs));
    const timer = setTimeout(() => setSaveStatus('saved'), 300);
    return () => clearTimeout(timer);
  }, [roles, kpis, tasks, risks, directorDecisions, coreSOPs, decisionGates, apelCandidates, partners, stackableModules, alerts, auditLogs]);

  const addAuditLog = (action: string, details: string, category: AuditLogItem['category']) => {
    const newLog: AuditLogItem = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userRoleId: currentRoleId,
      action,
      details,
      category,
    };
    setAuditLogs((prev) => [newLog, ...prev.slice(0, 99)]);
  };

  const currentUser = roles[currentRoleId] || USER_ROLES.pengarah;

  // Profile Customization
  const updateUserProfile = (roleId: RoleId, updates: Partial<UserRole>) => {
    setRoles((prev) => {
      const target = prev[roleId] || USER_ROLES[roleId];
      const updated = {
        ...prev,
        [roleId]: {
          ...target,
          ...updates,
        },
      };
      return updated;
    });
    addAuditLog(
      `Kemaskini Profil Pengguna [${roleId}]`,
      `Maklumat ${updates.name || 'profil'} dikemaskini.`,
      'System'
    );
  };

  const resetUserProfile = (roleId?: RoleId) => {
    if (roleId) {
      setRoles((prev) => ({
        ...prev,
        [roleId]: { ...USER_ROLES[roleId] },
      }));
      addAuditLog(`Set Semula Profil [${roleId}]`, `Profil peranan dikembalikan kepada lalai.`, 'System');
    } else {
      setRoles(USER_ROLES);
      addAuditLog('Set Semula Semua Profil', 'Semua profil peranan dikembalikan kepada lalai.', 'System');
    }
  };

  // Mutators
  const updateKPI = (code: string, updates: Partial<StrategicKPI>) => {
    setKpis((prev) =>
      prev.map((kpi) => (kpi.code === code ? { ...kpi, ...updates } : kpi))
    );
    addAuditLog(`Kemaskini KPI [${code}]`, `Nilai KPI dikemaskini oleh ${currentUser.title}`, 'KPI');
  };

  const addTask = (taskData: Omit<TaskItem, 'id' | 'lastUpdated'>) => {
    const newTask: TaskItem = {
      ...taskData,
      id: `TSK-${Date.now().toString().slice(-4)}`,
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    setTasks((prev) => [newTask, ...prev]);
    addAuditLog(`Tambah Tugasan Baharu`, `Tugasan: "${newTask.title}" untuk ${newTask.ownerRoleId}`, 'Task');
    
    // Trigger notification if high priority
    if (newTask.priority === 'critical' || newTask.priority === 'high') {
      sendAlert({
        title: `Tugasan Keutamaan Tinggi Dicipta: ${newTask.code || 'Tugasan'}`,
        message: `${newTask.title} (Sasaran: ${newTask.targetDate})`,
        type: 'urgent',
        recipientRoleId: newTask.ownerRoleId,
        relatedTaskId: newTask.id,
      });
    }
  };

  const updateTask = (id: string, updates: Partial<TaskItem>) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const updated = {
            ...task,
            ...updates,
            lastUpdated: new Date().toISOString().split('T')[0],
          };
          if (updates.progress === 100 || updates.status === 'completed') {
            updated.progress = 100;
            updated.status = 'completed';
            // Confetti celebration
            try {
              confetti({
                particleCount: 80,
                spread: 70,
                origin: { y: 0.6 },
              });
            } catch (e) {
              console.log(e);
            }
          }
          return updated;
        }
        return task;
      })
    );
    addAuditLog(`Kemaskini Tugasan [${id}]`, `Status/Progress dikemaskini`, 'Task');
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    addAuditLog(`Padam Tugasan [${id}]`, `Tugasan dikeluarkan dari sistem`, 'Task');
  };

  const escalateTask = (id: string, reason: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isEscalated: true, status: 'red' } : t))
    );
    const targetTask = tasks.find((t) => t.id === id);
    const parentRole: RoleId =
      targetTask?.divisionId === 'bpf' ? 'ketua_bpf' : targetTask?.divisionId === 'apel' ? 'ketua_apel' : 'pengarah';

    sendAlert({
      title: `🚨 ESKALASI ISU MERAH: ${targetTask?.code || 'Tugasan'}`,
      message: `Isu disekat: ${reason} (Eskalasi 5 hari bekerja kepada ${USER_ROLES[parentRole].title})`,
      type: 'urgent',
      recipientRoleId: parentRole,
      isEscalation: true,
      relatedTaskId: id,
    });

    addAuditLog(`Eskalasi Isu Merah [${id}]`, `Sebab: ${reason}`, 'Task');
  };

  const updateRisk = (code: string, updates: Partial<RiskItem>) => {
    setRisks((prev) =>
      prev.map((r) => (r.code === code ? { ...r, ...updates, lastReviewed: new Date().toISOString().split('T')[0] } : r))
    );
    addAuditLog(`Semakan Risiko [${code}]`, `Status risiko dikemaskini`, 'System');
  };

  const addRisk = (risk: RiskItem) => {
    setRisks((prev) => [...prev, risk]);
    addAuditLog(`Daftar Risiko Baharu [${risk.code}]`, risk.description, 'System');
  };

  const updateDirectorDecision = (code: string, updates: Partial<DirectorDecisionD>) => {
    setDirectorDecisions((prev) =>
      prev.map((d) => (d.code === code ? { ...d, ...updates } : d))
    );
    addAuditLog(`Keputusan Pengarah [${code}]`, `Status keputusan: ${updates.status || 'Kemaskini'}`, 'Decision');
  };

  const updateSOP = (id: string, updates: Partial<CoreSOP>) => {
    setCoreSOPs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
    addAuditLog(`Kemaskini SOP [${id}]`, `Status SOP: ${updates.status}`, 'System');
  };

  const updateDecisionGate = (id: string, updates: Partial<DecisionGatewayItem>) => {
    setDecisionGates((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...updates } : g))
    );
    addAuditLog(`Semakan Gerbang Keputusan [${id}]`, `Keputusan: ${updates.status}`, 'Decision');
  };

  const addDecisionGate = (gateData: Omit<DecisionGatewayItem, 'id'>) => {
    const newGate: DecisionGatewayItem = {
      ...gateData,
      id: `GATE-${Date.now().toString().slice(-3)}`,
    };
    setDecisionGates((prev) => [...prev, newGate]);
    addAuditLog(`Tambah Gerbang Keputusan`, newGate.title, 'Decision');
  };

  // APEL & BPF
  const addCandidate = (candidateData: Omit<APELCandidate, 'id'>) => {
    const newCand: APELCandidate = {
      ...candidateData,
      id: `CAN-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    };
    setApelCandidates((prev) => [newCand, ...prev]);
    addAuditLog(`Pendaftaran Calon APEL`, `${newCand.candidateName} (${newCand.type})`, 'APEL');
  };

  const updateCandidate = (id: string, updates: Partial<APELCandidate>) => {
    setApelCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    addAuditLog(`Kemaskini Calon [${id}]`, `Peringkat: ${updates.stage || 'Status'}`, 'APEL');
  };

  const deleteCandidate = (id: string) => {
    setApelCandidates((prev) => prev.filter((c) => c.id !== id));
    addAuditLog(`Padam Rekod Calon [${id}]`, `Rekod dikeluarkan`, 'APEL');
  };

  const addPartner = (partnerData: Omit<ActivePartner, 'id'>) => {
    const newP: ActivePartner = {
      ...partnerData,
      id: `PTR-${Math.floor(10 + Math.random() * 90)}`,
    };
    setPartners((prev) => [...prev, newP]);
    addAuditLog(`Tambah Rakan Industri`, newP.partnerName, 'System');
  };

  const updatePartner = (id: string, updates: Partial<ActivePartner>) => {
    setPartners((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    addAuditLog(`Kemaskini Rakan Industri [${id}]`, `Status aktiviti dikemaskini`, 'System');
  };

  const addModule = (modData: Omit<StackableModule, 'id'>) => {
    const newMod: StackableModule = {
      ...modData,
      id: `MOD-${Math.floor(100 + Math.random() * 900)}`,
    };
    setStackableModules((prev) => [...prev, newMod]);
    addAuditLog(`Tambah Modul Stackable`, `${newMod.moduleCode} - ${newMod.moduleName}`, 'System');
  };

  const updateModule = (id: string, updates: Partial<StackableModule>) => {
    setStackableModules((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updates } : m))
    );
    addAuditLog(`Kemaskini Modul Stackable [${id}]`, `Enrolmen: ${updates.enrollmentCount}`, 'System');
  };

  // Alerts
  const markAlertAsRead = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isRead: true } : a))
    );
  };

  const markAllAlertsAsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
  };

  const dismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const sendAlert = (alertData: Omit<PushAlert, 'id' | 'timestamp' | 'isRead'>) => {
    const newAlert: PushAlert = {
      ...alertData,
      id: `ALT-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    setAlerts((prev) => [newAlert, ...prev]);

    // Send browser native notification if permitted
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(`PPSH UPNM: ${newAlert.title}`, {
          body: newAlert.message,
          icon: '/favicon.ico',
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const requestBrowserNotifications = async (): Promise<boolean> => {
    if (!('Notification' in window)) {
      return false;
    }
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      sendAlert({
        title: 'Notifikasi Push Diaktifkan',
        message: 'Anda akan menerima amaran tarikh akhir, eskalasi isu merah dan semakan SLA terus ke peranti.',
        type: 'success',
        recipientRoleId: currentRoleId,
      });
      return true;
    }
    return false;
  };

  // Reset & Backup
  const resetToDefault = () => {
    localStorage.clear();
    setRoles(USER_ROLES);
    setKpis(INITIAL_KPIS);
    setTasks(INITIAL_TASKS);
    setRisks(INITIAL_RISKS);
    setDirectorDecisions(INITIAL_DIRECTOR_DECISIONS);
    setCoreSOPs(INITIAL_CORE_SOPS);
    setDecisionGates(INITIAL_DECISION_GATES);
    setApelCandidates(INITIAL_APEL_CANDIDATES);
    setPartners(INITIAL_PARTNERS);
    setStackableModules(INITIAL_STACKABLE_MODULES);
    setAlerts(INITIAL_ALERTS);
    setAuditLogs([
      {
        id: `LOG-RST-${Date.now()}`,
        timestamp: new Date().toISOString(),
        userRoleId: currentRoleId,
        action: 'Reset Sistem Selesai',
        details: 'Data telah dikembalikan kepada pelan tindakan strategik UPNM asal.',
        category: 'System',
      },
    ]);
  };

  const exportDatabaseJSON = () => {
    const dbExport = {
      exportTimestamp: new Date().toISOString(),
      version: '1.0.0',
      kpis,
      tasks,
      risks,
      directorDecisions,
      coreSOPs,
      decisionGates,
      apelCandidates,
      partners,
      stackableModules,
      alerts,
      auditLogs,
    };
    return JSON.stringify(dbExport, null, 2);
  };

  const importDatabaseJSON = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.kpis && data.tasks) {
        if (data.kpis) setKpis(data.kpis);
        if (data.tasks) setTasks(data.tasks);
        if (data.risks) setRisks(data.risks);
        if (data.directorDecisions) setDirectorDecisions(data.directorDecisions);
        if (data.coreSOPs) setCoreSOPs(data.coreSOPs);
        if (data.decisionGates) setDecisionGates(data.decisionGates);
        if (data.apelCandidates) setApelCandidates(data.apelCandidates);
        if (data.partners) setPartners(data.partners);
        if (data.stackableModules) setStackableModules(data.stackableModules);
        if (data.alerts) setAlerts(data.alerts);
        addAuditLog('Import Data JSON', 'Pangkalan data berjaya dipulihkan dari fail sandaran', 'System');
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  // Computed Analytics
  const unreadAlertsCount = alerts.filter(
    (a) => !a.isRead && (a.recipientRoleId === 'all' || a.recipientRoleId === currentRoleId)
  ).length;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed' || t.progress === 100).length;
  const overallTaskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Director's Weighted Scorecard calculation (40% Hasil, 20% Kualiti/Pematuhan, 15% Pengalaman, 15% Rakan & Kemampanan, 10% Pasukan)
  const bpfTasks = tasks.filter((t) => t.divisionId === 'bpf');
  const apelTasks = tasks.filter((t) => t.divisionId === 'apel');

  const bpfCompleted = bpfTasks.filter((t) => t.status === 'completed' || t.progress === 100).length;
  const apelCompleted = apelTasks.filter((t) => t.status === 'completed' || t.progress === 100).length;

  const bpfCompletionRate = bpfTasks.length > 0 ? Math.round((bpfCompleted / bpfTasks.length) * 100) : 0;
  const apelCompletionRate = apelTasks.length > 0 ? Math.round((apelCompleted / apelTasks.length) * 100) : 0;

  const kpisGreen = kpis.filter((k) => k.status === 'green').length;
  const kpiScore = Math.round((kpisGreen / kpis.length) * 100);

  // Director Weighted Index (Kad Skor Pengarah Halaman 9)
  // 40% Hasil Portfolio (ODL, WBL, Stackable, APEL)
  // 20% Kualiti & Pematuhan (Tiada ketidakpatuhan kritikal, audit ditutup)
  // 15% Pengalaman Peserta / Calon (SLA, kepuasan)
  // 15% Rakan & Kemampanan (Rakan aktif, kos-pulih)
  // 10% Keupayaan Pasukan (Latihan, dokumentasi)
  const scoreHasil = Math.min(100, (bpfCompletionRate + apelCompletionRate) / 2);
  const scoreKualiti = 92; // High compliance on SOPs & audit
  const scorePengalaman = 88.5; // From Q1 satisfaction
  const scoreRakanKemampanan = 85; // Active partners & business cases
  const scoreKeupayaan = 80; // Staff trained, toolkit ready

  const directorWeightedScore = Math.round(
    scoreHasil * 0.4 +
      scoreKualiti * 0.2 +
      scorePengalaman * 0.15 +
      scoreRakanKemampanan * 0.15 +
      scoreKeupayaan * 0.1
  );

  const urgentDeadlinesCount = tasks.filter(
    (t) => t.status !== 'completed' && ((t.daysToDeadline !== undefined && t.daysToDeadline <= 45) || t.priority === 'critical')
  ).length;

  const divisionMetrics = {
    bpf: {
      completionRate: bpfCompletionRate,
      activeTasks: bpfTasks.length,
      kpiAvg: 86,
      greenKpis: kpis.filter((k) => k.divisionId === 'bpf' && k.status === 'green').length,
    },
    apel: {
      completionRate: apelCompletionRate,
      activeTasks: apelTasks.length,
      kpiAvg: 82,
      greenKpis: kpis.filter((k) => k.divisionId === 'apel' && k.status === 'green').length,
      slaCompliance: 96,
    },
  };

  return (
    <PPSHContext.Provider
      value={{
        currentRoleId,
        currentUser,
        setCurrentRoleId,
        roles,
        updateUserProfile,
        resetUserProfile,
        isProfileModalOpen,
        setIsProfileModalOpen,
        kpis,
        tasks,
        risks,
        directorDecisions,
        coreSOPs,
        decisionGates,
        apelCandidates,
        partners,
        stackableModules,
        alerts,
        auditLogs,
        updateKPI,
        addTask,
        updateTask,
        deleteTask,
        escalateTask,
        updateRisk,
        addRisk,
        updateDirectorDecision,
        updateSOP,
        updateDecisionGate,
        addDecisionGate,
        addCandidate,
        updateCandidate,
        deleteCandidate,
        addPartner,
        updatePartner,
        addModule,
        updateModule,
        unreadAlertsCount,
        markAlertAsRead,
        markAllAlertsAsRead,
        dismissAlert,
        sendAlert,
        requestBrowserNotifications,
        directorWeightedScore,
        overallTaskCompletionRate,
        divisionMetrics,
        urgentDeadlinesCount,
        resetToDefault,
        exportDatabaseJSON,
        importDatabaseJSON,
        saveStatus,
      }}
    >
      {children}
    </PPSHContext.Provider>
  );
};

export const usePPSH = () => {
  const context = useContext(PPSHContext);
  if (!context) {
    throw new Error('usePPSH must be used within a PPSHProvider');
  }
  return context;
};
