import type { ProblemType, RoutingRule, PriorityRule } from '@/types/domain';

export const problemTypes: ProblemType[] = [
  { id: 'PT-add', label: 'إضافة مادة', icon: 'BookPlus', basePriority: 10 },
  { id: 'PT-drop', label: 'حذف مادة', icon: 'BookMinus', basePriority: 10 },
  { id: 'PT-closed', label: 'شعبة مغلقة', icon: 'Lock', basePriority: 15 },
  { id: 'PT-grad', label: 'خريج', icon: 'GraduationCap', basePriority: 20 },
  { id: 'PT-summer', label: 'تدريب صيفي', icon: 'Briefcase', basePriority: 10 },
  { id: 'PT-schedule', label: 'مشكلة في الجدول', icon: 'CalendarX', basePriority: 15 },
  { id: 'PT-advising', label: 'إرشاد أكاديمي', icon: 'Compass', basePriority: 15 },
  { id: 'PT-absence', label: 'غياب', icon: 'UserX', basePriority: 15 },
  { id: 'PT-grades', label: 'انخفاض درجات', icon: 'TrendingDown', basePriority: 15 },
  { id: 'PT-general', label: 'استفسار عام', icon: 'HelpCircle', basePriority: 5 },
];

// '*' تعني كل الكليات — يمكن للإدارة تخصيص جهة مختلفة لكلية معينة
export const routingRules: RoutingRule[] = [
  { id: 'RR-1', problemTypeId: 'PT-add', collegeId: '*', deskId: 'DSK-1' },
  { id: 'RR-2', problemTypeId: 'PT-drop', collegeId: '*', deskId: 'DSK-1' },
  { id: 'RR-3', problemTypeId: 'PT-closed', collegeId: '*', deskId: 'DSK-2' },
  { id: 'RR-4', problemTypeId: 'PT-schedule', collegeId: '*', deskId: 'DSK-2' },
  { id: 'RR-5', problemTypeId: 'PT-grad', collegeId: '*', deskId: 'DSK-3' },
  { id: 'RR-6', problemTypeId: 'PT-summer', collegeId: '*', deskId: 'DSK-4' },
  { id: 'RR-7', problemTypeId: 'PT-advising', collegeId: '*', deskId: 'DSK-5' },
  { id: 'RR-8', problemTypeId: 'PT-absence', collegeId: '*', deskId: 'DSK-5' },
  { id: 'RR-9', problemTypeId: 'PT-grades', collegeId: '*', deskId: 'DSK-5' },
  { id: 'RR-10', problemTypeId: 'PT-general', collegeId: '*', deskId: 'DSK-6' },
];

export const priorityRules: PriorityRule[] = [
  { id: 'PR-1', label: 'طالب خريج أو متوقع تخرجه', key: 'graduating', points: 25, enabled: true },
  { id: 'PR-2', label: 'طالب لديه مؤشر خطر أكاديمي', key: 'risk', points: 20, enabled: true },
  { id: 'PR-3', label: 'حالة عاجلة', key: 'urgent', points: 15, enabled: true },
  { id: 'PR-4', label: 'تراكم الانتظار (نقطة لكل 5 دقائق، بحد أقصى 20)', key: 'waiting', points: 1, enabled: true },
];
