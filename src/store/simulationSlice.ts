import type { SimulationSlice, SliceCreator } from './types';
import { storyStudentIds } from '@/data/students';

let intervalId: ReturnType<typeof setInterval> | null = null;
let tickCount = 0;
const lastCongestionTick: Record<string, number> = {};

/**
 * محرك المحاكاة: كل 5 ثوانٍ (= دقيقة افتراضية) يحرّك الطوابير ويولّد أحداثًا
 * حتى يبدو الديمو حيًا. طلاب القصة مستثنون من العشوائية حفاظًا على السردية.
 */
export const createSimulationSlice: SliceCreator<SimulationSlice> = (set, get) => ({
  simulationRunning: false,

  startSimulation: () => {
    if (intervalId !== null) return;
    set({ simulationRunning: true });
    intervalId = setInterval(() => get().tick(), 5000);
  },

  stopSimulation: () => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    set({ simulationRunning: false });
  },

  tick: () => {
    const s = get();
    tickCount += 1;

    // 1) تقدّم الزمن: دقائق الانتظار + إعادة حساب الأولوية (تراكم ضد التجويع)
    s.recomputePriorities();

    // 2) تقدم الطوابير تلقائيًا للجهات المتاحة (لا نلمس طلاب القصة آليًا)
    for (const desk of s.serviceDesks) {
      const staffAvailable = desk.staffIds.some(
        (id) => s.users.find((u) => u.id === id)?.available,
      );
      if (!staffAvailable) continue;
      const waiting = s.tickets
        .filter((t) => t.deskId === desk.id && t.status === 'waiting')
        .sort((a, b) => b.priorityScore - a.priorityScore || a.createdAt - b.createdAt);
      const head = waiting[0];
      if (head && !storyStudentIds.includes(head.studentId) && Math.random() < 0.3) {
        get().advanceQueue(desk.id, 'automatic');
      }
    }

    // 3) طالب walk-in عشوائي أحيانًا
    if (Math.random() < 0.15) {
      const candidates = s.users.filter(
        (u) =>
          u.role === 'student' &&
          !storyStudentIds.includes(u.id) &&
          !s.tickets.some((t) => t.studentId === u.id && (t.status === 'waiting' || t.status === 'deferred')),
      );
      const student = candidates[Math.floor(Math.random() * candidates.length)];
      const problemType = s.problemTypes[Math.floor(Math.random() * s.problemTypes.length)];
      if (student && problemType) {
        get().createTicket({
          studentId: student.id,
          problemTypeId: problemType.id,
          onCampus: Math.random() < 0.6,
          answers: ['(دخول سريع عبر QR في المقر)'],
        });
      }
    }

    // 4) تنبيه ازدحام للإدارة (مع throttle كل 12 دقيقة افتراضية لكل جهة)
    const admin = s.users.find((u) => u.role === 'admin');
    if (admin) {
      for (const desk of s.serviceDesks) {
        const count = s.tickets.filter((t) => t.deskId === desk.id && t.status === 'waiting').length;
        if (count > 6 && tickCount - (lastCongestionTick[desk.id] ?? -100) > 12) {
          lastCongestionTick[desk.id] = tickCount;
          get().notify([admin.id], {
            title: 'ازدحام مرتفع',
            body: `${desk.name}: ${count} طلاب في الانتظار حاليًا.`,
            kind: 'congestion',
          });
          get().appendAudit({
            actorId: 'system',
            actorName: 'النظام',
            actionType: 'تنبيه ازدحام',
            deskId: desk.id,
            mode: 'automatic',
            details: `${count} منتظرين في ${desk.name}`,
          });
        }
      }
    }
  },
});
