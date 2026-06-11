import type { RoutingRule, ServiceDesk } from '@/types/domain';

export interface RouteResult {
  deskId: string;
  staffId: string;
}

/**
 * توجيه الطالب للجهة الصحيحة: قاعدة الكلية المحددة لها الأسبقية على القاعدة العامة '*'.
 */
export function resolveRoute(
  problemTypeId: string,
  collegeId: string,
  rules: RoutingRule[],
  desks: ServiceDesk[],
): RouteResult | null {
  const specific = rules.find((r) => r.problemTypeId === problemTypeId && r.collegeId === collegeId);
  const fallback = rules.find((r) => r.problemTypeId === problemTypeId && r.collegeId === '*');
  const rule = specific ?? fallback;
  if (!rule) return null;
  const desk = desks.find((d) => d.id === rule.deskId);
  if (!desk || desk.staffIds.length === 0) return null;
  return { deskId: desk.id, staffId: desk.staffIds[0] };
}
