import { useParams, Link } from 'react-router-dom';
import { useAppStore, queuePosition } from '@/store';
import { Card } from '@/components/ui/Card';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { formatWaitMinutes, formatNumber, relativeTime } from '@/utils/format';
import { CheckCircle2, Clock, Users, Building2, MessageSquare, AlertTriangle, RadioTower } from 'lucide-react';

/** عرض حي لحالة التذكرة — يتحدث لحظيًا مع كل tick في المخزن دون تحديث الصفحة */
export function TicketView() {
  const { id } = useParams<{ id: string }>();
  const tickets = useAppStore((s) => s.tickets);
  const serviceDesks = useAppStore((s) => s.serviceDesks);
  const users = useAppStore((s) => s.users);
  const problemTypes = useAppStore((s) => s.problemTypes);

  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) {
    return (
      <div className="mx-auto max-w-md pt-16 text-center text-slate-500">
        لم يتم العثور على الطلب.{' '}
        <Link to="/student" className="text-primary-600 hover:underline">العودة للرئيسية</Link>
      </div>
    );
  }

  const desk = serviceDesks.find((d) => d.id === ticket.deskId);
  const staff = users.find((u) => u.id === ticket.assignedStaffId);
  const problemType = problemTypes.find((p) => p.id === ticket.problemTypeId);
  const pos = queuePosition(tickets, ticket);
  const active = ticket.status === 'waiting' || ticket.status === 'deferred';

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* بطاقة الحالة الرئيسية */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-800">{problemType?.label}</h2>
              <StatusBadge status={ticket.status} />
              {ticket.urgent && (
                <Badge className="bg-red-50 text-red-700">
                  <AlertTriangle className="h-3 w-3" />
                  عاجل
                </Badge>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-500">
              رقم الطلب {ticket.id} · {relativeTime(ticket.createdAt)}
            </p>
          </div>
          {active && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-green-600">
              <RadioTower className="h-3.5 w-3.5 animate-pulse" />
              تحديث لحظي
            </span>
          )}
        </div>

        {active ? (
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-primary-50 p-4">
              <div className="text-3xl font-bold text-primary-700">{formatNumber(pos.position)}</div>
              <div className="mt-1 text-xs text-slate-500">رقمك في الطابور</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="text-3xl font-bold text-slate-700">{formatNumber(pos.ahead)}</div>
              <div className="mt-1 text-xs text-slate-500">أمامك</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-center gap-1 text-slate-700">
                <Clock className="h-5 w-5" />
                <span className="text-lg font-bold">{formatWaitMinutes(pos.estimatedWait)}</span>
              </div>
              <div className="mt-1 text-xs text-slate-500">الانتظار المتوقع</div>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-green-50 p-4 text-green-700">
            <CheckCircle2 className="h-6 w-6" />
            <div className="text-sm font-medium">
              {ticket.status === 'closed' ? 'تم إنهاء هذا الطلب — شكرًا لاستخدامك سند.' : 'تم تحويل طلبك لجهة أخرى.'}
            </div>
          </div>
        )}
      </Card>

      {/* رسالة المسؤول */}
      {ticket.studentMessage && (
        <Card>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">رسالة من المسؤول</div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{ticket.studentMessage}</p>
            </div>
          </div>
        </Card>
      )}

      {/* الجهة والمسؤول */}
      <Card title="الجهة المسؤولة">
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <Building2 className="h-5 w-5 text-slate-400" />
            <div>
              <div className="font-medium text-slate-800">{desk?.name}</div>
              <div className="text-xs text-slate-400">{desk?.description}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-slate-400" />
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-800">{staff?.name}</span>
              {staff?.available ? (
                <Badge className="bg-green-50 text-green-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  متاح الآن
                </Badge>
              ) : (
                <Badge className="bg-slate-100 text-slate-500">
                  غير متاح — الساعات المكتبية {desk?.officeHours.from} إلى {desk?.officeHours.to}
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-slate-400" />
            <span className="text-slate-600">
              الساعات المكتبية: {desk?.officeHours.from} — {desk?.officeHours.to}
            </span>
          </div>
        </div>
      </Card>

      {/* ملخص المعلومات المرسلة */}
      <Card title="المعلومات التي أرسلتها">
        <ul className="space-y-2 text-sm text-slate-600">
          {ticket.answers.map((a, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
              {a}
            </li>
          ))}
          <li className="flex items-start gap-2 text-slate-400">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
            {ticket.onCampus ? 'الموقع: داخل مقر الجامعة' : 'الموقع: خارج مقر الجامعة'}
          </li>
        </ul>
      </Card>
    </div>
  );
}
