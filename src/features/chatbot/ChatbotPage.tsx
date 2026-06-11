import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import { Avatar } from '@/components/ui/Avatar';
import { TypingDots } from '@/components/ui/TypingDots';
import { Bot, Send, RotateCcw, ShieldCheck } from 'lucide-react';

export function ChatbotPage() {
  const navigate = useNavigate();
  const currentUser = useAppStore((s) => s.currentUser)!;
  const messages = useAppStore((s) => s.chatMessages);
  const isTyping = useAppStore((s) => s.isBotTyping);
  const sendChatMessage = useAppStore((s) => s.sendChatMessage);
  const resetChat = useAppStore((s) => s.resetChat);
  const [draft, setDraft] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isTyping]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || isTyping) return;
    setDraft('');
    // أزرار الحجز توجه مباشرة لمعالج الحجز
    if (t.startsWith('حجز موعد') || t === 'ابدأ الحجز الآن' || t === 'احجز موعد إرشاد أكاديمي' || t === 'احجز لي موعد إرشاد' || t === 'أريد حجز موعد') {
      navigate('/book');
      return;
    }
    void sendChatMessage(t);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-7.5rem)] max-w-2xl flex-col">
      {/* ترويسة المساعد */}
      <div className="mb-3 flex items-center justify-between rounded-2xl bg-white p-4 shadow-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold text-slate-800">مساعد سند</div>
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <ShieldCheck className="h-3 w-3" />
              يفهم ويوجّه — والقرارات الأكاديمية للجهات الرسمية
            </div>
          </div>
        </div>
        <button onClick={resetChat} className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs text-slate-400 hover:bg-slate-50">
          <RotateCcw className="h-3.5 w-3.5" />
          محادثة جديدة
        </button>
      </div>

      {/* الرسائل */}
      <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl bg-white p-4 shadow-card">
        {messages.map((m) => (
          <div key={m.id}>
            {m.from === 'bot' ? (
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="max-w-[85%]">
                  <div className="rounded-2xl rounded-tr-sm bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
                    {m.text}
                  </div>
                  {m.chips && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.chips.map((chip) => (
                        <button
                          key={chip}
                          onClick={() => send(chip)}
                          className="rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 transition-colors hover:bg-primary-100"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-end gap-2.5">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-primary-600 px-4 py-3 text-sm leading-relaxed text-white">
                  {m.text}
                </div>
                <Avatar name={currentUser.name} color={currentUser.avatarColor} size="sm" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl rounded-tr-sm bg-slate-50 px-4">
              <TypingDots />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* الإدخال */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="mt-3 flex gap-2"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="اكتب رسالتك..."
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
        />
        <button
          type="submit"
          disabled={!draft.trim() || isTyping}
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white transition-colors hover:bg-primary-700 disabled:opacity-40"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
