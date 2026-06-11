import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import { AppShell } from '@/components/layout/AppShell';
import { RoleGuard, roleHome } from '@/components/layout/RoleGuard';
import { ToastViewport } from '@/components/ui/Toast';

import { LandingPage } from '@/features/landing/LandingPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { BookingWizard } from '@/features/booking/BookingWizard';
import { TicketView } from '@/features/booking/TicketView';
import { StudentDashboard } from '@/features/student/StudentDashboard';
import { MyRequestsPage } from '@/features/student/MyRequestsPage';
import { ChatbotPage } from '@/features/chatbot/ChatbotPage';
import { QueueBoardPage } from '@/features/staff/QueueBoardPage';
import { CaseHistoryPage } from '@/features/staff/CaseHistoryPage';
import { AdvisorDashboard } from '@/features/advisor/AdvisorDashboard';
import { StudentDetailPage } from '@/features/advisor/StudentDetailPage';
import { ReportsPage } from '@/features/advisor/ReportsPage';
import { AdminDashboard } from '@/features/admin/AdminDashboard';
import { ManagementPage } from '@/features/admin/ManagementPage';
import { AuditLogPage } from '@/features/admin/AuditLogPage';
import { EmailAssistantPage } from '@/features/email/EmailAssistantPage';

/** يوجه المسارات غير المعروفة لصفحة الدور أو الهبوط */
function FallbackRedirect() {
  const currentUser = useAppStore((s) => s.currentUser);
  return <Navigate to={currentUser ? roleHome[currentUser.role] : '/'} replace />;
}

export default function App() {
  const startSimulation = useAppStore((s) => s.startSimulation);

  useEffect(() => {
    startSimulation();
  }, [startSimulation]);

  return (
    <>
      <Routes>
        {/* عام */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* مسار QR — خارج القشرة ليعمل بدون دخول كامل */}
        <Route
          path="/book"
          element={
            <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
              <BookingWizard />
              <ToastViewport />
            </div>
          }
        />

        {/* داخل القشرة (يتطلب دخولًا) */}
        <Route element={<AppShell />}>
          <Route path="/student" element={<RoleGuard allow={['student']}><StudentDashboard /></RoleGuard>} />
          <Route path="/student/requests" element={<RoleGuard allow={['student']}><MyRequestsPage /></RoleGuard>} />
          <Route path="/student/chat" element={<RoleGuard allow={['student']}><ChatbotPage /></RoleGuard>} />
          <Route path="/student/ticket/:id" element={<RoleGuard allow={['student']}><TicketView /></RoleGuard>} />

          <Route path="/staff" element={<RoleGuard allow={['staff']}><QueueBoardPage /></RoleGuard>} />
          <Route path="/staff/history" element={<RoleGuard allow={['staff']}><CaseHistoryPage /></RoleGuard>} />

          <Route path="/advisor" element={<RoleGuard allow={['advisor']}><AdvisorDashboard /></RoleGuard>} />
          <Route path="/advisor/students/:id" element={<RoleGuard allow={['advisor', 'admin']}><StudentDetailPage /></RoleGuard>} />
          <Route path="/advisor/reports" element={<RoleGuard allow={['advisor', 'admin']}><ReportsPage /></RoleGuard>} />

          <Route path="/admin" element={<RoleGuard allow={['admin']}><AdminDashboard /></RoleGuard>} />
          <Route path="/admin/manage" element={<RoleGuard allow={['admin']}><ManagementPage /></RoleGuard>} />
          <Route path="/admin/audit" element={<RoleGuard allow={['admin']}><AuditLogPage /></RoleGuard>} />

          <Route path="/email" element={<RoleGuard allow={['staff', 'advisor', 'admin']}><EmailAssistantPage /></RoleGuard>} />
        </Route>

        <Route path="*" element={<FallbackRedirect />} />
      </Routes>
    </>
  );
}
