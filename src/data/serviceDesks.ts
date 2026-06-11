import type { ServiceDesk } from '@/types/domain';

export const serviceDesks: ServiceDesk[] = [
  {
    id: 'DSK-1',
    name: 'عمادة القبول والتسجيل',
    description: 'إضافة وحذف المواد والمعالجات الأكاديمية',
    staffIds: ['STF-2'],
    officeHours: { from: '08:00', to: '14:30' },
    handledProblemTypeIds: ['PT-add', 'PT-drop'],
  },
  {
    id: 'DSK-2',
    name: 'وحدة الجداول والشُعب',
    description: 'الشُعب المغلقة وتعارضات الجداول الدراسية',
    staffIds: ['STF-1'],
    officeHours: { from: '09:00', to: '14:00' },
    handledProblemTypeIds: ['PT-closed', 'PT-schedule'],
  },
  {
    id: 'DSK-3',
    name: 'وحدة الخريجين',
    description: 'معاملات الطلاب الخريجين والمتوقع تخرجهم',
    staffIds: ['STF-3'],
    officeHours: { from: '09:00', to: '13:30' },
    handledProblemTypeIds: ['PT-grad'],
  },
  {
    id: 'DSK-4',
    name: 'وحدة التدريب الصيفي',
    description: 'فرص التدريب الصيفي ومتابعة ملفاته',
    staffIds: ['STF-4'],
    officeHours: { from: '10:00', to: '13:00' },
    handledProblemTypeIds: ['PT-summer'],
  },
  {
    id: 'DSK-5',
    name: 'مكتب الإرشاد الأكاديمي',
    description: 'الإرشاد الأكاديمي ومتابعة الغياب والدرجات',
    staffIds: ['STF-5'],
    officeHours: { from: '08:30', to: '14:30' },
    handledProblemTypeIds: ['PT-advising', 'PT-absence', 'PT-grades'],
  },
  {
    id: 'DSK-6',
    name: 'مكتب شؤون الطلاب',
    description: 'الاستفسارات العامة وخدمات الطلاب',
    staffIds: ['STF-6'],
    officeHours: { from: '08:00', to: '15:00' },
    handledProblemTypeIds: ['PT-general'],
  },
];
