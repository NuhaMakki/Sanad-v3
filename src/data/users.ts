import type { User } from '@/types/domain';

/** المستخدمون من غير الطلاب — المرشدون والموظفون والمدير (طلاب في students.ts) */
export const staffAndAdvisors: User[] = [
  // المرشدون الأكاديميون
  { id: 'ADV-1', name: 'د. خالد العمري', role: 'advisor', universityId: '300101', email: 'k.alomari@imamu.edu.sa', collegeId: 'COL-1', avatarColor: '#1d4ed8' },
  { id: 'ADV-2', name: 'د. منيرة السبيعي', role: 'advisor', universityId: '300102', email: 'm.alsubaie@imamu.edu.sa', collegeId: 'COL-1', avatarColor: '#0d9488' },
  { id: 'ADV-3', name: 'د. يوسف الحربي', role: 'advisor', universityId: '300103', email: 'y.alharbi@imamu.edu.sa', collegeId: 'COL-2', avatarColor: '#7c3aed' },
  { id: 'ADV-4', name: 'د. هند الزهراني', role: 'advisor', universityId: '300104', email: 'h.alzahrani@imamu.edu.sa', collegeId: 'COL-3', avatarColor: '#be185d' },
  // موظفو الجهات
  { id: 'STF-1', name: 'أ. فهد الدوسري', role: 'staff', universityId: '200101', email: 'f.aldosari@imamu.edu.sa', deskId: 'DSK-2', available: true, avatarColor: '#2563eb' },
  { id: 'STF-2', name: 'أ. سالم العنزي', role: 'staff', universityId: '200102', email: 's.alanazi@imamu.edu.sa', deskId: 'DSK-1', available: true, avatarColor: '#0891b2' },
  { id: 'STF-3', name: 'أ. نوف القحطاني', role: 'staff', universityId: '200103', email: 'n.alqahtani@imamu.edu.sa', deskId: 'DSK-3', available: true, avatarColor: '#c2410c' },
  { id: 'STF-4', name: 'أ. بدر الشمري', role: 'staff', universityId: '200104', email: 'b.alshammari@imamu.edu.sa', deskId: 'DSK-4', available: false, avatarColor: '#4d7c0f' },
  { id: 'STF-5', name: 'أ. عبير المالكي', role: 'staff', universityId: '200105', email: 'a.almalki@imamu.edu.sa', deskId: 'DSK-5', available: true, avatarColor: '#9333ea' },
  { id: 'STF-6', name: 'أ. ماجد الغامدي', role: 'staff', universityId: '200106', email: 'm.alghamdi@imamu.edu.sa', deskId: 'DSK-6', available: true, avatarColor: '#0f766e' },
  // مدير النظام
  { id: 'ADM-1', name: 'د. سعد المطيري', role: 'admin', universityId: '100101', email: 's.almutairi@imamu.edu.sa', avatarColor: '#1e3a8a' },
];

/** حسابات الدخول السريع في صفحة تسجيل الدخول */
export const demoAccounts: { userId: string; hint: string }[] = [
  { userId: 'ST-1001', hint: 'طالب لديه مؤشرات أكاديمية وطلب نشط' },
  { userId: 'ST-1003', hint: 'طالب خريج — طلبه يتصدر الطابور بأولوية الخريج' },
  { userId: 'ST-1002', hint: 'طالبة متفوقة انخفض معدلها فجأة — بداية مؤشر' },
  { userId: 'ST-1004', hint: 'طالبة بمراجعات إدارية متكررة — حالة متابعة فقط' },
  { userId: 'ADV-1', hint: 'مرشد لديه طلاب بمستويات خطر متفاوتة' },
  { userId: 'ADV-4', hint: 'مرشدة كلية الاقتصاد — تتابع حالة سارة' },
  { userId: 'STF-1', hint: 'موظف وحدة الجداول والشُعب — طابور نشط' },
  { userId: 'STF-5', hint: 'موظفة مكتب الإرشاد — لديها حالة عاجلة في الطابور' },
  { userId: 'ADM-1', hint: 'لوحة الإدارة والتقارير وسجل الإجراءات' },
];
