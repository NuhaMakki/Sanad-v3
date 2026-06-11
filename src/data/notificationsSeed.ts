import type { AppNotification, AdvisorAlert, Intervention, AuditEntry, KnowledgeSource, FormDef } from '@/types/domain';

const now = Date.now();
const min = 60_000;

export const seedNotifications: AppNotification[] = [
  // الطالب التجريبي عبدالله
  { id: 'NTF-1', targetUserId: 'ST-1001', title: 'تحديث على طلبك', body: 'طلبك «انخفاض درجات» قيد الانتظار لدى مكتب الإرشاد الأكاديمي — أمامك شخص واحد.', kind: 'turn_near', read: false, createdAt: now - 6 * min, linkTo: '/student/ticket/TKT-1005' },
  { id: 'NTF-2', targetUserId: 'ST-1001', title: 'موعد إرشادي', body: 'حدد مرشدك د. خالد العمري موعدًا إرشاديًا يوم الثلاثاء الساعة 11:00.', kind: 'general', read: false, createdAt: now - 60 * min },
  // المرشد التجريبي
  { id: 'NTF-3', targetUserId: 'ADV-1', title: 'مؤشر خطر مرتفع', body: 'الطالب عبدالله القحطاني بلغ مستوى «خطر مرتفع» (88) — يتطلب تدخلًا عاجلًا.', kind: 'risk_flag', read: false, createdAt: now - 90 * min, linkTo: '/advisor/students/ST-1001' },
  { id: 'NTF-4', targetUserId: 'ADV-1', title: 'تنبيه من المساعد', body: 'تحدث الطالب عبدالله القحطاني مع المساعد وظهرت مؤشرات تستدعي تواصلًا مباشرًا.', kind: 'risk_flag', read: false, createdAt: now - 45 * min, linkTo: '/advisor/students/ST-1001' },
  // الموظف التجريبي
  { id: 'NTF-5', targetUserId: 'STF-1', title: 'حالة ذات أولوية عالية', body: 'دخل الطالب الخريج محمد الشهري طابورك بأولوية 65 — شعبة مغلقة متطلب تخرج.', kind: 'high_priority_entry', read: false, createdAt: now - 25 * min },
  // المدير
  { id: 'NTF-6', targetUserId: 'ADM-1', title: 'ازدحام في وحدة الجداول', body: 'وصل عدد المنتظرين في وحدة الجداول والشُعب إلى 4 طلاب ومتوسط الانتظار يتجاوز 14 دقيقة.', kind: 'congestion', read: false, createdAt: now - 12 * min },
];

export const seedAlerts: AdvisorAlert[] = [
  { id: 'ALR-1', studentId: 'ST-1001', advisorId: 'ADV-1', source: 'risk_engine', reason: 'غياب 32% مع متوسط فصلي 34% وانخفاض حاد في المعدل (4.5 → 3.1)', severity: 'high', urgent: true, acknowledged: false, createdAt: now - 90 * min },
  { id: 'ALR-2', studentId: 'ST-1001', advisorId: 'ADV-1', source: 'chatbot', reason: 'عبّر الطالب عن ضيق وقلق من الرسوب أثناء محادثة المساعد ولم يكمل حجز الموعد', severity: 'high', urgent: true, acknowledged: false, createdAt: now - 45 * min },
  { id: 'ALR-3', studentId: 'ST-1002', advisorId: 'ADV-4', source: 'risk_engine', reason: 'طالبة متفوقة (4.9) انخفض معدلها فجأة إلى 4.2 — نمط يستدعي جلسة مبكرة', severity: 'early', urgent: false, acknowledged: true, createdAt: now - 26 * 60 * min },
  { id: 'ALR-4', studentId: 'ST-1004', advisorId: 'ADV-3', source: 'risk_engine', reason: 'تكرار المراجعات الإدارية (3 مرات) مع غياب 22% وعدم دخول للنظام منذ 14 يومًا', severity: 'normal', urgent: false, acknowledged: false, createdAt: now - 5 * 60 * min },
];

