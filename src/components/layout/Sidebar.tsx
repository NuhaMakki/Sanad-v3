import { NavLink } from 'react-router-dom';
import { useAppStore } from '@/store';
import type { Role } from '@/types/domain';
import {
  LayoutDashboard,
  CalendarPlus,
  MessageCircle,
  ClipboardList,
  Users,
  History,
  FileText,
  Settings,
  ScrollText,
  Mail,
  GraduationCap,
} from 'lucide-react';
import type { ReactNode } from 'react';

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

export const navByRole: Record<Role, NavItem[]> = {
  student: [
    { to: '/student', label: 'الرئيسية', icon: <LayoutDashboard className="h-5 w-5" /> },
    { to: '/book', label: 'حجز موعد / طابور', icon: <CalendarPlus className="h-5 w-5" /> },
    { to: '/student/chat', label: 'المساعد', icon: <MessageCircle className="h-5 w-5" /> },
    { to: '/student/requests', label: 'طلباتي', icon: <ClipboardList className="h-5 w-5" /> },
  ],
  staff: [
    { to: '/staff', label: 'طابور الجهة', icon: <Users className="h-5 w-5" /> },
    { to: '/staff/history', label: 'الحالات السابقة', icon: <History className="h-5 w-5" /> },
    { to: '/email', label: 'البريد ومساعد الرد', icon: <Mail className="h-5 w-5" /> },
  ],
  advisor: [
    { to: '/advisor', label: 'طلابي', icon: <Users className="h-5 w-5" /> },
    { to: '/advisor/reports', label: 'التقارير الإرشادية', icon: <FileText className="h-5 w-5" /> },
    { to: '/email', label: 'البريد ومساعد الرد', icon: <Mail className="h-5 w-5" /> },
  ],
  admin: [
    { to: '/admin', label: 'لوحة المتابعة', icon: <LayoutDashboard className="h-5 w-5" /> },
    { to: '/admin/manage', label: 'إدارة النظام', icon: <Settings className="h-5 w-5" /> },
    { to: '/admin/audit', label: 'سجل الإجراءات', icon: <ScrollText className="h-5 w-5" /> },
    { to: '/email', label: 'البريد ومساعد الرد', icon: <Mail className="h-5 w-5" /> },
  ],
};

export function Sidebar() {
  const currentUser = useAppStore((s) => s.currentUser);
  if (!currentUser) return null;
  const items = navByRole[currentUser.role];

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-e border-slate-100 bg-white md:flex">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <div className="font-bold text-slate-800">سند</div>
          <div className="text-[11px] text-slate-400">جامعة الإمام محمد بن سعود</div>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3 pt-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/student' || item.to === '/staff' || item.to === '/advisor' || item.to === '/admin'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-5 py-4 text-[11px] text-slate-300">نسخة تجريبية — MVP</div>
    </aside>
  );
}
