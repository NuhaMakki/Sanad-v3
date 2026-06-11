import type { AuditSlice, SliceCreator } from './types';
import { seedAudit } from '@/data/notificationsSeed';
import { nextId } from '@/utils/id';

export const createAuditSlice: SliceCreator<AuditSlice> = (set) => ({
  auditEntries: seedAudit,

  appendAudit: (entry) =>
    set((s) => ({
      auditEntries: [{ ...entry, id: nextId('AUD'), at: Date.now() }, ...s.auditEntries],
    })),
});
