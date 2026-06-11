import type { StudentProfile, User } from '@/types/domain';

interface StudentSeed {
  id: string;
  name: string;
  universityId: string;
  collegeId: string;
  departmentId: string;
  advisorId: string;
  avatarColor: string;
  profile: Partial<Omit<StudentProfile, 'userId' | 'collegeId' | 'departmentId'>>;
}

const defaultProfile = {
  level: 5,
  gpa: 4.0,
  gpaHistory: [3.9, 4.0, 4.0, 4.0],
  attendancePct: 92,
  midtermAvg: 78,
  isGraduating: false,
  graduateDelayed: false,
  warningsCount: 0,
  repeatedAdminIssues: 0,
  daysInactive: 2,
  courses: [
    { code: 'CS210', name: 'هياكل البيانات', grade: 80, absencePct: 5 },
    { code: 'MATH201', name: 'رياضيات متقطعة', grade: 75, absencePct: 8 },
    { code: 'ISL101', name: 'الثقافة الإسلامية', grade: 88, absencePct: 4 },
  ],
  notes: '',
} satisfies Omit<StudentProfile, 'userId' | 'collegeId' | 'departmentId'>;

/**
 * طلاب القصة الأربعة — البيانات هنا هي مصدر الترابط في كل المنصة:
 * يظهرون عند المرشد (مستوى الخطر) وفي الطوابير (الأولوية) وفي إحصائيات الإدارة وسجل التنبيهات.
 */
const storyStudents: StudentSeed[] = [
  {
    // قصة 1: غياب مرتفع + درجات منخفضة + هبوط معدل حاد ⇒ خطر مرتفع (~88)
    // لديه تذكرة نشطة عالية الأولوية + تنبيه مرشد من الشات بوت + يتصدر إحصاءات الإدارة
    id: 'ST-1001',
    name: 'عبدالله القحطاني',
    universityId: '441002351',
    collegeId: 'COL-1',
    departmentId: 'DEP-11',
    advisorId: 'ADV-1',
    avatarColor: '#dc2626',
    profile: {
      level: 6,
      gpa: 3.1,
      gpaHistory: [4.5, 4.2, 3.6, 3.1],
      attendancePct: 68,
      midtermAvg: 34,
      warningsCount: 1,
      repeatedAdminIssues: 2,
      daysInactive: 1,
      courses: [
        { code: 'CS340', name: 'قواعد البيانات', grade: 31, absencePct: 35 },
        { code: 'CS322', name: 'نظم التشغيل', grade: 36, absencePct: 30 },
        { code: 'MATH301', name: 'إحصاء وتحليل', grade: 42, absencePct: 28 },
      ],
      notes: 'كان أداؤه جيدًا حتى الفصل الماضي ثم بدأ الغياب يتكرر.',
    },
  },
  {
    // قصة 2: متفوقة هبط معدلها فجأة 4.9 → 4.2 ⇒ بداية مؤشر (~58) مع تنبيه «انخفاض مفاجئ»
    id: 'ST-1002',
    name: 'سارة العتيبي',
    universityId: '442001874',
    collegeId: 'COL-3',
    departmentId: 'DEP-33',
    advisorId: 'ADV-4',
    avatarColor: '#d97706',
    profile: {
      level: 7,
      gpa: 4.2,
      gpaHistory: [4.9, 4.9, 4.8, 4.2],
      attendancePct: 90,
      midtermAvg: 71,
      daysInactive: 6,
      courses: [
        { code: 'ACC410', name: 'محاسبة متقدمة', grade: 68, absencePct: 10 },
        { code: 'ACC405', name: 'مراجعة وتدقيق', grade: 72, absencePct: 12 },
        { code: 'ECON301', name: 'اقتصاد كلي', grade: 74, absencePct: 6 },
      ],
      notes: 'طالبة متفوقة سابقًا — الانخفاض الأخير غير معتاد ويستحق متابعة.',
    },
  },
  {
    // قصة 3: خريج سليم أكاديميًا — تذكرته «شعبة مغلقة» تتصدر الطابور بالأولوية رغم انعدام الخطر
    id: 'ST-1003',
    name: 'محمد الشهري',
    universityId: '440003120',
    collegeId: 'COL-1',
    departmentId: 'DEP-13',
    advisorId: 'ADV-2',
    avatarColor: '#16a34a',
    profile: {
      level: 10,
      gpa: 4.6,
      gpaHistory: [4.5, 4.6, 4.6, 4.6],
      attendancePct: 96,
      midtermAvg: 88,
      isGraduating: true,
      daysInactive: 0,
      courses: [
        { code: 'SE490', name: 'مشروع التخرج', grade: 90, absencePct: 2 },
        { code: 'SE451', name: 'جودة البرمجيات', grade: 86, absencePct: 4 },
      ],
      notes: 'متوقع تخرجه نهاية هذا الفصل — يحتاج شعبة أخيرة لإكمال الخطة.',
    },
  },
  {
    // قصة 4: غياب 22% + مشاكل إدارية متكررة + خمول ⇒ عادي (~46) بعلامة «متابعة فقط» لا «عاجل»
    id: 'ST-1004',
    name: 'نورة الحربي',
    universityId: '443002647',
    collegeId: 'COL-2',
    departmentId: 'DEP-21',
    advisorId: 'ADV-3',
    avatarColor: '#0d9488',
    profile: {
      level: 4,
      gpa: 3.8,
      gpaHistory: [3.9, 3.8, 3.9, 3.8],
      attendancePct: 78,
      midtermAvg: 66,
      repeatedAdminIssues: 3,
      daysInactive: 14,
      courses: [
        { code: 'FIQ210', name: 'فقه المعاملات', grade: 64, absencePct: 22 },
        { code: 'USL201', name: 'أصول الفقه 1', grade: 70, absencePct: 18 },
      ],
      notes: 'تكررت مراجعاتها الإدارية ثلاث مرات هذا الفصل دون حل جذري.',
    },
  },
];

