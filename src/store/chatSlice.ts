import type { ChatSlice, SliceCreator } from './types';
import { chatAdapter } from '@/engines/chatbot/ruleAdapter';
import { greeting } from '@/data/chatbotScript';
import { nextId } from '@/utils/id';

const greetingMessage = () => ({
  id: nextId('MSG'),
  from: 'bot' as const,
  text: greeting.text,
  chips: greeting.chips,
  at: Date.now(),
});

export const createChatSlice: SliceCreator<ChatSlice> = (set, get) => ({
  chatMessages: [greetingMessage()],
  isBotTyping: false,

  sendChatMessage: async (text) => {
    const user = get().currentUser;
    set((s) => ({
      chatMessages: [...s.chatMessages, { id: nextId('MSG'), from: 'user', text, at: Date.now() }],
      isBotTyping: true,
    }));

    const history = get().chatMessages.map((m) => ({ from: m.from, text: m.text }));
    const reply = await chatAdapter.send(text, history);

    set((s) => ({
      chatMessages: [
        ...s.chatMessages,
        { id: nextId('MSG'), from: 'bot', text: reply.text, chips: reply.chips, at: Date.now() },
      ],
      isBotTyping: false,
    }));

    // تصعيد مؤشرات الخطورة: تنبيه المرشد + سجل إجراءات — حتى لو لم يكمل الطالب طلبه
    if (reply.escalation && user?.role === 'student' && user.advisorId) {
      get().raiseAlert({
        studentId: user.id,
        advisorId: user.advisorId,
        source: 'chatbot',
        reason: reply.escalation.reason,
        severity: 'early',
        urgent: reply.escalation.urgent,
      });
    }
  },

  resetChat: () => set({ chatMessages: [greetingMessage()], isBotTyping: false }),
});
