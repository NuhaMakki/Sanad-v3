import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import { demoAccounts } from '@/data/users';
import { roleHome } from '@/components/layout/RoleGuard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { roleLabels } from '@/utils/labels';
import { GraduationCap, LogIn, ChevronLeft } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const users = useAppStore((s) => s.users);
  const login = useAppStore((s) => s.login);
  const loginByUniversityId = useAppStore((s) => s.loginByUniversityId);
  const [universityId, setUniversityId] = useState('');
  const [error, setError] = useState('');

  const enter = (userId: string) => {
    if (login(userId)) {
      const user = users.find((u) => u.id === userId)!;
      navigate(roleHome[user.role]);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginByUniversityId(universityId)) {
      const user = users.find((u) => u.universityId === universityId.trim())!;
      navigate(roleHome[user.role]);
    } else {
      setError('الرقم الجامعي غير موجود — جرّب أحد حسابات الدخول السريع أدناه.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-2xl">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600 text-white">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xl font-bold text-slate-800">سند</div>
            <div className="text-xs text-slate-400">منصة خدمات منسوبي جامعة الإمام</div>
          </div>
        </Link>

        <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-card">
          <h1 className="mb-1 text-lg font-bold text-slate-800">تسجيل الدخول</h1>
          <p className="mb-5 text-sm text-slate-500">أدخل رقمك الجامعي للمتابعة</p>
          <form onSubmit={submit} className="space-y-4">
            <Input
              label="الرقم الجامعي"
              placeholder="مثال: 441002351"
              value={universityId}
              onChange={(e) => {
                setUniversityId(e.target.value);
                setError('');
              }}
              dir="ltr"
              className="text-end"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" className="w-full" icon={<LogIn className="h-4 w-4" />}>
              دخول
            </Button>
          </form>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">حسابات تجريبية للعرض</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {demoAccounts.map(({ userId, hint }) => {
              const user = users.find((u) => u.id === userId);
              if (!user) return null;
              return (
                <button
                  key={userId}
                  onClick={() => enter(userId)}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 text-start shadow-card transition-all hover:border-primary-200 hover:shadow-md"
                >
                  <Avatar name={user.name} color={user.avatarColor} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">{user.name}</span>
                      <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-medium text-primary-700">
                        {roleLabels[user.role]}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-xs text-slate-400">{hint}</div>
                  </div>
                  <ChevronLeft className="h-4 w-4 shrink-0 text-slate-300" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
