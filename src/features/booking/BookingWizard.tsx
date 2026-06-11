import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '@/store';
import { wizardQuestions } from '@/data/chatbotScript';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressSteps } from '@/components/ui/ProgressSteps';
import { Avatar } from '@/components/ui/Avatar';
import {
  GraduationCap,
  Building2,
  MapPinOff,
  ChevronLeft,
  ChevronRight,
  Bot,
  Send,
  LogIn,
  BookPlus,
  BookMinus,
  Lock,
  Briefcase,
  CalendarX,
  Compass,
  UserX,
  TrendingDown,
  HelpCircle,
} from 'lucide-react';
import type { ReactNode } from 'react';

const problemIcons: Record<string, ReactNode> = {
  BookPlus: <BookPlus className="h-5 w-5" />,
  BookMinus: <BookMinus className="h-5 w-5" />,
  Lock: <Lock className="h-5 w-5" />,
  GraduationCap: <GraduationCap className="h-5 w-5" />,
  Briefcase: <Briefcase className="h-5 w-5" />,
  CalendarX: <CalendarX className="h-5 w-5" />,
  Compass: <Compass className="h-5 w-5" />,
  UserX: <UserX className="h-5 w-5" />,
  TrendingDown: <TrendingDown className="h-5 w-5" />,
  HelpCircle: <HelpCircle className="h-5 w-5" />,
};

/** بوابة الدخول السريع لمسار QR — رقم جامعي فقط */
function QuickLoginGate() {
  const loginByUniversityId = useAppStore((s) => s.loginByUniversityId);
  const [universityId, setUniversityId] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginByUniversityId(universityId)) {
      setError('الرقم الجامعي غير موجود. جرّب: 441002351');
    }
  };

  return (
    <div className="mx-auto max-w-sm pt-10">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-white">
          <GraduationCap className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-800">دخول سريع للحجز</h1>
        <p className="mt-1 text-sm text-slate-500">وصلت عبر رمز QR؟ أدخل رقمك الجامعي وأكمل الحجز مباشرة.</p>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-card">
        <form onSubmit={submit} className="space-y-4">
          <Input
            label="الرقم الجامعي"
            placeholder="مثال: 441002351"
            value={universityId}
            onChange={(e) => {
              setUniversityId(e.target.value);
              setError('');
            }}
            dir="ltr"
            className="text-end"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" className="w-full" icon={<LogIn className="h-4 w-4" />}>
            متابعة الحجز
          </Button>
        </form>
        <div className="mt-4 text-center text-xs text-slate-400">
          أو <Link to="/login" className="text-primary-600 hover:underline">سجّل الدخول الكامل من هنا</Link>
        </div>
      </div>
    </div>
  );
}

const steps = ['الموقع', 'نوع المشكلة', 'توضيح سريع', 'التوجيه'];

