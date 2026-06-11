import type { AdvisorSlice, SliceCreator } from './types';
import { seedAlerts, seedInterventions } from '@/data/notificationsSeed';
import { seedReports } from '@/data/reports';
import { nextId } from '@/utils/id';

export const createAdvisorSlice: SliceCreator<AdvisorSlice> = (set, get) => ({
  alerts: seedAlerts,
  interventions: seedInterventions,
  reports: seedReports,

  raiseAlert: (alert) => {
    const s = get();
    const student = s.users.find((u) => u.id === alert.studentId);
    set((st) => ({
      alerts: [
        { ...alert, id: nextId('ALR'), acknowledged: false, createdAt: Date.now() },
        ...st.alerts,
      ],
    }));
    get().appendAudit({
      actorId: 'system',
      actorName: 'النظام',
      actionType: 'توليد تنبيه خطر',
      targetStudentId: alert.studentId,
      targetStudentName: student?.name,
      mode: 'automatic',
      details: alert.reason,
    });
    get().notify([alert.advisorId], {
      title: alert.urgent ? 'تنبيه عاجل من المساعد' : 'مؤشر خطر جديد',
      body: `${student?.name ?? 'طالب'}: ${alert.reason}`,
      kind: 'risk_flag',
      linkTo: `/advisor/students/${alert.studentId}`,
    });
  },

  acknowledgeAlert: (alertId) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a)),
    })),

  addIntervention: (i) => {
    set((s) => ({ interventions: [{ ...i, id: nextId('INT') }, ...s.interventions] }));
    const s = get();
    const student = s.users.find((u) => u.id === i.studentId);
    get().appendAudit({
      actorId: i.advisorId,
      actorName: s.users.find((u) => u.id === i.advisorId)?.name ?? '',
      actionType: 'تسجيل تدخل إرشادي',
      targetStudentId: i.studentId,
      targetStudentName: student?.name,
      mode: 'manual',
      details: `${i.type}: ${i.summary}`,
    });
  },
});
