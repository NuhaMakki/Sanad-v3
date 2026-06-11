import { useAppStore } from '@/store';
import { Bell, X } from 'lucide-react';

/** عارض التوست — يقرأ من المخزن ويظهر أسفل يسار الشاشة (RTL) */
export function ToastViewport() {
  const toasts = useAppStore((s) => s.toasts);
  const dismissToast = useAppStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 start-4 z-[60] flex w-80 flex-col gap-2" dir="rtl">
      {toasts.map((t) => (
        <div key={t.id} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-lg">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
            <Bell className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-slate-800">{t.title}</div>
            <div className="mt-0.5 line-clamp-2 text-xs text-slate-500">{t.body}</div>
          </div>
          <button onClick={() => dismissToast(t.id)} className="text-slate-300 hover:text-slate-500">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
