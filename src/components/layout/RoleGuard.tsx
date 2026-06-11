import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import type { Role } from '@/types/domain';

export const roleHome: Record<Role, string> = {
  student: '/student',
  advisor: '/advisor',
  staff: '/staff',
  admin: '/admin',
};

export function RoleGuard({ allow, children }: { allow: Role[]; children: ReactNode }) {
  const currentUser = useAppStore((s) => s.currentUser);
  if (!currentUser) return <Navigate to="/login" replace />;
  if (!allow.includes(currentUser.role)) return <Navigate to={roleHome[currentUser.role]} replace />;
  return <>{children}</>;
}
