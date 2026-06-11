import type { ReactNode } from 'react';
import type { RiskBand, TicketStatus } from '@/types/domain';
import { riskBandColors, riskBandLabels, ticketStatusColors, ticketStatusLabels } from '@/utils/labels';

export function Badge({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

export function RiskBadge({ band }: { band: RiskBand }) {
  const c = riskBandColors[band];
  return (
    <Badge className={`${c.bg} ${c.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {riskBandLabels[band]}
    </Badge>
  );
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  const c = ticketStatusColors[status];
  return <Badge className={`${c.bg} ${c.text}`}>{ticketStatusLabels[status]}</Badge>;
}