export function BookingWizard() {
  const navigate = useNavigate();
  const currentUser = useAppStore((s) => s.currentUser);
  const problemTypes = useAppStore((s) => s.problemTypes);
  const createTicket = useAppStore((s) => s.createTicket);

  const [step, setStep] = useState(0);
  const [onCampus, setOnCampus] = useState<boolean | null>(null);
  const [problemTypeId, setProblemTypeId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [draft, setDraft] = useState('');

  if (!currentUser) return <QuickLoginGate />;
  if (currentUser.role !== 'student') {
    return (
      <div className="mx-auto max-w-md pt-16 text-center">
        <p className="text-slate-500">صفحة الحجز مخصصة للطلاب — حسابك الحالي «{currentUser.name}» ليس حساب طالب.</p>
        <Link to="/" className="mt-4 inline-block text-primary-600 hover:underline">العودة للرئيسية</Link>
      </div>
    );
  }

  const questions = problemTypeId ? wizardQuestions[problemTypeId] : [];
  const selectedType = problemTypes.find((p) => p.id === problemTypeId);

  const submitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const next = [...answers, draft.trim()];
    setAnswers(next);
    setDraft('');
    if (next.length >= questions.length) {
      // اكتمل جمع المعلومات — أنشئ التذكرة ووجّه الطالب
      const ticket = createTicket({
        studentId: currentUser.id,
        problemTypeId: problemTypeId!,
        onCampus: onCampus!,
        answers: next,
      });
      if (ticket) navigate(`/student/ticket/${ticket.id}`);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 mt-2">
        <ProgressSteps steps={steps} current={step} />
      </div>

      {/* الخطوة 1: الموقع */}
      {step === 0 && (
        <div className="rounded-2xl bg-white p-6 shadow-card">
          <h2 className="mb-1 text-lg font-bold text-slate-800">أين أنت الآن؟</h2>
          <p className="mb-5 text-sm text-slate-500">يساعدنا هذا في ترتيب استقبالك بالشكل الأنسب.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => setOnCampus(true)}
              className={`flex flex-col items-center gap-3 rounded-2xl border-2 p-6 transition-colors ${
                onCampus === true ? 'border-primary-500 bg-primary-50' : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              <Building2 className={`h-8 w-8 ${onCampus === true ? 'text-primary-600' : 'text-slate-400'}`} />
              <span className="font-medium text-slate-800">داخل مقر الجامعة</span>
            </button>
            <button
              onClick={() => setOnCampus(false)}
              className={`flex flex-col items-center gap-3 rounded-2xl border-2 p-6 transition-colors ${
                onCampus === false ? 'border-primary-500 bg-primary-50' : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              <MapPinOff className={`h-8 w-8 ${onCampus === false ? 'text-primary-600' : 'text-slate-400'}`} />
              <span className="font-medium text-slate-800">خارج مقر الجامعة</span>
            </button>
          </div>
          <div className="mt-6 flex justify-end">
            <Button disabled={onCampus === null} onClick={() => setStep(1)} icon={<ChevronLeft className="h-4 w-4" />}>
              التالي
            </Button>
          </div>
        </div>
      )}

      {/* الخطوة 2: نوع المشكلة */}
      {step === 1 && (
        <div className="rounded-2xl bg-white p-6 shadow-card">
          <h2 className="mb-1 text-lg font-bold text-slate-800">ما نوع مشكلتك؟</h2>
          <p className="mb-5 text-sm text-slate-500">سيتم توجيهك تلقائيًا للجهة المختصة حسب اختيارك وكليتك.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {problemTypes.map((pt) => (
              <button
                key={pt.id}
                onClick={() => setProblemTypeId(pt.id)}
                className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition-colors ${
                  problemTypeId === pt.id ? 'border-primary-500 bg-primary-50' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <span className={problemTypeId === pt.id ? 'text-primary-600' : 'text-slate-400'}>
                  {problemIcons[pt.icon]}
                </span>
                <span className="text-sm font-medium text-slate-700">{pt.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={() => setStep(0)} icon={<ChevronRight className="h-4 w-4" />}>
              السابق
            </Button>
            <Button disabled={!problemTypeId} onClick={() => setStep(2)} icon={<ChevronLeft className="h-4 w-4" />}>
              التالي
            </Button>
          </div>
        </div>
      )}

      {/* الخطوة 3: ميني-شات توضيحي */}
      {step === 2 && selectedType && (
        <div className="rounded-2xl bg-white p-6 shadow-card">
          <h2 className="mb-1 text-lg font-bold text-slate-800">سؤالان سريعان</h2>
          <p className="mb-5 text-sm text-slate-500">
            بخصوص «{selectedType.label}» — إجاباتك تصل للمسؤول مسبقًا فتُسرّع خدمتك.
          </p>

          <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
            {questions.map((q, i) => (
              <div key={q} className={i > answers.length ? 'hidden' : ''}>
                <div className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl rounded-tr-sm bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm">{q}</div>
                </div>
                {answers[i] && (
                  <div className="mt-2 flex items-start justify-end gap-2.5">
                    <div className="rounded-2xl rounded-tl-sm bg-primary-600 px-4 py-2.5 text-sm text-white">{answers[i]}</div>
                    <Avatar name={currentUser.name} color={currentUser.avatarColor} size="sm" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {answers.length < questions.length && (
            <form onSubmit={submitAnswer} className="mt-4 flex gap-2">
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="اكتب إجابتك هنا..."
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
              <Button type="submit" disabled={!draft.trim()} icon={<Send className="h-4 w-4" />}>
                إرسال
              </Button>
            </form>
          )}

          <div className="mt-4 flex justify-between">
            <Button
              variant="ghost"
              onClick={() => {
                setAnswers([]);
                setStep(1);
              }}
              icon={<ChevronRight className="h-4 w-4" />}
            >
              السابق
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
