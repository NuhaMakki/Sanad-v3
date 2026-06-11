import type { BotReply, ChatAdapter } from './adapter';
import { botRules, fallbackReply } from '@/data/chatbotScript';

/**
 * محوّل قاعدي: مطابقة كلمات مفتاحية عربية مع تأخير اصطناعي يحاكي التفكير.
 * للاستبدال بـ LLM حقيقي: أنشئ ClaudeAdapter يطبّق نفس واجهة ChatAdapter.
 */
export class RuleBasedAdapter implements ChatAdapter {
  async send(message: string): Promise<BotReply> {
    // تأخير 800-1500ms ليبدو المساعد وكأنه يفكر
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 700));

    const normalized = message.trim();
    for (const rule of botRules) {
      if (rule.keywords.some((kw) => normalized.includes(kw))) {
        return {
          text: rule.reply,
          chips: rule.chips,
          escalation: rule.escalation,
        };
      }
    }
    return { text: fallbackReply.text, chips: fallbackReply.chips };
  }
}

export const chatAdapter: ChatAdapter = new RuleBasedAdapter();
