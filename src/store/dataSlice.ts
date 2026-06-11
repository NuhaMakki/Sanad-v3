import type { DataSlice, SliceCreator } from './types';
import { colleges, departments } from '@/data/colleges';
import { serviceDesks } from '@/data/serviceDesks';
import { problemTypes, routingRules, priorityRules } from '@/data/problemTypes';
import { staffAndAdvisors } from '@/data/users';
import { studentUsers, studentProfiles } from '@/data/students';
import { seedForms, seedKnowledgeSources } from '@/data/notificationsSeed';
import { nextId } from '@/utils/id';

export const createDataSlice: SliceCreator<DataSlice> = (set, get) => ({
  users: [...studentUsers, ...staffAndAdvisors],
  studentProfiles,
  colleges,
  departments,
  serviceDesks,
  problemTypes,
  routingRules,
  priorityRules,
  knowledgeSources: seedKnowledgeSources,
  forms: seedForms,

  updatePriorityRule: (id, patch) => {
    set((s) => ({
      priorityRules: s.priorityRules.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
    const actor = get().currentUser;
    get().appendAudit({
      actorId: actor?.id ?? 'system',
      actorName: actor?.name ?? 'النظام',
      actionType: 'تعديل قواعد الأولوية',
      mode: 'manual',
      details: `تعديل قاعدة الأولوية ${id}`,
    });
  },

  updateRoutingRule: (id, deskId) => {
    set((s) => ({
      routingRules: s.routingRules.map((r) => (r.id === id ? { ...r, deskId } : r)),
    }));
    const actor = get().currentUser;
    const desk = get().serviceDesks.find((d) => d.id === deskId);
    get().appendAudit({
      actorId: actor?.id ?? 'system',
      actorName: actor?.name ?? 'النظام',
      actionType: 'تعديل قواعد التوجيه',
      deskId,
      mode: 'manual',
      details: `تغيير الجهة المسؤولة إلى ${desk?.name ?? deskId}`,
    });
  },

  addKnowledgeSource: (name, type) => {
    set((s) => ({
      knowledgeSources: [
        ...s.knowledgeSources,
        { id: nextId('KS'), name, type, addedAt: new Date().toISOString().slice(0, 10) },
      ],
    }));
    const actor = get().currentUser;
    get().appendAudit({
      actorId: actor?.id ?? 'system',
      actorName: actor?.name ?? 'النظام',
      actionType: 'إضافة مصدر معرفة',
      mode: 'manual',
      details: `إضافة «${name}» لمصادر معرفة المساعد`,
    });
  },

  removeKnowledgeSource: (id) =>
    set((s) => ({ knowledgeSources: s.knowledgeSources.filter((k) => k.id !== id) })),

  toggleForm: (id) =>
    set((s) => ({ forms: s.forms.map((f) => (f.id === id ? { ...f, active: !f.active } : f)) })),

  addForm: (name) =>
    set((s) => ({
      forms: [...s.forms, { id: nextId('FRM'), name, fieldsCount: 4, active: true }],
    })),

  removeForm: (id) => set((s) => ({ forms: s.forms.filter((f) => f.id !== id) })),
});
