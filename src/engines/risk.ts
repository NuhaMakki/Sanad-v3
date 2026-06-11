import type { RiskBand, RiskResult, StudentProfile } from '@/types/domain';

/**
 * محرك التدخل المبكر — يحسب Student Risk Score من 0 إلى 100 بقواعد بسيطة وشفافة.
 * النتيجة محسوبة دائمًا ولا تُخزَّن، فكل الشاشات (المرشد، الطابور، الإدارة) تتفق تلقائيًا.
 */
export function computeRisk(profile: StudentProfile): RiskResult {
  let score = 0;
  const reasons: string[] = [];

  const absencePct = 100 - profile.attendancePct;

  // الغياب
  if (absencePct > 25) {
    score += 25;
    reasons.push(`نسبة الغياب ${absencePct}% تتجاوز الحد المسموح (25%)`);
  } else if (absencePct > 15) {
    score += 12;
    reasons.push(`نسبة الغياب ${absencePct}% مرتفعة وتقترب من الحد`);
  }

  // الدرجات الفصلية
  if (profile.midtermAvg < 40) {
    score += 25;
    reasons.push(`متوسط الاختبارات الفصلية ${profile.midtermAvg}% أقل من 40%`);
  } else if (profile.midtermAvg < 60) {
    score += 12;
    reasons.push(`متوسط الاختبارات الفصلية ${profile.midtermAvg}% منخفض`);
  }

  // الانخفاض المفاجئ في المعدل
  const history = profile.gpaHistory.filter((g) => g > 0);
  const peak = history.length ? Math.max(...history) : 0;
  const drop = peak - profile.gpa;
  const wasExcellent = peak >= 4.5;
  if (drop >= 1) {
    score += 20;
    reasons.push(`انخفاض حاد في المعدل من ${peak.toFixed(1)} إلى ${profile.gpa.toFixed(1)}`);
  } else if (drop >= 0.5) {
    score += 12;
    reasons.push(`انخفاض ملحوظ في المعدل من ${peak.toFixed(1)} إلى ${profile.gpa.toFixed(1)}`);
  }
  if (wasExcellent && drop >= 0.5) {
    score += 8;
    reasons.push('طالب متفوق سابقًا وانخفض أداؤه فجأة — تنبيه مهم');
  }

  // الغياب مع انخفاض الدرجات = خطر مركّب
  if (absencePct > 25 && profile.midtermAvg < 40) {
    score += 10;
    reasons.push('اجتماع الغياب المرتفع مع انخفاض الدرجات يضاعف الخطر');
  }

  // الخريج المتأخر
  if (profile.graduateDelayed) {
    score += 10;
    reasons.push('خريج متأخر عن خطته الدراسية');
  }

  // الإنذارات الأكاديمية
  if (profile.warningsCount > 0) {
    score += profile.warningsCount * 6;
    reasons.push(`لديه ${profile.warningsCount} إنذار أكاديمي`);
  }

  // تكرار المشاكل الإدارية
  if (profile.repeatedAdminIssues >= 2) {
    score += 8;
    reasons.push(`تكرار المراجعات الإدارية (${profile.repeatedAdminIssues} مرات) دون حل`);
  }

  // عدم التفاعل مع النظام
  if (profile.daysInactive > 10) {
    score += 8;
    reasons.push(`لم يدخل النظام منذ ${profile.daysInactive} يومًا`);
  }

  score = Math.min(100, score);
  const band = bandOf(score);
  const urgent = band === 'high' || (band === 'probable' && absencePct > 25);

  return {
    score,
    band,
    reasons: reasons.length ? reasons : ['لا توجد مؤشرات خطر حالية'],
    recommendation: recommendationOf(band, reasons),
    suggestedAction: actionOf(band),
    urgent,
  };
}

export function bandOf(score: number): RiskBand {
  if (score <= 25) return 'safe';
  if (score <= 50) return 'normal';
  if (score <= 70) return 'early';
  if (score <= 85) return 'probable';
  return 'high';
}

function recommendationOf(band: RiskBand, reasons: string[]): string {
  switch (band) {
    case 'safe':
      return 'لا يحتاج تدخلًا — يُكتفى بالمتابعة الدورية المعتادة.';
    case 'normal':
      return 'متابعة عادية مع ملاحظة أي تغير في الحضور أو الدرجات.';
    case 'early':
      return reasons.some((r) => r.includes('متفوق'))
        ? 'جلسة إرشادية مبكرة لفهم سبب الانخفاض المفاجئ قبل أن يتفاقم.'
        : 'جلسة إرشادية وقائية ومراجعة خطة المذاكرة مع الطالب.';
    case 'probable':
      return 'تواصل مباشر خلال أسبوع، وخطة متابعة أسبوعية موثقة.';
    case 'high':
      return 'تدخل عاجل: استدعاء الطالب لجلسة إرشادية فورية وإشعار وكيل الكلية للشؤون الأكاديمية.';
  }
}

function actionOf(band: RiskBand): string {
  switch (band) {
    case 'safe':
      return 'لا إجراء مطلوب';
    case 'normal':
      return 'متابعة فقط';
    case 'early':
      return 'جدولة جلسة إرشادية خلال أسبوعين';
    case 'probable':
      return 'فتح تقرير تدخل مبكر وجدولة جلسة خلال أسبوع';
    case 'high':
      return 'تدخل عاجل خلال 48 ساعة وفتح تقرير دراسة حالة';
  }
}
