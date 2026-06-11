import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

/** رسم مصغّر لاتجاه المعدل عبر الفصول — يُستخدم في ملف الطالب عند المرشد */
export function GpaTrend({ history, current }: { history: number[]; current: number }) {
  const data = [...history, current].map((gpa, i) => ({
    term: `فصل ${i + 1}`,
    gpa,
  }));

  return (
    <div dir="ltr" className="h-40">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="term" tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <Tooltip formatter={(v) => [String(v), 'المعدل']} />
          <Line type="monotone" dataKey="gpa" stroke="#2563eb" strokeWidth={2} dot={{ r: 4, fill: '#2563eb' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
