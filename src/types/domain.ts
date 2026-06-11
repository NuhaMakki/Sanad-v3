// نموذج النطاق الكامل لمنصة «سند» — كل الكيانات تترابط عبر المعرّفات (ids)

export type Role = 'student' | 'advisor' | 'staff' | 'admin';

/** سليم / عادي / بداية مؤشر / خطر محتمل / خطر مرتفع */
export type RiskBand = 'safe' | 'normal' | 'early' | 'probable' | 'high';

export type TicketStatus = 'waiting' | 'in_service' | 'deferred' | 'transferred' | 'closed';

export interface College {
  id: string;
  name: string;
  departmentIds: string[];
}

export interface Department {
  id: string;
  name: string;
  collegeId: string;
}

export interface OfficeHours {
  from: string; // "09:00"
  to: string; // "14:00"
}

/** جهة خدمية / مكتب مسؤول */
export interface ServiceDesk {
  id: string;
  name: string;
  description: string;
  staffIds: string[];
  officeHours: OfficeHours;
  handledProblemTypeIds: string[];
}

export interface User {
  id: string;
  name: string;
  role: Role;
  universityId: string;
  email: string;
  collegeId?: string;
  deskId?: string; // للموظف
  advisorId?: string; // للطالب: مرشده الأكاديمي
  available?: boolean; // للموظف: متاح الآن؟
  avatarColor: string;
}

export interface CourseRecord {
  code: string;
  name: string;
  grade: number; // من 100 (درجة الأعمال الفصلية حتى الآن)
  absencePct: number;
}

export interface StudentProfile {
  userId: string;
  collegeId: string;
  departmentId: string;
  level: number; // المستوى الدراسي
  gpa: number; // من 5
  gpaHistory: number[]; // آخر 4 فصول، الأقدم أولًا
  attendancePct: number;
  midtermAvg: number; // من 100
  isGraduating: boolean;
  graduateDelayed: boolean;
  warningsCount: number;
  repeatedAdminIssues: number; // عدد المشاكل الإدارية المتكررة
  daysInactive: number; // أيام منذ آخر دخول للنظام
  courses: CourseRecord[];
  notes: string;
}

export interface ProblemType {
  id: string;
  label: string;
  icon: string; // اسم أيقونة lucide
  basePriority: number;
}

export interface RoutingRule {
  id: string;
  problemTypeId: string;
  collegeId: string | '*';
  deskId: string;
}

export type PriorityRuleKey = 'graduating' | 'risk' | 'urgent' | 'waiting';

export interface PriorityRule {
  id: string;
  label: string;
  key: PriorityRuleKey;
  points: number;
  enabled: boolean;
}

export interface TicketComment {
  by: string; // userId
  byName: string;
  text: string;
  internal: boolean;
  at: number;
}

export interface TicketHistoryEntry {
  action: string;
  at: number;
  by: string;
}

export interface QueueTicket {
  id: string;
  studentId: string;
  deskId: string;
  assignedStaffId: string;
  problemTypeId: string;
  status: TicketStatus;
  onCampus: boolean;
  answers: string[]; // إجابات الميني-شات التوضيحي
  createdAt: number;
  waitingMinutes: number;
  priorityScore: number;
  priorityBreakdown: string[];
  urgent: boolean;
  comments: TicketComment[];
  studentMessage?: string; // رسالة من المسؤول تظهر للطالب
  closedAt?: number;
  history: TicketHistoryEntry[];
}

export interface ChatMessage {
  id: string;
  from: 'user' | 'bot';
  text: string;
  chips?: string[];
  at: number;
}

export interface ChatSession {
  id: string;
  studentId: string;
  messages: ChatMessage[];
}

export type AlertSource = 'risk_engine' | 'chatbot' | 'manual';

export interface AdvisorAlert {
  id: string;
  studentId: string;
  advisorId: string;
  source: AlertSource;
  reason: string;
  severity: RiskBand;
  urgent: boolean;
  acknowledged: boolean;
  createdAt: number;
}

export interface Intervention {
  id: string;
  studentId: string;
  advisorId: string;
  type: string;
  summary: string;
  date: string; // "2026-05-12"
}

export interface ReportSection {
  heading: string;
  body: string;
}

export type ReportTypeId = 1 | 2 | 3 | 4 | 5 | 6;

export interface AdvisoryReport {
  id: string;
  type: ReportTypeId;
  typeName: string;
  studentId: string;
  advisorId: string;
  title: string;
  sections: ReportSection[];
  createdAt: number;
}

export interface EmailItem {
  id: string;
  ownerRole: Exclude<Role, 'student'>;
  from: string;
  fromEmail: string;
  subject: string;
  body: string;
  receivedAt: string; // نص عربي نسبي للعرض
  read: boolean;
  replied: boolean;
  aiDraft: string;
}

export type NotificationKind =
  | 'turn_near'
  | 'transferred'
  | 'staff_message'
  | 'risk_flag'
  | 'congestion'
  | 'high_priority_entry'
  | 'general';

export interface AppNotification {
  id: string;
  targetUserId: string;
  title: string;
  body: string;
  kind: NotificationKind;
  read: boolean;
  createdAt: number;
  linkTo?: string;
}

export interface AuditEntry {
  id: string;
  actorId: string | 'system';
  actorName: string;
  actionType: string;
  targetStudentId?: string;
  targetStudentName?: string;
  deskId?: string;
  mode: 'manual' | 'automatic';
  details: string;
  at: number;
}

export interface KnowledgeSource {
  id: string;
  name: string;
  type: string; // "ملف PDF" | "رابط" | "نص"
  addedAt: string;
}

export interface FormDef {
  id: string;
  name: string;
  fieldsCount: number;
  active: boolean;
}

/** نتيجة محرك التدخل المبكر */
export interface RiskResult {
  score: number; // 0-100
  band: RiskBand;
  reasons: string[];
  recommendation: string;
  suggestedAction: string;
  urgent: boolean; // تدخل عاجل أم متابعة فقط
}
