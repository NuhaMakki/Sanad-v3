import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import {
  GraduationCap,
  CalendarClock,
  Route,
  MessageCircle,
  HeartPulse,
  BarChart3,
  QrCode,
  ListChecks,
  BellRing,
  LogIn,
  ChevronLeft,
  Clock,
  Users,
  TrendingDown,
} from 'lucide-react';

const services = [
  {
    icon: <CalendarClock className="h-6 w-6" />,
    title: 'طوابير ومواعيد ذكية',
    desc: 'احجز موعدك أو ادخل الطابور عن بُعد، وتابع دورك ووقت الانتظار المتوقع لحظيًا دون الوقوف أمام المكاتب.',
  },
  {
    icon: <Route className="h-6 w-6" />,
    title: 'توجيه تلقائي للجهة الصحيحة',
    desc: 'حدد نوع مشكلتك فقط — المنصة توجهك تلقائيًا للجهة أو المسؤول المختص حسب كليتك وقسمك.',
  },
  {
    icon: <MessageCircle className="h-6 w-6" />,
    title: 'مساعد جامعي ذكي',
    desc: 'مساعد محادثة يفهم مشكلتك، يجمع المعلومات الأولية، ويرشدك للخطوة الصحيحة بأسلوب رسمي ولطيف.',
  },
  {
    icon: <HeartPulse className="h-6 w-6" />,
    title: 'إرشاد أكاديمي وتدخل مبكر',
    desc: 'مؤشرات تكتشف التعثر الأكاديمي مبكرًا — قبل أن تتفاقم المشكلة — وتنبّه المرشد بتوصيات عملية.',
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: 'لوحة إدارة وتقارير',
    desc: 'متابعة لحظية للطوابير والازدحام وأكثر المشاكل تكرارًا، مع سجل كامل للإجراءات وقواعد أولوية مرنة.',
  },
];

const steps = [
  {
    icon: <QrCode className="h-7 w-7" />,
    title: 'امسح الرمز أو ادخل المنصة',
    desc: 'من جوالك عبر QR أمام المكتب، أو من أي مكان داخل المنصة.',
  },
  {
    icon: <ListChecks className="h-7 w-7" />,
    title: 'حدد مشكلتك بخطوات بسيطة',
    desc: 'نموذج قصير وسؤالان توضيحيان — ثم توجيه تلقائي للجهة المختصة.',
  },
  {
    icon: <BellRing className="h-7 w-7" />,
    title: 'تابع دورك لحظيًا',
    desc: 'رقمك في الطابور ووقت الانتظار المتوقع وإشعار عند اقتراب دورك.',
  },
];

const stats = [
  { icon: <Clock className="h-5 w-5" />, value: '70%', label: 'تقليل وقت الانتظار المستهدف' },
  { icon: <Users className="h-5 w-5" />, value: '6', label: 'جهات خدمية مترابطة' },
  { icon: <TrendingDown className="h-5 w-5" />, value: 'مبكرًا', label: 'اكتشاف التعثر قبل تفاقمه' },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* الترويسة */}
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-slate-800">سند</div>
              <div className="text-[11px] text-slate-400">جامعة الإمام محمد بن سعود الإسلامية</div>
            </div>
          </div>
          <Link to="/login">
            <Button size="sm" icon={<LogIn className="h-4 w-4" />}>
              تسجيل الدخول
            </Button>
          </Link>
        </div>
      </header>

      {/* البطل */}
      <section className="bg-gradient-to-b from-primary-50/60 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
          <span className="mb-4 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700">
            منصة خدمات منسوبي الجامعة
          </span>
          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-relaxed text-slate-900 sm:text-5xl sm:leading-snug">
            خدماتك الجامعية بلا زحام،
            <br />
            <span className="text-primary-600">وإرشاد يصل قبل التعثر</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
            «سند» تجمع الطوابير الذكية والتوجيه التلقائي والمساعد الجامعي والإرشاد الأكاديمي المبكر في منصة واحدة بسيطة —
            للطالب والمرشد والموظف والإدارة.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/login">
              <Button size="lg" icon={<LogIn className="h-5 w-5" />}>
                ابدأ الآن
              </Button>
            </Link>
            <Link to="/book">
              <Button size="lg" variant="secondary" icon={<QrCode className="h-5 w-5" />}>
                حجز سريع عبر QR
              </Button>
            </Link>
          </div>

          {/* أرقام */}
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  {s.icon}
                </div>
                <div className="text-2xl font-bold text-slate-800">{s.value}</div>
                <div className="mt-1 text-sm text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* الخدمات الخمس */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">ماذا تقدم المنصة؟</h2>
          <p className="mt-2 text-slate-500">خمس خدمات مترابطة في تجربة واحدة بسيطة</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition-shadow hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                {s.icon}
              </div>
              <h3 className="mb-2 font-bold text-slate-800">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* كيف تعمل */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">كيف تعمل؟</h2>
            <p className="mt-2 text-slate-500">ثلاث خطوات تفصلك عن الخدمة</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl bg-white p-6 text-center shadow-card">
                <div className="absolute -top-3 start-6 rounded-full bg-primary-600 px-3 py-0.5 text-sm font-bold text-white">
                  {i + 1}
                </div>
                <div className="mx-auto mb-4 mt-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  {s.icon}
                </div>
                <h3 className="mb-2 font-bold text-slate-800">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* دعوة أخيرة */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl bg-primary-600 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">جاهز تجرب «سند»؟</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-100">
            ادخل بأحد الحسابات التجريبية وشاهد تجربة الطالب والمرشد والموظف والإدارة — كلها مترابطة على نفس البيانات.
          </p>
          <Link to="/login" className="mt-7 inline-block">
            <button className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-medium text-primary-700 transition-colors hover:bg-primary-50">
              تسجيل الدخول
              <ChevronLeft className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        سند — منصة خدمات منسوبي جامعة الإمام محمد بن سعود الإسلامية · نسخة تجريبية MVP
      </footer>
    </div>
  );
}
