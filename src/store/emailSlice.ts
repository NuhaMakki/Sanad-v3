import type { EmailSlice, SliceCreator } from './types';
import { seedEmails } from '@/data/emails';

export const createEmailSlice: SliceCreator<EmailSlice> = (set, get) => ({
  emails: seedEmails,
  connectedProvider: null,

  connectProvider: (provider) => {
    set({ connectedProvider: provider });
    const actor = get().currentUser;
    get().appendAudit({
      actorId: actor?.id ?? 'system',
      actorName: actor?.name ?? 'النظام',
      actionType: 'ربط بريد إلكتروني',
      mode: 'manual',
      details: `ربط حساب ${provider} وتفعيل مساعد الرد`,
    });
  },

  markEmailRead: (id) =>
    set((s) => ({ emails: s.emails.map((e) => (e.id === id ? { ...e, read: true } : e)) })),

  sendReply: (id) => {
    set((s) => ({ emails: s.emails.map((e) => (e.id === id ? { ...e, replied: true } : e)) }));
    const actor = get().currentUser;
    const email = get().emails.find((e) => e.id === id);
    get().appendAudit({
      actorId: actor?.id ?? 'system',
      actorName: actor?.name ?? 'النظام',
      actionType: 'إرسال رد بريدي',
      mode: 'manual',
      details: `رد على «${email?.subject ?? ''}» بمسودة مساعد الرد بعد المراجعة`,
    });
  },
});
