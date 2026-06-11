import { Link } from 'react-router-dom';
import { useAppStore, queuePosition } from '@/store';
import { computeRisk } from '@/engines/risk';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/Badge';
import { formatWaitMinutes, formatNumber } from '@/utils/format';
import {
  CalendarPlus,
  MessageCircle,
  AlertTriangle,
  CalendarCheck,
  ChevronLeft,
  BookOpen,
  Percent,
  GaugeCircle,
} from 'lucide-react';

/** مواعيد إرشاد تجريبية ثابتة للديمو */
const advisingAppointments: Record<string, { with: string; when: string }[]> = {
  'ST-1001': [{ with: 'د. خالد العمري', when: 'الثلاثاء — 11:00 صباحًا' }],
  'ST-1002': [{ with: 'د. هند الزهراني', when: 'الأحد — 10:00 صباحًا' }],
};

export function StudentDashboard() {
  const currentUser = useAppStore((s) => s.currentUser)!;
  const tickets = useAppStore((s) => s.tickets);
  const profiles = useAppStore((s) => s.studentProfiles);
  const serviceDesks = useAppStore((s) => s.serviceDesks);
  const problemTypes = useAppStore((s) => s.problemTypes);

  const profile = profiles.find((p) => p.userId === currentUser.id);
  const myTickets = tickets.filter((t) => t.studentId === currentUser.id);
  const activeTicket = myTickets.find((t) => t.status === 'waiting' || t.status === 'deferred');
  const risk = profile ? computeRisk(profile) : null;
  const appointments = advisingAppointments[currentUser.id] ?? [];

  // تنبيهات أكاديمية لطيفة الصياغة للطالب (بدون درجة الخطر الداخلية)
  const academicAlerts: string[] = [];
  if (profile) {
    const absence = 100 - profile.attendancePct;
    if (absence > 25) academicAlerts.push(`نسبة غيابك ${absence}% تجاوزت الحد المسموح — بادر بمراجعة مكتب الإرشاد.`);
    else if (absence > 15) academicAlerts.push(`نسبة غيابك ${absence}% تقترب من الحد — انتبه لحضورك القادم.`);
    if (profile.midtermAvg < 40) academicAlerts.push('متوسط درجاتك الفصلية منخفض — ننصحك بجلسة مع مرشدك الأكاديمي.');
    profile.courses.forEach((c) => {
      if (c.absencePct > 25) academicAlerts.push(`غيابك في «${c.name}» (${c.absencePct}%) قد يعرضك للحرمان.`);
    });
  }

  return (
    <div className="space-y-5">
      {/* ترحيب وأزرار رئيسية */}
      <div className="rounded-2xl bg-gradient-to-l from-primary-600 to-primary-700 p-6 text-white">
        <h2 className="text-xl font-bold">أهلًا {currentUser.name.split(' ')[0]}
        </h2>
        <p className="mt-1 text-sm text-primary-100">كيف نقدر نخدمك اليوم؟</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/book">
            <button className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-primary-700 transition-colors hover:bg-primary-50">
              <CalendarPlus className="h-4 w-4" />
              حجز موعد أو دخول طابور
            </button>
          </Link>
          <Link to="/student/chat">
            <button className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20">
              <MessageCircle className="h-4 w-4" />
              تحدث مع المساعد
            </button>
          </Link>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {/* الطلب النشط */}
          <Card
            title="طلبك الحالي"
            action={
              myTickets.length > 0 && (
                <Link to="/student/requests" className="flex items-center gap-1 text-sm text-primary-600 hover:underline">
                  كل الطلبات
                  <ChevronLeft className="h-3.5 w-3.5" />
                </Link>
              )
            }
          >
            {activeTicket ? (
              <Link
                to={`/student/ticket/${activeTicket.id}`}
                className="block rounded-2xl border border-slate-100 p-4 transition-colors hover:border-primary-200 hover:bg-primary-50/30"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800">
                        {problemTypes.find((p) => p.id === activeTicket.problemTypeId)?.label}
                      </span>
                      <StatusBadge status={activeTicket.status} />
                    </div>
                    <div className="mt-1 text-sm text-slate-500">
                      {serviceDesks.find((d) => d.id === activeTicket.deskId)?.name}
                    </div>
                  </div>
                  {(() => {
                    const pos = queuePosition(tickets, activeTicket);
                    return (
                      <div className="text-end">
                        <div className="text-2xl font-bold text-primary-600">{formatNumber(pos.position)}</div>
                        <div className="text-xs text-slate-400">{formatWaitMinutes(pos.estimatedWait)}</div>
                      </div>
                    );
                  })()}
                </div>
              </Link>
            ) : (
              <p className="py-2 text-sm text-slate-400">لا يوجد طلب نشط حاليًا — يمكنك حجز موعد جديد في أي وقت.</p>
            )}
          </Card>

          {/* التنبيهات الأكاديمية */}
          <Card title="التنبيهات الأكاديمية">
            {academicAlerts.length > 0 ? (
              <ul className="space-y-3">
                {academicAlerts.map((a) => (
                  <li key={a} className="flex items-start gap-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-2 text-sm text-slate-400">لا توجد تنبيهات — وضعك الأكاديمي مستقر، واصل.</p>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          {/* الملخص الأكاديمي */}
          {profile && (
            <Card title="ملخصك الأكاديمي">
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <GaugeCircle className="h-4 w-4" />
                    المعدل التراكمي
                  </span>
                  <span className="font-bold text-slate-800">{profile.gpa > 0 ? profile.gpa.toFixed(2) : '—'} / 5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Percent className="h-4 w-4" />
                    نسبة الحضور
                  </span>
                  <span className={`font-bold ${profile.attendancePct < 75 ? 'text-red-600' : 'text-slate-800'}`}>
                    {profile.attendancePct}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <BookOpen className="h-4 w-4" />
                    المستوى الدراسي
                  </span>
                  <span className="font-bold text-slate-800">{formatNumber(profile.level)}</span>
                </div>
                {risk && risk.band !== 'safe' && risk.band !== 'normal' && (
                  <div className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
                    ننصحك بالتواصل مع مرشدك الأكاديمي لمراجعة وضعك هذا الفصل — المبادرة المبكرة تفرق كثيرًا.
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* مواعيد الإرشاد */}
          <Card title="مواعيد الإرشاد">
            {appointments.length > 0 ? (
              <ul className="space-y-3">
                {appointments.map((a) => (
                  <li key={a.when} className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                      <CalendarCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-800">{a.with}</div>
                      <div className="text-xs text-slate-400">{a.when}</div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-2 text-sm text-slate-400">لا توجد مواعيد إرشاد قادمة.</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
