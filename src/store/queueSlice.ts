import type { QueueTicket } from '@/types/domain';
import type { QueueSlice, SliceCreator } from './types';
import { seedTickets } from '@/data/tickets';
import { resolveRoute } from '@/engines/routing';
import { computePriority } from '@/engines/priority';
import { nextId } from '@/utils/id';

export const createQueueSlice: SliceCreator<QueueSlice> = (set, get) => ({
  tickets: seedTickets,

  createTicket: (input) => {
    const s = get();
    const student = s.users.find((u) => u.id === input.studentId);
    const profile = s.studentProfiles.find((p) => p.userId === input.studentId);
    const problemType = s.problemTypes.find((p) => p.id === input.problemTypeId);
    if (!student || !profile || !problemType) return null;

    const route = resolveRoute(input.problemTypeId, profile.collegeId, s.routingRules, s.serviceDesks);
    if (!route) return null;

    const urgent = input.urgent ?? false;
    const { score, breakdown } = computePriority(
      { problemType, profile, urgent, waitingMinutes: 0 },
      s.priorityRules,
    );

    const ticket: QueueTicket = {
      id: nextId('TKT'),
      studentId: input.studentId,
      deskId: route.deskId,
      assignedStaffId: route.staffId,
      problemTypeId: input.problemTypeId,
      status: 'waiting',
      onCampus: input.onCampus,
      answers: input.answers,
      createdAt: Date.now(),
      waitingMinutes: 0,
      priorityScore: score,
      priorityBreakdown: breakdown,
      urgent,
      comments: [],
      history: [{ action: input.onCampus ? 'دخل الطابور' : 'دخل الطابور (خارج المقر)', at: Date.now(), by: input.studentId }],
    };

    set((st) => ({ tickets: [...st.tickets, ticket] }));

    const desk = s.serviceDesks.find((d) => d.id === route.deskId);
    get().appendAudit({
      actorId: input.studentId,
      actorName: student.name,
      actionType: 'دخول طابور',
      targetStudentId: input.studentId,
      targetStudentName: student.name,
      deskId: route.deskId,
      mode: 'manual',
      details: `${problemType.label} — أولوية ${score}`,
    });

    if (score >= 40) {
      get().notify([route.staffId], {
        title: 'حالة ذات أولوية عالية',
        body: `دخل الطالب ${student.name} طابور ${desk?.name ?? ''} بأولوية ${score} — ${problemType.label}.`,
        kind: 'high_priority_entry',
      });
    }

    return ticket;
  },

  advanceQueue: (deskId, mode) => {
    const s = get();
    const waiting = s.tickets
      .filter((t) => t.deskId === deskId && t.status === 'waiting')
      .sort((a, b) => b.priorityScore - a.priorityScore || a.createdAt - b.createdAt);
    const head = waiting[0];
    if (!head) return;

    const student = s.users.find((u) => u.id === head.studentId);
    const desk = s.serviceDesks.find((d) => d.id === deskId);

    set((st) => ({
      tickets: st.tickets.map((t) =>
        t.id === head.id
          ? {
              ...t,
              status: 'closed' as const,
              closedAt: Date.now(),
              history: [...t.history, { action: 'تم استقبال الطالب وإنهاء الحالة', at: Date.now(), by: head.assignedStaffId }],
            }
          : t,
      ),
    }));

    get().appendAudit({
      actorId: mode === 'manual' ? head.assignedStaffId : 'system',
      actorName: mode === 'manual' ? (s.users.find((u) => u.id === head.assignedStaffId)?.name ?? '') : 'النظام',
      actionType: 'تقديم طالب',
      targetStudentId: head.studentId,
      targetStudentName: student?.name,
      deskId,
      mode,
      details: `استقبال ${student?.name ?? ''} وإنهاء حالته في ${desk?.name ?? ''}`,
    });

    // إشعار من اقترب دورهم (أول اثنين في الطابور الجديد)
    const remaining = waiting.slice(1, 3);
    remaining.forEach((t, idx) => {
      get().notify([t.studentId], {
        title: 'اقترب دورك',
        body: idx === 0 ? `أنت التالي في طابور ${desk?.name ?? ''} — كن جاهزًا.` : `أمامك شخص واحد في طابور ${desk?.name ?? ''}.`,
        kind: 'turn_near',
        linkTo: `/student/ticket/${t.id}`,
      });
    });
  },

  deferTicket: (ticketId) => {
    const s = get();
    const ticket = s.tickets.find((t) => t.id === ticketId);
    if (!ticket) return;
    const student = s.users.find((u) => u.id === ticket.studentId);
    set((st) => ({
      tickets: st.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: 'deferred' as const,
              priorityScore: Math.max(0, t.priorityScore - 5),
              history: [...t.history, { action: 'تم تأجيل الطالب', at: Date.now(), by: t.assignedStaffId }],
            }
          : t,
      ),
    }));
    get().appendAudit({
      actorId: ticket.assignedStaffId,
      actorName: s.users.find((u) => u.id === ticket.assignedStaffId)?.name ?? '',
      actionType: 'تأخير طالب',
      targetStudentId: ticket.studentId,
      targetStudentName: student?.name,
      deskId: ticket.deskId,
      mode: 'manual',
      details: 'تأجيل مؤقت مع الاحتفاظ بالطلب',
    });
    get().notify([ticket.studentId], {
      title: 'تم تأجيل دورك مؤقتًا',
      body: 'أجّل المسؤول دورك مع الاحتفاظ بطلبك — تابع حالة الطابور من صفحتك.',
      kind: 'general',
      linkTo: `/student/ticket/${ticket.id}`,
    });
  },

  transferTicket: (ticketId, newDeskId) => {
    const s = get();
    const ticket = s.tickets.find((t) => t.id === ticketId);
    if (!ticket) return;
    const student = s.users.find((u) => u.id === ticket.studentId);
    const newDesk = s.serviceDesks.find((d) => d.id === newDeskId);
    if (!newDesk || newDesk.staffIds.length === 0) return;
    const newStaffId = newDesk.staffIds[0];

    set((st) => ({
      tickets: st.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              deskId: newDeskId,
              assignedStaffId: newStaffId,
              status: 'waiting' as const,
              history: [...t.history, { action: `تم تحويله إلى ${newDesk.name}`, at: Date.now(), by: t.assignedStaffId }],
            }
          : t,
      ),
    }));

    get().appendAudit({
      actorId: ticket.assignedStaffId,
      actorName: s.users.find((u) => u.id === ticket.assignedStaffId)?.name ?? '',
      actionType: 'تحويل طالب',
      targetStudentId: ticket.studentId,
      targetStudentName: student?.name,
      deskId: newDeskId,
      mode: 'manual',
      details: `تحويل إلى ${newDesk.name}`,
    });
    get().notify([ticket.studentId], {
      title: 'تم تحويل طلبك',
      body: `حُوّل طلبك إلى ${newDesk.name} وستتم خدمتك حسب أولويتك.`,
      kind: 'transferred',
      linkTo: `/student/ticket/${ticket.id}`,
    });
    get().notify([newStaffId], {
      title: 'طلب محوّل إليك',
      body: `وصلك طلب محوّل من جهة أخرى للطالب ${student?.name ?? ''}.`,
      kind: 'general',
    });
  },

  closeTicket: (ticketId) => {
    const s = get();
    const ticket = s.tickets.find((t) => t.id === ticketId);
    if (!ticket) return;
    const student = s.users.find((u) => u.id === ticket.studentId);
    set((st) => ({
      tickets: st.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: 'closed' as const,
              closedAt: Date.now(),
              history: [...t.history, { action: 'تم إنهاء الحالة', at: Date.now(), by: t.assignedStaffId }],
            }
          : t,
      ),
    }));
    get().appendAudit({
      actorId: ticket.assignedStaffId,
      actorName: s.users.find((u) => u.id === ticket.assignedStaffId)?.name ?? '',
      actionType: 'إنهاء حالة',
      targetStudentId: ticket.studentId,
      targetStudentName: student?.name,
      deskId: ticket.deskId,
      mode: 'manual',
      details: 'إنهاء الحالة من لوحة المسؤول',
    });
    get().notify([ticket.studentId], {
      title: 'تم إنهاء طلبك',
      body: 'أنهى المسؤول حالتك — نتمنى أن تكون الخدمة قد تمت بما يرضيك.',
      kind: 'general',
    });
  },

  addTicketComment: (ticketId, text, internal) => {
    const s = get();
    const actor = s.currentUser;
    if (!actor) return;
    set((st) => ({
      tickets: st.tickets.map((t) =>
        t.id === ticketId
          ? { ...t, comments: [...t.comments, { by: actor.id, byName: actor.name, text, internal, at: Date.now() }] }
          : t,
      ),
    }));
  },

  messageStudent: (ticketId, text) => {
    const s = get();
    const ticket = s.tickets.find((t) => t.id === ticketId);
    if (!ticket) return;
    set((st) => ({
      tickets: st.tickets.map((t) => (t.id === ticketId ? { ...t, studentMessage: text } : t)),
    }));
    get().notify([ticket.studentId], {
      title: 'رسالة من المسؤول',
      body: text,
      kind: 'staff_message',
      linkTo: `/student/ticket/${ticket.id}`,
    });
  },

  setOfficeHours: (deskId, from, to) => {
    set((st) => ({
      serviceDesks: st.serviceDesks.map((d) => (d.id === deskId ? { ...d, officeHours: { from, to } } : d)),
    }));
  },

  toggleAvailability: (staffId) => {
    set((st) => ({
      users: st.users.map((u) => (u.id === staffId ? { ...u, available: !u.available } : u)),
    }));
  },

  recomputePriorities: () => {
    const s = get();
    set({
      tickets: s.tickets.map((t) => {
        if (t.status !== 'waiting' && t.status !== 'deferred') return t;
        const profile = s.studentProfiles.find((p) => p.userId === t.studentId);
        const problemType = s.problemTypes.find((p) => p.id === t.problemTypeId);
        if (!profile || !problemType) return t;
        const waitingMinutes = t.waitingMinutes + 1;
        const { score, breakdown } = computePriority(
          { problemType, profile, urgent: t.urgent, waitingMinutes },
          s.priorityRules,
        );
        return { ...t, waitingMinutes, priorityScore: score, priorityBreakdown: breakdown };
      }),
    });
  },
});
