import type { NotificationSlice, SliceCreator } from './types';
import { seedNotifications } from '@/data/notificationsSeed';
import { nextId } from '@/utils/id';

export const createNotificationSlice: SliceCreator<NotificationSlice> = (set, get) => ({
  notifications: seedNotifications,
  toasts: [],

  notify: (targetUserIds, payload) => {
    const currentUserId = get().currentUser?.id;
    const newNotifications = targetUserIds.map((targetUserId) => ({
      id: nextId('NTF'),
      targetUserId,
      title: payload.title,
      body: payload.body,
      kind: payload.kind,
      read: false,
      createdAt: Date.now(),
      linkTo: payload.linkTo,
    }));

    set((s) => ({ notifications: [...newNotifications, ...s.notifications] }));

    // توست فوري إذا كان المستخدم الحالي من المستهدفين
    if (currentUserId && targetUserIds.includes(currentUserId)) {
      const toastId = nextId('TST');
      set((s) => ({
        toasts: [...s.toasts, { id: toastId, title: payload.title, body: payload.body }],
      }));
      setTimeout(() => get().dismissToast(toastId), 6000);
    }
  },

  markAllRead: () => {
    const userId = get().currentUser?.id;
    if (!userId) return;
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.targetUserId === userId ? { ...n, read: true } : n,
      ),
    }));
  },

  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),

  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
});
