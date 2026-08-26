export type RoleId = 
  | 'pengarah'
  | 'ketua_bpf'
  | 'ketua_apel'
  | 'penyelaras_odl'
  | 'penyelaras_wbl'
  | 'penyelaras_stackable'
  | 'penyelaras_apel_a'
  | 'penyelaras_apel_c'
  | 'penyelaras_apel_q';

export type DivisionId = 'pusat' | 'bpf' | 'apel';

export interface UserRole {
  id: RoleId;
  name: string;
  title: string;
  department: string;
  divisionId: DivisionId;
  avatar: string;
  email: string;
  badge: string;
  phone?: string;
  customNotes?: string;
  responsibilities: string[];
  kpiCodes: string[];
  subordinateRoleIds?: RoleId[];
}

export type RAGStatus = 'green' | 'amber' | 'red' | 'completed' | 'not_started';
export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';
export type QuarterId = 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Q5' | 'Q6' | 'Q7' | 'Q8';
export type PhaseId = 'Phase1' | 'Phase2';

export interface TaskItem {
  id: string;
  code?: string;
  title: string;
  description: string;
  ownerRoleId: RoleId;
  divisionId: DivisionId;
  quarter: QuarterId;
  targetDate: string; // YYYY-MM-DD
  status: RAGStatus;
  progress: number; // 0 to 100
  priority: PriorityLevel;
  kpiRef?: string;
  evidenceRequired: string;
  evidenceSubmitted?: string;
  evidenceUrl?: string;
  lastUpdated: string;
  comments?: string[];
  isQuickWin?: boolean;
  isEscalated?: boolean;
  daysToDeadline?: number;
}

export interface StrategicKPI {
  code: string;
  title: string;
  ownerRoleId: RoleId;
  divisionId: DivisionId;
  targetYear1: string;
  targetYear2: string;
  currentActual: string;
  unit: string;
  numericTargetY1: number;
  numericActual: number;
  numericTargetY2: number;
  status: RAGStatus;
  evidenceProof: string;
  notes: string;
}

export interface RiskItem {
  code: string;
  description: string;
  level: 'Tinggi' | 'Sederhana' | 'Rendah';
  mitigation: string;
  ownerRoleId: RoleId;
  status: 'Aktif' | 'Terkawal' | 'Selesai';
  residualRisk: 'Tinggi' | 'Sederhana' | 'Rendah';
  lastReviewed: string;
}

export interface DecisionGatewayItem {
  id: string;
  title: string;
  quarter: QuarterId;
  category: 'Scale' | 'Fix' | 'Stop/Pause' | 'Mandat';
  description: string;
  mandatoryCriteria: string;
  status: 'Lulus' | 'Dalam Semakan' | 'Perlu Pemulihan 90 Hari' | 'Tertangguh';
  actionPlan: string;
  decisionDate: string;
  decisionBy: string;
  notes: string;
}

export interface DirectorDecisionD {
  code: 'D1' | 'D2' | 'D3' | 'D4' | 'D5' | 'D6';
  title: string;
  description: string;
  deadlineDays: number;
  status: 'Disahkan' | 'Dalam Tindakan' | 'Menunggu Input';
  outputDoc: string;
  assignedTo: string;
  dateDecided?: string;
}

export interface CoreSOP {
  id: string;
  code: string;
  title: string;
  ownerRoleId: RoleId;
  status: 'Draf' | 'Semakan' | 'Diluluskan' | 'Dikuatkuasakan';
  approvedDate?: string;
  version: string;
  summary: string;
}

export interface APELCandidate {
  id: string;
  candidateName: string;
  icNo: string;
  type: 'APEL.A' | 'APEL.C' | 'APEL.Q' | 'APEL.M';
  programApplied: string;
  submissionDate: string;
  stage: 'Saringan Awal' | 'Portfolio Diterima' | 'Penilaian Panel' | 'Semakan Senat' | 'Selesai';
  daysInProcess: number;
  slaMaxDays: number;
  slaStatus: 'Dalam SLA' | 'Hampir Tamat' | 'Melebihi SLA';
  assessor: string;
  result: 'Lulus' | 'Dalam Proses' | 'Perlu Tambahan Bukti' | 'Gagal';
  notes: string;
}

export interface ActivePartner {
  id: string;
  partnerName: string;
  sector: string;
  type: 'WBL' | 'Stackable' | 'ODL' | 'APEL';
  mouDate: string;
  hasActiveEngagement: boolean;
  activitiesIn12Months: string[];
  contactPerson: string;
  status: 'Aktif' | 'Tidak Aktif (MoU Sahaja)' | 'Dalam Rundingan';
  studentsCount: number;
}

export interface StackableModule {
  id: string;
  moduleCode: string;
  moduleName: string;
  pathwayName: string;
  enrollmentCount: number;
  completionRate: number; // percentage
  status: 'Aktif' | 'Rintis' | 'Pembangunan' | 'Arkib';
  priceMYR: number;
  costCovered: boolean;
}

export interface PushAlert {
  id: string;
  title: string;
  message: string;
  type: 'urgent' | 'warning' | 'info' | 'success';
  recipientRoleId: RoleId | 'all';
  timestamp: string;
  isRead: boolean;
  actionLink?: string;
  relatedTaskId?: string;
  isEscalation?: boolean;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  userRoleId: RoleId;
  action: string;
  details: string;
  category: 'Task' | 'KPI' | 'APEL' | 'Decision' | 'System';
}