// بقية الطلاب — توزيع واقعي متنوع على الكليات والمرشدين
const otherStudents: StudentSeed[] = [
  { id: 'ST-1005', name: 'فيصل الرشيد', universityId: '442002011', collegeId: 'COL-1', departmentId: 'DEP-11', advisorId: 'ADV-1', avatarColor: '#2563eb', profile: { gpa: 4.4, gpaHistory: [4.3, 4.4, 4.4, 4.4], midtermAvg: 84 } },
  { id: 'ST-1006', name: 'ريم الدوسري', universityId: '443001522', collegeId: 'COL-1', departmentId: 'DEP-12', advisorId: 'ADV-1', avatarColor: '#0891b2', profile: { level: 3, gpa: 3.6, gpaHistory: [3.5, 3.6, 3.6, 3.6], attendancePct: 88, midtermAvg: 70 } },
  { id: 'ST-1007', name: 'تركي العتيبي', universityId: '441001893', collegeId: 'COL-1', departmentId: 'DEP-11', advisorId: 'ADV-1', avatarColor: '#7c3aed', profile: { level: 8, gpa: 2.9, gpaHistory: [3.2, 3.1, 3.0, 2.9], attendancePct: 81, midtermAvg: 55, warningsCount: 1 } },
  { id: 'ST-1008', name: 'لمى الشهراني', universityId: '443002981', collegeId: 'COL-1', departmentId: 'DEP-13', advisorId: 'ADV-2', avatarColor: '#be185d', profile: { level: 2, gpa: 4.7, gpaHistory: [4.7, 4.7, 4.7, 4.7], attendancePct: 98, midtermAvg: 91 } },
  { id: 'ST-1009', name: 'عمر الزهراني', universityId: '442002764', collegeId: 'COL-1', departmentId: 'DEP-12', advisorId: 'ADV-2', avatarColor: '#0f766e', profile: { gpa: 3.9, midtermAvg: 74, attendancePct: 85 } },
  { id: 'ST-1010', name: 'جود المطيري', universityId: '444001005', collegeId: 'COL-1', departmentId: 'DEP-11', advisorId: 'ADV-2', avatarColor: '#c2410c', profile: { level: 1, gpa: 0, gpaHistory: [0, 0, 0, 0], attendancePct: 94, midtermAvg: 80, notes: 'طالبة مستجدة — لا يوجد معدل بعد.' } },
  { id: 'ST-1011', name: 'سلطان الغامدي', universityId: '440002455', collegeId: 'COL-1', departmentId: 'DEP-13', advisorId: 'ADV-1', avatarColor: '#4d7c0f', profile: { level: 9, gpa: 3.4, gpaHistory: [3.3, 3.4, 3.4, 3.4], isGraduating: true, graduateDelayed: true, midtermAvg: 62, notes: 'خريج متأخر فصلًا واحدًا عن خطته.' } },
  { id: 'ST-1012', name: 'دانة القرني', universityId: '443001740', collegeId: 'COL-1', departmentId: 'DEP-12', advisorId: 'ADV-2', avatarColor: '#9333ea', profile: { level: 4, gpa: 4.1, midtermAvg: 79 } },
  { id: 'ST-1013', name: 'ناصر السبيعي', universityId: '442003318', collegeId: 'COL-2', departmentId: 'DEP-21', advisorId: 'ADV-3', avatarColor: '#1d4ed8', profile: { gpa: 4.3, midtermAvg: 82, attendancePct: 95 } },
  { id: 'ST-1014', name: 'العنود العنزي', universityId: '443002209', collegeId: 'COL-2', departmentId: 'DEP-22', advisorId: 'ADV-3', avatarColor: '#dc2626', profile: { level: 6, gpa: 3.2, gpaHistory: [3.6, 3.5, 3.3, 3.2], attendancePct: 72, midtermAvg: 48, warningsCount: 1, notes: 'الغياب في تزايد منذ منتصف الفصل.' } },
  { id: 'ST-1015', name: 'بندر الحارثي', universityId: '441002990', collegeId: 'COL-2', departmentId: 'DEP-21', advisorId: 'ADV-3', avatarColor: '#0d9488', profile: { level: 8, gpa: 3.7, midtermAvg: 73 } },
  { id: 'ST-1016', name: 'غادة المالكي', universityId: '442001633', collegeId: 'COL-2', departmentId: 'DEP-22', advisorId: 'ADV-3', avatarColor: '#d97706', profile: { gpa: 4.0, midtermAvg: 76, daysInactive: 9 } },
  { id: 'ST-1017', name: 'مشعل الدوسري', universityId: '440001281', collegeId: 'COL-2', departmentId: 'DEP-21', advisorId: 'ADV-3', avatarColor: '#2563eb', profile: { level: 10, gpa: 4.4, isGraduating: true, midtermAvg: 85, attendancePct: 97 } },
  { id: 'ST-1018', name: 'أفنان الشمري', universityId: '444001456', collegeId: 'COL-2', departmentId: 'DEP-22', advisorId: 'ADV-3', avatarColor: '#7c3aed', profile: { level: 2, gpa: 4.5, midtermAvg: 87 } },
  { id: 'ST-1019', name: 'سعود القحطاني', universityId: '442002870', collegeId: 'COL-3', departmentId: 'DEP-31', advisorId: 'ADV-4', avatarColor: '#0891b2', profile: { gpa: 3.5, midtermAvg: 67, attendancePct: 83 } },
  { id: 'ST-1020', name: 'هيفاء العمري', universityId: '443003042', collegeId: 'COL-3', departmentId: 'DEP-32', advisorId: 'ADV-4', avatarColor: '#be185d', profile: { level: 5, gpa: 4.8, gpaHistory: [4.8, 4.8, 4.9, 4.8], attendancePct: 99, midtermAvg: 93 } },
  { id: 'ST-1021', name: 'راكان المطيري', universityId: '441001764', collegeId: 'COL-3', departmentId: 'DEP-33', advisorId: 'ADV-4', avatarColor: '#0f766e', profile: { level: 7, gpa: 3.0, gpaHistory: [3.1, 3.0, 3.0, 3.0], attendancePct: 76, midtermAvg: 52, warningsCount: 2, repeatedAdminIssues: 1 } },
  { id: 'ST-1022', name: 'شهد الحربي', universityId: '443001925', collegeId: 'COL-3', departmentId: 'DEP-32', advisorId: 'ADV-4', avatarColor: '#c2410c', profile: { level: 3, gpa: 4.2, midtermAvg: 81 } },
  { id: 'ST-1023', name: 'ماجد العسيري', universityId: '440002633', collegeId: 'COL-3', departmentId: 'DEP-31', advisorId: 'ADV-4', avatarColor: '#4d7c0f', profile: { level: 9, gpa: 3.8, isGraduating: true, midtermAvg: 75 } },
  { id: 'ST-1024', name: 'أريج السهلي', universityId: '442002148', collegeId: 'COL-3', departmentId: 'DEP-33', advisorId: 'ADV-4', avatarColor: '#9333ea', profile: { gpa: 4.0, midtermAvg: 77 } },
  { id: 'ST-1025', name: 'يزيد البقمي', universityId: '443002517', collegeId: 'COL-1', departmentId: 'DEP-11', advisorId: 'ADV-1', avatarColor: '#1d4ed8', profile: { level: 4, gpa: 3.3, attendancePct: 80, midtermAvg: 58, daysInactive: 7 } },
  { id: 'ST-1026', name: 'وعد الجهني', universityId: '444001872', collegeId: 'COL-1', departmentId: 'DEP-12', advisorId: 'ADV-2', avatarColor: '#dc2626', profile: { level: 2, gpa: 3.9, midtermAvg: 72 } },
  { id: 'ST-1027', name: 'فهد الرويلي', universityId: '441002209', collegeId: 'COL-2', departmentId: 'DEP-22', advisorId: 'ADV-3', avatarColor: '#0d9488', profile: { level: 8, gpa: 4.1, midtermAvg: 78 } },
  { id: 'ST-1028', name: 'لطيفة الخالدي', universityId: '442003480', collegeId: 'COL-3', departmentId: 'DEP-32', advisorId: 'ADV-4', avatarColor: '#d97706', profile: { level: 6, gpa: 3.6, attendancePct: 86, midtermAvg: 69 } },
  { id: 'ST-1029', name: 'عبدالعزيز النفيعي', universityId: '443001318', collegeId: 'COL-1', departmentId: 'DEP-13', advisorId: 'ADV-2', avatarColor: '#2563eb', profile: { level: 5, gpa: 4.5, midtermAvg: 86, attendancePct: 96 } },
  { id: 'ST-1030', name: 'رغد العوفي', universityId: '444002056', collegeId: 'COL-2', departmentId: 'DEP-21', advisorId: 'ADV-3', avatarColor: '#7c3aed', profile: { level: 1, gpa: 0, gpaHistory: [0, 0, 0, 0], midtermAvg: 74, attendancePct: 91, notes: 'طالبة مستجدة.' } },
];

const allSeeds = [...storyStudents, ...otherStudents];

export const studentUsers: User[] = allSeeds.map((s) => ({
  id: s.id,
  name: s.name,
  role: 'student',
  universityId: s.universityId,
  email: `${s.universityId}@students.imamu.edu.sa`,
  collegeId: s.collegeId,
  advisorId: s.advisorId,
  avatarColor: s.avatarColor,
}));

export const studentProfiles: StudentProfile[] = allSeeds.map((s) => ({
  ...defaultProfile,
  ...s.profile,
  userId: s.id,
  collegeId: s.collegeId,
  departmentId: s.departmentId,
}));

/** طلاب القصة مستثنون من عشوائية المحاكاة حفاظًا على السردية */
export const storyStudentIds = storyStudents.map((s) => s.id);
