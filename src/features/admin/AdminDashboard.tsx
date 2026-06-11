import { useAppStore, waitingForDesk } from '@/store';
import { computeRisk } from '@/engines/risk';
import { riskBandLabels } from '@/utils/labels';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { Badge } from '@/components/ui/Badge';
import { ChartCard } from '@/components/charts/ChartCard';
import { formatNumber } from '@/utils/format';
import { Users, Clock, AlertTriangle, Building2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const riskColors = ['#16a34a', '#0d9488', '#d97706', '#ea580c', '#dc2626'];

export function AdminDashboard() {
  const tickets = useAppStore((s) => s.tickets);
  const serviceDesks = useAppStore((s) => s.serviceDesks);
  const users = useAppStore((s) => s.users);
  const profiles = useAppStore((s) => s.studentProfiles);
  const problemTypes = useAppStore((s) => s.problemTypes);
  const colleges = useAppStore((s) => s.colleges);

  const allWaiting = tickets.filter((t) => t.status === 'waiting');
  const avgWait = allWaiting.length
    ? Math.round(allWaiting.reduce((sum, t) => sum + t.waitingMinutes, 0) / allWaiting.length)
    : 0;
  const priorityCases = allWaiting.filter((t) => t.urgent || t.priorityScore >= 40);

  // إحصاءات الخطر — نفس محرك المرشد، فالأرقام متطابقة بين الشاشات
  const risks = profiles.map((p) => computeRisk(p));
  const riskDist = (['safe', 'normal', 'early', 'probable', 'high'] as const).map((band, i) => ({
    name: riskBandLabels[band],
    value: risks.filter((r) => r.band === band).length,
    color: riskColors[i],
  }));
  const atRiskCount = risks.filter((r) => r.band === 'high' || r.band === 'probable').length;

  // أكثر المشاكل تكرارًا
  const problemCounts = problemTypes
    .map((pt) => ({ name: pt.label, count: tickets.filter((t) => t.problemTypeId === pt.id).length }))
    .filter((p) => p.count > 0)
    .sort((a, b) => b.count - a.count);

  // الجهات الأكثر ازدحامًا
  const deskLoads = serviceDesks
    .map((d) => ({ name: d.name.replace('وحدة ', '').replace('مكتب ', '').replace('عمادة ', ''), count: waitingForDesk(tickets, d.id).length }))
    .sort((a, b) => b.count - a.count);

  // ضغط الكليات (عدد التذاكر النشطة لطلابها)
  const collegePressure = colleges.map((c) => ({
    name: c.name.replace('كلية ', ''),
    count: allWaiting.filter((t) => users.find((u) => u.id === t.studentId)?.collegeId === c.id).length,
  }));

  return (
    <div className="space-y-5">
      {/* مؤشرات عامة */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Users className="h-5 w-5" />} label="منتظرون الآن" value={formatNumber(allWaiting.length)} />
        <StatCard icon={<Clock className="h-5 w-5" />} label="متوسط الانتظار" value={`${formatNumber(avgWait)} دقيقة`} tone={avgWait > 15 ? 'warning' : 'default'} />
        <StatCard icon={<AlertTriangle className="h-5 w-5" />} label="حالات ذات أولوية" value={formatNumber(priorityCases.length)} tone="warning" />
        <StatCard icon={<AlertTriangle className="h-5 w-5" />} label="طلاب في دائرة الخطر" value={formatNumber(atRiskCount)} tone="danger" hint="خطر محتمل أو مرتفع — من محرك التدخل المبكر" />
      </div>

      {/* الطوابير الحية */}
      <Card title="الطوابير الحالية (تحديث لحظي)">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {serviceDesks.map((d) => {
            const q = waitingForDesk(tickets, d.id);
            const staff = users.filter((u) => d.staffIds.includes(u.id));
            const available = staff.some((s) => s.available);
            const deskAvg = q.length ? Math.round(q.reduce((s, t) => s + t.waitingMinutes, 0) / q.length) : 0;
            return (
              <div key={d.id} className={`rounded-2xl border p-4 ${q.length > 4 ? 'border-amber-200 bg-amber-50/40' : 'border-slate-100'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-slate-400" />
                    <span className="text-sm font-semibold text-slate-800">{d.name}</span>
                  </div>
                  <Badge className={available ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}>
                    {available ? 'نشطة' : 'غير متاحة'}
                  </Badge>
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold text-slate-800">{formatNumber(q.length)}</div>
                    <div className="text-xs text-slate-400">في الانتظار</div>
                  </div>
                  <div className="text-end text-xs text-slate-400">
                    متوسط الانتظار
                    <div className="text-sm font-semibold text-slate-600">{formatNumber(deskAvg)} دقيقة</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* الرسوم البيانية */}
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="أكثر المشاكل تكرارًا">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={problemCounts} margin={{ top: 8, right: 8, bottom: 40, left: -25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} angle={-30} textAnchor="end" interval={0} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip formatter={(v) => [String(v), 'طلب']} />
              <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="الجهات الأكثر ازدحامًا الآن">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deskLoads} layout="vertical" margin={{ top: 8, right: 8, bottom: 0, left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} width={90} />
              <Tooltip formatter={(v) => [String(v), 'منتظر']} />
              <Bar dataKey="count" fill="#0d9488" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="توزيع مستويات الخطر الأكاديمي">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={riskDist} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                {riskDist.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [String(v), 'طالب']} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="الضغط الحالي حسب الكلية">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={collegePressure} margin={{ top: 8, right: 8, bottom: 10, left: -25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} interval={0} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip formatter={(v) => [String(v), 'طلب نشط']} />
              <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* الحالات ذات الأولوية */}
      <Card title="الحالات ذات الأولوية الآن">
        {priorityCases.length === 0 ? (
          <p className="py-2 text-sm text-slate-400">لا توجد حالات أولوية حاليًا.</p>
        ) : (
          <div className="space-y-2">
            {priorityCases
              .sort((a, b) => b.priorityScore - a.priorityScore)
              .slice(0, 6)
              .map((t) => {
                const student = users.find((u) => u.id === t.studentId);
                const desk = serviceDesks.find((d) => d.id === t.deskId);
                const pt = problemTypes.find((p) => p.id === t.problemTypeId);
                return (
                  <div key={t.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-slate-800">{student?.name}</span>
                      <span className="text-sm text-slate-400">{pt?.label} · {desk?.name}</span>
                      {t.urgent && (
                        <Badge className="bg-red-50 text-red-700">
                          <AlertTriangle className="h-3 w-3" />
                          عاجل
                        </Badge>
                      )}
                    </div>
                    <span className="text-sm font-bold text-primary-600">أولوية {t.priorityScore}</span>
                  </div>
                );
              })}
          </div>
        )}
      </Card>
    </div>
  );
}
