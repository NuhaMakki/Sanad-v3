const numberFmt = new Intl.NumberFormat('ar-SA-u-nu-latn');
const timeFmt = new Intl.DateTimeFormat('ar-SA-u-nu-latn', {
  hour: 'numeric',
  minute: '2-digit',
});
const dateTimeFmt = new Intl.DateTimeFormat('ar-SA-u-nu-latn', {
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

export function formatNumber(n: number): string {
  return numberFmt.format(n);
}

export function formatTime(ts: number): string {
  return timeFmt.format(new Date(ts));
}

export function formatDateTime(ts: number): string {
  return dateTimeFmt.format(new Date(ts));
}

/** "منذ ٣ دقائق" بالأرقام اللاتينية */
export function relativeTime(ts: number, now = Date.now()): string {
  const diffMin = Math.max(0, Math.round((now - ts) / 60000));
  if (diffMin < 1) return 'الآن';
  if (diffMin === 1) return 'منذ دقيقة';
  if (diffMin === 2) return 'منذ دقيقتين';
  if (diffMin < 60) return `منذ ${diffMin} دقائق`;
  const hours = Math.floor(diffMin / 60);
  if (hours === 1) return 'منذ ساعة';
  if (hours === 2) return 'منذ ساعتين';
  if (hours < 24) return `منذ ${hours} ساعات`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'منذ يوم';
  return `منذ ${days} أيام`;
}

/** "~ 8 دقائق" لوقت الانتظار المتوقع */
export function formatWaitMinutes(min: number): string {
  if (min <= 1) return 'أقل من دقيقة';
  if (min === 2) return 'دقيقتان تقريبًا';
  return `${min} دقائق تقريبًا`;
}
