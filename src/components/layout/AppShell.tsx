import { Outlet, Navigate, useLocation, Link, NavLink } from 'react-router-dom';
import { useAppStore } from '@/store';
import { Sidebar, navByRole } from './Sidebar';
import { NotificationsBell } from './NotificationsBell';
import { UserMenu } from './UserMenu';
import { ToastViewport } from '@/components/ui/Toast';

const pageTitles: [string, string][] = [
  ['/student/requests', 'طلباتي'],
  ['/student/chat', 'المساعد الجامعي'],
  ['/student/ticket', 'حالة الطلب'],
  ['/student', 'الصفحة الرئيسية'],
  ['/staff/history', 'الحالات السابقة'],
  ['/staff', 'طابور الجهة'],
  ['/advisor/students', 'ملف الطالب'],
  ['/advisor/reports', 'التقارير الإرشادية'],
  ['/advisor', 'الإرشاد الأكاديمي'],
  ['/admin/manage', 'إدارة النظام'],
  ['/admin/audit', 'سجل الإجراءات'],
  ['/admin', 'لوحة المتابعة'],
  ['/email', 'البريد ومساعد الرد'],
];

export function AppShell() {
  const currentUser = useAppStore((s) => s.currentUser);
  const location = useLocation();

  if (!currentUser) return <Navigate to="/login" replace />;

  const title = pageTitles.find(([prefix]) => location.pathname.startsWith(prefix))?.[1] ?? 'سند';

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
          <h1 className="text-lg font-bold text-slate-800">
            <Link to="/" className="md:hidden me-2 text-primary-600">سند</Link>
            {title}
          </h1>
          <div className="flex items-center gap-2">
            <NotificationsBell />
            <UserMenu />
          </div>
        </header>
        {/* تنقل أفقي للجوال — السايدبار مخفي على الشاشات الصغيرة */}
        <nav className="flex gap-1 overflow-x-auto border-b border-slate-100 bg-white px-3 py-2 md:hidden">
          {navByRole[currentUser.role].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to.split('/').length <= 2}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium ${
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-500'
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
      <ToastViewport />
    </div>
  );
}
