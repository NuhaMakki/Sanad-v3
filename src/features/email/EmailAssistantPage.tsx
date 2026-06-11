import { useState } from 'react';
import { useAppStore } from '@/store';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Textarea } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { Mail, Link2, Sparkles, Send, CheckCircle2, Inbox } from 'lucide-react';

export function EmailAssistantPage() {
  const currentUser = useAppStore((s) => s.currentUser)!;
  const emails = useAppStore((s) => s.emails);
  const connectedProvider = useAppStore((s) => s.connectedProvider);
  const connectProvider = useAppStore((s) => s.connectProvider);
  const markEmailRead = useAppStore((s) => s.markEmailRead);
  const sendReply = useAppStore((s) => s.sendReply);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [generating, setGenerating] = useState(false);

  const myEmails = emails.filter((e) => e.ownerRole === currentUser.role);
  const selected = myEmails.find((e) => e.id === selectedId);

  const openEmail = (id: string) => {
    setSelectedId(id);
    setDraft('');
    markEmailRead(id);
    // محاكاة توليد المسودة بواسطة المساعد
    setGenerating(true);
    const email = myEmails.find((e) => e.id === id);
    setTimeout(() => {
      setDraft(email?.aiDraft ?? '');
      setGenerating(false);
    }, 1200);
  };

  // صفحة الربط أولًا
  if (!connectedProvider) {
    return (
      <div className="mx-auto max-w-lg pt-10">
        <Card>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
              <Mail className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">ربط البريد وتفعيل مساعد الرد</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
              اربط بريدك الجامعي وسيُعدّ المساعد <span className="font-medium text-slate-700">مسودة رد</span> لكل رسالة واردة —
              أنت تراجعها وتعدّلها ثم ترسلها. المساعد لا يرسل شيئًا بدون موافقتك.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button variant="secondary" onClick={() => connectProvider('Outlook')} icon={<Link2 className="h-4 w-4" />}>
                ربط حساب Outlook
              </Button>
              <Button variant="secondary" onClick={() => connectProvider('Gmail')} icon={<Link2 className="h-4 w-4" />}>
                ربط حساب Gmail
              </Button>
            </div>
            <p className="mt-4 text-xs text-slate-400">في النسخة التجريبية الربط شكلي ويعرض صندوقًا تجريبيًا.</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      {/* قائمة الوارد */}
      <Card title={`الوارد (${connectedProvider})`} className="lg:col-span-2">
        {myEmails.length === 0 ? (
          <EmptyState icon={<Inbox className="h-8 w-8" />} message="لا توجد رسائل" />
        ) : (
          <div className="space-y-2">
            {myEmails.map((e) => (
              <button
                key={e.id}
                onClick={() => openEmail(e.id)}
                className={`block w-full rounded-2xl border p-3.5 text-start transition-colors ${
                  selectedId === e.id ? 'border-primary-300 bg-primary-50/50' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate text-sm ${e.read ? 'font-medium text-slate-600' : 'font-bold text-slate-800'}`}>
                    {e.from}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-400">{e.receivedAt}</span>
                </div>
                <div className="mt-0.5 truncate text-sm text-slate-600">{e.subject}</div>
                <div className="mt-1 flex items-center gap-2">
                  {!e.read && <span className="h-2 w-2 rounded-full bg-primary-500" />}
                  {e.replied && (
                    <Badge className="bg-green-50 text-green-700">
                      <CheckCircle2 className="h-3 w-3" />
                      تم الرد
                    </Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </Card>

      {/* عرض الرسالة والمسودة */}
      <div className="space-y-4 lg:col-span-3">
        {!selected ? (
          <Card>
            <EmptyState icon={<Mail className="h-8 w-8" />} message="اختر رسالة من الوارد لعرضها وتوليد مسودة رد" />
          </Card>
        ) : (
          <>
            <Card>
              <div className="border-b border-slate-50 pb-3">
                <h3 className="font-bold text-slate-800">{selected.subject}</h3>
                <p className="mt-1 text-xs text-slate-400">
                  من: {selected.from} ‹{selected.fromEmail}› · {selected.receivedAt}
                </p>
              </div>
              <p className="whitespace-pre-line pt-3 text-sm leading-relaxed text-slate-600">{selected.body}</p>
            </Card>

            <Card
              title="مسودة الرد"
              action={
                <Badge className="bg-violet-50 text-violet-700">
                  <Sparkles className="h-3 w-3" />
                  من مساعد الرد
                </Badge>
              }
            >
              {generating ? (
                <div className="flex items-center gap-3 py-6 text-sm text-slate-400">
                  <Sparkles className="h-4 w-4 animate-pulse text-violet-500" />
                  المساعد يكتب مسودة الرد...
                </div>
              ) : (
                <>
                  <Textarea value={draft} onChange={(e) => setDraft(e.target.value)} className="min-h-[180px]" />
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-slate-400">راجع المسودة وعدّلها قبل الإرسال.</p>
                    <Button
                      disabled={!draft.trim() || selected.replied}
                      onClick={() => sendReply(selected.id)}
                      icon={selected.replied ? <CheckCircle2 className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                    >
                      {selected.replied ? 'تم الإرسال' : 'إرسال الرد'}
                    </Button>
                  </div>
                </>
              )}
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
