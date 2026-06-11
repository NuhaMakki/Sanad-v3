/**
 * واجهة مساعد المحادثة — نقطة الاستبدال المستقبلية:
 * استبدل RuleBasedAdapter بمحوّل يستدعي Claude API دون تغيير أي شيء في الواجهة أو المخزن.
 */
export interface BotReply {
  text: string;
  chips?: string[];
  /** إشارة خطورة تستوجب تنبيه المرشد الأكاديمي */
  escalation?: {
    reason: string;
    urgent: boolean;
  };
}

export interface ChatAdapter {
  send(message: string, history: { from: 'user' | 'bot'; text: string }[]): Promise<BotReply>;
}
