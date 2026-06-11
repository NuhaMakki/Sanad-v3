import { useState } from 'react';
import { useAppStore } from '@/store';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Input';
import { formatDateTime } from '@/utils/format';
import { Bot, UserRound } from 'lucide-react';

export function AuditLogPage() {
  const auditEntries = useAppStore((s) => s.auditEntries);
  const serviceDesks = useAppStore((s) => s.serviceDesks);
  const [modeFilter, setModeFilter] = useState('all');

  const filtered = auditEntries.filter((e) => modeFilter === 'all' || e.mode === modeFilter);

  return (
    <Card
      title={`سجل الإجراءات (${filtered.length})`}
      action={
        <Select value={modeFilter} onChange={(e) => setModeFilter(e.target.value)} className="!w-40 !py-1.5">
          <option value="all">الكل</option>
          <option value="manual">يدوي</option>
          <option value="automatic">تلقائي</option>
        </Select>
      }
    >
      <div className="space-y-2">
        {filtered.slice(0, 80).map((e) => (
          <div key={e.id} className="flex items-start gap-3 rounded-xl border border-slate-50 px-4 py-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                e.mode === 'automatic' ? 'bg-violet-50 text-violet-600' : 'bg-primary-50 text-primary-600'
              }`}
            >
              {e.mode === 'automatic' ? <Bot className="h-4 w-4" /> : <UserRound className="h-4 w-4" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-slate-800">{e.actionType}</span>
                <Badge className={e.mode === 'automatic' ? 'bg-violet-50 text-violet-700' : 'bg-slate-100 text-slate-600'}>
                  {e.mode === 'automatic' ? 'تلقائي' : 'يدوي'}
                </Badge>
              </div>
              <div className="mt-0.5 text-sm text-slate-500">{e.details}</div>
              <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-slate-400">
                <span>بواسطة: {e.actorName}</span>
                {e.targetStudentName && <span>الطالب: {e.targetStudentName}</span>}
                {e.deskId && <span>الجهة: {serviceDesks.find((d) => d.id === e.deskId)?.name}</span>}
                <span>{formatDateTime(e.at)}</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="py-8 text-center text-sm text-slate-400">لا توجد إجراءات.</p>}
      </div>
    </Card>
  );
}
