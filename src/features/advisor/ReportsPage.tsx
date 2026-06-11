import { useState } from 'react';
import { useAppStore } from '@/store';
import { reportTypeNames } from '@/data/reports';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { relativeTime } from '@/utils/format';
import type { AdvisoryReport, ReportTypeId } from '@/types/domain';
import { FileText, Eye } from 'lucide-react';

export function ReportsPage() {
  const currentUser = useAppStore((s) => s.currentUser)!;
  const reports = useAppStore((s) => s.reports);
  const users = useAppStore((s) => s.users);
  const [selected, setSelected] = useState<AdvisoryReport | null>(null);
  const [filter, setFilter] = useState<ReportTypeId | 0>(0);

  const mine = reports
    .filter((r) => r.advisorId === currentUser.id || currentUser.role === 'admin')
    .filter((r) => filter === 0 || r.type === filter)
    .sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="space-y-5">
      {/* فلتر الأنواع الستة */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter(0)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium ${filter === 0 ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 shadow-card hover:bg-slate-50'}`}
        >
          الكل
        </button>
        {(Object.entries(reportTypeNames) as unknown as [string, string][]).map(([id, name]) => (
          <button
            key={id}
            onClick={() => setFilter(Number(id) as ReportTypeId)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${filter === Number(id) ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 shadow-card hover:bg-slate-50'}`}
          >
            {name.replace('تقرير ', '')}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {mine.map((r) => {
          const student = users.find((u) => u.id === r.studentId);
          return (
            <Card key={r.id}>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <Badge className="bg-slate-100 text-slate-600">{r.typeName}</Badge>
                  <h3 className="mt-2 font-semibold text-slate-800">{r.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    الطالب: {student?.name} · {relativeTime(r.createdAt)}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-500">{r.sections[0]?.body}</p>
                  <Button size="sm" variant="secondary" className="mt-3" onClick={() => setSelected(r)} icon={<Eye className="h-3.5 w-3.5" />}>
                    عرض التقرير
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      {mine.length === 0 && <p className="py-8 text-center text-sm text-slate-400">لا توجد تقارير بهذا النوع.</p>}

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title ?? ''}>
        {selected && (
          <div className="space-y-4">
            <Badge className="bg-primary-50 text-primary-700">{selected.typeName}</Badge>
            {selected.sections.map((s) => (
              <div key={s.heading}>
                <h4 className="mb-1 font-semibold text-slate-800">{s.heading}</h4>
                <p className="text-sm leading-relaxed text-slate-600">{s.body}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
