import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import { Card } from '@/components/ui/Card';
import { Table, type Column } from '@/components/ui/Table';
import { StatusBadge } from '@/components/ui/Badge';
import { relativeTime } from '@/utils/format';
import type { QueueTicket } from '@/types/domain';

export function MyRequestsPage() {
  const navigate = useNavigate();
  const currentUser = useAppStore((s) => s.currentUser)!;
  const tickets = useAppStore((s) => s.tickets);
  const serviceDesks = useAppStore((s) => s.serviceDesks);
  const problemTypes = useAppStore((s) => s.problemTypes);

  const mine = tickets
    .filter((t) => t.studentId === currentUser.id)
    .sort((a, b) => b.createdAt - a.createdAt);

  const columns: Column<QueueTicket>[] = [
    { header: 'رقم الطلب', render: (t) => <span className="font-medium text-slate-700">{t.id}</span> },
    { header: 'النوع', render: (t) => problemTypes.find((p) => p.id === t.problemTypeId)?.label ?? '—' },
    { header: 'الجهة', render: (t) => serviceDesks.find((d) => d.id === t.deskId)?.name ?? '—' },
    { header: 'الحالة', render: (t) => <StatusBadge status={t.status} /> },
    { header: 'التاريخ', render: (t) => <span className="text-slate-400">{relativeTime(t.createdAt)}</span> },
  ];

  return (
    <Card title="طلباتي">
      <Table
        columns={columns}
        rows={mine}
        rowKey={(t) => t.id}
        emptyMessage="لم تقدم أي طلب بعد — ابدأ بحجز موعد من الصفحة الرئيسية."
        onRowClick={(t) => navigate(`/student/ticket/${t.id}`)}
      />
    </Card>
  );
}
