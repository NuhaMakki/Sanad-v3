import type { RiskBand, Role, TicketStatus, NotificationKind } from '@/types/domain';

export const roleLabels: Record<Role, string> = {
  student: 'طالب',
  advisor: 'مرشد أكاديمي',
  staff: 'موظف',
  admin: 'مدير النظام',
};

export const riskBandLabels: Record<RiskBand, string> = {
  safe: 'في السليم',
  normal: 'عادي',
  early: 'بداية مؤشر خطر',
  probable: 'خطر محتمل',
  high: 'خطر مرتفع',
};

export const riskBandColors: Record<RiskBand, { bg: string; text: string; dot: string }> = {
  safe: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-600' },
  normal: { bg: 'bg-teal-50', text: 'text-teal-700', dot: 'bg-teal-600' },
  early: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-600' },
  probable: { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-600' },
  high: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-600' },
};

export const ticketStatusLabels: Record<TicketStatus, string> = {
  waiting: 'في الانتظار',
  in_service: 'قيد الخدمة',
  deferred: 'مؤجل',
  transferred: 'محوّل',
  closed: 'منتهي',
};

export const ticketStatusColors: Record<TicketStatus, { bg: string; text: string }> = {
  waiting: { bg: 'bg-blue-50', text: 'text-blue-700' },
  in_service: { bg: 'bg-primary-50', text: 'text-primary-700' },
  deferred: { bg: 'bg-amber-50', text: 'text-amber-700' },
  transferred: { bg: 'bg-violet-50', text: 'text-violet-700' },
  closed: { bg: 'bg-slate-100', text: 'text-slate-600' },
};

export const notificationKindLabels: Record<NotificationKind, string> = {
  turn_near: 'اقتراب الدور',
  transferred: 'تحويل',
  staff_message: 'رسالة من المسؤول',
  risk_flag: 'مؤشر خطر',
  congestion: 'ازدحام',
  high_priority_entry: 'حالة ذات أولوية',
  general: 'عام',
};
