import { useState } from 'react';
import { useAppStore, waitingForDesk } from '@/store';
import { computeRisk } from '@/engines/risk';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge, RiskBadge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select, Textarea } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { EmptyState } from '@/components/ui/EmptyState';
import { StatCard } from '@/components/ui/StatCard';
import { relativeTime, formatNumber } from '@/utils/format';
import type { QueueTicket } from '@/types/domain';
import {
  Users,
  Clock,
  AlertTriangle,
  Building2,
  MapPinOff,
  CheckCircle2,
  Timer,
  ArrowLeftRight,
  MessageSquarePlus,
  StickyNote,
  UserCheck,
  Inbox,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

type ModalKind = 'transfer' | 'comment' | 'message' | null;

export function QueueBoardPage() {
  const currentUser = useAppStore((s) => s.currentUser)!;
  const tickets = useAppStore((s) => s.tickets);
  const users = useAppStore((s) => s.users);
  const profiles = useAppStore((s) => s.studentProfiles);
  const problemTypes = useAppStore((s) => s.problemTypes);
  const serviceDesks = useAppStore((s) => s.serviceDesks);
  const advanceQueue = useAppStore((s) => s.advanceQueue);
  const deferTicket = useAppStore((s) => s.deferTicket);
  const transferTicket = useAppStore((s) => s.transferTicket);
  const closeTicket = useAppStore((s) => s.closeTicket);
  const addTicketComment = useAppStore((s) => s.addTicketComment);
  const messageStudent = useAppStore((s) => s.messageStudent);
  const setOfficeHours = useAppStore((s) => s.setOfficeHours);
  const toggleAvailability = useAppStore((s) => s.toggleAvailability);

  const [modal, setModal] = useState<ModalKind>(null);
  const [activeTicketId, setActiveTicketId] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [internal, setInternal] = useState(true);
  const [transferDesk, setTransferDesk] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const me = users.find((u) => u.id === currentUser.id)!;
  const desk = serviceDesks.find((d) => d.id === me.deskId);
  if (!desk) return <p className="text-slate-500">لا توجد جهة مرتبطة بحسابك.</p>;

  const queue = waitingForDesk(tickets, desk.id);
  const deferred = tickets.filter((t) => t.deskId === desk.id && t.status === 'deferred');
  const avgWait = queue.length
    ? Math.round(queue.reduce((sum, t) => sum + t.waitingMinutes, 0) / queue.length)
    : 0;

  const openModal = (kind: ModalKind, ticketId: string) => {
    setModal(kind);
    setActiveTicketId(ticketId);
    setText('');
    setTransferDesk('');
  };

  const confirmModal = () => {
    if (!activeTicketId) return;
    if (modal === 'transfer' && transferDesk) transferTicket(activeTicketId, transferDesk);
    if (modal === 'comment' && text.trim()) addTicketComment(activeTicketId, text.trim(), internal);
    if (modal === 'message' && text.trim()) messageStudent(activeTicketId, text.trim());
    setModal(null);
  };

  const renderTicket = (t: QueueTicket, index: number) => {
    const student = users.find((u) => u.id === t.studentId);
    const profile = profiles.find((p) => p.userId === t.studentId);
    const risk = profile ? computeRisk(profile) : null;
    const pt = problemTypes.find((p) => p.id === t.problemTypeId);
    const isOpen = expanded === t.id;

    return (
      <div key={t.id} className="rounded-2xl border border-slate-100 bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-sm font-bold text-primary-700">
            {formatNumber(index + 1)}
          </div>
          {student && <Avatar name={student.name} color={student.avatarColor} size="sm" />}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-800">{student?.name}</span>
              {t.urgent && (
                <Badge className="bg-red-50 text-red-700">
                  <AlertTriangle className="h-3 w-3" />
                  عاجل
                </Badge>
              )}
              {risk && (risk.band === 'high' || risk.band === 'probable') && <RiskBadge band={risk.band} />}
              {profile?.isGraduating && <Badge className="bg-violet-50 text-violet-700">خريج</Badge>}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <span>{pt?.label}</span>
              <span className="flex items-center gap-1">
                {t.onCampus ? <Building2 className="h-3 w-3" /> : <MapPinOff className="h-3 w-3" />}
                {t.onCampus ? 'في المقر' : 'خارج المقر'}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {relativeTime(t.createdAt)}
              </span>
              <span className="font-medium text-primary-600">أولوية {t.priorityScore}</span>
            </div>
          </div>
          <button
            onClick={() => setExpanded(isOpen ? null : t.id)}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-slate-50"
          >
            التفاصيل
            {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-3 space-y-3 rounded-xl bg-slate-50 p-4 text-sm">
            <div>
              <div className="mb-1 text-xs font-medium text-slate-400">معلومات الطالب الأولية</div>
              <ul className="space-y-1 text-slate-600">
                {t.answers.map((a, i) => (
                  <li key={i}>· {a}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-1 text-xs font-medium text-slate-400">تفصيل الأولوية</div>
              <ul className="space-y-1 text-slate-500">
                {t.priorityBreakdown.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>
            </div>
            {t.comments.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-medium text-slate-400">تعليقات داخلية</div>
                <ul className="space-y-1 text-slate-600">
                  {t.comments.map((c, i) => (
                    <li key={i}>
                      <span className="font-medium">{c.byName}:</span> {c.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {index === 0 && t.status === 'waiting' && (
            <Button size="sm" onClick={() => advanceQueue(desk.id, 'manual')} icon={<UserCheck className="h-3.5 w-3.5" />}>
              استقبال الطالب
            </Button>
          )}
          <Button size="sm" variant="secondary" onClick={() => deferTicket(t.id)} icon={<Timer className="h-3.5 w-3.5" />}>
            تأجيل
          </Button>
          <Button size="sm" variant="secondary" onClick={() => openModal('transfer', t.id)} icon={<ArrowLeftRight className="h-3.5 w-3.5" />}>
            تحويل
          </Button>
          <Button size="sm" variant="secondary" onClick={() => openModal('message', t.id)} icon={<MessageSquarePlus className="h-3.5 w-3.5" />}>
            رسالة للطالب
          </Button>
          <Button size="sm" variant="secondary" onClick={() => openModal('comment', t.id)} icon={<StickyNote className="h-3.5 w-3.5" />}>
            تعليق داخلي
          </Button>
          <Button size="sm" variant="ghost" className="text-red-600" onClick={() => closeTicket(t.id)} icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
            إنهاء الحالة
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* شريط الحالة والإحصاءات */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Users className="h-5 w-5" />} label="في الانتظار" value={formatNumber(queue.length)} />
        <StatCard icon={<Clock className="h-5 w-5" />} label="متوسط الانتظار" value={`${formatNumber(avgWait)} دقيقة`} tone={avgWait > 15 ? 'warning' : 'default'} />
        <StatCard
          icon={<AlertTriangle className="h-5 w-5" />}
          label="حالات عاجلة / أولوية"
          value={formatNumber(queue.filter((t) => t.urgent || t.priorityScore >= 40).length)}
          tone="danger"
        />
      </div>

      {/* إعدادات الإتاحة والساعات */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-semibold text-slate-800">{desk.name}</div>
            <div className="text-sm text-slate-400">{desk.description}</div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>الساعات المكتبية</span>
              <input
                type="time"
                value={desk.officeHours.from}
                onChange={(e) => setOfficeHours(desk.id, e.target.value, desk.officeHours.to)}
                className="rounded-lg border border-slate-200 px-2 py-1 text-xs"
              />
              <span>—</span>
              <input
                type="time"
                value={desk.officeHours.to}
                onChange={(e) => setOfficeHours(desk.id, desk.officeHours.from, e.target.value)}
                className="rounded-lg border border-slate-200 px-2 py-1 text-xs"
              />
            </div>
            <button
              onClick={() => toggleAvailability(me.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                me.available ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${me.available ? 'bg-green-500' : 'bg-slate-400'}`} />
              {me.available ? 'متاح الآن' : 'غير متاح'}
            </button>
          </div>
        </div>
      </Card>

      {/* الطابور */}
      <div>
        <h2 className="mb-3 font-semibold text-slate-800">الطابور الحالي (مرتب بالأولوية)</h2>
        {queue.length === 0 ? (
          <Card>
            <EmptyState icon={<Inbox className="h-8 w-8" />} message="لا يوجد طلاب في الطابور حاليًا" />
          </Card>
        ) : (
          <div className="space-y-3">{queue.map((t, i) => renderTicket(t, i))}</div>
        )}
      </div>

      {/* المؤجلون */}
      {deferred.length > 0 && (
        <div>
          <h2 className="mb-3 font-semibold text-slate-800">حالات مؤجلة</h2>
          <div className="space-y-3">{deferred.map((t, i) => renderTicket(t, queue.length + i))}</div>
        </div>
      )}

      {/* النوافذ المنبثقة */}
      <Modal
        open={modal === 'transfer'}
        onClose={() => setModal(null)}
        title="تحويل الطالب لجهة أخرى"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>إلغاء</Button>
            <Button disabled={!transferDesk} onClick={confirmModal}>تحويل</Button>
          </>
        }
      >
        <Select label="الجهة الجديدة" value={transferDesk} onChange={(e) => setTransferDesk(e.target.value)}>
          <option value="">اختر الجهة...</option>
          {serviceDesks
            .filter((d) => d.id !== desk.id)
            .map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
        </Select>
      </Modal>

      <Modal
        open={modal === 'comment'}
        onClose={() => setModal(null)}
        title="إضافة تعليق"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>إلغاء</Button>
            <Button disabled={!text.trim()} onClick={confirmModal}>حفظ</Button>
          </>
        }
      >
        <div className="space-y-3">
          <Textarea label="نص التعليق" value={text} onChange={(e) => setText(e.target.value)} placeholder="ملاحظة للفريق الداخلي..." />
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={internal} onChange={(e) => setInternal(e.target.checked)} className="rounded" />
            تعليق داخلي (لا يظهر للطالب)
          </label>
        </div>
      </Modal>

      <Modal
        open={modal === 'message'}
        onClose={() => setModal(null)}
        title="رسالة تظهر للطالب"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>إلغاء</Button>
            <Button disabled={!text.trim()} onClick={confirmModal}>إرسال</Button>
          </>
        }
      >
        <Textarea
          label="نص الرسالة"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="مثال: جهّز رقم الشعبة البديلة قبل دورك..."
        />
      </Modal>
    </div>
  );
}
