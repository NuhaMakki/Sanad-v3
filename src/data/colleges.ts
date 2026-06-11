import type { College, Department } from '@/types/domain';

export const colleges: College[] = [
  { id: 'COL-1', name: 'كلية علوم الحاسب والمعلومات', departmentIds: ['DEP-11', 'DEP-12', 'DEP-13'] },
  { id: 'COL-2', name: 'كلية الشريعة', departmentIds: ['DEP-21', 'DEP-22'] },
  { id: 'COL-3', name: 'كلية الاقتصاد والعلوم الإدارية', departmentIds: ['DEP-31', 'DEP-32', 'DEP-33'] },
];

export const departments: Department[] = [
  { id: 'DEP-11', name: 'علوم الحاسب', collegeId: 'COL-1' },
  { id: 'DEP-12', name: 'نظم المعلومات', collegeId: 'COL-1' },
  { id: 'DEP-13', name: 'هندسة البرمجيات', collegeId: 'COL-1' },
  { id: 'DEP-21', name: 'الفقه', collegeId: 'COL-2' },
  { id: 'DEP-22', name: 'أصول الفقه', collegeId: 'COL-2' },
  { id: 'DEP-31', name: 'الاقتصاد', collegeId: 'COL-3' },
  { id: 'DEP-32', name: 'إدارة الأعمال', collegeId: 'COL-3' },
  { id: 'DEP-33', name: 'المحاسبة', collegeId: 'COL-3' },
];
