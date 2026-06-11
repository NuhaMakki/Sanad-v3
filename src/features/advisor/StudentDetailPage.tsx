import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppStore } from '@/store';
import { computeRisk } from '@/engines/risk';
import { Card } from '@/components/ui/Card';
import { RiskBadge, Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { GpaTrend } from '@/components/charts/GpaTrend';
import { formatNumber } from '@/utils/format';
import { AlertTriangle, Lightbulb, ClipboardCheck, Plus, History } from 'lucide-react';

export function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const currentUser = useAppStore((s) => s.currentUser)!;
  const users = useAppStore((s) => s.users);
  const profiles = useAppStore((s) => s.studentProfiles);
  const colleges = useAppStore((s) => s.colleges);
  const departments = useAppStore((s) => s.departments);
  const interventions = useAppStore((s) => s.interventions);
  const addIntervention = useAppStore((s) => s.addIntervention);
  const tickets = useAppStore((s) => s.tickets);
  const problemTypes = useAppStore((s) => s.problemTypes);

  const [modalOpen, setModalOpen] = useState(false);
  const [type, setType] = useState('جلسة إرشادية');
  const [summary, setSummary] = useState('');

  const student = users.find((u) => u.id === id);
  const profile = profiles.find((p) => p.userId === id);
  if (!student || !profile) {
    return (
      <p className="pt-10 text-center text-slate-500">
        لم يتم العثور على الطالب. <Link to="/advisor" className="text-primary-600 hover:underline">العودة</Link>
      </p>
    );
  }

  const risk = computeRisk(profile);
  const college = colleges.find((c) => c.id === profile.collegeId);
  const department = departments.find((d) => d.id === profile.departmentId);
  const myInterventions = interventions.filter((i) => i.studentId === student.id);
  const studentTickets = tickets.filter((t) => t.studentId === student.id);

  const saveIntervention = () => {
    addIntervention({
      studentId: student.id,
      advisorId: currentUser.id,
      type,
      summary: summary.trim(),
      date: new Date().toISOString().slice(0, 10),
    });
    setModalOpen(false);
    setSummary('');
  };

  return (
    <div className="space-y-5">
      {/* رأس الملف */}
      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar name={student.name} color={student.avatarColor} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-800">{student.name}</h2>
              <RiskBadge band={risk.band} />
              {profile.isGraduating && <Badge className="bg-violet-50 text-violet-700">خريج</Badge>}
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {college?.name} · {department?.name} · المستوى {formatNumber(profile.level)} · {student.universityId}
            </p>
          </div>
          <div className="text-center">
            <div className={`text-3xl font-bold ${risk.score > 70 ? 'text-red-600' : risk.score > 50 ? 'text-amber-600' : 'text-slate-700'}`}>
              {formatNumber(risk.score)}
            </div>
            <div className="text-xs text-slate-400">درجة الخطر / 100</div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {/* تحليل الخطر */}
          <Card title="تحليل محرك التدخل المبكر">
            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  الأسباب المرصودة
                </div>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {risk.reasons.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-primary-50/60 p-4">
                <div className="mb-1 flex items-center gap-2 text-sm font-medium text-primary-800">
                  <Lightbulb className="h-4 w-4" />
                  التوصية
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{risk.recommendation}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge className={risk.urgent ? 'bg-red-50 text-red-700' : 'bg-teal-50 text-teal-700'}>
                  <ClipboardCheck className="h-3 w-3" />
                  {risk.urgent ? 'يحتاج تدخلًا عاجلًا' : 'متابعة فقط'}
                </Badge>
                <span className="text-sm text-slate-500">الإجراء المقترح: {risk.suggestedAction}</span>
              </div>
            </div>
          </Card>

          {/* المواد والحضور */}
          <Card title="المواد الحالية">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400">
                  <th className="pb-2 pe-4 text-start font-medium">المادة</th>
                  <th className="pb-2 pe-4 text-start font-medium">الدرجة الحالية</th>
                  <th className="pb-2 text-start font-medium">الغياب</th>
                </tr>
              </thead>
              <tbody>
                {profile.courses.map((c) => (
                  <tr key={c.code} className="border-b border-slate-50 last:border-0">
                    <td className="py-2.5 pe-4">
                      <div className="font-medium text-slate-700">{c.name}</div>
                      <div className="text-xs text-slate-400">{c.code}</div>
                    </td>
                    <td className={`py-2.5 pe-4 font-semibold ${c.grade < 40 ? 'text-red-600' : c.grade < 60 ? 'text-amber-600' : 'text-slate-700'}`}>
                      {c.grade}%
                    </td>
                    <td className={`py-2.5 font-semibold ${c.absencePct > 25 ? 'text-red-600' : c.absencePct > 15 ? 'text-amber-600' : 'text-slate-700'}`}>
                      {c.absencePct}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* سجل التدخلات */}
          <Card
            title="سجل التدخلات"
            action={
              <Button size="sm" variant="secondary" onClick={() => setModalOpen(true)} icon={<Plus className="h-3.5 w-3.5" />}>
                تسجيل تدخل
              </Button>
            }
          >
            {myInterventions.length === 0 ? (
              <p className="py-2 text-sm text-slate-400">لا توجد تدخلات مسجلة لهذا الطالب.</p>
            ) : (
              <div className="space-y-3">
                {myInterventions.map((i) => (
                  <div key={i.id} className="flex items-start gap-3 rounded-2xl border border-slate-100 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
                      <History className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-800">{i.type}</span>
                        <span className="text-xs text-slate-400">{i.date}</span>
                      </div>
                      <p className="mt-0.5 text-sm text-slate-500">{i.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          {/* اتجاه المعدل */}
          <Card title="اتجاه المعدل التراكمي">
            <GpaTrend history={profile.gpaHistory} current={profile.gpa} />
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-xl bg-slate-50 p-2">
                <div className="font-bold text-slate-800">{profile.gpa > 0 ? profile.gpa.toFixed(2) : '—'}</div>
                <div className="text-[11px] text-slate-400">المعدل</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2">
                <div className={`font-bold ${profile.attendancePct < 75 ? 'text-red-600' : 'text-slate-800'}`}>{profile.attendancePct}%</div>
                <div className="text-[11px] text-slate-400">الحضور</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2">
                <div className={`font-bold ${profile.midtermAvg < 40 ? 'text-red-600' : 'text-slate-800'}`}>{profile.midtermAvg}%</div>
                <div className="text-[11px] text-slate-400">متوسط فصلي</div>
              </div>
            </div>
          </Card>

          {/* بيانات إضافية */}
          <Card title="مؤشرات إضافية">
            <ul className="space-y-2.5 text-sm">
              <li className="flex justify-between"><span className="text-slate-500">الإنذارات الأكاديمية</span><span className="font-semibold text-slate-700">{formatNumber(profile.warningsCount)}</span></li>
              <li className="flex justify-between"><span className="text-slate-500">مشاكل إدارية متكررة</span><span className="font-semibold text-slate-700">{formatNumber(profile.repeatedAdminIssues)}</span></li>
              <li className="flex justify-between"><span className="text-slate-500">آخر دخول للنظام</span><span className="font-semibold text-slate-700">{profile.daysInactive === 0 ? 'اليوم' : `قبل ${formatNumber(profile.daysInactive)} يوم`}</span></li>
              <li className="flex justify-between"><span className="text-slate-500">طلبات سابقة في المنصة</span><span className="font-semibold text-slate-700">{formatNumber(studentTickets.length)}</span></li>
            </ul>
            {profile.notes && (
              <div className="mt-3 rounded-xl bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-800">{profile.notes}</div>
            )}
          </Card>

          {/* الطلبات في المنصة */}
          <Card title="طلباته في المنصة">
            {studentTickets.length === 0 ? (
              <p className="py-2 text-sm text-slate-400">لا توجد طلبات.</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {studentTickets.slice(0, 5).map((t) => (
                  <li key={t.id} className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2">
                    <span className="text-slate-600">{problemTypes.find((p) => p.id === t.problemTypeId)?.label}</span>
                    <span className="text-xs text-slate-400">{t.status === 'closed' ? 'منتهي' : 'نشط'}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="تسجيل تدخل جديد"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>إلغاء</Button>
            <Button disabled={!summary.trim()} onClick={saveIntervention}>حفظ</Button>
          </>
        }
      >
        <div className="space-y-3">
          <Input label="نوع التدخل" value={type} onChange={(e) => setType(e.target.value)} />
          <Textarea label="ملخص التدخل" value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="ماذا تم في هذا التدخل؟" />
        </div>
      </Modal>
    </div>
  );
}
