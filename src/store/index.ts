import { create } from 'zustand';
import type { AppState } from './types';
import { createAuthSlice } from './authSlice';
import { createDataSlice } from './dataSlice';
import { createQueueSlice } from './queueSlice';
import { createChatSlice } from './chatSlice';
import { createAdvisorSlice } from './advisorSlice';
import { createEmailSlice } from './emailSlice';
import { createNotificationSlice } from './notificationSlice';
import { createAuditSlice } from './auditSlice';
import { createSimulationSlice } from './simulationSlice';
import type { QueueTicket } from '@/types/domain';

export const useAppStore = create<AppState>()((...a) => ({
  ...createAuthSlice(...a),
  ...createDataSlice(...a),
  ...createQueueSlice(...a),
  ...createChatSlice(...a),
  ...createAdvisorSlice(...a),
  ...createEmailSlice(...a),
  ...createNotificationSlice(...a),
  ...createAuditSlice(...a),
  ...createSimulationSlice(...a),
}));

/** الطابور مرتبًا بالأولوية ثم بوقت الدخول */
export function sortQueue(tickets: QueueTicket[]): QueueTicket[] {
  return [...tickets].sort((a, b) => b.priorityScore - a.priorityScore || a.createdAt - b.createdAt);
}

export function waitingForDesk(tickets: QueueTicket[], deskId: string): QueueTicket[] {
  return sortQueue(tickets.filter((t) => t.deskId === deskId && t.status === 'waiting'));
}

/** موقع الطالب في طابوره: رقمه وعدد من أمامه والوقت المتوقع */
export function queuePosition(tickets: QueueTicket[], ticket: QueueTicket) {
  const queue = waitingForDesk(tickets, ticket.deskId);
  const index = queue.findIndex((t) => t.id === ticket.id);
  const ahead = index < 0 ? 0 : index;
  return {
    position: index < 0 ? queue.length + 1 : index + 1,
    ahead,
    estimatedWait: Math.max(1, ahead * 7 + 3), // ~7 دقائق لكل حالة أمامك
    total: queue.length,
  };
}
