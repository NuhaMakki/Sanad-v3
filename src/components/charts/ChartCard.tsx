import type { ReactNode } from 'react';

/**
 * بطاقة رسم بياني: recharts يرسم محاوره LTR، لذلك نغلف الرسم بحاوية dir="ltr"
 * بينما يبقى العنوان عربيًا خارجها.
 */
export function ChartCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-card">
      <h3 className="mb-4 font-semibold text-slate-800">{title}</h3>
      <div dir="ltr" className="h-64">
        {children}
      </div>
    </div>
  );
}
