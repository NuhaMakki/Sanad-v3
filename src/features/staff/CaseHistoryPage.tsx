import { useAppStore } from '@/store';
import { Card } from '@/components/ui/Card';
import { Table, type Column } from '@/components/ui/Table';
import { StatusBadge } from '@/components/ui/Badge';
import { relativeTime } from '@/utils/format';
import type { QueueTicket } from '@/types/domain';

export function CaseHistoryPage() {
  const currentUser = useAppStore((s) => s.currentUser)!;
  const tickets = useAppStore((s) => s.tickets);
  const users = useAppStore((s) => s.users);
  const problemTypes = useAppStore((s) => s.problemTypes);

  const me = users.find((u) => u.id === currentUser.id)!;
  const closed = tickets
    .filter((t) => t.deskId === me.deskId && t.status === 'closed')
    .sort((a, b) => (b.closedAt ?? 0) - (a.closedAt ?? 0));

  const columns: Column<QueueTicket>[] = [
    { header: 'رقم الطلب', render: (t) => <span className="font-medium text-slate-700">{t.id}</span> },
    { header: 'الطالب', render: (t) => users.find((u) => u.id === t.studentId)?.name ?? '—' },
    { header: 'النوع', render: (t) => problemTypes.find((p) => p.id === t.problemTypeId)?.label ?? '—' },
    { header: 'الحالة', render: (t) => <StatusBadge status={t.status} /> },
    {
      header: 'آخر تعليق',
      render: (t) => (
        <span className="line-clamp-1 max-w-xs text-slate-500">
          {t.comments.length ? t.comments[t.comments.length - 1].text : '—'}
        </span>
      ),
    },
    { header: 'أُنهيت', render: (t) => <span className="text-slate-400">{t.closedAt ? relativeTime(t.closedAt) : '—'}</span> },
  ];

  return (
    <Card title="سجل الحالات السابقة">
      <Table columns={columns} rows={closed} rowKey={(t) => t.id} emptyMessage="لا توجد حالات منتهية بعد" />
    </Card>
  );
}
