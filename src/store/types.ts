import type { StateCreator } from 'zustand';
import type {
  AdvisorAlert,
  AdvisoryReport,
  AppNotification,
  AuditEntry,
  ChatMessage,
  College,
  Department,
  EmailItem,
  FormDef,
  Intervention,
  KnowledgeSource,
  NotificationKind,
  PriorityRule,
  ProblemType,
  QueueTicket,
  RoutingRule,
  ServiceDesk,
  StudentProfile,
  User,
} from '@/types/domain';

export interface AuthSlice {
  currentUser: User | null;
  login: (userId: string) => boolean;
  loginByUniversityId: (universityId: string) => boolean;
  logout: () => void;
}

export interface DataSlice {
  users: User[];
  studentProfiles: StudentProfile[];
  colleges: College[];
  departments: Department[];
  serviceDesks: ServiceDesk[];
  problemTypes: ProblemType[];
  routingRules: RoutingRule[];
  priorityRules: PriorityRule[];
  knowledgeSources: KnowledgeSource[];
  forms: FormDef[];
  updatePriorityRule: (id: string, patch: Partial<PriorityRule>) => void;
  updateRoutingRule: (id: string, deskId: string) => void;
  addKnowledgeSource: (name: string, type: string) => void;
  removeKnowledgeSource: (id: string) => void;
  toggleForm: (id: string) => void;
  addForm: (name: string) => void;
  removeForm: (id: string) => void;
}

export interface CreateTicketInput {
  studentId: string;
  problemTypeId: string;
  onCampus: boolean;
  answers: string[];
  urgent?: boolean;
}

export interface QueueSlice {
  tickets: QueueTicket[];
  createTicket: (input: CreateTicketInput) => QueueTicket | null;
  advanceQueue: (deskId: string, mode: 'manual' | 'automatic') => void;
  deferTicket: (ticketId: string) => void;
  transferTicket: (ticketId: string, newDeskId: string) => void;
  closeTicket: (ticketId: string) => void;
  addTicketComment: (ticketId: string, text: string, internal: boolean) => void;
  messageStudent: (ticketId: string, text: string) => void;
  setOfficeHours: (deskId: string, from: string, to: string) => void;
  toggleAvailability: (staffId: string) => void;
  recomputePriorities: () => void;
}

export interface ChatSlice {
  chatMessages: ChatMessage[];
  isBotTyping: boolean;
  sendChatMessage: (text: string) => Promise<void>;
  resetChat: () => void;
}

export interface AdvisorSlice {
  alerts: AdvisorAlert[];
  interventions: Intervention[];
  reports: AdvisoryReport[];
  raiseAlert: (alert: Omit<AdvisorAlert, 'id' | 'createdAt' | 'acknowledged'>) => void;
  acknowledgeAlert: (alertId: string) => void;
  addIntervention: (i: Omit<Intervention, 'id'>) => void;
}

export interface EmailSlice {
  emails: EmailItem[];
  connectedProvider: string | null;
  connectProvider: (provider: string) => void;
  markEmailRead: (id: string) => void;
  sendReply: (id: string) => void;
}

export interface NotifyPayload {
  title: string;
  body: string;
  kind: NotificationKind;
  linkTo?: string;
}

export interface ToastItem {
  id: string;
  title: string;
  body: string;
}

export interface NotificationSlice {
  notifications: AppNotification[];
  toasts: ToastItem[];
  notify: (targetUserIds: string[], payload: NotifyPayload) => void;
  markAllRead: () => void;
  markNotificationRead: (id: string) => void;
  dismissToast: (id: string) => void;
}

export interface AuditSlice {
  auditEntries: AuditEntry[];
  appendAudit: (entry: Omit<AuditEntry, 'id' | 'at'>) => void;
}

export interface SimulationSlice {
  simulationRunning: boolean;
  startSimulation: () => void;
  stopSimulation: () => void;
  tick: () => void;
}

export type AppState = AuthSlice &
  DataSlice &
  QueueSlice &
  ChatSlice &
  AdvisorSlice &
  EmailSlice &
  NotificationSlice &
  AuditSlice &
  SimulationSlice;

export type SliceCreator<T> = StateCreator<AppState, [], [], T>;