export const seedInterventions: Intervention[] = [
  { id: 'INT-1', studentId: 'ST-1001', advisorId: 'ADV-1', type: 'جلسة إرشادية', summary: 'جلسة أولى لفهم أسباب الانخفاض — اتفاق على خطة حضور ومتابعة أسبوعية.', date: '2026-06-01' },
  { id: 'INT-2', studentId: 'ST-1001', advisorId: 'ADV-1', type: 'تنسيق مع أستاذ المادة', summary: 'تنسيق مع أستاذ قواعد البيانات لإتاحة فرصة تحسين درجة الأعمال.', date: '2026-06-04' },
  { id: 'INT-3', studentId: 'ST-1002', advisorId: 'ADV-4', type: 'جلسة إرشادية', summary: 'تبيّن ظرف عائلي مؤقت — خطة مذاكرة مرنة لأسبوعين وإعادة تقييم.', date: '2026-06-07' },
  { id: 'INT-4', studentId: 'ST-1011', advisorId: 'ADV-1', type: 'متابعة خريج', summary: 'رفع طلب شعبة بأولوية خريج وإحالة لوحدة التدريب الصيفي.', date: '2026-06-05' },
];

export const seedAudit: AuditEntry[] = [
  { id: 'AUD-1', actorId: 'ST-1003', actorName: 'محمد الشهري', actionType: 'دخول طابور', targetStudentId: 'ST-1003', targetStudentName: 'محمد الشهري', deskId: 'DSK-2', mode: 'manual', details: 'شعبة مغلقة — أولوية خريج 65', at: now - 25 * min },
  { id: 'AUD-2', actorId: 'system', actorName: 'النظام', actionType: 'توليد تنبيه خطر', targetStudentId: 'ST-1001', targetStudentName: 'عبدالله القحطاني', mode: 'automatic', details: 'مؤشر خطر مرتفع (88) — إشعار المرشد د. خالد العمري', at: now - 90 * min },
  { id: 'AUD-3', actorId: 'ST-1001', actorName: 'عبدالله القحطاني', actionType: 'دخول طابور', targetStudentId: 'ST-1001', targetStudentName: 'عبدالله القحطاني', deskId: 'DSK-5', mode: 'manual', details: 'انخفاض درجات — حالة عاجلة، أولوية 53', at: now - 15 * min },
  { id: 'AUD-4', actorId: 'system', actorName: 'النظام', actionType: 'تنبيه من المساعد', targetStudentId: 'ST-1001', targetStudentName: 'عبدالله القحطاني', mode: 'automatic', details: 'إشارة ضيق أثناء المحادثة — تنبيه عاجل للمرشد', at: now - 45 * min },
  { id: 'AUD-5', actorId: 'STF-1', actorName: 'أ. فهد الدوسري', actionType: 'إنهاء حالة', targetStudentId: 'ST-1004', targetStudentName: 'نورة الحربي', deskId: 'DSK-2', mode: 'manual', details: 'ثالث مراجعة لنفس الطالبة هذا الفصل — أوصي بمتابعة المرشد', at: now - 49 * 60 * min },
  { id: 'AUD-6', actorId: 'ADV-1', actorName: 'د. خالد العمري', actionType: 'إنشاء تقرير إرشادي', targetStudentId: 'ST-1001', targetStudentName: 'عبدالله القحطاني', mode: 'manual', details: 'تقرير متابعة الحالة الأكاديمية — الأسبوع التاسع', at: now - 24 * 60 * min },
  { id: 'AUD-7', actorId: 'system', actorName: 'النظام', actionType: 'تنبيه ازدحام', deskId: 'DSK-2', mode: 'automatic', details: '4 منتظرين في وحدة الجداول والشُعب — إشعار الإدارة', at: now - 12 * min },
];

export const seedKnowledgeSources: KnowledgeSource[] = [
  { id: 'KS-1', name: 'دليل الطالب الجامعي 1447هـ', type: 'ملف PDF', addedAt: '2026-05-20' },
  { id: 'KS-2', name: 'لائحة الحضور والغياب', type: 'ملف PDF', addedAt: '2026-05-20' },
  { id: 'KS-3', name: 'الأسئلة الشائعة — القبول والتسجيل', type: 'رابط', addedAt: '2026-05-28' },
  { id: 'KS-4', name: 'إجراءات التدريب الصيفي', type: 'نص', addedAt: '2026-06-02' },
];

export const seedForms: FormDef[] = [
  { id: 'FRM-1', name: 'نموذج حجز موعد عام', fieldsCount: 5, active: true },
  { id: 'FRM-2', name: 'نموذج طلب شعبة مغلقة', fieldsCount: 4, active: true },
  { id: 'FRM-3', name: 'نموذج عذر غياب', fieldsCount: 6, active: true },
  { id: 'FRM-4', name: 'نموذج طلب تدريب صيفي', fieldsCount: 7, active: false },
];
