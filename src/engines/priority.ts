import type { PriorityRule, ProblemType, StudentProfile } from '@/types/domain';
import { computeRisk } from './risk';

export interface PriorityInput {
  problemType: ProblemType;
  profile: StudentProfile;
  urgent: boolean;
  waitingMinutes: number;
}

export interface PriorityResult {
  score: number;
  breakdown: string[];
}

/**
 * Priority Score بسيط وشفاف: أساس نوع المشكلة + قواعد الإدارة القابلة للتعديل.
 * تراكم الانتظار يضمن ألا تُهمل الحالات العادية أمام الحالات العاجلة (anti-starvation).
 */
export function computePriority(input: PriorityInput, rules: PriorityRule[]): PriorityResult {
  const breakdown: string[] = [];
  let score = input.problemType.basePriority;
  breakdown.push(`أساس نوع المشكلة «${input.problemType.label}»: ${input.problemType.basePriority}`);

  const rule = (key: PriorityRule['key']) => rules.find((r) => r.key === key && r.enabled);

  const graduating = rule('graduating');
  if (graduating && (input.profile.isGraduating || input.profile.graduateDelayed)) {
    score += graduating.points;
    breakdown.push(`${graduating.label}: +${graduating.points}`);
  }

  const risk = rule('risk');
  if (risk) {
    const r = computeRisk(input.profile);
    if (r.band === 'high' || r.band === 'probable') {
      score += risk.points;
      breakdown.push(`${risk.label}: +${risk.points}`);
    } else if (r.band === 'early') {
      const half = Math.round(risk.points / 2);
      score += half;
      breakdown.push(`بداية مؤشر خطر أكاديمي: +${half}`);
    }
  }

  const urgent = rule('urgent');
  if (urgent && input.urgent) {
    score += urgent.points;
    breakdown.push(`${urgent.label}: +${urgent.points}`);
  }

  const waiting = rule('waiting');
  if (waiting && input.waitingMinutes > 0) {
    const pts = Math.min(20, Math.floor(input.waitingMinutes / 5) * waiting.points);
    if (pts > 0) {
      score += pts;
      breakdown.push(`تراكم الانتظار (${input.waitingMinutes} دقيقة): +${pts}`);
    }
  }

  return { score, breakdown };
}
