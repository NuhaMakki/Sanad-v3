import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import { computeRisk } from '@/engines/risk';
import { Card } from '@/components/ui/Card';
import { RiskBadge, Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/ui/StatCard';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { relativeTime, formatNumber } from '@/utils/format';
import { Users, AlertTriangle, BellRing, Bot, Activity, Check } from 'lucide-react';

const bandOrder = { high: 0, probable: 1, early: 2, normal: 3, safe: 4 } as const;

export function AdvisorDashboard() {
  const navigate = useNavigate();
  const currentUser = useAppStore((s) => s.currentUser)!;
  const users = useAppStore((s) => s.users);
  const profiles = useAppStore((s) => s.studentProfiles);
  const alerts = useAppStore((s) => s.alerts);
  const acknowledgeAlert = useAppStore((s) => s.acknowledgeAlert);

  const myStudents = users
    .filter((u) => u.role === 'student' && u.advisorId === currentUser.id)
    .map((u) => {
      const profile = profiles.find((p) => p.userId === u.id)!;
      return { user: u, profile, risk: computeRisk(profile) };
    })
    .sort((a, b) => bandOrder[a.risk.band] - bandOrder[b.risk.band] || b.risk.score - a.risk.score);

  const myAlerts = alerts
    .filter((a) => a.advisorId === currentUser.id)
    .sort((a, b) => Number(a.acknowledged) - Number(b.acknowledged) || b.createdAt - a.createdAt);

  const atRisk = myStudents.filter((s) => s.risk.band === 'high' || s.risk.band === 'probable').length;
  const earlySigns = myStudents.filter((s) => s.risk.band === 'early').length;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Users className="h-5 w-5" />} label="طلابي" value={formatNumber(myStudents.length)} />
        <StatCard icon={<AlertTriangle className="h-5 w-5" />} label="في دائرة الخطر" value={formatNumber(atRisk)} tone="danger" />
        <StatCard icon={<Activity className="h-5 w-5" />} label="بداية مؤشر" value={formatNumber(earlySigns)} tone="warning" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* قائمة الطلاب */}
        <Card title="الطلاب المخصصون لي (مرتبون حسب الخطورة)" className="lg:col-span-2">
          <div className="space-y-2">
            {myStudents.map(({ user, profile, risk }) => (
              <button
                key={user.id}
                onClick={() => navigate(`/advisor/students/${user.id}`)}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 p-3.5 text-start transition-colors hover:border-primary-200 hover:bg-primary-50/30"
              >
                <Avatar name={user.name} color={user.avatarColor} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-800">{user.name}</span>
                    <RiskBadge band={risk.band} />
                    {risk.urgent && (
                      <Badge className="bg-red-50 text-red-700">
                        <AlertTriangle className="h-3 w-3" />
                        يتطلب تدخلًا عاجلًا
                      </Badge>
                    )}
                  </div>
                  <div className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                    {risk.band === 'safe' ? `معدل ${profile.gpa > 0 ? profile.gpa.toFixed(1) : '—'} · حضور ${profile.attendancePct}%` : risk.reasons[0]}
                  </div>
                </div>
                <div className="text-end">
                  <div className="text-lg font-bold text-slate-700">{formatNumber(risk.score)}</div>
                  <div className="text-[10px] text-slate-400">درجة الخطر</div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* التنبيهات */}
        <Card title="التنبيهات">
          {myAlerts.length === 0 ? (
            <p className="py-2 text-sm text-slate-400">لا توجد تنبيهات.</p>
          ) : (
            <div className="space-y-3">
              {myAlerts.slice(0, 6).map((a) => {
                const student = users.find((u) => u.id === a.studentId);
                return (
                  <div
                    key={a.id}
                    className={`rounded-2xl border p-3.5 ${
                      a.acknowledged ? 'border-slate-100 opacity-60' : a.urgent ? 'border-red-100 bg-red-50/50' : 'border-amber-100 bg-amber-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${a.source === 'chatbot' ? 'bg-violet-100 text-violet-600' : 'bg-red-100 text-red-600'}`}>
                        {a.source === 'chatbot' ? <Bot className="h-4 w-4" /> : <BellRing className="h-4 w-4" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <button
                          onClick={() => navigate(`/advisor/students/${a.studentId}`)}
                          className="text-sm font-semibold text-slate-800 hover:text-primary-600"
                        >
                          {student?.name}
                        </button>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{a.reason}</p>
                        <div className="mt-1.5 flex items-center justify-between">
                          <span className="text-[11px] text-slate-400">
                            {a.source === 'chatbot' ? 'من المساعد' : a.source === 'risk_engine' ? 'محرك التدخل المبكر' : 'يدوي'} · {relativeTime(a.createdAt)}
                          </span>
                          {!a.acknowledged && (
                            <Button size="sm" variant="ghost" onClick={() => acknowledgeAlert(a.id)} icon={<Check className="h-3 w-3" />}>
                              استلمت
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
